from fastapi import FastAPI, File, UploadFile, Form
from fastapi.middleware.cors import CORSMiddleware
import shutil
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(__file__)))


from pipeline import audio_to_braille_pipeline

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/audio-to-braille")
async def audio_to_braille(
    file: UploadFile = File(...),
    language: str = Form(...)   
):
    os.makedirs("uploads", exist_ok=True)

    audio_path = f"uploads/{file.filename}"

    # Save uploaded audio
    with open(audio_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    print("🟢 Language received from frontend:", language)

    # Run pipeline
    result = audio_to_braille_pipeline(
        audio_file_path=audio_path,
        target_language=language
    )

    return result
