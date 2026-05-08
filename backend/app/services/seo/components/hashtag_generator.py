from __future__ import annotations


class HashtagGenerator:
    def generate_hashtags(self, keywords: list[str]) -> list[str]:
        cleaned = []
        for k in keywords:
            if not isinstance(k, str):
                continue
            kw = k.replace("#", "").strip().replace(" ", "")
            if kw:
                cleaned.append(f"#{kw}")
        # ensure includes common tags
        if "#lofi" not in cleaned:
            cleaned.insert(0, "#lofi")
        return cleaned[:12]

