from __future__ import annotations

import random


class TrendScanner:
    def detect(self, trend_seed: str | None = None, user_style: str | None = None) -> dict:
        # Scaffold: replace with real trend signals.
        moods = ["nostalgic", "chill", "melancholic", "uplifting", "dreamy", "focus"]
        cities = ["Tokyo", "Seoul", "Paris", "New York", "London", "Osaka"]
        scenes = ["Rainy Nights", "Night Drive", "Neon Alley", "City Fog", "Moonlit Streets"]

        seed = trend_seed or "lofi"
        random.seed(hash(seed))

        return {
            "trend_seed": seed,
            "user_style": user_style,
            "mood_pool": moods,
            "city": random.choice(cities),
            "scene": random.choice(scenes),
        }

