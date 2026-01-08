
import React, { useEffect } from 'react';
import { ToastState } from '../../types';

interface ToastProps {
  toast: ToastState;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ toast, onClose }) => {
  useEffect(() => {
    if (toast.visible) {
      const timer = setTimeout(onClose, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast.visible, onClose]);

  if (!toast.visible) return null;

  const bgClass = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-blue-500',
  }[toast.type];

  return (
    <div className={`fixed bottom-6 right-6 ${bgClass} text-white px-6 py-3 rounded-lg shadow-xl flex items-center space-x-3 transition-all duration-300 transform translate-y-0 opacity-100 z-50`}>
      <i className={`fas ${toast.type === 'success' ? 'fa-check-circle' : toast.type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}`}></i>
      <span className="font-medium">{toast.message}</span>
      <button onClick={onClose} className="hover:text-gray-200 focus:outline-none">
        <i className="fas fa-times"></i>
      </button>
    </div>
  );
};

export default Toast;
