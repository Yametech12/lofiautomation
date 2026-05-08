from __future__ import annotations


class TitleAI:
    def generate_title(self, emotion: str, theme: str, purpose: str) -> str:
        # TITLE FORMULA: Emotion + Scene + Purpose
        scene = theme.split(" ")[0:2]
        scene_str = " ".join(scene).title() if scene else theme.title()
        return f"{scene_str} {emotion.title()} Lofi for {purpose.title()}"

