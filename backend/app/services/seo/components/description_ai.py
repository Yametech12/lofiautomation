from __future__ import annotations


class DescriptionAI:
    def generate_description(self, theme: str, mood: str | None, purpose: str) -> str:
        mood_part = mood or "emotional"
        return (
            f"Relaxing emotional lofi beats for studying, sleeping, focus, {theme.lower()}, and peaceful weekends.\n\n"
            f"Perfect for:\n• studying\n• relaxing\n• sleeping\n• reading\n\n"
            f"#lofi #studybeats #chillhop"
        )

