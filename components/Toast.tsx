import React, { useEffect } from 'react';
import { Icons } from './Icons';

interface ToastProps {
  message: string;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50 animate-fade-in-up">
      <div className="bg-aura-obsidian/90 backdrop-blur-md border border-aura-border px-6 py-3 rounded-full shadow-2xl flex items-center gap-3">
        <Icons.Info className="w-4 h-4 text-aura-accent" />
        <span className="text-sm font-medium text-white tracking-wide">{message}</span>
      </div>
    </div>
  );
};