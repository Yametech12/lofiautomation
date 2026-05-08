from __future__ import annotations

import random


class TitleGenerator:
    # Rich, YouTube-friendly title templates
    TEMPLATES = [
        "{theme} — {mood} Lo-Fi for {purpose} ✨",
        "{theme} ({mood} vibes) — chillhop for {purpose} 🌙",
        "{theme} at 2AM | {mood} Lo-Fi Beats ☕",
        "relaxing {theme} lofi — {mood} & calm for {purpose} 🎧",
        "{theme} lo-fi nights ☔ {mood} beats for {purpose}",
        "deep focus {theme} — {mood} ambient lofi study beats 📚",
        "{theme} rain sounds + {mood} lofi for {purpose} 🌧️",
        "{mood} {theme} lofi — perfect for {purpose} ✨",
    ]
    PURPOSES = ["studying", "sleeping", "working", "relaxing", "focus", "chilling"]

    def generate_title(self, theme: str, mood: str, purpose: str | None = None) -> str:
        purpose = purpose or random.choice(self.PURPOSES)
        template = random.choice(self.TEMPLATES)
        return template.format(theme=theme, mood=mood, purpose=purpose)
