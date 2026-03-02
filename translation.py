import torch
from transformers import AutoTokenizer, AutoModelForSeq2SeqLM

# ---------------- DEVICE ----------------
device = "cuda" if torch.cuda.is_available() else "cpu"

# ---------------- MODEL ----------------
MODEL_NAME = "facebook/nllb-200-distilled-600M"
tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)
model = AutoModelForSeq2SeqLM.from_pretrained(MODEL_NAME).to(device)

# ---------------- LANGUAGE MAP ----------------
LANG_MAP = {
    "ta": "tam_Taml",
    "te": "tel_Telu",
    "kn": "kan_Knda",
    "ml": "mal_Mlym"
}

# ---------------- TRANSLATION FUNCTION ----------------
def translate_english_to_south_indian(text, target_language):
    tgt_lang = LANG_MAP[target_language.lower()]

    inputs = tokenizer(
        text,
        return_tensors="pt",
        padding=True
    ).to(device)

    forced_bos_token_id = tokenizer.convert_tokens_to_ids(tgt_lang)

    with torch.no_grad():
        outputs = model.generate(
            **inputs,
            forced_bos_token_id=forced_bos_token_id,
            max_length=256,
            num_beams=5
        )

    return tokenizer.decode(outputs[0], skip_special_tokens=True)


# ---------------- LOAD TRANSCRIPTION ----------------
def load_transcription(file_path):
    with open(file_path, "r", encoding="utf-8") as f:
        return f.read().strip()


# 🔒 MAIN EXECUTION GUARD (ONLY CHANGE THAT MATTERS)
if __name__ == "__main__":

    print("Choose target language:")
    for lang in LANG_MAP:
        print(f"- {lang}")

    target_language = input("Enter language: ").strip().lower()

    if target_language not in LANG_MAP:
        raise ValueError("❌ Invalid language selected")

    transcription_file = "C:\\TN Start Up\\transcription.txt"
    text = load_transcription(transcription_file)

    translated_text = translate_english_to_south_indian(text, target_language)

    print("\n🌍 Translated Output:")
    print(translated_text)
