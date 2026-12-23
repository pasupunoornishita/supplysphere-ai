from fastapi import APIRouter

from app.schemas.activity_schema import AIActivityCreate

from app.services.activity_service import (
    create_activity,
    get_all_activities
)


router = APIRouter(
    prefix="/api/activity",
    tags=["AI Activity"]
)


@router.post("/")
def add_activity(activity: AIActivityCreate):

    return create_activity(activity)


@router.get("/")
def list_activities():

    return get_all_activities()