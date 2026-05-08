from __future__ import annotations

from fastapi import UploadFile

from app.services.workspace.components.audio_analyzer import AudioAnalyzer
from app.services.workspace.components.timestamp_engine import TimestampEngine
from app.services.workspace.components.playlist_builder import PlaylistBuilder
from app.services.workspace.components.playlist_flow_engine import PlaylistFlowEngine


class WorkspaceService:
    def __init__(self):
        self.audio_analyzer = AudioAnalyzer()
        self.timestamp_engine = TimestampEngine()
        self.playlist_builder = PlaylistBuilder()
        self.playlist_flow_engine = PlaylistFlowEngine()

    async def analyze_uploaded_audio(self, file: UploadFile) -> dict:
        # Reads file bytes into analysis pipeline.
        analysis = await self.audio_analyzer.analyze_upload(file)
        timestamps = self.timestamp_engine.generate_timestamps(analysis)
        playlist = self.playlist_builder.optimize_flow(analysis, timestamps)
        playlist_intel = self.playlist_flow_engine.optimize_playlist(analysis, timestamps)
        return {
            "analysis": analysis,
            "timestamps": timestamps,
            "playlist": playlist,
            "playlist_intelligence": playlist_intel,
        }

    def analyze_playlist_link(self, url: str) -> dict:
        # Stub: real implementation would fetch and map tracks.
        return {
            "input": {"url": url},
            "status": "stub",
            "message": "Playlist link ingestion is stubbed in this scaffold.",
        }

