"use client";

import { useEffect, useState } from "react";

export type ToastType = "success" | "error";

export type ToastMessage = {
  id: number;
  message: string;
  type: ToastType;
};

let toastHandlers: ((msg: ToastMessage) => void)[] = [];

export function showToast(message: string, type: ToastType = "success") {
  const id = Date.now();
  toastHandlers.forEach(h => h({ id, message, type }));
}

export default function Toast() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const handler = (msg: ToastMessage) => {
      setToasts(prev => [...prev, msg]);
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== msg.id));
      }, 3000);
    };
    toastHandlers.push(handler);
    return () => { toastHandlers = toastHandlers.filter(h => h !== handler); };
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-100 flex flex-col gap-2">
      {toasts.map(t => (
        <div
          key={t.id}
          className={`flex items-center gap-3 rounded-xl px-4 py-3 shadow-lg text-sm font-medium text-white transition-all animate-fade-in ${
            t.type === "success" ? "bg-violet-700" : "bg-red-600"
          }`}
        >
          <span>{t.type === "success" ? "✓" : "✕"}</span>
          {t.message}
        </div>
      ))}
    </div>
  );
}