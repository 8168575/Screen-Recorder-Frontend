import { create } from 'zustand';

export const useToastStore = create((set) => ({
  toasts: [],
  push(message, type = 'info') {
    const id = crypto.randomUUID();
    set((state) => ({ toasts: [...state.toasts, { id, message, type }] }));
    window.setTimeout(() => {
      set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== id) }));
    }, 4200);
  },
  remove(id) {
    set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== id) }));
  }
}));

