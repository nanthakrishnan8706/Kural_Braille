document.addEventListener('DOMContentLoaded', function () {

  const micButton = document.getElementById('micButton');
  const recordingStatus = document.getElementById('recordingStatus');
  const brailleOutput = document.getElementById('brailleOutput');
  const brailleTextElement = brailleOutput.querySelector('.braille-text');
  const brailleTranslationElement = brailleOutput.querySelector('.braille-translation');
  const langButtons = document.querySelectorAll('.lang-btn');

  let selectedLanguage = "tamil";
  let mediaRecorder;
  let audioChunks = [];
  let mediaStream;
  let isRecording = false;
  let stopTimer = null; 
  let isProcessing = false;


  /* ---------------- LANGUAGE SELECTION ---------------- */
  langButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      langButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      selectedLanguage = btn.dataset.lang;
    });
  });

  /* ---------------- RECORD AUDIO ---------------- */
  micButton.addEventListener("click", async () => {

  if (isProcessing) return;

  // 🟥 MANUAL STOP
  if (isRecording) {
    isRecording = false;
    isProcessing = true;

    clearTimeout(stopTimer); // ✅ cancel auto-stop
    mediaRecorder.stop();

    recordingStatus.textContent = "Processing...";
    return;
  }

  // 🟦 START RECORDING
  mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });

  mediaRecorder = new MediaRecorder(mediaStream);
  audioChunks = [];
  isRecording = true;

  mediaRecorder.ondataavailable = event => {
    if (event.data.size > 0) audioChunks.push(event.data);
  };

  mediaRecorder.onstop = async () => {
    mediaStream.getTracks().forEach(track => track.stop());

    // ✅ prevent empty / duplicate send
    if (audioChunks.length === 0) {
      isProcessing = false;
      recordingStatus.textContent = "Tap mic to speak";
      return;
    }

    const audioBlob = new Blob(audioChunks, { type: mediaRecorder.mimeType });
    await sendAudioToBackend(audioBlob);

    isProcessing = false;
    recordingStatus.textContent = "Tap mic to speak";
  };

  mediaRecorder.start();
  recordingStatus.textContent = "Recording... Speak clearly";

  // ⏱️ AUTO STOP (only if user does not stop manually)
  stopTimer = setTimeout(() => {
    if (isRecording) {
      isRecording = false;
      isProcessing = true;
      mediaRecorder.stop();
      recordingStatus.textContent = "Processing...";
    }
  }, 6000);
});


  /* ---------------- SEND AUDIO TO FASTAPI ---------------- */
  async function sendAudioToBackend(audioBlob) {

    const formData = new FormData();
    formData.append("file", audioBlob, "recording.webm"); // backend will normalize
    formData.append("language", selectedLanguage);

    brailleTextElement.textContent = "⏳ Processing on server...";
    brailleTranslationElement.textContent = "Please wait...";

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/audio-to-braille",
        {
          method: "POST",
          body: formData
        }
      );

      const data = await response.json();

      brailleTextElement.textContent = data.braille;
      brailleTranslationElement.textContent = data.translated_text;

    } catch (error) {
      console.error(error);
      brailleTextElement.textContent = "❌ Backend Error";
      brailleTranslationElement.textContent = "Check FastAPI server";
    }
  }

});
