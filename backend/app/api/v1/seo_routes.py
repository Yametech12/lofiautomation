from fastapi import APIRouter
from pydantic import BaseModel

from app.services.seo.seo_service import SEOService

router = APIRouter()
seo_service = SEOService()


class SEORequest(BaseModel):
    theme: str
    mood: str | None = None
    keywords: list[str] = []
    purpose: str = "studying"


@router.post("/generate")
async def generate_seo(payload: SEORequest):
    return seo_service.generate_seo(
        theme=payload.theme,
        mood=payload.mood,
        keywords=payload.keywords,
        purpose=payload.purpose,
    )

