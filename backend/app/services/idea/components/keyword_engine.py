from __future__ import annotations


class KeywordEngine:
    def generate_keywords(self, theme: str, mood: str) -> list[str]:
        # Scaffold: keyword heuristic.
        base = ["lofi", "study beats", "chillhop"]
        theme_kw = theme.lower().split()[0:2]  # e.g., rainy tokyo
        theme_part = " ".join(theme_kw)
        extras = {
            "nostalgic": ["rainy lofi", "retro synth"],
            "chill": ["cozy lofi", "late night"],
            "melancholic": ["emotional lofi", "night drive"],
            "uplifting": ["sunrise lofi", "hopeful"],
            "dreamy": ["dreamy keys", "ambient lofi"],
            "focus": ["focus music", "deep work"],
        }
        return list(dict.fromkeys(base + [theme_part] + extras.get(mood, ["emotional chillhop"])))

