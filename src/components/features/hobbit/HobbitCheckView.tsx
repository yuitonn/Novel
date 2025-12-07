import React, { useState } from 'react';
import { CheckCircle2, Circle, Plus, Trash2, Sparkles } from 'lucide-react';
import { NovelLabelModal } from '../novel/NovelLabelModal';
import type { Hobbit, Novel, HobbitCheckItem } from '../../../types';

interface HobbitCheckViewProps {
  hobbitId: string;
  hobbit: Hobbit;
  onUpdateHobbit: (updates: Partial<Hobbit>) => void;
  onCreateNovel: (novel: Novel) => void;
}

export function HobbitCheckView({
  hobbitId,
  hobbit,
  onUpdateHobbit,
  onCreateNovel,
}: HobbitCheckViewProps) {
  const [isNovelModalOpen, setIsNovelModalOpen] = useState(false);
  const [isActionSelectModalOpen, setIsActionSelectModalOpen] = useState(false);
  const [newItemTitle, setNewItemTitle] = useState('');

  const getQuadrantConfig = () => {
    switch (hobbit.quadrant) {
      case 'leave_action':
        return {
          gradient: 'from-yellow-50 to-yellow-100/50',
          border: 'border-yellow-200/50',
          text: 'text-yellow-900',
          subtext: 'text-yellow-700',
          badge: 'text-yellow-700 border-yellow-200',
          button: 'from-yellow-500 to-yellow-400',
          label: 'Leave or Action',
          title: 'Leave or Action（リリース/削除）',
          description: 'リリース作業を進めるか、削除するか選択しましょう',
          completeButton: hobbit.status === 'released' ? '完全完了' : 'リリース完了',
          showNovel: hobbit.status === 'released',
        };
      case 'hold_delete':
        return {
          gradient: 'from-purple-50 to-purple-100/50',
          border: 'border-purple-200/50',
          text: 'text-purple-900',
          subtext: 'text-purple-700',
          badge: 'text-purple-700 border-purple-200',
          button: 'from-purple-500 to-purple-400',
          label: 'Hold or delete',
          title: 'Hold or delete（削除）',
          description: 'タスクを整理しましょう',
          completeButton: '完了する',
          showNovel: false,
        };
      default:
        return null;
    }
  };

  const config = getQuadrantConfig();
  if (!config) return null;

  const checkItems = hobbit.checkItems || [];
  const completedCount = checkItems.filter((item) => item.completed).length;
  const totalCount = checkItems.length;
  const allCompleted = totalCount > 0 && completedCount === totalCount;

  const handleToggleItem = (itemId: string) => {
    const updatedItems = checkItems.map((item) =>
      item.id === itemId ? { ...item, completed: !item.completed } : item
    );
    onUpdateHobbit({ checkItems: updatedItems });
  };

  const handleAddItem = () => {
    if (!newItemTitle.trim()) return;

    const newItem: HobbitCheckItem = {
      id: Date.now().toString(),
      title: newItemTitle.trim(),
      completed: false,
      createdAt: Date.now(),
    };

    onUpdateHobbit({ checkItems: [...checkItems, newItem] });
    setNewItemTitle('');
  };

  const handleDeleteItem = (itemId: string) => {
    onUpdateHobbit({ checkItems: checkItems.filter((item) => item.id !== itemId) });
  };

  const handleComplete = () => {
    if (!allCompleted && totalCount > 0) {
      alert('全てのタスクを完了してください');
      return;
    }

    // Leave or Actionの場合は選択モーダル表示
    if (hobbit.quadrant === 'leave_action') {
      if (hobbit.status === 'active') {
        // 第1段階: リリースか削除か選択
        setIsActionSelectModalOpen(true);
      } else if (hobbit.status === 'released') {
        // 第2段階: 完全完了 → Novel表示
        setIsNovelModalOpen(true);
      }
    } else {
      // Hold or delete → Novel不要で直接完了
      onUpdateHobbit({ status: 'completed' });
    }
  };

  const handleActionSelect = (action: 'release' | 'delete') => {
    setIsActionSelectModalOpen(false);
    if (action === 'release') {
      onUpdateHobbit({ status: 'released' });
    } else {
      // 削除の場合は直接完了
      onUpdateHobbit({ status: 'completed' });
    }
  };

  const handleNovelComplete = (novel: Novel) => {
    onCreateNovel(novel);
    onUpdateHobbit({ status: 'completed' });
  };

  return (
    <div className="max-w-4xl mx-auto p-8">
      <div className="mb-8">
        <div
          className={`bg-gradient-to-r ${config.gradient} backdrop-blur-sm border ${config.border} rounded-3xl p-8 mb-8 shadow-md`}
        >
          <div className="flex items-start justify-between mb-3">
            <h2 className={config.text}>{hobbit.title}</h2>
            <div
              className={`px-4 py-2 rounded-full text-sm tracking-wide shadow-sm bg-white/80 ${config.badge} border`}
            >
              {config.label}
              {hobbit.status === 'released' && ' (リリース済)'}
            </div>
          </div>
          {hobbit.description && (
            <p className={`${config.subtext} leading-relaxed tracking-wide`}>
              {hobbit.description}
            </p>
          )}
        </div>

        <div className="mb-6">
          <h3 className="text-gray-900 mb-1">{config.title}</h3>
          <p className="text-gray-600 tracking-wide">{config.description}</p>
          {totalCount > 0 && (
            <div className="mt-4 flex items-center gap-4 text-sm">
              <span className="text-gray-700">
                進捗: {completedCount} / {totalCount}
              </span>
              <div className="flex-1 max-w-xs bg-gray-200/50 rounded-full h-2.5 overflow-hidden shadow-inner">
                <div
                  className={`h-2.5 rounded-full transition-all duration-500 bg-gradient-to-r ${config.button}`}
                  style={{ width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%` }}
                />
              </div>
              <span className="text-gray-700">
                {totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0}%
              </span>
            </div>
          )}
        </div>
      </div>

      {/* チェックリスト */}
      <div className="bg-white/95 backdrop-blur-sm border-2 border-gray-200/50 rounded-3xl p-8 shadow-md mb-6">
        <h4 className="text-gray-900 mb-6 tracking-wide">タスク</h4>

        <div className="space-y-3 mb-6">
          {checkItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3 p-4 rounded-2xl hover:bg-gray-100/60 transition-all duration-300 shadow-sm"
            >
              <button
                onClick={() => handleToggleItem(item.id)}
                className="flex items-center gap-3 flex-1"
              >
                {item.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                ) : (
                  <Circle className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
                <span
                  className={`tracking-wide ${item.completed ? 'text-gray-500 line-through' : 'text-gray-900'}`}
                >
                  {item.title}
                </span>
              </button>
              <button
                onClick={() => handleDeleteItem(item.id)}
                className="p-2 rounded-xl hover:bg-red-100/80 text-red-600 transition-all duration-300"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}

          {checkItems.length === 0 && (
            <div className="text-center py-10 text-gray-500 tracking-wide">
              タスクを追加してください
            </div>
          )}
        </div>

        {/* 新規追加フォーム */}
        <div className="flex gap-3">
          <input
            type="text"
            value={newItemTitle}
            onChange={(e) => setNewItemTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddItem();
              }
            }}
            placeholder="新しいタスクを入力..."
            className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 tracking-wide"
          />
          <button
            onClick={handleAddItem}
            disabled={!newItemTitle.trim()}
            className={`px-5 py-3 rounded-xl transition-all duration-300 flex items-center gap-2 ${
              newItemTitle.trim()
                ? `bg-gradient-to-r ${config.button} text-white hover:shadow-lg hover:scale-105`
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            <Plus className="w-5 h-5" />
            <span className="tracking-wide">追加</span>
          </button>
        </div>
      </div>

      {/* 完了ボタン */}
      {(allCompleted || (totalCount === 0 && hobbit.status === 'released')) && (
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200/50 rounded-3xl p-8 text-center shadow-md">
          <div className="flex items-center justify-center gap-3 text-green-700 mb-4">
            <Sparkles className="w-7 h-7" />
            <h3>
              {totalCount === 0
                ? 'タスクを追加するか、完了してください'
                : 'すべてのタスクが完了しました!'}
            </h3>
          </div>
          <p className="text-green-600 tracking-wide mb-6">
            {hobbit.status === 'released'
              ? '素晴らしい！完全完了して振り返りを記録しましょう。'
              : totalCount === 0
                ? 'タスクがなくても完了できます。'
                : '素晴らしい！完了して次のステップに進みましょう。'}
          </p>
          <button
            onClick={handleComplete}
            className={`px-8 py-4 bg-gradient-to-r ${config.button} text-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 tracking-wide`}
          >
            {config.completeButton}
          </button>
        </div>
      )}

      {isNovelModalOpen && (
        <NovelLabelModal
          designId={hobbitId}
          hobbitId={hobbitId}
          onCreateNovel={handleNovelComplete}
          onClose={() => {
            onUpdateHobbit({ status: 'completed' });
            setIsNovelModalOpen(false);
          }}
        />
      )}

      {isActionSelectModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl">
            <h3 className="text-gray-900 mb-4 text-center">このタスクをどうしますか？</h3>
            <p className="text-gray-600 mb-8 text-center">
              リリースするか、削除するか選択してください
            </p>

            <div className="space-y-4">
              <button
                onClick={() => handleActionSelect('release')}
                className="w-full px-6 py-4 bg-gradient-to-r from-blue-500 to-blue-400 text-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                リリース完了
              </button>

              <button
                onClick={() => handleActionSelect('delete')}
                className="w-full px-6 py-4 bg-gradient-to-r from-red-500 to-red-400 text-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                削除する
              </button>

              <button
                onClick={() => setIsActionSelectModalOpen(false)}
                className="w-full px-6 py-4 bg-gray-200 text-gray-700 rounded-2xl hover:bg-gray-300 transition-all duration-300"
              >
                キャンセル
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
