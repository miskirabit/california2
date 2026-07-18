interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div className="fixed left-1/2 bottom-[22px] -translate-x-1/2 bg-[#222] text-[#ddd] px-[18px] py-2 rounded-full text-sm z-[9999] shadow-[0_8px_24px_rgba(0,0,0,0.4)] pointer-events-none toast-enter">
      {message}
    </div>
  );
}
