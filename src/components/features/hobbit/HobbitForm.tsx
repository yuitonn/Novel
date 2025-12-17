import React, { useState } from "react";
import { X, Plus, Trash2 } from "lucide-react";
import { QUADRANTS } from "../../../constants/quadrants";
import type { QuadrantType } from "../../../types";

interface HobbitFormProps {
  initialQuadrant: QuadrantType;
  onSubmit: (data: {
    title: string;
    description?: string;
    quadrant: QuadrantType;
    designs?: Array<{ title: string; items: string[] }>;
  }) => void;
  onCancel: () => void;
}

export function HobbitForm({
  initialQuadrant,
  onSubmit,
  onCancel,
}: HobbitFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [quadrant, setQuadrant] = useState<QuadrantType>(initialQuadrant);

  const [designs, setDesigns] = useState<
    Array<{ title: string; items: string[] }>
  >([{ title: "", items: [""] }]);

  const handleAddDesign = () => {
    setDesigns([...designs, { title: "", items: [""] }]);
  };

  const handleRemoveDesign = (index: number) => {
    setDesigns(designs.filter((_, i) => i !== index));
  };

  const handleUpdateDesignTitle = (index: number, value: string) => {
    const newDesigns = [...designs];
    newDesigns[index].title = value;
    setDesigns(newDesigns);
  };

  const handleAddItem = (designIndex: number) => {
    const newDesigns = [...designs];
    newDesigns[designIndex].items.push("");
    setDesigns(newDesigns);
  };

  const handleRemoveItem = (designIndex: number, itemIndex: number) => {
    const newDesigns = [...designs];
    newDesigns[designIndex].items = newDesigns[designIndex].items.filter(
      (_, i) => i !== itemIndex
    );
    setDesigns(newDesigns);
  };

  const handleUpdateItem = (
    designIndex: number,
    itemIndex: number,
    value: string
  ) => {
    const newDesigns = [...designs];
    newDesigns[designIndex].items[itemIndex] = value;
    setDesigns(newDesigns);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      if (quadrant === "action") {
        const validDesigns = designs
          .filter((d) => d.title.trim() && d.items.some((i) => i.trim()))
          .map((d) => ({
            title: d.title.trim(),
            items: d.items.filter((i) => i.trim()),
          }));

        if (validDesigns.length === 0) {
          alert("Action象限にはDesignが必要です。");
          return;
        }

        onSubmit({
          title: title.trim(),
          description: description.trim() || undefined,
          quadrant,
          designs: validDesigns,
        });
      } else {
        onSubmit({
          title: title.trim(),
          description: description.trim() || undefined,
          quadrant,
        });
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/60 bg-white/95 p-10 shadow-2xl backdrop-blur-md">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="tracking-tight text-gray-900">新規Hobbit</h2>
          <button
            onClick={onCancel}
            className="rounded-xl p-2.5 transition-colors hover:bg-gray-100/80"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label
              htmlFor="title"
              className="mb-3 block text-sm tracking-wide text-gray-700"
            >
              タイトル
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-2xl border border-gray-200/50 bg-white px-6 py-4 text-base tracking-wide shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-300/50"
              placeholder="例: A機能を実装する"
              required
            />
          </div>

          <div className="mb-6">
            <label
              htmlFor="description"
              className="mb-3 block text-sm tracking-wide text-gray-700"
            >
              説明（任意）
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="min-h-[100px] w-full rounded-2xl border border-gray-200/50 bg-white px-6 py-4 text-base leading-relaxed tracking-wide shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-300/50"
              placeholder="詳細な説明"
            />
          </div>

          <div className="mb-8">
            <label className="mb-4 block text-sm tracking-wide text-gray-700">
              象限
            </label>
            <div className="grid grid-cols-2 gap-4">
              {Object.values(QUADRANTS).map((q: any) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setQuadrant(q.id)}
                  className={`rounded-2xl border-2 px-6 py-4 transition-all duration-300 ${quadrant === q.id ? "scale-105 shadow-lg ring-2 ring-offset-2" : "shadow-sm hover:scale-[1.02]"} `}
                  style={{
                    backgroundColor: quadrant === q.id ? q.bgColor : "white",
                    borderColor: q.borderColor,
                  }}
                >
                  <span className="text-base tracking-wide">{q.label}</span>
                </button>
              ))}
            </div>
          </div>

          {quadrant === "action" && (
            <div
              className="mb-8 rounded-2xl border-2 p-6 shadow-sm"
              style={{ backgroundColor: "#FCE4EC", borderColor: "#F8BBD0" }}
            >
              <div className="mb-5 flex items-center justify-between">
                <label className="text-sm tracking-wide text-gray-700">
                  Design（必須）
                </label>
                <button
                  type="button"
                  onClick={handleAddDesign}
                  className="flex items-center gap-2.5 rounded-xl border border-pink-200/50 bg-white px-5 py-2.5 text-sm tracking-wide shadow-sm transition-all duration-300 hover:scale-105 hover:shadow-md"
                >
                  <Plus className="h-4 w-4" />
                  <span>タスクを追加</span>
                </button>
              </div>

              <div className="space-y-5">
                {designs.map((design, designIndex) => (
                  <div
                    key={designIndex}
                    className="rounded-2xl border border-pink-200/50 bg-white/90 p-5 shadow-sm backdrop-blur-sm"
                  >
                    <div className="mb-4 flex items-center gap-3">
                      <input
                        type="text"
                        value={design.title}
                        onChange={(e) =>
                          handleUpdateDesignTitle(designIndex, e.target.value)
                        }
                        className="flex-1 rounded-xl border border-gray-200/50 px-5 py-3 text-base tracking-wide shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-pink-300/50"
                        placeholder={`タスク (必要な作業)`}
                        required
                      />
                      {designs.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveDesign(designIndex)}
                          className="rounded-xl p-3 text-red-600 transition-colors hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>

                    <div className="mb-4 space-y-3">
                      {design.items.map((item, itemIndex) => (
                        <div
                          key={itemIndex}
                          className="flex items-center gap-3"
                        >
                          <input
                            type="text"
                            value={item}
                            onChange={(e) =>
                              handleUpdateItem(
                                designIndex,
                                itemIndex,
                                e.target.value
                              )
                            }
                            className="flex-1 rounded-xl border border-gray-200/50 px-5 py-3 text-base tracking-wide shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-pink-300/50"
                            placeholder={`具体的な todo`}
                            required
                          />
                          {design.items.length > 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                handleRemoveItem(designIndex, itemIndex)
                              }
                              className="rounded-xl p-3 text-red-600 transition-colors hover:bg-red-50"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddItem(designIndex)}
                      className="rounded-lg px-3 py-2 text-sm tracking-wide text-pink-600 transition-colors hover:bg-pink-50/50 hover:text-pink-700"
                    >
                      + 具体的な todo を追加
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-4">
            <button
              type="submit"
              className="flex-1 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-400 px-8 py-4 text-base tracking-wide text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              作成
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 rounded-2xl bg-gray-100 px-8 py-4 text-base tracking-wide text-gray-700 shadow-sm transition-all duration-300 hover:scale-105 hover:shadow-md"
            >
              キャンセル
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
