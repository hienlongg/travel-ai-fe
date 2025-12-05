import { useState, useRef } from "react";

interface InputBarProps {
  onSendMessage: (message: string, imageUrl?: string) => void;
  disabled?: boolean;
}

export function InputBar({ onSendMessage, disabled = false }: InputBarProps) {
  const [inputValue, setInputValue] = useState("");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if ((inputValue.trim() || imageUrl) && !disabled && !isUploadingImage) {
      onSendMessage(inputValue, imageUrl || undefined);
      setInputValue("");
      setSelectedImage(null);
      setImageUrl(null);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleImageSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Show preview
      const reader = new FileReader();
      reader.onload = (event) => {
        setSelectedImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);

      // Upload image to server
      setIsUploadingImage(true);
      try {
        const formData = new FormData();
        formData.append("file", file);

        const response = await fetch("/api/upload/image", {
          method: "POST",
          credentials: "include",
          body: formData,
        });

        if (!response.ok) {
          throw new Error("Image upload failed");
        }

        const data = await response.json();
        setImageUrl(data.url);
      } catch (error) {
        console.error("Image upload error:", error);
        alert("Failed to upload image. Please try again.");
        setSelectedImage(null);
      } finally {
        setIsUploadingImage(false);
      }
    }
  };

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const removeImage = () => {
    setSelectedImage(null);
    setImageUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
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
            disabled={isUploadingImage}
            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600 transition-colors disabled:opacity-50"
          >
            {isUploadingImage ? "⏳" : "×"}
          </button>
        </div>
      )}

      <div className="flex items-center gap-3 px-4 py-3 bg-white border-2 border-black rounded-full">
        {/* Plus Icon */}
        <button
          type="button"
          className="flex-shrink-0 text-gray-600 hover:text-gray-900 transition-colors"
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
          disabled={isUploadingImage}
          className="flex-1 bg-transparent focus:outline-none text-gray-900 placeholder:text-gray-400 disabled:opacity-50"
        />

        {/* Right Icons */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Image Upload Button */}
          <button
            type="button"
            onClick={handleImageClick}
            disabled={isUploadingImage}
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

          {/* Hidden File Input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageSelect}
            disabled={isUploadingImage}
            className="hidden"
          />

          {/* Send Button */}
          <button
            type="submit"
            disabled={(!inputValue.trim() && !imageUrl) || disabled || isUploadingImage}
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
