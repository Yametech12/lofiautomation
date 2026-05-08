from __future__ import annotations

import math
from typing import Any


class SEOIntelligence:
    """Predictive SEO scoring and trend-matching for lo-fi content."""

    # Trending lo-fi search patterns (simplified heuristic)
    TRENDING_MOODS = {
        "nostalgic": 0.92,
        "rainy lofi": 0.95,
        "chill hop": 0.88,
        "anime lofi": 0.90,
        "study beats": 0.85,
        "late night": 0.87,
        "emotional lofi": 0.83,
    }
    TRENDING_THEMES = {
        "rainy tokyo": 0.97,
        "night drive": 0.94,
        "coffee shop": 0.91,
        "neon alley": 0.89,
        "city fog": 0.86,
        "moonlit streets": 0.88,
    }

    def calculate_ctr_score(self, title: str, description: str, tags: list[str]) -> float:
        """Estimate CTR potential 0–100 based on title quality signals."""
        score = 50.0

        # Bonus: title has strong emotional keyword
        for kw in ["rainy", "nostalgic", "night", "emotional", "dreamy"]:
            if kw in title.lower():
                score += 8

        # Bonus: title length optimal (40–60 chars ideal for YouTube)
        title_len = len(title)
        if 35 <= title_len <= 65:
            score += 12
        elif title_len < 20:
            score -= 5

        # Bonus: description mentions purpose
        for purpose in ["studying", "sleeping", "focus", "relaxing"]:
            if purpose in description.lower():
                score += 6

        # Bonus: relevant tags present
        for tag in tags:
            if any(t in tag.lower() for t in ["lofi", "study", "chill", "rainy"]):
                score += 3

        return min(99, max(1, round(score, 1)))

    def calculate_viral_score(self, title: str, mood: str, theme: str, keywords: list[str]) -> float:
        """Predict viral potential 0–100 based on trend + mood + keyword alignment."""
        score = 55.0

        theme_lower = theme.lower()
        for trending_theme, weight in self.TRENDING_THEMES.items():
            if trending_theme in theme_lower:
                score += weight * 18

        mood_lower = (mood or "").lower()
        for trending_mood, weight in self.TRENDING_MOODS.items():
            if trending_mood in mood_lower:
                score += weight * 15

        keyword_matches = sum(
            1 for kw in keywords
            if any(t in kw.lower() for t in ["rainy", "nostalgic", "anime", "study", "chill", "lofi"])
        )
        score += min(keyword_matches * 5, 20)

        return min(99, max(1, round(score, 1)))

    def generate_seo_insights(self, title: str, description: str, tags: list[str], mood: str, theme: str, keywords: list[str]) -> dict[str, Any]:
        ctr = self.calculate_ctr_score(title, description, tags)
        viral = self.calculate_viral_score(title, mood, theme, keywords)

        trend_gaps = []
        if "rainy" not in theme.lower() and "rainy" not in mood.lower():
            trend_gaps.append("Rainy aesthetic is trending — consider adding 'rainy' to theme or mood.")
        if len(title) > 70:
            trend_gaps.append("Title is long — YouTube truncates after 60 chars. Trim for better CTR.")
        if len(tags) < 5:
            trend_gaps.append("Add more tags — at least 8 tags improve discoverability.")
        if not any(p in description.lower() for p in ["studying", "sleeping", "focus"]):
            trend_gaps.append("Description lacks purpose keywords — 'studying', 'sleeping', 'focus' boost retention.")

        return {
            "ctr_score": ctr,
            "viral_score": viral,
            "overall_score": round((ctr * 0.4 + viral * 0.6), 1),
            "trend_gaps": trend_gaps,
            "verdict": (
                "Strong viral candidate — high trend alignment and CTR potential."
                if viral > 85
                else "Good — minor improvements available via trend gaps."
                if ctr > 70
                else "Needs optimization — follow the trend gap suggestions above."
            ),
        }
