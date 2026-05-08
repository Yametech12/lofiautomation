from __future__ import annotations

from app.services.workspace.components.playlist_intelligence import PlaylistIntelligence


class PlaylistFlowEngine:
    """High-level playlist builder powered by PlaylistIntelligence."""

    def __init__(self):
        self.intelligence = PlaylistIntelligence()

    def optimize_playlist(self, analysis: dict, timestamps: list[dict]) -> dict:
        tracks = analysis.get("tracks", [])
        insights = self.intelligence.generate_playlist_insights(tracks)

        return {
            "insights": insights,
            "ordered_tracks": insights["progression_order"],
            "retention_score": insights["retention_score"],
            "viral_potential": insights["viral_potential"],
            "verdict": insights["verdict"],
            "transition_suggestions": self._build_transitions(insights),
        }

    def _build_transitions(self, insights: dict) -> list[dict]:
        ordered = insights.get("progression_order", [])
        suggestions = []
        for i in range(len(ordered) - 1):
            suggestions.append({
                "from": ordered[i],
                "to": ordered[i + 1],
                "crossfade_seconds": 4.5,
                "mood_shift": "smooth",
            })
        return suggestions
