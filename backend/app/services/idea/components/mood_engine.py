from __future__ import annotations

import random


class MoodEngine:
    def pick_mood(self, trend: dict, user_style: str | None = None) -> str:
        mood_pool = trend.get("mood_pool", ["nostalgic", "chill"])
        if user_style:
            # simple mapping
            for m in mood_pool:
                if user_style.lower() in m.lower() or m.lower() in user_style.lower():
                    return m
        return random.choice(mood_pool)

