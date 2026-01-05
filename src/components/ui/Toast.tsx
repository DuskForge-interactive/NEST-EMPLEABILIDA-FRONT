import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import clsx from "clsx";

export type ToastType = "success" | "error" | "info";

interface ToastOptions {
  title: string;
  description?: string;
  type?: ToastType;
  duration?: number;
}

interface ToastModel extends Required<ToastOptions> {
  id: string;
}

interface ToastContextValue {
  showToast: (options: ToastOptions) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

const defaultOptions: Required<Omit<ToastOptions, "title">> = {
  description: "",
  type: "info",
  duration: 5000
};

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const [toasts, setToasts] = useState<ToastModel[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    (options: ToastOptions) => {
      const id = crypto.randomUUID();
      const toast: ToastModel = {
        id,
        title: options.title,
        description: options.description || defaultOptions.description,
        type: options.type || defaultOptions.type,
        duration: options.duration || defaultOptions.duration
      };
      setToasts((prev) => [...prev, toast]);
      setTimeout(() => removeToast(id), toast.duration);
    },
    [removeToast]
  );

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      {createPortal(
        <div className="fixed right-4 top-4 z-50 flex max-w-sm flex-col gap-3">
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className={clsx(
                "rounded-2xl border px-4 py-3 shadow-2xl",
                toast.type === "success" && "border-green-500/40 bg-green-500/10 text-green-100",
                toast.type === "error" && "border-red-500/40 bg-red-500/10 text-red-100",
                toast.type === "info" && "border-brand-500/40 bg-brand-500/10 text-brand-100"
              )}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold">{toast.title}</p>
                  {toast.description && <p className="text-xs text-white/70">{toast.description}</p>}
                </div>
                <button className="text-xs text-white/60 hover:text-white" onClick={() => removeToast(toast.id)}>
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>,
        document.body
      )}
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast debe usarse dentro de ToastProvider");
  }
  return context;
};
