from fastapi import APIRouter
from pydantic import BaseModel

from app.services.idea.idea_service import IdeaService

router = APIRouter()
idea_service = IdeaService()


class IdeaRequest(BaseModel):
    trend_seed: str | None = None
    user_style: str | None = None


@router.post("/generate")
async def generate_idea(payload: IdeaRequest):
    return idea_service.generate_idea(
        trend_seed=payload.trend_seed,
        user_style=payload.user_style,
    )

