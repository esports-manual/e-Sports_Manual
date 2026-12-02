import React, { useEffect, useState } from 'react';
import { Copy, Check, ShieldCheck, AlertTriangle, ExternalLink, Smartphone, Monitor } from 'lucide-react';

type DeviceType = 'ios' | 'android' | 'pc';

const DISCORD_URLS: Record<DeviceType, { label: string; url: string; note: string }> = {
  ios: {
    label: 'iPhone / iPad（App Store）',
    url: 'https://apps.apple.com/jp/app/discord-talk-chat-hang-out/id985746746',
    note: 'iOS公式アプリストアへ移動します',
  },
  android: {
    label: 'Android（Google Play）',
    url: 'https://play.google.com/store/apps/details?id=com.discord',
    note: 'Google Playストアへ移動します',
  },
  pc: {
    label: 'PC版（公式ダウンロードページ）',
    url: 'https://discord.com/download',
    note: 'Windows / Mac用インストーラーを取得できます',
  },
};

export const DiscordDownloadLinks: React.FC = () => {
  const [detectedDevice, setDetectedDevice] = useState<DeviceType>('pc');

  useEffect(() => {
    const ua = navigator.userAgent || '';
    if (/iPhone|iPad|iPod/i.test(ua)) {
      setDetectedDevice('ios');
    } else if (/Android/i.test(ua)) {
      setDetectedDevice('android');
    } else {
      setDetectedDevice('pc');
    }
  }, []);

  const primary = DISCORD_URLS[detectedDevice];

  return (
    <div className="rounded-xl sm:rounded-2xl border border-cyan-200 bg-white p-4 sm:p-6 print-avoid-break">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-cyan-700">
            まずはここから · 連絡・活動ツールの準備
          </p>
          <h2 className="mt-1 text-base sm:text-lg font-bold text-slate-900">
            Discord（ディスコード）公式ダウンロード
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
            部内の連絡、出欠報告、作戦会議には「Discord」を使用します。まだインストールしていない場合は、お使いの端末に合わせて公式ページ・各ストアから入手してください。
          </p>
        </div>

        <div className="no-print shrink-0">
          <a
            href={primary.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-lg bg-cyan-600 text-white text-sm font-semibold hover:bg-cyan-500 transition-colors"
          >
            {detectedDevice === 'pc' ? (
              <Monitor className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span>この端末用にダウンロード</span>
            <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
          <p className="mt-1.5 text-[11px] text-slate-500 text-center sm:text-left">
            自動判定：{primary.label}
          </p>
        </div>
      </div>

      <div className="no-print mt-4 pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {(['pc', 'ios', 'android'] as DeviceType[]).map((key) => {
          const item = DISCORD_URLS[key];
          const isCurrent = detectedDevice === key;
          return (
            <a
              key={key}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 min-h-[44px] text-xs sm:text-sm font-medium transition-colors ${
                isCurrent
                  ? 'border-cyan-500 bg-cyan-50/60 text-cyan-950'
                  : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <span className="truncate">{item.label}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0 text-slate-400" aria-hidden="true" />
            </a>
          );
        })}
      </div>

      <div className="hidden print:block mt-3 text-xs text-slate-700 space-y-1">
        <p>PC版公式：https://discord.com/download</p>
        <p>iOS（App Store）：https://apps.apple.com/jp/app/discord-talk-chat-hang-out/id985746746</p>
        <p>Android（Google Play）：https://play.google.com/store/apps/details?id=com.discord</p>
      </div>
    </div>
  );
};

export const PlayerNameChecker: React.FC = () => {
  const [candidate, setCandidate] = useState('');
  const [checks, setChecks] = useState({
    noRealName: false,
    readable: false,
    cleanMeaning: false,
    shortEnough: false,
  });

  const trimmed = candidate.trim();
  const hasDigitsOnlyOrEmpty = trimmed.length === 0;
  const isAppropriateLength = trimmed.length >= 2 && trimmed.length <= 14;

  const allChecked =
    checks.noRealName && checks.readable && checks.cleanMeaning && checks.shortEnough && !hasDigitsOnlyOrEmpty;

  return (
    <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 sm:p-5 print-avoid-break">
      <h4 className="text-sm font-bold text-slate-900">活動名（プレイヤーネーム）決定セルフチェック</h4>
      <p className="text-xs text-slate-600 mt-1">
        候補の名前を入力して、大会公式配信や他校との交流で使っても安全・適切か確認しましょう。
      </p>

      <div className="mt-3 flex flex-col sm:flex-row gap-2.5 sm:gap-3 items-stretch sm:items-center">
        <input
          type="text"
          value={candidate}
          onChange={(e) => setCandidate(e.target.value)}
          placeholder="候補を入力（例：Sora / Kaito / Haru）"
          aria-label="プレイヤーネーム候補"
          className="flex-1 min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-600/20"
        />
        <div className="text-xs font-mono-tabular px-3 py-2.5 rounded-lg bg-white border border-slate-200 text-slate-600 whitespace-nowrap">
          文字数：{trimmed.length}文字 {!hasDigitsOnlyOrEmpty && (isAppropriateLength ? '（適正）' : '（2〜14文字推奨）')}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
        {[
          { key: 'noRealName' as const, label: '本名（フルネーム・個人特定できる番号）を含んでいない' },
          { key: 'readable' as const, label: '実況・解説者や初対面の部員が声に出して読みやすい' },
          { key: 'cleanMeaning' as const, label: '差別語・攻撃的表現・不適切なスラングを含まない' },
          { key: 'shortEnough' as const, label: '英語・日本語とも入力しやすく、コール時に呼びやすい' },
        ].map((item) => (
          <label
            key={item.key}
            className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-white p-3 min-h-[44px] cursor-pointer hover:bg-slate-50 transition-colors"
          >
            <input
              type="checkbox"
              checked={checks[item.key]}
              onChange={(e) => setChecks((prev) => ({ ...prev, [item.key]: e.target.checked }))}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-cyan-600 focus:ring-cyan-600 shrink-0"
            />
            <span className="text-slate-700 leading-snug">{item.label}</span>
          </label>
        ))}
      </div>

      {trimmed.length > 0 && (
        <div
          className={`mt-3 flex items-center gap-2 rounded-lg px-3.5 py-2.5 text-xs font-medium ${
            allChecked
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              : 'bg-amber-50 text-amber-900 border border-amber-200'
          }`}
        >
          {allChecked ? (
            <>
              <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
              <span>「{trimmed}」はすべての安全基準を満たしています。先輩・顧問に共有して確定しましょう。</span>
            </>
          ) : (
            <>
              <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
              <span>4つのチェック項目すべてを確認してから活動名として登録してください。</span>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export const DiscordNicknameBuilder: React.FC = () => {
  const [grade, setGrade] = useState('1年');
  const [activityName, setActivityName] = useState('タロウ');
  const [copied, setCopied] = useState(false);

  const formattedName = `${grade}_${activityName.trim() || '活動名'}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedName);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 sm:p-5 print-avoid-break">
      <h4 className="text-sm font-bold text-slate-900">サーバーニックネーム生成・確認ツール</h4>
      <p className="text-xs text-slate-600 mt-1">
        部のDiscordサーバーに入ったら、以下のルール通りに「サーバーニックネーム」を変更してください。
      </p>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
        <div className="sm:col-span-3">
          <label htmlFor="discord-grade" className="block text-xs font-medium text-slate-700 mb-1">
            学年・立場
          </label>
          <select
            id="discord-grade"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 focus:border-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-600/20"
          >
            <option value="1年">1年</option>
            <option value="2年">2年</option>
            <option value="3年">3年</option>
            <option value="顧問">顧問</option>
          </select>
        </div>

        <div className="sm:col-span-5">
          <label htmlFor="discord-actname" className="block text-xs font-medium text-slate-700 mb-1">
            活動名（プレイヤーネーム）
          </label>
          <input
            id="discord-actname"
            type="text"
            value={activityName}
            onChange={(e) => setActivityName(e.target.value)}
            placeholder="例：タロウ"
            className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 focus:border-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-600/20"
          />
        </div>

        <div className="sm:col-span-4 flex items-center justify-between gap-2 rounded-lg border border-cyan-600/40 bg-white px-3.5 py-2 min-h-[44px]">
          <div className="min-w-0">
            <span className="block text-[11px] text-slate-500">設定する表示名</span>
            <span className="block truncate text-sm font-bold font-mono-tabular text-slate-900">{formattedName}</span>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="no-print inline-flex items-center gap-1 px-3 py-2 min-h-[36px] text-xs font-medium rounded-md bg-slate-900 text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
            {copied ? '完了' : 'コピー'}
          </button>
        </div>
      </div>
    </div>
  );
};
