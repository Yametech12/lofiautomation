from __future__ import annotations

from typing import Any


class PlaylistIntelligence:
    """AI-driven playlist ordering and emotional pacing."""

    def score_mood_alignment(self, track_mood: str, target_mood: str) -> float:
        """Returns 0.0–1.0 alignment score between two moods."""
        mood_families = {
            "nostalgic": ["nostalgic", "melancholic", "dreamy"],
            "chill": ["chill", "focus", "dreamy"],
            "melancholic": ["melancholic", "nostalgic", "emotional"],
            "uplifting": ["uplifting", "dreamy", "chill"],
            "dreamy": ["dreamy", "nostalgic", "chill"],
            "focus": ["focus", "chill", "emotional"],
            "emotional": ["emotional", "melancholic", "uplifting"],
        }
        family = next((v for k, v in mood_families.items() if track_mood in v), [track_mood])
        return 1.0 if target_mood in family else 0.5

    def calculate_retention_score(self, tracks: list[dict]) -> float:
        """Estimates session retention (0–100) based on mood progression variety."""
        if not tracks:
            return 60.0
        mood_sequence = [t.get("mood", "emotional") for t in tracks]
        transitions = sum(
            self.score_mood_alignment(mood_sequence[i], mood_sequence[i + 1])
            for i in range(len(mood_sequence) - 1)
        ) / max(len(mood_sequence) - 1, 1)
        variety = len(set(mood_sequence)) / max(len(mood_sequence), 1)
        return round((transitions * 0.6 + variety * 0.4) * 100, 1)

    def build_progression_order(self, tracks: list[dict]) -> list[dict]:
        """Returns tracks reordered for optimal emotional progression."""
        if not tracks:
            return tracks

        # Separate intro / peak / outro candidates
        intros = [t for t in tracks if any(k in t.get("mood", "") for k in ["chill", "focus"])]
        peaks = [t for t in tracks if any(k in t.get("mood", "") for k in ["emotional", "uplifting", "nostalgic"])]
        outros = [t for t in tracks if any(k in t.get("mood", "") for k in ["dreamy", "melancholic"])]
        middles = [t for t in tracks if t not in intros and t not in peaks and t not in outros]

        ordered = [
            *intros[:1],
            *middles[:1],
            *peaks[:2],
            *middles[1:],
            *([outros[-1]] if outros else []),
        ]
        # Fallback: append any leftovers
        for t in tracks:
            if t not in ordered:
                ordered.append(t)
        return ordered

    def generate_playlist_insights(self, tracks: list[dict]) -> dict[str, Any]:
        """Full insight report for a set of tracks."""
        score = self.calculate_retention_score(tracks)
        ordered = self.build_progression_order(tracks)
        top_mood = max(set([t.get("mood", "emotional") for t in tracks]), default="chill")
        return {
            "retention_score": score,
            "estimated_session_minutes": round(len(tracks) * 3.5, 1),
            "emotional_peak_count": sum(1 for t in tracks if t.get("mood") in ("emotional", "uplifting")),
            "progression_order": [t.get("title", t.get("theme", "track")) for t in ordered],
            "top_mood": top_mood,
            "viral_potential": min(99, round(score * 1.1, 0)),
            "verdict": (
                "High retention playlist — strong emotional arc."
                if score > 80
                else "Good flow — consider reordering for peak impact."
                if score > 65
                else "Add more variety to reduce listener fatigue."
            ),
        }
