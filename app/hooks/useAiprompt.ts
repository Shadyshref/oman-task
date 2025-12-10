"use client";

import { useState } from "react";

const useAiPrompt = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [aiPreview, setAiPreview] = useState("");

  const copyToClipboardAndOpen = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      window.open("https://chat.openai.com/", "_blank");
    } catch (err) {
      alert("لم يتم النسخ، انسخ النص يدوياً");
    }
  };

  return {
    modalVisible,
    setModalVisible,
    aiPreview,
    setAiPreview,
    copyToClipboardAndOpen,
  };
};

export default useAiPrompt;
