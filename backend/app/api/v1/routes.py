from fastapi import APIRouter

from app.api.v1.idea_routes import router as idea_router
from app.api.v1.workspace_routes import router as workspace_router
from app.api.v1.seo_routes import router as seo_router

router = APIRouter()
router.include_router(idea_router, prefix="/idea", tags=["idea"])
router.include_router(workspace_router, prefix="/workspace", tags=["workspace"])
router.include_router(seo_router, prefix="/seo", tags=["seo"])

