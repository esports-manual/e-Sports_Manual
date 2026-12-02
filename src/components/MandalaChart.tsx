import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Copy,
  Check,
  RotateCcw,
  Download,
  Upload,
  Printer,
  Users,
  Edit3,
  CheckSquare,
  Square,
  Trash2,
  X,
  FileJson,
  PlusCircle,
  AlertCircle,
  Cloud,
  CloudUpload,
  RefreshCw,
  Lock,
  KeyRound,
  Eye,
  EyeOff,
  Settings2,
  Filter,
  ShieldCheck,
} from 'lucide-react';
import {
  MANDALA_PRESETS,
  MANDALA_SAMPLE_SHEETS,
  MandalaSheet,
} from '../data/manualData';
import {
  CLOUD_EDITKEY_STORAGE_KEY,
  CLOUD_PASSCODE_STORAGE_KEY,
  CLOUD_URL_STORAGE_KEY,
  DEFAULT_GAS_WEB_APP_URL,
  extractGradeCategory,
  GAS_CODE_GS,
  GAS_SETUP_STEPS,
} from '../data/gasConfig';

const STORAGE_KEY = 'hs_esports_mandala_v2';
const LEGACY_STORAGE_KEY = 'hs_esports_mandala_v1';
const ROSTER_STORAGE_KEY = 'hs_esports_mandala_roster_v1';

// 3x3 grid mapping: index 4 is centerGoal; surrounding indices map to pillars[0..7]
const GRID_TO_PILLAR_INDEX: Record<number, number> = {
  0: 0,
  1: 1,
  2: 2,
  3: 3,
  5: 4,
  6: 5,
  7: 6,
  8: 7,
};

const createInitialSheet = (presetIndex = 0): MandalaSheet => {
  const preset = MANDALA_PRESETS[presetIndex] || MANDALA_PRESETS[0];
  return {
    id: `my-sheet-${Date.now()}`,
    authorName: '',
    mainTitle: '',
    deadline: '',
    centerGoal: preset.centerGoal,
    pillars: [...preset.pillars],
    completedPillars: Array(8).fill(false),
    actions: JSON.parse(JSON.stringify(preset.actions)),
    updatedAt: new Date().toISOString().slice(0, 10),
  };
};

