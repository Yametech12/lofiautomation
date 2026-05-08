from __future__ import annotations


class PromptBuilder:
    def build_suno_prompt(self, theme: str, mood: str, keywords: list[str]) -> str:
        kw = ", ".join(keywords[:6])
        return (
            f"Emotional {mood} lo-fi track inspired by '{theme}'. "
            f"Vibe: smooth, vinyl crackle, soft drums, nostalgic textures. "
            f"Keywords: {kw}."
        )
