from __future__ import annotations

from fastapi import UploadFile
import io

import librosa
import numpy as np


class AudioAnalyzer:
    async def analyze_upload(self, file: UploadFile) -> dict:
        data = await file.read()
        y, sr = librosa.load(io.BytesIO(data), sr=None, mono=True)

        # Features
        tempo, _ = librosa.beat.beat_track(y=y, sr=sr)
        # Energy proxy using RMS
        rms = librosa.feature.rms(y=y)[0]
        energy = float(np.mean(rms))

        # Very rough mood heuristic based on energy + tempo
        mood = "focus" if tempo < 85 and energy < 0.02 else "chill" if energy < 0.03 else "emotional"

        return {
            "sample_rate": sr,
            "bpm": float(tempo),
            "energy": energy,
            "mood": mood,
            "duration_seconds": float(len(y) / sr),
        }

