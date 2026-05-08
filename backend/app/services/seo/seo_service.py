from __future__ import annotations

from app.services.seo.components.title_ai import TitleAI
from app.services.seo.components.description_ai import DescriptionAI
from app.services.seo.components.tag_generator import TagGenerator
from app.services.seo.components.hashtag_generator import HashtagGenerator
from app.services.seo.components.seo_intelligence import SEOIntelligence


class SEOService:
    def __init__(self):
        self.title_ai = TitleAI()
        self.description_ai = DescriptionAI()
        self.tag_generator = TagGenerator()
        self.hashtag_generator = HashtagGenerator()
        self.seo_intelligence = SEOIntelligence()

    def generate_seo(
        self, theme: str, mood: str | None, keywords: list[str], purpose: str, include_intelligence: bool = True
    ) -> dict:
        emotion = mood or "emotional"
        title = self.title_ai.generate_title(emotion=emotion, theme=theme, purpose=purpose)
        description = self.description_ai.generate_description(theme=theme, mood=mood, purpose=purpose)
        tags = self.tag_generator.generate_tags(keywords=keywords)
        hashtags = self.hashtag_generator.generate_hashtags(keywords=keywords)
        result = {
            "title": title,
            "description": description,
            "tags": tags,
            "hashtags": hashtags,
        }
        if include_intelligence:
            result["intelligence"] = self.seo_intelligence.generate_seo_insights(
                title=title, description=description, tags=tags, mood=mood, theme=theme, keywords=keywords
            )
        return result

