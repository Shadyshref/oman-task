"use client";
import { X, Copy } from "lucide-react";

interface AiModalProps {
  visible: boolean;
  content: string;
  onChange: (val: string) => void;
  onClose: () => void;
  onCopyAndOpen: () => void;
}

const AiModal = ({
  visible,
  content,
  onChange,
  onClose,
  onCopyAndOpen,
}: AiModalProps) => {
  if (!visible) return null;

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-black via-transparent to-transparent bg-opacity-5 flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-2xl p-6 max-w-2xl w-full shadow-2xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-2xl font-bold text-gray-800">معاينة الذكاء الاصطناعي</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800 transition">
            <X size={24} />
          </button>
        </div>

        <textarea
          value={content}
          onChange={(e) => onChange(e.target.value)}
          rows={10}
          className="w-full p-4 border border-gray-300 rounded-lg mb-4 font-mono text-sm"
        />

        <div className="flex gap-4">
          <button
            onClick={onCopyAndOpen}
            className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            <Copy size={20} />
            نسخ وفتح ChatGPT
          </button>
          <button
            onClick={onClose}
            className="flex-1 flex items-center justify-center gap-2 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition"
          >
            <X size={20} />
            إغلاق
          </button>
        </div>
      </div>
    </div>
  );
};

export default AiModal;












