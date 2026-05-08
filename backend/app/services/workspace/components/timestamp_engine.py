from __future__ import annotations

import math


class TimestampEngine:
    def generate_timestamps(self, analysis: dict) -> list[dict]:
        duration = analysis.get("duration_seconds", 0)
        bpm = analysis.get("bpm", 0)
        mood = analysis.get("mood", "chill")

        if duration <= 0:
            return []

        # Scaffold timestamps: distribute events.
        # Emotional peaks: 2 points; best short moments: 2 points.
        t1 = duration * 0.35
        t2 = duration * 0.68
        s1 = duration * 0.22
        s2 = duration * 0.82

        def fmt(t: float) -> str:
            m = int(t // 60)
            s = int(t % 60)
            return f"{m:02d}:{s:02d}"

        return [
            {"type": "emotional_peak", "time": fmt(t1)},
            {"type": "emotional_peak", "time": fmt(t2)},
            {"type": "best_short", "time": fmt(s1)},
            {"type": "best_short", "time": fmt(s2)},
            {"type": "bpm_hint", "time": fmt(duration * 0.10), "bpm": bpm, "mood": mood},
        ]

