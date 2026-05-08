from __future__ import annotations

import random


class ThemeGenerator:
    def generate_theme(self, trend: dict, mood: str) -> str:
        city = trend.get("city", "Tokyo")
        scene = trend.get("scene", "Rainy Nights")
        # Example: Rainy Tokyo Nights
        return f"{scene} {city}"

