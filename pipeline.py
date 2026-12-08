from transcribtion import transcribe_audio
from translation import translate_english_to_south_indian
from braille_converter import text_to_braille, language_config

# ---------------- LANGUAGE ALIAS MAP ----------------
LANG_ALIASES = {
    "tamil": "ta", "ta": "ta",
    "telugu": "te", "te": "te",
    "kannada": "kn", "kn": "kn",
    "malayalam": "ml", "ml": "ml",
    "hindi": "hi", "hi": "hi"
}

def audio_to_braille_pipeline(
    audio_file_path: str,
    target_language: str,
    output_text_file: str = "uploads/transcription.txt"
):
    if target_language not in LANG_ALIASES:
        raise ValueError("Invalid language selected")

    lang_code = LANG_ALIASES[target_language]

    # 1️⃣ Audio → Text
    transcription = transcribe_audio(audio_file_path, output_text_file)
    if not transcription or not transcription.strip():
        raise RuntimeError("Empty transcription")

    # 2️⃣ English → Target language
    translated_text = translate_english_to_south_indian(
        transcription,
        lang_code
    )
    if not translated_text or not translated_text.strip():
        raise RuntimeError("Empty translation")

    # 3️⃣ Text → Braille used in pr
    braille_output = text_to_braille(translated_text, lang_code)

    return {
        "language": language_config.get(lang_code, lang_code),
        "transcription": transcription,
        "translated_text": translated_text,
        "braille": braille_output
    }
