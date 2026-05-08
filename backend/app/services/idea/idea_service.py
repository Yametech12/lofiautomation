from __future__ import annotations

from typing import Any

from app.services.idea.components.trend_scanner import TrendScanner
from app.services.idea.components.theme_generator import ThemeGenerator
from app.services.idea.components.mood_engine import MoodEngine
from app.services.idea.components.title_generator import TitleGenerator
from app.services.idea.components.keyword_engine import KeywordEngine
from app.services.idea.components.prompt_builder import PromptBuilder


class IdeaService:
    def __init__(self):
        self.trend_scanner = TrendScanner()
        self.mood_engine = MoodEngine()
        self.theme_generator = ThemeGenerator()
        self.title_generator = TitleGenerator()
        self.keyword_engine = KeywordEngine()
        self.prompt_builder = PromptBuilder()

    def generate_idea(self, trend_seed: str | None = None, user_style: str | None = None) -> dict[str, Any]:
        trend = self.trend_scanner.detect(trend_seed=trend_seed, user_style=user_style)
        mood = self.mood_engine.pick_mood(trend=trend, user_style=user_style)
        theme = self.theme_generator.generate_theme(trend=trend, mood=mood)
        title = self.title_generator.generate_title(theme=theme, mood=mood, purpose="studying")
        keywords = self.keyword_engine.generate_keywords(theme=theme, mood=mood)
        suno_prompt = self.prompt_builder.build_suno_prompt(theme=theme, mood=mood, keywords=keywords)

        return {
            "theme": theme,
            "mood": mood,
            "title": title,
            "keywords": keywords,
            "suno_prompt": suno_prompt,
        }

