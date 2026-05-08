from __future__ import annotations


class TagGenerator:
    def generate_tags(self, keywords: list[str]) -> list[str]:
        base = ["lofi", "study beats", "anime lofi"]
        return list(dict.fromkeys(base + [k for k in keywords if isinstance(k, str)][:10]))

