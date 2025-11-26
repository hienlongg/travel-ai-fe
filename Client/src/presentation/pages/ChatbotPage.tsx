export default function ChatbotPage() {
  return (
    <div className="flex h-screen overflow-hidden">
      {/* LEFT SIDEBAR */}
      <div className="w-[280px] bg-white border-r p-4 overflow-y-auto">
        <h2 className="text-lg font-semibold mb-4">
            Sidebar
        </h2>
        {/* Sidebar content */}
      </div>

      {/* MIDDLE CONTENT */}
      <div className="flex-1 bg-gray-50 p-6 overflow-y-auto">
        <h1 className="text-2xl font-bold mb-4">
            Chat Content
        </h1>
        {/* Chat content */}
      </div>

      {/* RIGHT MAP */}
      <div className="w-[40%] min-w-[350px] bg-gray-200 border-l">
        {/* Map placeholder */}
        <div className="w-full h-full flex items-center justify-center text-gray-600">
          Map View
        </div>
      </div>
    </div>
  );
}
