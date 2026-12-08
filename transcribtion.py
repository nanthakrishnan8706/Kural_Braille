import librosa
import numpy as np
import whisper
import torch
import os
import soundfile as sf


#1
# # ---------------- AUDIO CLEANING ----------------
# def clean_audio(audio_file):
#     audio, sr = librosa.load(audio_file, sr=16000, mono=True)
#     audio, _ = librosa.effects.trim(audio, top_db=20)

#     max_val = np.max(np.abs(audio))
#     if max_val > 0:
#         audio = audio / max_val

#     return audio


# # ---------------- SPEECH TO TEXT ----------------
# def cleaned_audio_to_text(audio_file, whisper_model):
#     cleaned_audio = clean_audio(audio_file)
#     audio_tensor = torch.tensor(cleaned_audio)

#     result = whisper_model.transcribe(audio_tensor)
#     return result["text"]


# # ---------------- SAVE TRANSCRIPTION ----------------
# def save_transcription(text, output_path):
#     with open(output_path, "w", encoding="utf-8") as f:
#         f.write(text)


# # ---------------- MAIN FUNCTION ----------------
# def transcribe_audio(audio_file, output_text_file):
#     if not os.path.exists(audio_file):
#         raise FileNotFoundError("❌ Audio file not found!")

#     print("🔄 Loading Whisper model...")
#     whisper_model = whisper.load_model("base")

#     print("🎙️ Transcribing audio...")
#     transcription = cleaned_audio_to_text(audio_file, whisper_model)

#     save_transcription(transcription, output_text_file)
#     print(f"\n💾 Transcription saved to: {output_text_file}")

#     return transcription


# # 🔒 IMPORTANT: execution guard
# if __name__ == "__main__":
#     pass


# ---------------- AUDIO NORMALIZATION ----------------
def normalize_audio(input_path):
    """
    Convert browser-recorded audio (.webm) to clean WAV (16kHz, mono)
    """
    wav_path = os.path.splitext(input_path)[0] + ".wav"

    audio, sr = librosa.load(input_path, sr=16000, mono=True)
    audio, _ = librosa.effects.trim(audio, top_db=20)

    max_val = np.max(np.abs(audio))
    if max_val > 0:
        audio = audio / max_val

    sf.write(wav_path, audio, 16000, format="WAV")
    return wav_path


# ---------------- SPEECH TO TEXT ----------------
def cleaned_audio_to_text(wav_audio_path, whisper_model):
    audio, sr = librosa.load(wav_audio_path, sr=16000, mono=True)
    audio_tensor = torch.tensor(audio)

    result = whisper_model.transcribe(audio_tensor)
    return result["text"]


# ---------------- SAVE TRANSCRIPTION ----------------
def save_transcription(text, output_path):
    with open(output_path, "w", encoding="utf-8") as f:
        f.write(text)


# ---------------- MAIN PIPELINE FUNCTION ----------------
def transcribe_audio(audio_file_path, output_text_file):
    if not os.path.exists(audio_file_path):
        raise FileNotFoundError("❌ Audio file not found")

    print("🔄 Normalizing audio...")
    wav_audio_path = normalize_audio(audio_file_path)

    print("🔄 Loading Whisper model...")
    whisper_model = whisper.load_model("base")

    print("🎙️ Transcribing audio...")
    transcription = cleaned_audio_to_text(wav_audio_path, whisper_model)

    save_transcription(transcription, output_text_file)
    print(f"💾 Transcription saved to: {output_text_file}")

    return transcription


# 🔒 Execution guard
if __name__ == "__main__":
    pass


