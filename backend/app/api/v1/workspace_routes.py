from fastapi import APIRouter, UploadFile, File
from pydantic import BaseModel

from app.services.workspace.workspace_service import WorkspaceService

router = APIRouter()
workspace_service = WorkspaceService()


class PlaylistLinkRequest(BaseModel):
    url: str


@router.post("/upload/analyze")
async def upload_analyze(file: UploadFile = File(...)):
    # Note: Implementation focuses on file-based analysis.
    # Playlist link analysis is stubbed.
    return await workspace_service.analyze_uploaded_audio(file)


@router.post("/upload/analyze-from-link")
async def analyze_from_link(payload: PlaylistLinkRequest):
    return workspace_service.analyze_playlist_link(payload.url)

