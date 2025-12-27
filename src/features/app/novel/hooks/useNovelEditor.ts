import type { Novel } from "@/types";
import { useState } from "react";

interface UseNovelEditorProps {
  novel: Novel;
  onUpdate: (id: string, updates: Partial<Novel>) => void;
  onDelete: (id: string) => void;
}

interface UseNovelEditorReturn {
  // State
  isEditing: boolean;
  content: string;
  showPreview: boolean;
  showDeleteConfirm: boolean;

  // Actions
  setContent: (content: string) => void;
  startEditing: () => void;
  cancelEditing: () => void;
  togglePreview: () => void;
  handleSave: () => void;
  handlePublish: () => void;
  handleDelete: () => void;
  openDeleteConfirm: () => void;
  closeDeleteConfirm: () => void;
}

/**
 * useNovelEditor - Novel編集状態と操作を管理
 */
export function useNovelEditor({
  novel,
  onUpdate,
  onDelete,
}: UseNovelEditorProps): UseNovelEditorReturn {
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(novel.content || "");
  const [showPreview, setShowPreview] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const startEditing = () => setIsEditing(true);

  const cancelEditing = () => {
    setIsEditing(false);
    setContent(novel.content || "");
  };

  const togglePreview = () => setShowPreview(!showPreview);

  const handleSave = () => {
    onUpdate(novel.id, {
      content,
      updatedAt: Date.now(),
    });
    setIsEditing(false);
  };

  const handlePublish = () => {
    onUpdate(novel.id, {
      isPublished: !novel.isPublished,
      publishedAt: !novel.isPublished ? Date.now() : novel.publishedAt,
      updatedAt: Date.now(),
    });
  };

  const handleDelete = () => {
    onDelete(novel.id);
    setShowDeleteConfirm(false);
  };

  const openDeleteConfirm = () => setShowDeleteConfirm(true);
  const closeDeleteConfirm = () => setShowDeleteConfirm(false);

  return {
    isEditing,
    content,
    showPreview,
    showDeleteConfirm,
    setContent,
    startEditing,
    cancelEditing,
    togglePreview,
    handleSave,
    handlePublish,
    handleDelete,
    openDeleteConfirm,
    closeDeleteConfirm,
  };
}
