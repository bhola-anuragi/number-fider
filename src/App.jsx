import { useState } from "react";

export default function EnglishToJapaneseSpeaker() {
  const [text, setText] = useState("");

  const translateToJapanese = async (txt) => {
    const res = await fetch(
      "https://api.mymemory.translated.net/get?q=" + txt + "&langpair=en|ja"
    );
    const data = await res.json();
    return data.responseData.translatedText;
  };

  const speakJapanese = (jText) => {
    const speech = new SpeechSynthesisUtterance(jText);
    speech.lang = "ja-JP";
    speech.rate = 1;
    speech.pitch = 1;
    speechSynthesis.speak(speech);
  };

  const handleSpeak = async () => {
    const jp = await translateToJapanese(text);
    speakJapanese(jp);
  };

  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type English here..."
      />
      <button onClick={handleSpeak}>Speak in Japanese</button>
    </div>
  );
}
