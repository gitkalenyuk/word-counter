
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { ClipboardIcon } from './icons/ClipboardIcon';
import { CopyIcon } from './icons/CopyIcon';
import { TrashIcon } from './icons/TrashIcon';
import { UploadIcon } from './icons/UploadIcon';

const StatCard: React.FC<{ label: string; value: number }> = ({ label, value }) => (
  <div className="flex flex-col items-center p-4 bg-white/50 dark:bg-black/20 rounded-lg">
    <span className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">{value}</span>
    <span className="text-sm font-medium text-gray-600 dark:text-gray-300">{label}</span>
  </div>
);

export const WordCounter: React.FC = () => {
  const [text, setText] = useState<string>('');
  const [notification, setNotification] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 2000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const showNotification = (message: string) => {
    setNotification(message);
  };

  const { wordCount, charCount } = useMemo(() => {
    const trimmedText = text.trim();
    if (!trimmedText) {
      return { wordCount: 0, charCount: 0 };
    }
    
    // This logic filters out standalone punctuation like '–' to match the user's example count of 36.
    // It counts any string with at least one letter as a word.
    const words = trimmedText.split(/\s+/).filter(word => /\p{L}/u.test(word));
    
    return {
      wordCount: words.length,
      charCount: text.length,
    };
  }, [text]);

  const handlePaste = async () => {
    try {
      const clipboardText = await navigator.clipboard.readText();
      setText(clipboardText);
      showNotification('Текст вставлено!');
    } catch (err) {
      console.error('Failed to paste text: ', err);
      showNotification('Не вдалося вставити текст.');
    }
  };

  const handleCopy = async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      showNotification('Текст скопійовано!');
    } catch (err) {
      console.error('Failed to copy text: ', err);
      showNotification('Не вдалося скопіювати.');
    }
  };

  const handleClear = () => {
    setText('');
    showNotification('Поле очищено.');
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const fileText = e.target?.result as string;
        setText(fileText);
        showNotification(`Файл '${file.name}' завантажено.`);
      };
      reader.onerror = () => {
        showNotification('Помилка читання файлу.');
      }
      reader.readAsText(file);
    }
    // Reset file input value to allow uploading the same file again
    event.target.value = '';
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="relative bg-white dark:bg-gray-800 shadow-2xl rounded-xl p-6 md:p-8 transition-colors duration-300">
      {notification && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-green-500 text-white px-4 py-2 rounded-full text-sm shadow-lg animate-bounce">
          {notification}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 mb-6">
        <StatCard label="Слів" value={wordCount} />
        <StatCard label="Символів" value={charCount} />
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Введіть або вставте ваш текст тут..."
        className="w-full h-64 p-4 border-2 border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 rounded-lg resize-y focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:border-indigo-500 transition-all"
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
        <ActionButton icon={<ClipboardIcon />} onClick={handlePaste}>Вставити</ActionButton>
        <ActionButton icon={<CopyIcon />} onClick={handleCopy}>Скопіювати</ActionButton>
        <ActionButton icon={<TrashIcon />} onClick={handleClear}>Очистити</ActionButton>
        <ActionButton icon={<UploadIcon />} onClick={handleUploadClick}>Завантажити</ActionButton>
      </div>
      
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept=".txt,.md,.doc,.docx"
      />
    </div>
  );
};

interface ActionButtonProps {
    children: React.ReactNode;
    onClick: () => void;
    icon: React.ReactElement;
}

const ActionButton: React.FC<ActionButtonProps> = ({ children, onClick, icon }) => (
    <button
        onClick={onClick}
        className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-gray-800 transition-all duration-200 transform hover:scale-105"
    >
        {icon}
        <span>{children}</span>
    </button>
);
