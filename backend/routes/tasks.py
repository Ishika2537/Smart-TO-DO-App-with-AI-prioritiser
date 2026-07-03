from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import google.generativeai as genai
from bson import ObjectId
from db import tasks_collection
from datetime import datetime
import os
from dotenv import load_dotenv

load_dotenv()

router = APIRouter()

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
gemini_model = genai.GenerativeModel("gemini-1.5-flash")


def serialize_task(task) -> dict:
    return {
        "id": str(task["_id"]),
        "title": task["title"],
        "priority": task["priority"],
        "completed": task["completed"],
        "created_at": task["created_at"],
    }


URGENT_KEYWORDS = [
    "today", "tonight", "now", "asap", "urgent", "immediately",
    "due", "deadline", "tomorrow", "exam", "interview", "submit",
    "pay", "bill", "expire", "emergency", "before"
]
LOW_KEYWORDS = [
    "someday", "eventually", "maybe", "whenever", "think about",
    "consider", "organize old", "clean out", "sort through"
]


def get_rule_based_priority(title: str) -> str:
    """Free offline fallback: keyword matching instead of an API call."""
    text = title.lower()
    if any(word in text for word in URGENT_KEYWORDS):
        return "urgent"
    if any(word in text for word in LOW_KEYWORDS):
        return "low"
    return "normal"


def get_ai_priority(title: str) -> str:
    """Ask Gemini to classify the task as urgent, normal, or low.
    Falls back to free keyword-based rules if the API call fails."""
    try:
        prompt = (
            "You are a task prioritisation assistant. "
            "Given a task title, respond with EXACTLY one word: "
            "'urgent', 'normal', or 'low'. No punctuation, no explanation.\n\n"
            f"Task: {title}"
        )
        response = gemini_model.generate_content(
            prompt,
            generation_config=genai.types.GenerationConfig(
                temperature=0,
                max_output_tokens=5
            )
        )
        label = response.text.strip().lower()
        if label not in ("urgent", "normal", "low"):
            label = get_rule_based_priority(title)
        return label
    except Exception as e:
        print("GEMINI ERROR (using free fallback):", e, flush=True)
        return get_rule_based_priority(title)


class TaskCreate(BaseModel):
    title: str


@router.get("/tasks")
async def get_tasks():
    tasks = list(tasks_collection.find().sort("created_at", -1))
    return [serialize_task(t) for t in tasks]


@router.post("/tasks")
async def create_task(task: TaskCreate):
    if not task.title.strip():
        raise HTTPException(status_code=400, detail="Task title cannot be empty.")

    priority = get_ai_priority(task.title)

    new_task = {
        "title": task.title.strip(),
        "priority": priority,
        "completed": False,
        "created_at": datetime.utcnow().isoformat()
    }
    result = tasks_collection.insert_one(new_task)
    new_task["_id"] = result.inserted_id
    return serialize_task(new_task)


@router.patch("/tasks/{task_id}")
async def toggle_task(task_id: str):
    task = tasks_collection.find_one({"_id": ObjectId(task_id)})
    if not task:
        raise HTTPException(status_code=404, detail="Task not found.")

    new_status = not task["completed"]
    tasks_collection.update_one(
        {"_id": ObjectId(task_id)},
        {"$set": {"completed": new_status}}
    )
    task["completed"] = new_status
    return serialize_task(task)


@router.delete("/tasks/{task_id}")
async def delete_task(task_id: str):
    result = tasks_collection.delete_one({"_id": ObjectId(task_id)})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Task not found.")
    return {"message": "Task deleted"}
