export default function Box() {
  return (
    <div className="flex flex-col items-center bg-white p-6 rounded-2xl shadow-lg border border-gray-200 max-w-sm w-full mx-auto my-4">
      {/* ใส่ / นำหน้าชื่อไฟล์รูปได้เลยโดยไม่ต้อง import */}
      <img
        src="/Rufflet.jpg"
        alt="Rufflet"
        className="w-48 h-48 object-cover rounded-xl mb-4 shadow-sm"
      />

      <h2 className="text-2xl font-bold text-gray-800 mb-3 tracking-wide">
        RUFFLET
      </h2>

      <input
        type="text"
        placeholder="พิมพ์ชื่อหรือ ID โปเกมอน..."
        className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
      />

      <div className="flex flex-wrap gap-2 justify-center w-full">
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-3 py-2 rounded-lg text-sm transition shadow-sm active:scale-95">
          Find Pokemon 🔍
        </button>
        <button className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-3 py-2 rounded-lg text-sm transition shadow-sm active:scale-95">
          Random Pokemon 🎲
        </button>
        <button className="bg-gray-500 hover:bg-gray-600 text-white font-medium px-3 py-2 rounded-lg text-sm transition shadow-sm active:scale-95">
          Reset
        </button>
      </div>
    </div>
  );
}