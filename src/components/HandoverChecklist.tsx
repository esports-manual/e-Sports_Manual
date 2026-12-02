import React, { useEffect, useState } from 'react';
import {
  CheckSquare,
  Square,
  RotateCcw,
  FileText,
  Plus,
  Pencil,
  Trash2,
  Check,
  X,
} from 'lucide-react';
import { ChecklistItem, HANDOVER_CHECKLIST } from '../data/manualData';

const ITEMS_KEY = 'hs_esports_handover_items_v1';
const CHECKLIST_KEY = 'hs_esports_handover_checks_v1';
const NOTES_KEY = 'hs_esports_handover_notes_v1';

const DEFAULT_MEMO =
  '【学校・部の固有情報 引き継ぎメモ欄】\n・部室PCの設定・管理情報の保管場所：\n・公式Discordサーバー管理者アカウント保有者：\n・大会エントリー窓口メールアドレス・書類保管場所：';

export const HandoverChecklist: React.FC = () => {
  const [items, setItems] = useState<ChecklistItem[]>(() => {
    try {
      const saved = localStorage.getItem(ITEMS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return HANDOVER_CHECKLIST;
  });

  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [handoverNotes, setHandoverNotes] = useState<string>(() => {
    try {
      return localStorage.getItem(NOTES_KEY) ?? DEFAULT_MEMO;
    } catch {
      return DEFAULT_MEMO;
    }
  });

  const [isAdding, setIsAdding] = useState(false);
  const [newCategory, setNewCategory] = useState('PC・機材メンテナンス');
  const [customCategory, setCustomCategory] = useState('');
  const [newLabel, setNewLabel] = useState('');
  const [newOwner, setNewOwner] = useState('');
  const [newDetail, setNewDetail] = useState('');

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Omit<ChecklistItem, 'id'>>({
    category: '',
    label: '',
    owner: '',
    detail: '',
  });

  useEffect(() => {
    try {
      localStorage.setItem(ITEMS_KEY, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_KEY, JSON.stringify(checkedIds));
    } catch {
      // ignore
    }
  }, [checkedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(NOTES_KEY, handoverNotes);
    } catch {
      // ignore
    }
  }, [handoverNotes]);

  const toggleItem = (id: string) => {
    if (editingId === id) return;
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetChecks = () => {
    setCheckedIds({});
  };

  const resetTemplate = () => {
    setItems(HANDOVER_CHECKLIST);
    setCheckedIds({});
    setEditingId(null);
    setIsAdding(false);
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedLabel = newLabel.trim();
    if (!trimmedLabel) return;
    const resolvedCategory =
      newCategory === '__custom__' ? customCategory.trim() || '学校独自の確認項目' : newCategory;

    const created: ChecklistItem = {
      id: `custom-${Date.now()}`,
      category: resolvedCategory,
      label: trimmedLabel,
      owner: newOwner.trim() || '部長・顧問',
      detail: newDetail.trim() || '自校の運用ルールに合わせて確認してください。',
    };

    setItems((prev) => [...prev, created]);
    setNewLabel('');
    setNewOwner('');
    setNewDetail('');
    setCustomCategory('');
    setIsAdding(false);
  };

  const startEdit = (item: ChecklistItem) => {
    setEditingId(item.id);
    setEditForm({
      category: item.category,
      label: item.label,
      owner: item.owner,
      detail: item.detail,
    });
  };

  const saveEdit = (id: string) => {
    if (!editForm.label.trim()) return;
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              category: editForm.category.trim() || item.category,
              label: editForm.label.trim(),
              owner: editForm.owner.trim() || '未設定',
              detail: editForm.detail.trim(),
            }
          : item
      )
    );
    setEditingId(null);
  };

  const deleteItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    setCheckedIds((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    if (editingId === id) setEditingId(null);
  };

  const completedCount = items.filter((item) => checkedIds[item.id]).length;
  const totalCount = items.length;
  const progressPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const categories = Array.from(new Set(items.map((item) => item.category)));

  return (
    <div className="mt-6 space-y-6">
      {/* Progress Summary Bar & Customization Actions */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-slate-600">
              引き継ぎ・定例点検の完了状況（項目の追加・編集・削除が可能）
            </p>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl font-bold font-mono-tabular text-slate-900">
                {completedCount} / {totalCount}
              </span>
              <span className="text-sm font-medium text-emerald-700 font-mono-tabular">
                （達成率 {progressPct}%）
              </span>
            </div>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setIsAdding((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-cyan-600 text-white hover:bg-cyan-500 transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              項目を追加する
            </button>
            <button
              type="button"
              onClick={resetChecks}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              チェック解除
            </button>
            <button
              type="button"
              onClick={resetTemplate}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-600 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              標準項目に戻す
            </button>
          </div>
        </div>

        <div
          className="mt-3 h-2.5 w-full rounded-full bg-slate-200 overflow-hidden"
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="h-full bg-emerald-600 transition-all duration-300" style={{ width: `${progressPct}%` }} />
        </div>
      </div>

      {/* Add New Item Form */}
      {isAdding && (
        <form
          onSubmit={handleAddItem}
          className="no-print rounded-xl border border-cyan-300 bg-cyan-50/40 p-4 sm:p-5 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-slate-900">新しい引き継ぎ項目を追加</h4>
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="text-slate-500 hover:text-slate-800 p-1"
              aria-label="追加フォームを閉じる"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="new-check-category" className="block text-xs font-medium text-slate-700 mb-1">
                カテゴリ
              </label>
              <select
                id="new-check-category"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-cyan-600 focus:outline-none"
              >
                {Array.from(new Set([...categories, '学校独自の確認項目'])).map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
                <option value="__custom__">＋ 新しいカテゴリ名を入力</option>
              </select>
            </div>

            <div>
              <label htmlFor="new-check-owner" className="block text-xs font-medium text-slate-700 mb-1">
                担当（例：顧問教員・部長）
              </label>
              <input
                id="new-check-owner"
                type="text"
                value={newOwner}
                onChange={(e) => setNewOwner(e.target.value)}
                placeholder="例：部長・副部長"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-cyan-600 focus:outline-none"
              />
            </div>
          </div>

          {newCategory === '__custom__' && (
            <div>
              <label htmlFor="new-check-custom-cat" className="block text-xs font-medium text-slate-700 mb-1">
                新しいカテゴリ名
              </label>
              <input
                id="new-check-custom-cat"
                type="text"
                value={customCategory}
                onChange={(e) => setCustomCategory(e.target.value)}
                placeholder="例：文化祭・イベント運営"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-cyan-600 focus:outline-none"
              />
            </div>
          )}

          <div>
            <label htmlFor="new-check-label" className="block text-xs font-medium text-slate-700 mb-1">
              確認項目名（必須）
            </label>
            <input
              id="new-check-label"
              type="text"
              required
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
                placeholder="例：活動教室の鍵の返却ルールと施錠担当の確認"
                className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 focus:border-cyan-600 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="new-check-detail" className="block text-xs font-medium text-slate-700 mb-1">
                補足説明・手順メモ
              </label>
              <textarea
                id="new-check-detail"
                rows={2}
                value={newDetail}
                onChange={(e) => setNewDetail(e.target.value)}
                placeholder="具体的な引き継ぎ手順や確認場所を記入してください"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 focus:border-cyan-600 focus:outline-none"
              />
            </div>

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
            >
              キャンセル
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800"
            >
              リストに追加
            </button>
          </div>
        </form>
      )}

      {/* Category Groups */}
      {items.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-600">
          チェック項目がありません。「項目を追加する」または「標準項目に戻す」から項目を設定してください。
        </div>
      ) : (
        <div className="space-y-6">
          {categories.map((category) => {
            const groupItems = items.filter((i) => i.category === category);
            return (
              <div key={category} className="rounded-xl border border-slate-200 bg-white overflow-hidden print-avoid-break">
                <div className="border-b border-slate-200 bg-slate-50/80 px-4 py-3 sm:px-5 flex items-center justify-between">
                  <h4 className="text-sm font-bold text-slate-900">{category}</h4>
                  <span className="text-xs font-mono-tabular text-slate-500">
                    {groupItems.filter((i) => checkedIds[i.id]).length} / {groupItems.length} 完了
                  </span>
                </div>
                <ul className="divide-y divide-slate-100">
                  {groupItems.map((item) => {
                    const isChecked = !!checkedIds[item.id];
                    const isEditing = editingId === item.id;

                    if (isEditing) {
                      return (
                        <li key={item.id} className="p-4 sm:p-5 bg-cyan-50/30 space-y-3">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs font-medium text-slate-700 mb-1">カテゴリ</label>
                              <input
                                type="text"
                                value={editForm.category}
                                onChange={(e) => setEditForm((f) => ({ ...f, category: e.target.value }))}
                                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-slate-700 mb-1">担当</label>
                              <input
                                type="text"
                                value={editForm.owner}
                                onChange={(e) => setEditForm((f) => ({ ...f, owner: e.target.value }))}
                                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-slate-700 mb-1">確認項目</label>
                            <input
                              type="text"
                              value={editForm.label}
                              onChange={(e) => setEditForm((f) => ({ ...f, label: e.target.value }))}
                              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-slate-700 mb-1">補足説明</label>
                            <textarea
                              rows={2}
                              value={editForm.detail}
                              onChange={(e) => setEditForm((f) => ({ ...f, detail: e.target.value }))}
                              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900"
                            />
                          </div>
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => setEditingId(null)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
                            >
                              <X className="w-3.5 h-3.5" aria-hidden="true" />
                              取消
                            </button>
                            <button
                              type="button"
                              onClick={() => saveEdit(item.id)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-500"
                            >
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              保存
                            </button>
                          </div>
                        </li>
                      );
                    }

                    return (
                      <li
                        key={item.id}
                        className={`flex items-start gap-2 px-4 py-3.5 sm:px-5 transition-colors ${
                          isChecked ? 'bg-emerald-50/40' : 'hover:bg-slate-50'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleItem(item.id)}
                          className="flex-1 min-w-0 text-left flex items-start gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600 rounded"
                        >
                          <span className="mt-0.5 shrink-0 text-slate-400">
                            {isChecked ? (
                              <CheckSquare className="w-5 h-5 text-emerald-600" aria-hidden="true" />
                            ) : (
                              <Square className="w-5 h-5 text-slate-400" aria-hidden="true" />
                            )}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                              <span
                                className={`text-sm font-semibold ${
                                  isChecked ? 'line-through text-slate-500' : 'text-slate-900'
                                }`}
                              >
                                {item.label}
                              </span>
                              <span className="text-xs text-slate-500">担当：{item.owner}</span>
                            </div>
                            {item.detail && (
                              <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                            )}
                          </div>
                        </button>

                        <div className="no-print flex items-center gap-1 shrink-0 ml-2">
                          <button
                            type="button"
                            onClick={() => startEdit(item)}
                            aria-label={`「${item.label}」を編集`}
                            className="p-2 rounded-lg text-slate-400 hover:text-cyan-700 hover:bg-cyan-50 transition-colors"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteItem(item.id)}
                            aria-label={`「${item.label}」を削除`}
                            className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      )}

      {/* Advisor & Captain Handover Memo */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 print-avoid-break">
        <div className="flex items-center gap-2 mb-2">
          <FileText className="w-4 h-4 text-cyan-700" aria-hidden="true" />
          <label htmlFor="handover-memo" className="text-sm font-bold text-slate-900">
            顧問・部長 引き継ぎメモ（保管場所・連絡窓口の記録）
          </label>
        </div>
        <p className="text-xs text-slate-600 mb-3">
          顧問の先生の異動や世代交代時に必要な自校固有の情報（書類の保管場所・PC設定・連絡窓口など）を自由に記録し、印刷して職員室や部室ファイルに保管できます。
        </p>
        <textarea
          id="handover-memo"
          rows={5}
          value={handoverNotes}
          onChange={(e) => setHandoverNotes(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-slate-50/50 p-3 text-base sm:text-sm text-slate-800 leading-relaxed focus:border-cyan-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-600/20"
        />
      </div>
    </div>
  );
};