const normalizeSheet = (raw: Partial<MandalaSheet>, fallbackId?: string): MandalaSheet => {
  const pillars = Array.from({ length: 8 }, (_, idx) =>
    typeof raw.pillars?.[idx] === 'string' ? raw.pillars[idx] : `要素 ${idx + 1}`
  );
  const completedPillars = Array.from({ length: 8 }, (_, idx) =>
    Boolean(raw.completedPillars?.[idx])
  );
  const actions: Record<number, string[]> = {};
  for (let i = 0; i < 8; i++) {
    const arr = raw.actions?.[i];
    actions[i] = Array.isArray(arr)
      ? [String(arr[0] ?? ''), String(arr[1] ?? ''), String(arr[2] ?? '')]
      : ['', '', ''];
  }
  return {
    id:
      typeof raw.id === 'string' && raw.id
        ? raw.id
        : fallbackId || `sheet-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    authorName: typeof raw.authorName === 'string' ? raw.authorName : '',
    mainTitle: typeof raw.mainTitle === 'string' ? raw.mainTitle : '',
    deadline: typeof raw.deadline === 'string' ? raw.deadline : '',
    centerGoal: typeof raw.centerGoal === 'string' ? raw.centerGoal : '自分の大目標',
    pillars,
    completedPillars,
    actions,
    isSample: Boolean(raw.isSample),
    isCloud: Boolean(raw.isCloud),
    updatedAt:
      typeof raw.updatedAt === 'string' ? raw.updatedAt : new Date().toISOString().slice(0, 10),
  };
};

const getAchievementStats = (completedPillars: boolean[]) => {
  const completed = completedPillars.filter(Boolean).length;
  const total = 8;
  const percent = Number(((completed / total) * 100).toFixed(1));
  return { completed, total, percent };
};

const sanitizeFilename = (name: string) =>
  (name.trim() || '未設定').replace(/[\\/:*?"<>|\s]+/g, '_');

const downloadSheetAsJson = (sheet: MandalaSheet) => {
  const payload: MandalaSheet = {
    ...sheet,
    isSample: false,
    isCloud: false,
    updatedAt: new Date().toISOString().slice(0, 10),
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `目標シート_${sanitizeFilename(sheet.authorName)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

const isValidGasUrl = (url: string) => {
  const trimmed = url.trim();
  return /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec/.test(trimmed) ||
    /^https:\/\/script\.googleusercontent\.com\//.test(trimmed) ||
    /^https:\/\//.test(trimmed);
};

export const MandalaChart: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'editor' | 'board'>('editor');

  const [data, setData] = useState<MandalaSheet>(() => {
    try {
      const savedV2 = localStorage.getItem(STORAGE_KEY);
      if (savedV2) {
        return normalizeSheet(JSON.parse(savedV2));
      }
      const savedLegacy = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (savedLegacy) {
        return normalizeSheet(JSON.parse(savedLegacy));
      }
    } catch {
      // ignore storage errors
    }
    return createInitialSheet(0);
  });

  const [rosterSheets, setRosterSheets] = useState<MandalaSheet[]>(() => {
    try {
      const saved = localStorage.getItem(ROSTER_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.map((item) => normalizeSheet(item));
        }
      }
    } catch {
      // ignore storage errors
    }
    return MANDALA_SAMPLE_SHEETS.map((s) => normalizeSheet(s, s.id));
  });

  // Cloud Sync States
  const [customGasUrl, setCustomGasUrl] = useState<string>(() => {
    try {
      return localStorage.getItem(CLOUD_URL_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const activeGasUrl = (DEFAULT_GAS_WEB_APP_URL || customGasUrl).trim();

  const [clubPasscode, setClubPasscode] = useState<string>(() => {
    try {
      return localStorage.getItem(CLOUD_PASSCODE_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [savedPasscodeFlag, setSavedPasscodeFlag] = useState<boolean>(() => {
    try {
      return Boolean(localStorage.getItem(CLOUD_PASSCODE_STORAGE_KEY));
    } catch {
      return false;
    }
  });
  const [editKey, setEditKey] = useState<string>(() => {
    try {
      return localStorage.getItem(CLOUD_EDITKEY_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [showPasscode, setShowPasscode] = useState(false);
  const [showEditKey, setShowEditKey] = useState(false);
  const [isSyncingSave, setIsSyncingSave] = useState(false);
  const [isSyncingLoad, setIsSyncingLoad] = useState(false);
  const [lastCloudSyncAt, setLastCloudSyncAt] = useState<string>('');
  const [cloudGuideOpen, setCloudGuideOpen] = useState(false);
  const [gasUrlDraft, setGasUrlDraft] = useState(customGasUrl);
  const [copiedGasCode, setCopiedGasCode] = useState(false);

  // Team Board Filters
  const [gradeFilter, setGradeFilter] = useState<'all' | '1年' | '2年' | '3年' | 'その他'>('all');
  const [titleFilter, setTitleFilter] = useState<string>('all');

  const [selectedPillar, setSelectedPillar] = useState<number>(0);
  const [copied, setCopied] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Modal state for team board detail view
  const [modalSheetId, setModalSheetId] = useState<string | null>(null);
  const [modalSelectedPillar, setModalSelectedPillar] = useState<number>(0);

  // Poster print state
  const [posterSheet, setPosterSheet] = useState<MandalaSheet | null>(null);

  const singleImportRef = useRef<HTMLInputElement>(null);
  const batchImportRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore
    }
  }, [data]);

  useEffect(() => {
    try {
      localStorage.setItem(ROSTER_STORAGE_KEY, JSON.stringify(rosterSheets));
    } catch {
      // ignore
    }
  }, [rosterSheets]);

  useEffect(() => {
    try {
      localStorage.setItem(CLOUD_EDITKEY_STORAGE_KEY, editKey);
    } catch {
      // ignore
    }
  }, [editKey]);

  const showToast = useCallback((type: 'success' | 'error', text: string) => {
    setStatusMessage({ type, text });
    setTimeout(() => {
      setStatusMessage((prev) => (prev?.text === text ? null : prev));
    }, 5000);
  }, []);

  const persistPasscode = useCallback((code: string) => {
    try {
      if (code.trim()) {
        localStorage.setItem(CLOUD_PASSCODE_STORAGE_KEY, code.trim());
        setSavedPasscodeFlag(true);
      } else {
        localStorage.removeItem(CLOUD_PASSCODE_STORAGE_KEY);
        setSavedPasscodeFlag(false);
      }
    } catch {
      // ignore
    }
  }, []);

  // Cloud Save (POST to GAS)
  const handleCloudSave = async () => {
    if (!activeGasUrl || !isValidGasUrl(activeGasUrl)) {
      showToast('error', 'GASのウェブアプリURLが未設定です。「GAS連携設定・コード.gs」からURLを設定してください。');
      return;
    }
    const trimmedPass = clubPasscode.trim();
    if (!trimmedPass) {
      showToast('error', '「部内共通パスコード」を入力してください。');
      return;
    }
    const trimmedAuthor = data.authorName.trim();
    if (!trimmedAuthor) {
      showToast('error', '「学年＋活動名（例：1年_ハル）」を入力してください。本名は使わないでください。');
      return;
    }
    const trimmedKey = editKey.trim();
    if (!/^\d{4}$/.test(trimmedKey)) {
      showToast('error', '上書き防止用の「4桁編集キー」を半角数字4桁（例：1234）で入力してください。');
      return;
    }

    setIsSyncingSave(true);
    try {
      const stats = getAchievementStats(data.completedPillars);
      const payload = {
        id: data.id,
        passcode: trimmedPass,
        authorName: trimmedAuthor,
        editKey: trimmedKey,
        mainTitle: data.mainTitle.trim(),
        deadline: data.deadline.trim(),
        centerGoal: data.centerGoal,
        pillars: data.pillars,
        completedPillars: data.completedPillars,
        actions: data.actions,
        completedCount: `${stats.completed}/${stats.total}`,
        achievementRate: stats.percent,
        updatedAt: new Date().toISOString().slice(0, 10),
      };

      // Use text/plain to avoid CORS preflight (OPTIONS) which GAS does not support
      const response = await fetch(activeGasUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      if (!response.ok || !result.ok) {
        if (result?.code === 'PASSCODE_INVALID') {
          persistPasscode('');
        }
        showToast('error', result?.error || 'クラウド保存に失敗しました。入力内容を確認してください。');
        return;
      }

      persistPasscode(trimmedPass);
      if (result.updatedAt) {
        setData((prev) => ({ ...prev, updatedAt: String(result.updatedAt) }));
      }
      showToast('success', result.message || `「${trimmedAuthor}」の目標をクラウドに保存・同期しました。`);
    } catch {
      showToast('error', '通信エラーが発生しました。インターネット接続やGASの公開設定（全員）を確認してください。');
    } finally {
      setIsSyncingSave(false);
    }
  };

  // Cloud Fetch (GET from GAS)
  const handleCloudFetch = useCallback(
    async (silentIfMissing = false) => {
      if (!activeGasUrl || !isValidGasUrl(activeGasUrl)) {
        if (!silentIfMissing) {
          showToast('error', 'GASのウェブアプリURLが未設定のため、ローカル／JSONモードで表示しています。');
        }
        return;
      }
      const trimmedPass = clubPasscode.trim();
      if (!trimmedPass) {
        if (!silentIfMissing) {
          showToast('error', '最新データを取得するには「部内共通パスコード」を入力してください。');
        }
        return;
      }

      setIsSyncingLoad(true);
      try {
        const separator = activeGasUrl.includes('?') ? '&' : '?';
        const url = `${activeGasUrl}${separator}action=list&passcode=${encodeURIComponent(trimmedPass)}&_ts=${Date.now()}`;
        const response = await fetch(url, { method: 'GET' });
        const result = await response.json();

        if (!response.ok || !result.ok) {
          if (result?.code === 'PASSCODE_INVALID') {
            persistPasscode('');
          }
          showToast('error', result?.error || 'クラウドからのデータ取得に失敗しました。');
          return;
        }

        persistPasscode(trimmedPass);
        const cloudList: MandalaSheet[] = Array.isArray(result.sheets)
          ? result.sheets.map((item: Partial<MandalaSheet>) =>
              normalizeSheet({ ...item, isCloud: true, isSample: false })
            )
          : [];

        setRosterSheets((prev) => {
          const localOnly = prev.filter((s) => !s.isCloud && (cloudList.length === 0 ? true : !s.isSample));
          const cloudNames = new Set(cloudList.map((c) => c.authorName));
          const mergedLocal = localOnly.filter((l) => !cloudNames.has(l.authorName));
          return [...cloudList, ...mergedLocal];
        });

        setLastCloudSyncAt(result.syncedAt || new Date().toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' }));
        if (!silentIfMissing) {
          showToast('success', `クラウドから${cloudList.length}名分の最新データを取得しました。`);
        }
      } catch {
        if (!silentIfMissing) {
          showToast('error', '通信エラーまたはオフラインのため、クラウドから最新データを取得できませんでした。');
        }
      } finally {
        setIsSyncingLoad(false);
      }
    },
    [activeGasUrl, clubPasscode, persistPasscode, showToast]
  );

  const handleOpenBoardTab = () => {
    setActiveTab('board');
    if (activeGasUrl && clubPasscode.trim()) {
      handleCloudFetch(true);
    }
  };

  // Poster Print Lifecycle (A4 Landscape dedicated view)
  const handlePrintPoster = (sheetToPrint: MandalaSheet) => {
    setPosterSheet(sheetToPrint);
    document.body.classList.add('print-mandala-poster');

    let styleEl = document.getElementById('dynamic-mandala-page-style') as HTMLStyleElement | null;
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'dynamic-mandala-page-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = '@media print { @page { size: A4 landscape; margin: 8mm 10mm; } }';

    const cleanup = () => {
      document.body.classList.remove('print-mandala-poster');
      const existing = document.getElementById('dynamic-mandala-page-style');
      if (existing) existing.remove();
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);

    setTimeout(() => {
      window.print();
      setTimeout(cleanup, 1200);
    }, 80);
  };

  const loadPreset = (idx: number) => {
    const preset = MANDALA_PRESETS[idx] || MANDALA_PRESETS[0];
    setData((prev) => ({
      ...prev,
      centerGoal: preset.centerGoal,
      pillars: [...preset.pillars],
      completedPillars: Array(8).fill(false),
      actions: JSON.parse(JSON.stringify(preset.actions)),
    }));
    showToast('success', `${idx === 0 ? '大会初戦突破' : '個人成長'}の見本を読み込みました。`);
  };

  const clearBlank = () => {
    setData({
      id: `my-sheet-${Date.now()}`,
      authorName: '',
      mainTitle: '',
      deadline: '',
      centerGoal: '自分の大目標を入力',
      pillars: ['要素 1', '要素 2', '要素 3', '要素 4', '要素 5', '要素 6', '要素 7', '要素 8'],
      completedPillars: Array(8).fill(false),
      actions: {
        0: ['', '', ''],
        1: ['', '', ''],
        2: ['', '', ''],
        3: ['', '', ''],
        4: ['', '', ''],
        5: ['', '', ''],
        6: ['', '', ''],
        7: ['', '', ''],
      },
      updatedAt: new Date().toISOString().slice(0, 10),
    });
  };

  const handlePillarChange = (pillarIdx: number, val: string) => {
    setData((prev) => {
      const nextPillars = [...prev.pillars];
      nextPillars[pillarIdx] = val;
      return { ...prev, pillars: nextPillars };
    });
  };

  const togglePillarComplete = (pillarIdx: number) => {
    setData((prev) => {
      const next = [...prev.completedPillars];
      next[pillarIdx] = !next[pillarIdx];
      return { ...prev, completedPillars: next };
    });
  };

  const handleActionChange = (pillarIdx: number, actionIdx: number, val: string) => {
    setData((prev) => {
      const currentActions = prev.actions[pillarIdx] ? [...prev.actions[pillarIdx]] : ['', '', ''];
      currentActions[actionIdx] = val;
      return {
        ...prev,
        actions: {
          ...prev.actions,
          [pillarIdx]: currentActions,
        },
      };
    });
  };

  const handleCopyText = async () => {
    const stats = getAchievementStats(data.completedPillars);
    const lines = [
      `【eスポーツ部 目標マンダラチャート】`,
      `活動名：${data.authorName || '未記入'} ／ タイトル：${data.mainTitle || '未記入'} ／ 目標期限：${data.deadline || '未記入'}`,
      `達成状況：${stats.completed}/${stats.total} 達成（${stats.percent}%）`,
      `■ 大目標：${data.centerGoal.replace(/\n/g, ' ')}`,
      '',
      ...data.pillars.map((pillar, idx) => {
        const statusMark = data.completedPillars[idx] ? '[達成]' : '[進行中]';
        const acts = (data.actions[idx] || []).filter((a) => a.trim().length > 0);
        const actLines = acts.length > 0 ? acts.map((a) => `   ・${a}`).join('\n') : '   （具体的な行動を記入）';
        return `${idx + 1}. ${statusMark} ${pillar || `要素${idx + 1}`}\n${actLines}`;
      }),
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback ignored
    }
  };

  const handleSingleFileImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.pillars)) {
        throw new Error('Invalid mandala JSON');
      }
      const normalized = normalizeSheet(parsed);
      normalized.isSample = false;
      normalized.isCloud = false;
      setData(normalized);
      showToast('success', `「${normalized.authorName || file.name}」のデータを読み込みました。`);
    } catch {
      showToast('error', 'JSONファイルの形式が正しくありません。マンダラチャートで保存したファイルを選択してください。');
    }
  };

  const handleBatchFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const loaded: MandalaSheet[] = [];
    let failedCount = 0;

    for (const file of Array.from(fileList)) {
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        if (parsed && typeof parsed === 'object' && Array.isArray(parsed.pillars)) {
          const normalized = normalizeSheet(
            parsed,
            `imported-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
          );
          if (!normalized.authorName) {
            normalized.authorName = file.name.replace(/\.json$/i, '');
          }
          normalized.isSample = false;
          normalized.isCloud = false;
          loaded.push(normalized);
        } else {
          failedCount++;
        }
      } catch {
        failedCount++;
      }
    }

    if (loaded.length > 0) {
      setRosterSheets((prev) => {
        const map = new Map<string, MandalaSheet>();
        prev.forEach((item) => map.set(item.id, item));
        loaded.forEach((item) => map.set(item.id, item));
        return Array.from(map.values());
      });
      showToast(
        'success',
        `${loaded.length}名分の目標シートを読み込みました。${failedCount > 0 ? `（${failedCount}件は形式不正のためスキップ）` : ''}`
      );
    } else if (failedCount > 0) {
      showToast('error', '読み込める目標データ（JSON）が見つかりませんでした。');
    }
  };

  const handleAddCurrentSheetToBoard = () => {
    const snapshot: MandalaSheet = {
      ...normalizeSheet(data),
      id: data.id || `member-${Date.now()}`,
      authorName: data.authorName.trim() || '自分の目標シート',
      mainTitle: data.mainTitle.trim() || 'タイトル未設定',
      deadline: data.deadline.trim() || '期限未設定',
      isSample: false,
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    setRosterSheets((prev) => {
      const filtered = prev.filter((s) => s.id !== snapshot.id);
      return [snapshot, ...filtered];
    });
    setActiveTab('board');
    showToast('success', `「${snapshot.authorName}」のシートを一覧ボードへ反映しました。`);
  };

  const clearSamples = () => {
    setRosterSheets((prev) => prev.filter((s) => !s.isSample));
    showToast('success', 'サンプルデータを消去しました。');
  };

  const restoreSamples = () => {
    setRosterSheets((prev) => {
      const nonSamples = prev.filter((s) => !s.isSample);
      return [...MANDALA_SAMPLE_SHEETS.map((s) => normalizeSheet(s, s.id)), ...nonSamples];
    });
    showToast('success', 'サンプルデータ（3名分）を再表示しました。');
  };

  const removeBoardSheet = (id: string) => {
    setRosterSheets((prev) => prev.filter((s) => s.id !== id));
    if (modalSheetId === id) setModalSheetId(null);
  };

  const toggleBoardSheetPillar = (sheetId: string, pillarIdx: number) => {
    setRosterSheets((prev) =>
      prev.map((sheet) => {
        if (sheet.id !== sheetId) return sheet;
        const nextCompleted = [...sheet.completedPillars];
        nextCompleted[pillarIdx] = !nextCompleted[pillarIdx];
        return {
          ...sheet,
          completedPillars: nextCompleted,
          updatedAt: new Date().toISOString().slice(0, 10),
        };
      })
    );
  };

  const handleCopyGasCode = async () => {
    try {
      await navigator.clipboard.writeText(GAS_CODE_GS);
      setCopiedGasCode(true);
      setTimeout(() => setCopiedGasCode(false), 2500);
    } catch {
      // ignore
    }
  };

  const handleDownloadGasCode = () => {
    const blob = new Blob([GAS_CODE_GS], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'コード.gs';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleSaveGasUrlSetting = () => {
    const trimmed = gasUrlDraft.trim();
    if (trimmed && !isValidGasUrl(trimmed)) {
      showToast('error', 'URLは https://script.google.com/macros/s/.../exec 形式で入力してください。');
      return;
    }
    try {
      if (trimmed) localStorage.setItem(CLOUD_URL_STORAGE_KEY, trimmed);
      else localStorage.removeItem(CLOUD_URL_STORAGE_KEY);
    } catch {
      // ignore
    }
    setCustomGasUrl(trimmed);
    setCloudGuideOpen(false);
    showToast(
      'success',
      trimmed ? 'GASウェブアプリURLを保存しました。クラウド同期が利用できます。' : 'GAS URL設定をクリアしました（ローカル・JSONモード）。'
    );
  };

  const availableTitles = useMemo(() => {
    const set = new Set<string>();
    rosterSheets.forEach((s) => {
      const t = (s.mainTitle || '').trim();
      if (t) set.add(t);
    });
    return Array.from(set);
  }, [rosterSheets]);

  const filteredRosterSheets = useMemo(() => {
    return rosterSheets.filter((sheet) => {
      if (gradeFilter !== 'all') {
        if (extractGradeCategory(sheet.authorName) !== gradeFilter) return false;
      }
      if (titleFilter !== 'all') {
        if ((sheet.mainTitle || '').trim() !== titleFilter) return false;
      }
      return true;
    });
  }, [rosterSheets, gradeFilter, titleFilter]);

  const stats = getAchievementStats(data.completedPillars);
  const currentActions = data.actions[selectedPillar] || ['', '', ''];
  const hasSamples = rosterSheets.some((s) => s.isSample);
  const activeModalSheet = rosterSheets.find((s) => s.id === modalSheetId) || null;

  return (
    <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 sm:p-6">
      {/* Mode Switcher Tabs */}
      <div className="no-print flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 border-b border-slate-200 pb-4">
        <div
          className="grid grid-cols-2 sm:inline-flex p-1 rounded-lg bg-slate-200/80 gap-1"
          role="tablist"
          aria-label="マンダラチャート機能切り替え"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'editor'}
            onClick={() => setActiveTab('editor')}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[42px] text-xs sm:text-sm font-semibold rounded-md transition-colors ${
              activeTab === 'editor'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Edit3 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>自分のシートを作成・編集</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'board'}
            onClick={handleOpenBoardTab}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[42px] text-xs sm:text-sm font-semibold rounded-md transition-colors ${
              activeTab === 'board'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>部内みんなの目標・進捗一覧（{rosterSheets.length}）</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between lg:justify-end gap-2">
          <span className="text-xs text-slate-600">
            {activeGasUrl ? 'クラウド同期：接続設定済み' : 'ローカル・JSONモード（クラウド未設定）'}
          </span>
          <button
            type="button"
            onClick={() => {
              setGasUrlDraft(customGasUrl);
              setCloudGuideOpen(true);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 transition-colors whitespace-nowrap"
          >
            <Settings2 className="w-3.5 h-3.5 text-cyan-700" aria-hidden="true" />
            GAS連携設定・コード.gs
          </button>
        </div>
      </div>

      {/* Status Toast */}
      {statusMessage && (
        <div
          role="status"
          className={`no-print mt-4 flex items-center gap-2 rounded-lg px-3.5 py-2.5 text-xs sm:text-sm font-medium border ${
            statusMessage.type === 'success'
              ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
              : 'bg-red-50 text-red-900 border-red-200'
          }`}
        >
          {statusMessage.type === 'success' ? (
            <Check className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
          ) : (
            <AlertCircle className="w-4 h-4 text-red-700 shrink-0" aria-hidden="true" />
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}

      {/* ==================== TAB 1: EDITOR ==================== */}
      {activeTab === 'editor' && (
        <div className="mt-5 space-y-5">
          {/* Privacy Reminder + Metadata Inputs */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3.5">
            <div className="flex items-start gap-2 rounded-lg bg-slate-50 border border-slate-200 px-3 py-2 text-xs text-slate-700">
              <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong>個人情報保護：</strong>メールアドレス・本名・個人アカウント登録は不要です。「学年＋活動名（ニックネーム）」のみを使用してください。
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label htmlFor="mandala-author" className="block text-xs font-semibold text-slate-700 mb-1">
                  学年＋活動名（ニックネーム）
                </label>
                <input
                  id="mandala-author"
                  type="text"
                  value={data.authorName}
                  onChange={(e) => setData((prev) => ({ ...prev, authorName: e.target.value }))}
                  placeholder="例：1年_ハル"
                  className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-600/20"
                />
              </div>

              <div>
                <label htmlFor="mandala-title" className="block text-xs font-semibold text-slate-700 mb-1">
                  メインタイトル
                </label>
                <input
                  id="mandala-title"
                  type="text"
                  value={data.mainTitle}
                  onChange={(e) => setData((prev) => ({ ...prev, mainTitle: e.target.value }))}
                  placeholder="例：VALORANT / チーム全体"
                  className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-600/20"
                />
              </div>

              <div>
                <label htmlFor="mandala-deadline" className="block text-xs font-semibold text-slate-700 mb-1">
                  目標期限
                </label>
                <input
                  id="mandala-deadline"
                  type="text"
                  value={data.deadline}
                  onChange={(e) => setData((prev) => ({ ...prev, deadline: e.target.value }))}
                  placeholder="例：2027年 夏のSTAGE:0まで"
                  className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-600/20"
                />
              </div>
            </div>

            {/* Cloud Auth & Sync Box */}
            <div className="no-print pt-3 border-t border-slate-100 grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
              <div className="md:col-span-4">
                <label htmlFor="mandala-edit-key" className="flex items-center gap-1 text-xs font-semibold text-slate-700 mb-1">
                  <KeyRound className="w-3.5 h-3.5 text-cyan-700" aria-hidden="true" />
                  4桁編集キー（他人の上書き防止）
                </label>
                <div className="relative">
                  <input
                    id="mandala-edit-key"
                    type={showEditKey ? 'text' : 'password'}
                    inputMode="numeric"
                    maxLength={4}
                    value={editKey}
                    onChange={(e) => setEditKey(e.target.value.replace(/[^0-9]/g, '').slice(0, 4))}
                    placeholder="半角数字4桁（例：1234）"
                    className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white pl-3 pr-10 py-2 text-base sm:text-sm font-mono-tabular text-slate-900 placeholder:text-slate-400 focus:border-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-600/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowEditKey((v) => !v)}
                    aria-label={showEditKey ? '編集キーを隠す' : '編集キーを表示'}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-slate-800"
                  >
                    {showEditKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="md:col-span-4">
                <div className="flex items-center justify-between mb-1">
                  <label htmlFor="mandala-passcode" className="flex items-center gap-1 text-xs font-semibold text-slate-700">
                    <Lock className="w-3.5 h-3.5 text-cyan-700" aria-hidden="true" />
                    部内共通パスコード
                  </label>
                  {savedPasscodeFlag && (
                    <button
                      type="button"
                      onClick={() => {
                        setClubPasscode('');
                        persistPasscode('');
                        showToast('success', '端末に記憶していたパスコードを消去しました。');
                      }}
                      className="text-[11px] text-slate-500 hover:text-red-600 underline"
                    >
                      記憶を消去
                    </button>
                  )}
                </div>
                <div className="relative">
                  <input
                    id="mandala-passcode"
                    type={showPasscode ? 'text' : 'password'}
                    value={clubPasscode}
                    onChange={(e) => setClubPasscode(e.target.value)}
                    placeholder={savedPasscodeFlag ? '記憶済み' : '部員・顧問共有パスコード'}
                    className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white pl-3 pr-10 py-2 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-600/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasscode((v) => !v)}
                    aria-label={showPasscode ? 'パスコードを隠す' : 'パスコードを表示'}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-slate-800"
                  >
                    {showPasscode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="md:col-span-4">
                <button
                  type="button"
                  disabled={isSyncingSave}
                  onClick={handleCloudSave}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-emerald-600 text-white text-xs sm:text-sm font-semibold hover:bg-emerald-500 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
                >
                  {isSyncingSave ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" aria-hidden="true" />
                      クラウド送信中...
                    </>
                  ) : (
                    <>
                      <CloudUpload className="w-4 h-4" aria-hidden="true" />
                      クラウドに保存・同期する
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Achievement Progress Bar + Action Toolbar */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div className="flex items-baseline gap-2">
                <span className="text-xs font-semibold text-slate-600">現在の達成率</span>
                <span className="text-lg font-bold font-mono-tabular text-emerald-700">
                  {stats.completed}/{stats.total} 達成 - {stats.percent}%
                </span>
              </div>
              <span className="text-xs text-slate-500">
                周囲8マスの「達成」チェックを入れると自動で進捗が更新されます
              </span>
            </div>

            <div
              className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden"
              role="progressbar"
              aria-valuenow={stats.percent}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full bg-emerald-600 transition-all duration-300"
                style={{ width: `${stats.percent}%` }}
              />
            </div>

            {/* Export / Import / Print / Preset Controls */}
            <div className="no-print pt-2 border-t border-slate-100 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => downloadSheetAsJson(data)}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                目標データ（JSONファイル）を保存
              </button>

              <button
                type="button"
                onClick={() => singleImportRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
              >
                <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                自分のデータを読み込んで編集
              </button>
              <input
                ref={singleImportRef}
                type="file"
                accept=".json,application/json"
                onChange={handleSingleFileImport}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => handlePrintPoster(data)}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-semibold rounded-lg bg-cyan-600 text-white hover:bg-cyan-500 transition-colors whitespace-nowrap shrink-0"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                このシートを掲示用に印刷（PDF保存）
              </button>

              <button
                type="button"
                onClick={handleAddCurrentSheetToBoard}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-semibold rounded-lg border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 transition-colors whitespace-nowrap shrink-0"
              >
                <PlusCircle className="w-3.5 h-3.5" aria-hidden="true" />
                ローカル一覧へ反映
              </button>

              <div className="flex flex-wrap items-center gap-1.5 ml-auto">
                {MANDALA_PRESETS.map((preset, idx) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => loadPreset(idx)}
                    className="px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
                  >
                    {idx === 0 ? '見本：大会初戦突破' : '見本：個人成長'}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={clearBlank}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  白紙にする
                </button>
                <button
                  type="button"
                  onClick={handleCopyText}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  {copied ? 'コピー済' : 'テキストコピー'}
                </button>
              </div>
            </div>
          </div>

          {/* 3x3 Mandala Grid + Selected Action Detail Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
            <div className="lg:col-span-7">
              <div className="grid grid-cols-3 gap-1.5 sm:gap-3">
                {Array.from({ length: 9 }).map((_, cellIdx) => {
                  if (cellIdx === 4) {
                    return (
                      <div
                        key="center"
                        className="rounded-lg bg-slate-900 text-white p-2 sm:p-3 flex flex-col justify-between min-h-[116px] sm:min-h-[138px] border border-slate-900"
                      >
                        <span className="text-[10px] sm:text-[11px] font-medium text-cyan-300 tracking-wide">
                          大目標（核）
                        </span>
                        <textarea
                          aria-label="マンダラチャートの大目標"
                          value={data.centerGoal}
                          onChange={(e) => setData((prev) => ({ ...prev, centerGoal: e.target.value }))}
                          rows={3}
                          className="mt-1 w-full resize-none bg-transparent text-center text-xs sm:text-sm font-bold text-white placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 rounded p-0.5 sm:p-1"
                        />
                        <span className="text-[10px] text-slate-400 text-center font-mono-tabular">
                          {stats.completed}/{stats.total} 達成
                        </span>
                      </div>
                    );
                  }

                  const pillarIdx = GRID_TO_PILLAR_INDEX[cellIdx];
                  const isSelected = selectedPillar === pillarIdx;
                  const isDone = Boolean(data.completedPillars[pillarIdx]);
                  const filledCount = (data.actions[pillarIdx] || []).filter((a) => a.trim().length > 0).length;

                  return (
                    <div
                      key={cellIdx}
                      onClick={() => setSelectedPillar(pillarIdx)}
                      className={`cursor-pointer rounded-lg p-2 sm:p-3 flex flex-col justify-between min-h-[116px] sm:min-h-[138px] border transition-colors ${
                        isDone
                          ? isSelected
                            ? 'bg-emerald-100/90 border-emerald-600 ring-2 ring-emerald-500/40'
                            : 'bg-emerald-50 border-emerald-400 hover:border-emerald-500'
                          : isSelected
                          ? 'bg-cyan-50/70 border-cyan-600 ring-1 ring-cyan-600'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 text-[10px] sm:text-[11px] font-mono-tabular">
                        <span className={isDone ? 'text-emerald-800 font-semibold' : 'text-slate-500'}>
                          要素{pillarIdx + 1} · {filledCount}/3
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            togglePillarComplete(pillarIdx);
                          }}
                          aria-label={`要素 ${pillarIdx + 1} の達成状態を切り替え`}
                          aria-pressed={isDone}
                          className={`no-print inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] sm:text-[11px] font-semibold transition-colors ${
                            isDone
                              ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {isDone ? (
                            <CheckSquare className="w-3 h-3 shrink-0" aria-hidden="true" />
                          ) : (
                            <Square className="w-3 h-3 shrink-0" aria-hidden="true" />
                          )}
                          <span className="hidden sm:inline">{isDone ? '達成' : '未達'}</span>
                        </button>
                      </div>

                      <textarea
                        aria-label={`要素 ${pillarIdx + 1}`}
                        value={data.pillars[pillarIdx] || ''}
                        onChange={(e) => handlePillarChange(pillarIdx, e.target.value)}
                        onFocus={() => setSelectedPillar(pillarIdx)}
                        rows={2}
                        className={`mt-1 w-full resize-none bg-transparent text-[11px] sm:text-sm leading-snug font-semibold placeholder:text-slate-400 focus:outline-none ${
                          isDone ? 'text-emerald-950' : 'text-slate-900'
                        }`}
                      />

                      <div className="flex items-center justify-between text-[10px] sm:text-[11px] no-print">
                        <span className={isDone ? 'text-emerald-700 font-semibold' : 'text-cyan-700 font-medium'}>
                          {isSelected ? '編集中' : '詳細'}
                        </span>
                        {isDone && (
                          <span className="sm:hidden text-emerald-700 font-semibold">達成済み</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Action Detail Editor for Selected Pillar */}
            <div className="lg:col-span-5 rounded-lg border border-slate-200 bg-white p-4 sm:p-5">
              <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                  <p className="text-xs font-mono-tabular text-cyan-700 font-medium">
                    要素 {selectedPillar + 1} の具体アクション
                  </p>
                  <h5 className="text-base font-bold text-slate-900 mt-0.5">
                    {data.pillars[selectedPillar] || `要素 ${selectedPillar + 1}`}
                  </h5>
                </div>
                <button
                  type="button"
                  onClick={() => togglePillarComplete(selectedPillar)}
                  className={`no-print inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors shrink-0 ${
                    data.completedPillars[selectedPillar]
                      ? 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700'
                      : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {data.completedPillars[selectedPillar] ? (
                    <>
                      <CheckSquare className="w-3.5 h-3.5" aria-hidden="true" />
                      達成済み
                    </>
                  ) : (
                    <>
                      <Square className="w-3.5 h-3.5" aria-hidden="true" />
                      達成にする
                    </>
                  )}
                </button>
              </div>

              <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                選んだ要素を達成するために、日々の部活や自宅で実行できる「具体的な数値・頻度が入った行動」を3つ設定しましょう。
              </p>

              <div className="mt-4 space-y-3">
                {[0, 1, 2].map((actionIdx) => (
                  <div key={actionIdx}>
                    <label
                      htmlFor={`mandala-action-${selectedPillar}-${actionIdx}`}
                      className="block text-xs font-medium text-slate-700 mb-1"
                    >
                      行動アクション {actionIdx + 1}
                    </label>
                    <input
                      id={`mandala-action-${selectedPillar}-${actionIdx}`}
                      type="text"
                      value={currentActions[actionIdx] || ''}
                      onChange={(e) => handleActionChange(selectedPillar, actionIdx, e.target.value)}
                      placeholder="例：練習開始前に15分の基礎ウォームアップ"
                      className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-600/20"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 2: TEAM PROGRESS BOARD ==================== */}
      {activeTab === 'board' && (
        <div className="mt-5 space-y-4">
          {/* Cloud Sync Toolbar */}
          <div className="no-print rounded-xl border border-cyan-200 bg-white p-4">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-cyan-50 border border-cyan-200 p-2.5 shrink-0">
                  <Cloud className="w-5 h-5 text-cyan-700" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900">
                    Googleスプレッドシート クラウド一覧同期
                  </h4>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    {activeGasUrl
                      ? `部内共通パスコードを入力して「最新データに再読み込み」を押すと、全員の目標シートを即時取得します。${lastCloudSyncAt ? `（最終同期：${lastCloudSyncAt}）` : ''}`
                      : 'GASのウェブアプリURLが未設定のため、現在はローカル保存・JSON読み込み・サンプルデータで動作中です。'}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0">
                <input
                  type={showPasscode ? 'text' : 'password'}
                  aria-label="一覧取得用の部内共通パスコード"
                  value={clubPasscode}
                  onChange={(e) => setClubPasscode(e.target.value)}
                  placeholder="部内共通パスコード"
                  className="min-h-[42px] rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-600/20"
                />
                <button
                  type="button"
                  disabled={isSyncingLoad}
                  onClick={() => handleCloudFetch(false)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[42px] text-xs sm:text-sm font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-60 transition-colors whitespace-nowrap"
                >
                  <RefreshCw className={`w-4 h-4 ${isSyncingLoad ? 'animate-spin' : ''}`} aria-hidden="true" />
                  {isSyncingLoad ? '読み込み中...' : '最新データに再読み込み'}
                </button>
              </div>
            </div>
          </div>

          {/* Grade & Title Filter Bar */}
          <div className="no-print rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 mr-1">
                <Filter className="w-3.5 h-3.5 text-cyan-700" aria-hidden="true" />
                学年：
              </span>
              {(['all', '1年', '2年', '3年', 'その他'] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGradeFilter(g)}
                  className={`px-2.5 py-1.5 text-xs font-semibold rounded-md border transition-colors ${
                    gradeFilter === g
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {g === 'all' ? 'すべて' : g}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <label htmlFor="board-title-filter" className="text-xs font-semibold text-slate-600 whitespace-nowrap">
                タイトル：
              </label>
              <select
                id="board-title-filter"
                value={titleFilter}
                onChange={(e) => setTitleFilter(e.target.value)}
                className="min-h-[36px] rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-800 focus:border-cyan-600 focus:outline-none"
              >
                <option value="all">すべてのタイトル</option>
                {availableTitles.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <span className="text-xs font-mono-tabular text-slate-500 ml-1">
                表示 {filteredRosterSheets.length} / {rosterSheets.length}件
              </span>
            </div>
          </div>

          {/* Batch JSON Upload & Sample Controls */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              handleBatchFiles(e.dataTransfer.files);
            }}
            className={`no-print rounded-xl border-2 border-dashed p-4 sm:p-5 transition-colors ${
              isDragging ? 'border-cyan-600 bg-cyan-50/70' : 'border-slate-300 bg-white'
            }`}
          >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-slate-100 border border-slate-200 p-2.5 shrink-0">
                  <FileJson className="w-5 h-5 text-slate-700" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    オフライン用：JSONファイル一括読み込み（ドラッグ＆ドロップ対応）
                  </h4>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    クラウドを使わない場合も、Discord等で集めたJSONファイルを複数選択して一覧ボードに追加できます。
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => batchImportRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg bg-cyan-600 text-white hover:bg-cyan-500 transition-colors whitespace-nowrap"
                >
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  複数JSONを一括選択
                </button>
                <input
                  ref={batchImportRef}
                  type="file"
                  multiple
                  accept=".json,application/json"
                  onChange={(e) => {
                    handleBatchFiles(e.target.files);
                    e.target.value = '';
                  }}
                  className="hidden"
                />

                {hasSamples ? (
                  <button
                    type="button"
                    onClick={clearSamples}
                    className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    サンプルをクリア
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={restoreSamples}
                    className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    サンプルを再表示
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Member Cards Grid */}
          {filteredRosterSheets.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
              <p className="text-sm font-semibold text-slate-800">条件に一致する目標シートはありません</p>
              <p className="text-xs text-slate-500 mt-1">
                学年・タイトルの絞り込みを解除するか、「最新データに再読み込み」／JSON読み込みを実行してください。
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredRosterSheets.map((sheet) => {
                const sStats = getAchievementStats(sheet.completedPillars);
                return (
                  <div
                    key={sheet.id}
                    onClick={() => {
                      setModalSheetId(sheet.id);
                      setModalSelectedPillar(0);
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setModalSheetId(sheet.id);
                        setModalSelectedPillar(0);
                      }
                    }}
                    className="group cursor-pointer rounded-xl border border-slate-200 bg-white p-4 sm:p-5 hover:border-cyan-500 transition-colors flex flex-col justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 text-xs text-slate-500">
                            <span className="truncate font-medium text-cyan-700">
                              {sheet.mainTitle || 'タイトル未設定'}
                            </span>
                            {sheet.isCloud && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-emerald-700 font-semibold">クラウド</span>
                              </>
                            )}
                            {sheet.isSample && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-slate-400">サンプル</span>
                              </>
                            )}
                          </div>
                          <h4 className="mt-1 text-base font-bold text-slate-900 truncate">
                            {sheet.authorName || '名前未設定'}
                          </h4>
                          <p className="text-xs text-slate-500 mt-0.5 truncate">
                            目標期限：{sheet.deadline || '未設定'}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeBoardSheet(sheet.id);
                          }}
                          aria-label={`${sheet.authorName}を一覧表示から削除`}
                          className="no-print p-1.5 rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Center Goal + 3x3 Mini-Map */}
                      <div className="mt-4 flex items-center gap-3.5 rounded-lg border border-slate-100 bg-slate-50/80 p-3">
                        <div
                          className="grid grid-cols-3 gap-1 shrink-0 w-16 h-16 p-1 rounded-md bg-white border border-slate-200"
                          aria-label="8マスの達成状況ミニマップ"
                        >
                          {Array.from({ length: 9 }).map((_, idx) => {
                            if (idx === 4) {
                              return (
                                <div
                                  key="m-center"
                                  className="rounded-[2px] bg-slate-900"
                                  title={sheet.centerGoal}
                                />
                              );
                            }
                            const pIdx = GRID_TO_PILLAR_INDEX[idx];
                            const done = Boolean(sheet.completedPillars[pIdx]);
                            return (
                              <div
                                key={idx}
                                title={`${sheet.pillars[pIdx] || `要素${pIdx + 1}`}：${done ? '達成' : '未達成'}`}
                                className={`rounded-[2px] ${done ? 'bg-emerald-500' : 'bg-slate-200'}`}
                              />
                            );
                          })}
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] font-medium text-slate-500">中心の大目標</p>
                          <p className="text-sm font-bold text-slate-900 line-clamp-2 whitespace-pre-line leading-snug mt-0.5">
                            {sheet.centerGoal}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Progress Footer */}
                    <div>
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="font-mono-tabular font-semibold text-emerald-700">
                          {sStats.completed}/{sStats.total} 達成 - {sStats.percent}%
                        </span>
                        <span className="text-cyan-700 font-medium group-hover:underline">
                          詳細・印刷
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className="h-full bg-emerald-600 transition-all duration-300"
                          style={{ width: `${sStats.percent}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ==================== MODAL: MEMBER DETAIL & LIVE UPDATE ==================== */}
      {activeModalSheet && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-[2px] p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-sheet-title"
          onClick={() => setModalSheetId(null)}
        >
          <div
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 shadow-xl p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-x-2 text-xs text-cyan-700 font-medium">
                  <span>{activeModalSheet.mainTitle || 'タイトル未設定'}</span>
                  <span aria-hidden="true">·</span>
                  <span>期限：{activeModalSheet.deadline || '未設定'}</span>
                  {activeModalSheet.updatedAt && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-slate-500">更新：{activeModalSheet.updatedAt}</span>
                    </>
                  )}
                </div>
                <h4 id="modal-sheet-title" className="text-lg sm:text-xl font-bold text-slate-900 mt-1">
                  {activeModalSheet.authorName || '名前未設定'} の目標マンダラチャート
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setModalSheetId(null)}
                aria-label="モーダルを閉じる"
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {(() => {
              const mStats = getAchievementStats(activeModalSheet.completedPillars);
              return (
                <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 sm:p-4 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <span className="text-sm font-bold font-mono-tabular text-emerald-700">
                      現在の達成率：{mStats.completed}/{mStats.total} 達成 - {mStats.percent}%
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handlePrintPoster(activeModalSheet)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-cyan-600 text-white hover:bg-cyan-500 transition-colors"
                      >
                        <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                        このシートを掲示用に印刷（PDF保存）
                      </button>
                      <button
                        type="button"
                        onClick={() => downloadSheetAsJson(activeModalSheet)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        JSON保存
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setData(normalizeSheet(activeModalSheet));
                          setActiveTab('editor');
                          setModalSheetId(null);
                          showToast(
                            'success',
                            `「${activeModalSheet.authorName}」のシートを編集画面へ読み込みました（クラウド更新には4桁編集キーが必要です）。`
                          );
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors"
                      >
                        <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                        編集画面に読み込む
                      </button>
                    </div>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className="h-full bg-emerald-600 transition-all duration-300"
                      style={{ width: `${mStats.percent}%` }}
                    />
                  </div>
                </div>
              );
            })()}

            <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-7 grid grid-cols-3 gap-2">
                {Array.from({ length: 9 }).map((_, cellIdx) => {
                  if (cellIdx === 4) {
                    return (
                      <div
                        key="m-center"
                        className="rounded-lg bg-slate-900 text-white p-2.5 sm:p-3 flex flex-col justify-center items-center text-center min-h-[104px]"
                      >
                        <span className="text-[10px] text-cyan-300 font-medium">大目標</span>
                        <p className="mt-1 text-xs sm:text-sm font-bold whitespace-pre-line leading-snug">
                          {activeModalSheet.centerGoal}
                        </p>
                      </div>
                    );
                  }
                  const pIdx = GRID_TO_PILLAR_INDEX[cellIdx];
                  const isDone = Boolean(activeModalSheet.completedPillars[pIdx]);
                  const isSel = modalSelectedPillar === pIdx;
                  return (
                    <div
                      key={cellIdx}
                      onClick={() => setModalSelectedPillar(pIdx)}
                      className={`cursor-pointer rounded-lg p-2.5 flex flex-col justify-between min-h-[104px] border transition-colors ${
                        isDone
                          ? isSel
                            ? 'bg-emerald-100 border-emerald-600 ring-1 ring-emerald-600'
                            : 'bg-emerald-50 border-emerald-400'
                          : isSel
                          ? 'bg-cyan-50 border-cyan-600 ring-1 ring-cyan-600'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 text-[10px] font-mono-tabular">
                        <span className="text-slate-500">要素{pIdx + 1}</span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleBoardSheetPillar(activeModalSheet.id, pIdx);
                          }}
                          className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded font-semibold ${
                            isDone
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {isDone ? (
                            <CheckSquare className="w-3 h-3" aria-hidden="true" />
                          ) : (
                            <Square className="w-3 h-3" aria-hidden="true" />
                          )}
                          <span>{isDone ? '達成' : '未達'}</span>
                        </button>
                      </div>
                      <p className="mt-1 text-xs sm:text-sm font-semibold text-slate-900 leading-snug">
                        {activeModalSheet.pillars[pIdx]}
                      </p>
                      <span className="text-[10px] text-cyan-700 font-medium">
                        {isSel ? '詳細表示中' : 'アクションを見る'}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <p className="text-xs font-mono-tabular text-cyan-700 font-semibold">
                  要素 {modalSelectedPillar + 1} の行動アクション
                </p>
                <h5 className="text-base font-bold text-slate-900 mt-0.5">
                  {activeModalSheet.pillars[modalSelectedPillar]}
                </h5>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  {(activeModalSheet.actions[modalSelectedPillar] || []).map((act, i) => (
                    <li key={i} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm">
                      <span className="font-mono-tabular text-slate-400 mr-1.5">{i + 1}.</span>
                      {act.trim() || '（未記入）'}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== MODAL: GAS SETUP GUIDE & URL CONFIG ==================== */}
      {cloudGuideOpen && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-[2px] p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gas-guide-title"
          onClick={() => setCloudGuideOpen(false)}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 shadow-xl p-4 sm:p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-semibold text-cyan-700">Googleスプレッドシート クラウド連携</p>
                <h4 id="gas-guide-title" className="text-lg font-bold text-slate-900 mt-0.5">
                  GAS設定手順 ＆ コード.gs
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setCloudGuideOpen(false)}
                aria-label="閉じる"
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* URL Setting Box */}
            <div className="rounded-xl border border-cyan-200 bg-cyan-50/40 p-4 space-y-2.5">
              <label htmlFor="gas-url-input" className="block text-xs font-bold text-slate-800">
                ウェブアプリURL設定（単一HTML内の定数 GAS_WEB_APP_URL に貼り付けるか、ここからテスト設定）
              </label>
              {DEFAULT_GAS_WEB_APP_URL ? (
                <p className="text-xs text-emerald-800 font-semibold">
                  定数 DEFAULT_GAS_WEB_APP_URL にURLが設定されています。
                </p>
              ) : (
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    id="gas-url-input"
                    type="url"
                    value={gasUrlDraft}
                    onChange={(e) => setGasUrlDraft(e.target.value)}
                    placeholder="https://script.google.com/macros/s/.../exec"
                    className="flex-1 min-h-[42px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-600 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleSaveGasUrlSetting}
                    className="px-4 py-2 min-h-[42px] rounded-lg bg-cyan-600 text-white text-xs sm:text-sm font-semibold hover:bg-cyan-500 whitespace-nowrap"
                  >
                    URLを保存
                  </button>
                </div>
              )}
            </div>

            {/* 5 Steps */}
            <div className="space-y-2.5">
              <h5 className="text-sm font-bold text-slate-900">導入手順（5ステップ）</h5>
              {GAS_SETUP_STEPS.map((st) => (
                <div key={st.step} className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 text-xs sm:text-sm">
                  <p className="font-bold text-slate-900">
                    <span className="font-mono-tabular text-cyan-700 mr-1.5">STEP {st.step}.</span>
                    {st.title}
                  </p>
                  <p className="text-slate-600 mt-1 leading-relaxed">{st.detail}</p>
                </div>
              ))}
            </div>

            {/* Code.gs Box */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h5 className="text-sm font-bold text-slate-900">GAS用ソースコード（コード.gs）</h5>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyGasCode}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800"
                  >
                    {copiedGasCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedGasCode ? 'コピー完了' : 'コードをコピー'}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadGasCode}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-800 hover:bg-slate-100"
                  >
                    <Download className="w-3.5 h-3.5" />
                    コード.gs 保存
                  </button>
                </div>
              </div>
              <pre className="max-h-64 overflow-auto rounded-xl bg-slate-900 text-slate-100 p-4 text-[11px] leading-relaxed font-mono">
                {GAS_CODE_GS}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* ==================== PORTAL: A4 LANDSCAPE WALL POSTER PRINT VIEW ==================== */}
      {typeof document !== 'undefined' &&
        posterSheet &&
        createPortal(
          <div id="mandala-poster-print">
            {(() => {
              const pStats = getAchievementStats(posterSheet.completedPillars);
              return (
                <div className="w-full text-slate-900 bg-white">
                  <div className="flex items-end justify-between border-b-2 border-slate-900 pb-2 mb-2.5">
                    <div>
                      <p className="text-[9pt] font-semibold text-cyan-800 tracking-wide">
                        高校eスポーツ部 目標設定シート（部室掲示用）
                      </p>
                      <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1 mt-0.5">
                        <h1 className="text-[16pt] font-bold text-slate-900">
                          活動名：{posterSheet.authorName || '_______________________'}
                        </h1>
                        <p className="text-[11pt] font-semibold text-slate-800">
                          タイトル：{posterSheet.mainTitle || '__________________'}
                        </p>
                        <p className="text-[11pt] font-semibold text-slate-800">
                          目標期限：{posterSheet.deadline || '__________________'}
                        </p>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-[9pt] text-slate-500">作成・更新日：{posterSheet.updatedAt || '____-__-__'}</p>
                      <p className="text-[11pt] font-bold font-mono-tabular text-emerald-800">
                        達成状況：{pStats.completed}/{pStats.total} 達成（{pStats.percent}%）
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {Array.from({ length: 9 }).map((_, cellIdx) => {
                      if (cellIdx === 4) {
                        return (
                          <div
                            key="poster-center"
                            className="rounded-lg border-2 border-slate-900 bg-slate-900 text-white p-3 flex flex-col justify-center items-center text-center min-h-[126px]"
                          >
                            <span className="text-[8.5pt] font-semibold text-cyan-300 tracking-wider">
                              大目標（コアゴール）
                            </span>
                            <p className="mt-1.5 text-[14pt] font-bold whitespace-pre-line leading-snug">
                              {posterSheet.centerGoal}
                            </p>
                          </div>
                        );
                      }

                      const pIdx = GRID_TO_PILLAR_INDEX[cellIdx];
                      const isDone = Boolean(posterSheet.completedPillars[pIdx]);
                      const acts = posterSheet.actions[pIdx] || ['', '', ''];

                      return (
                        <div
                          key={cellIdx}
                          className={`rounded-lg border p-2.5 flex flex-col justify-between min-h-[126px] ${
                            isDone ? 'border-emerald-600 bg-emerald-50/70' : 'border-slate-400 bg-white'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-1 mb-1">
                              <span className="text-[10pt] font-bold text-slate-900 leading-tight">
                                {pIdx + 1}. {posterSheet.pillars[pIdx] || `要素 ${pIdx + 1}`}
                              </span>
                              <span className="text-[10pt] font-mono-tabular font-bold shrink-0">
                                {isDone ? '☑ 達成' : '□ 達成'}
                              </span>
                            </div>
                            <ul className="space-y-1 text-[8.5pt] text-slate-800 leading-snug">
                              {[0, 1, 2].map((aIdx) => {
                                const txt = (acts[aIdx] || '').trim();
                                return (
                                  <li key={aIdx} className="flex items-start gap-1">
                                    <span className="font-mono-tabular shrink-0">□</span>
                                    {txt ? (
                                      <span>{txt}</span>
                                    ) : (
                                      <span className="flex-1 border-b border-dotted border-slate-400 h-3.5 inline-block" />
                                    )}
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-2.5 rounded-lg border border-slate-500 p-2.5 bg-white">
                    <div className="flex items-center justify-between text-[9.5pt] font-bold text-slate-800 mb-1.5">
                      <span>手書きメモ・振り返り・コーチや仲間からのコメント欄</span>
                      <span className="text-[8pt] font-normal text-slate-500">
                        壁に貼った後もペンで直接記入・更新できます
                      </span>
                    </div>
                    <div className="space-y-3.5 pt-1">
                      <div className="border-b border-dashed border-slate-400 h-3" />
                      <div className="border-b border-dashed border-slate-400 h-3" />
                      <div className="border-b border-dashed border-slate-400 h-3" />
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>,
          document.body
        )}
    </div>
  );
};
