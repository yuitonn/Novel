import type { ReactNode } from "react";

interface ModalOverlayProps {
  children: ReactNode;
  onClose?: () => void;
  zIndex?: number;
}

/**
 * ModalOverlay - モーダルの背景オーバーレイ
 * 共通のモーダル背景スタイルを提供
 */
export function ModalOverlay({
  children,
  onClose,
  zIndex = 50,
}: ModalOverlayProps) {
  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
      style={{ zIndex }}
      onClick={(e) => {
        if (e.target === e.currentTarget && onClose) {
          onClose();
        }
      }}
    >
      {children}
    </div>
  );
}

interface ModalContainerProps {
  children: ReactNode;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}

/**
 * ModalContainer - モーダルのコンテナ
 * 共通のモーダル枠スタイルを提供
 * ダークモード色は globals.css の @theme inline で定義
 */
export function ModalContainer({
  children,
  size = "md",
  className = "",
}: ModalContainerProps) {
  const sizeClasses = {
    xs: "max-w-xs",
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-2xl",
  };

  return (
    <div
      className={`w-full ${sizeClasses[size]} max-h-[90vh] overflow-y-auto rounded-3xl border border-white/60 bg-white shadow-2xl backdrop-blur-md dark:border-[#3d3358] dark:bg-[#252035] ${className}`}
    >
      {children}
    </div>
  );
}
