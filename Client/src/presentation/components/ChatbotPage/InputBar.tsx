import { useState, useRef } from "react";

interface InputBarProps {
  onSendMessage: (message: string, imageFile?: File) => void;
  disabled?: boolean;
}

export function InputBar({ onSendMessage, disabled = false }: InputBarProps) {
  const [inputValue, setInputValue] = useState("");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedImageFile, setSelectedImageFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if ((inputValue.trim() || selectedImageFile) && !disabled) {
      onSendMessage(inputValue, selectedImageFile || undefined);
      setInputValue("");
      setSelectedImage(null);
      setSelectedImageFile(null);
      // Reset file input to allow selecting the same file again
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Show preview
      const reader = new FileReader();
      reader.onload = (event) => {
        setSelectedImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);

      // Store the file to be uploaded on send
      setSelectedImageFile(file);
    }
  };

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const removeImage = () => {
    setSelectedImage(null);
    setSelectedImageFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleRecordingStop = async () => {
    const audioBlob = new Blob(audioChunksRef.current, {
      type: "audio/webm",
    });

    const formData = new FormData();
    formData.append("audio", audioBlob, "recording.webm");

    try {
      const res = await fetch("/api/speech-to-text", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      console.log("STT RESPONSE:", data);

      if (data.success && data.data?.text) {
        setInputValue(data.data.text);
      } else {
        alert("Speech recognition failed");
      }
    } catch (err) {
      console.error(err);
      alert("Could not connect to speech service");
    }
  };

  const startRecording = async () => {
    if (!navigator.mediaDevices) {
      alert("Your browser does not support audio recording");
      return;
    }

    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

    const mediaRecorder = new MediaRecorder(stream, {
      mimeType: "audio/webm",
    });

    audioChunksRef.current = [];

    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        audioChunksRef.current.push(event.data);
      }
    };

    mediaRecorder.onstop = handleRecordingStop;

    mediaRecorder.start();
    mediaRecorderRef.current = mediaRecorder;
    setIsRecording(true);
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
  };

  return (
    <form onSubmit={handleSubmit} className="p-6">
      {/* Image Preview */}
      {selectedImage && (
        <div className="mb-4 relative inline-block">
          <img
            src={selectedImage}
            alt="Selected"
            className="max-w-xs max-h-32 rounded-lg border border-gray-300"
          />
          <button
            type="button"
            onClick={removeImage}
            disabled={disabled}
            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600 transition-colors disabled:opacity-50"
          >
            ×
          </button>
        </div>
      )}

      <div className="flex items-center gap-3 px-4 py-3 bg-white border-2 border-black rounded-full">
        {/* Plus Icon */}
        <button
          type="button"
          className="flex-shrink-0 text-gray-600 
                     hover:text-gray-900 transition-colors"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
        </button>

        {/* Input Field */}
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask anything"
          disabled={disabled}
          className="flex-1 bg-transparent focus:outline-none text-gray-900 placeholder:text-gray-400 disabled:opacity-50"
        />

        {/* Right Icons */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Image Upload Button */}
          <button
            type="button"
            onClick={handleImageClick}
            disabled={disabled}
            className="p-2 text-gray-600 hover:text-gray-900 transition-colors disabled:opacity-50"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={isRecording ? stopRecording : startRecording}
            disabled={disabled}
            className={`p-2 transition-colors ${
              isRecording
                ? "text-red-500 animate-pulse"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            {isRecording ? (
              // Mic ON
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 14a3 3 0 003-3V5a3 3 0 00-6 0v6a3 3 0 003 3z" />
                <path d="M19 11a1 1 0 10-2 0 5 5 0 01-10 0 1 1 0 10-2 0 7 7 0 006 6.93V21h2v-3.07a7 7 0 006-6.93z" />
              </svg>
            ) : (
              // Mic OFF
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 1v11m0 0a3 3 0 003-3V5a3 3 0 10-6 0v4a3 3 0 003 3zm0 0v4m-4 0h8"
                />
              </svg>
            )}
          </button>

          {/* Hidden File Input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageSelect}
            disabled={disabled}
            className="hidden"
          />

          {/* Send Button */}
          <button
            type="submit"
            disabled={(!inputValue.trim() && !selectedImageFile) || disabled}
            className="text-gray-500 hover:text-gray-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
              />
            </svg>
          </button>
        </div>
      </div>
    </form>
  );
}
