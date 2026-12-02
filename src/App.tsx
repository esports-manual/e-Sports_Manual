import React, { useEffect, useState } from 'react';
import {
  Printer,
  Download,
  Monitor,
  ShieldAlert,
  Users,
  Calendar,
  Target,
  MessageSquare,
  TrendingUp,
  ClipboardCheck,
  BookOpen,
  Menu,
  X,
  CheckCircle2,
  AlertOctagon,
  Laptop,
  Headphones,
  Mail,
  Smartphone,
} from 'lucide-react';
import {
  ANNUAL_SCHEDULE,
  AUDIENCE_FILTERS,
  AudienceCategory,
  CHAPTERS,
  COMPLIANCE_RULES,
  DISCORD_CHANNELS,
  PRACTICE_FOUR_STEPS,
  WEEKLY_PC_ROTATION,
  WEEKLY_PRACTICE_MENU,
  WINDOWS_SHORTCUTS,
} from './data/manualData';
import { MandalaChart } from './components/MandalaChart';
import { HandoverChecklist } from './components/HandoverChecklist';
import {
  DiscordDownloadLinks,
  DiscordNicknameBuilder,
  PlayerNameChecker,
} from './components/InteractiveTools';
import { downloadStandaloneHtml } from './utils/exportSingleHtml';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallButton';

export default function App() {
  const [audienceFilter, setAudienceFilter] = useState<AudienceCategory>('all');
  const [activeChapter, setActiveChapter] = useState<string>('chapter-1');
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [gearImgFailed, setGearImgFailed] = useState(false);

  const visibleChapters = CHAPTERS.filter(
    (ch) => audienceFilter === 'all' || ch.audiences.includes(audienceFilter)
  );

  const isChapterVisible = (id: string) => {
    if (audienceFilter === 'all') return true;
    const found = CHAPTERS.find((c) => c.id === id);
    return found ? found.audiences.includes(audienceFilter) : true;
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveChapter(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0.05 }
    );

    CHAPTERS.forEach((ch) => {
      const el = document.getElementById(ch.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [audienceFilter]);

  const handleNavJump = (chapterId: string) => {
    if (!isChapterVisible(chapterId)) {
      setAudienceFilter('all');
    }
    setMobileTocOpen(false);
    setTimeout(() => {
      const el = document.getElementById(chapterId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 30);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Bar: Strict 3-zone contract */}
      <header className="no-print sticky top-0 z-40 border-b border-slate-800 bg-slate-900/95 backdrop-blur-sm text-white">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-3 sm:gap-8">
          {/* Zone 1: Brand Title */}
          <a
            href="#top"
            className="text-sm sm:text-lg font-bold tracking-tight text-white truncate min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
          >
            <span className="sm:hidden">高校eスポーツ部 マニュアル</span>
            <span className="hidden sm:inline">高校eスポーツ部 運営・活動マニュアル</span>
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-300" aria-label="主要セクション">
            <a
              href="#chapter-1"
              onClick={(e) => {
                e.preventDefault();
                handleNavJump('chapter-1');
              }}
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              理念と規律
            </a>
            <a
              href="#chapter-4"
              onClick={(e) => {
                e.preventDefault();
                handleNavJump('chapter-4');
              }}
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              準備とDiscord
            </a>
            <a
              href="#chapter-5"
              onClick={(e) => {
                e.preventDefault();
                handleNavJump('chapter-5');
              }}
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              大会と目標
            </a>
            <a
              href="#chapter-8"
              onClick={(e) => {
                e.preventDefault();
                handleNavJump('chapter-8');
              }}
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              練習と引継ぎ
            </a>
          </nav>

          {/* Zone 3: 1 primary CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setMobileTocOpen((v) => !v)}
              aria-label="目次メニューを開く"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-700 text-slate-200 hover:bg-slate-800 transition-colors"
            >
              {mobileTocOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 min-h-[40px] text-xs sm:text-sm font-semibold rounded-lg bg-cyan-600 text-white hover:bg-cyan-500 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="sm:hidden">PDF印刷</span>
              <span className="hidden sm:inline">印刷 / PDF保存</span>
            </button>
          </div>
        </div>

        {/* Mobile Drawer TOC */}
        {mobileTocOpen && (
          <div className="lg:hidden border-t border-slate-800 bg-slate-900 px-3 py-3 max-h-[70vh] overflow-y-auto">
            <p className="text-xs font-semibold text-slate-400 mb-2">章を選択して移動</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {CHAPTERS.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => handleNavJump(ch.id)}
                  className={`flex items-center gap-2.5 text-left px-3 py-2.5 min-h-[44px] rounded-lg text-sm transition-colors ${
                    activeChapter === ch.id
                      ? 'bg-slate-800 text-cyan-300 font-semibold'
                      : 'text-slate-300 hover:bg-slate-800/70'
                  }`}
                >
                  <span className="font-mono-tabular text-xs text-cyan-400 shrink-0">{ch.number}</span>
                  <span className="truncate">{ch.shortTitle}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="top" className="bg-slate-900 text-white border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-cyan-300">
                <span>部員・新入生・顧問教員 共通ハンドブック</span>
                <span aria-hidden="true">·</span>
                <span>自主運営＆引き継ぎ対応</span>
              </div>

              <h1 className="mt-2.5 text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
                <span className="block">高校eスポーツ部</span>
                <span className="block">活動・運営マニュアル</span>
              </h1>

              <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                新入部員のオンボーディングからコンプライアンス規範、全国大会に向けた目標設計、顧問の先生や部長が交代してもスムーズに引き継げる運用ルールまでを体系化した公式ガイドです。
              </p>

              <div className="no-print mt-5 sm:mt-6 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={() => handleNavJump('chapter-6')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-500 transition-colors whitespace-nowrap shrink-0"
                >
                  <Target className="w-4 h-4" aria-hidden="true" />
                  マンダラチャートを作成する
                </button>
                <button
                  type="button"
                  onClick={downloadStandaloneHtml}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-slate-600 bg-slate-800 text-slate-100 text-sm font-medium hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  単一HTMLファイルを保存 (.html)
                </button>
                <PWAInstallButton />
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-44 sm:h-60 lg:h-full min-h-[176px] rounded-xl overflow-hidden border border-slate-700 bg-slate-800">
                {!heroImgFailed ? (
                  <img
                    src="/src/assets/images/hero_esports_clubroom_1795105194469.jpg"
                    alt="高校eスポーツ部の活動スペースと共有パソコン環境"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full min-h-[176px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-800 to-slate-900">
                    <Monitor className="w-10 h-10 text-cyan-400 mb-2" aria-hidden="true" />
                    <p className="text-sm font-semibold text-white">高校eスポーツ部 活動環境</p>
                    <p className="text-xs text-slate-400 mt-1">チーム連携・自主運営・引き継ぎ標準ガイド</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Club Principles Snapshot Row (Universal across schools) */}
          <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
            <div className="rounded-lg bg-slate-800/70 border border-slate-700/80 px-3 py-2.5 sm:px-4 sm:py-3">
              <p className="text-[11px] sm:text-xs text-slate-400">活動の基盤</p>
              <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm font-bold text-white">リアルでの対話と協働</p>
            </div>
            <div className="rounded-lg bg-slate-800/70 border border-slate-700/80 px-3 py-2.5 sm:px-4 sm:py-3">
              <p className="text-[11px] sm:text-xs text-slate-400">最重要規範</p>
              <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm font-bold text-white">ネットリテラシー・礼儀</p>
            </div>
            <div className="rounded-lg bg-slate-800/70 border border-slate-700/80 px-3 py-2.5 sm:px-4 sm:py-3">
              <p className="text-[11px] sm:text-xs text-slate-400">主な目標大会</p>
              <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm font-bold text-white">STAGE:0・NASEF選手権</p>
            </div>
            <div className="rounded-lg bg-slate-800/70 border border-slate-700/80 px-3 py-2.5 sm:px-4 sm:py-3">
              <p className="text-[11px] sm:text-xs text-slate-400">育成と継続</p>
              <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm font-bold text-white">自主練習と標準引き継ぎ</p>
            </div>
          </div>
        </div>
      </section>

      {/* Audience Filter Bar */}
      <div className="no-print border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-3">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2.5">
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg" role="tablist" aria-label="目的別フィルター">
              {AUDIENCE_FILTERS.map((f) => {
                const isActive = audienceFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setAudienceFilter(f.id)}
                    className={`px-2.5 sm:px-3 py-2 sm:py-1.5 min-h-[40px] sm:min-h-0 text-xs sm:text-sm font-medium rounded-md transition-colors truncate ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-slate-500">
              {AUDIENCE_FILTERS.find((f) => f.id === audienceFilter)?.description}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Workspace: Sidebar TOC + 9 Chapters */}
      <div className="mx-auto max-w-7xl w-full px-3 sm:px-6 lg:px-8 py-5 sm:py-8 lg:py-10 flex-1 print-full-width">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Desktop Sticky Sidebar */}
          <aside className="no-print hidden lg:block w-72 shrink-0 sticky top-24">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
                <h2 className="text-xs font-bold tracking-wide text-slate-500">マニュアル目次</h2>
                <span className="text-xs font-mono-tabular text-slate-400">
                  {visibleChapters.length} / {CHAPTERS.length}章
                </span>
              </div>
              <nav className="space-y-1" aria-label="章別目次">
                {CHAPTERS.map((ch) => {
                  const shown = isChapterVisible(ch.id);
                  const isActive = activeChapter === ch.id;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => handleNavJump(ch.id)}
                      className={`w-full text-left flex items-start gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors ${
                        !shown
                          ? 'opacity-45 text-slate-400 hover:bg-slate-50'
                          : isActive
                          ? 'bg-cyan-50 text-cyan-900 font-semibold'
                          : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      <span
                        className={`font-mono-tabular text-xs mt-0.5 shrink-0 ${
                          isActive && shown ? 'text-cyan-700 font-bold' : 'text-slate-400'
                        }`}
                      >
                        {ch.number}
                      </span>
                      <span className="leading-snug">{ch.shortTitle}</span>
                    </button>
                  );
                })}
              </nav>

              <div className="mt-4 pt-3 border-t border-slate-100 space-y-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  冊子として印刷 / PDF保存
                </button>
                <button
                  type="button"
                  onClick={downloadStandaloneHtml}
                  className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  オフライン用HTML保存
                </button>
              </div>
            </div>
          </aside>

          {/* Main Chapters Column */}
          <main className="flex-1 min-w-0 space-y-5 sm:space-y-8 print-full-width">
            {/* Print-only Cover Header */}
            <div className="hidden print:block border-b-2 border-slate-900 pb-4 mb-6">
              <p className="text-xs text-slate-500">高等学校 eスポーツ部 公式活動ハンドブック</p>
              <h1 className="text-2xl font-bold text-slate-900 mt-1">
                高校eスポーツ部
                <br />
                活動・運営マニュアル
              </h1>
              <p className="text-xs text-slate-600 mt-1">
                対象：全部員・新入部員・顧問教員・保護者 ／ 目的：自主運営および引き継ぎ標準化
              </p>
            </div>

            {/* Early-page Discord Official Download Section */}
            <div id="discord-download">
              <DiscordDownloadLinks />
            </div>

            {/* ==================== 第1章 ==================== */}
            {isChapterVisible('chapter-1') && (
              <section id="chapter-1" className="print-section rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-4 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-medium text-cyan-700">
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>第1章</span>
                  <span aria-hidden="true">·</span>
                  <span>部の理念と価値（全部員・顧問・保護者共通）</span>
                </div>
                <h2 className="mt-2 text-xl sm:text-2xl font-bold text-slate-900 pb-4 border-b border-slate-200">
                  eスポーツとは？（部の理念と価値）
                </h2>

                <div className="mt-5 space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed max-w-3xl">
                  <p>
                    eスポーツ（エレクトロニック・スポーツ）は、家でひとり気ままに遊ぶ「娯楽としてのゲーム」とは根本的に異なります。定められたルールとスポーツマンシップのもとで技術を競い、勝敗を通じて仲間と成長し合う<strong>「現代の競技スポーツ」</strong>であり、学校教育の一環としての部活動です。
                  </p>
                  <p>
                    私たちが最も大切にしているのは、画面の向こうの勝敗やランクだけではありません。<strong>「同じ部室にリアルで集まり、顔を見て挨拶を交わし、相談しながら活動する姿」</strong>そのものです。大会での勝利を目指しながらも、人としての礼儀やチームワークを育む場であることが、学校でeスポーツ部として活動する最大の意義です。
                  </p>
                </div>

                <h3 className="mt-8 text-base sm:text-lg font-bold text-slate-900">
                  eスポーツ部での活動を通じて得られる3つの力
                </h3>
                <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 print-avoid-break">
                    <p className="text-xs font-mono-tabular font-semibold text-cyan-700">SKILL 01</p>
                    <h4 className="mt-1 text-base font-bold text-slate-900">ITリテラシーと関心</h4>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      PCのスペック（CPU・GPU・メモリ）、通信回線（Ping値）、セキュリティ（二段階認証やアカウント管理）など、社会に出てから必ず役立つITの仕組みに自然と興味を持ち、自分で調べて対処できる基礎力が養われます。
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 print-avoid-break">
                    <p className="text-xs font-mono-tabular font-semibold text-cyan-700">SKILL 02</p>
                    <h4 className="mt-1 text-base font-bold text-slate-900">実践的なPCスキル</h4>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      スマートフォン世代にとって不足しがちなWindowsの基本操作、ファイル管理、ブラインドタッチ（タイピング能力）、ショートカットキーの活用力が、日々の活動を通じて大学進学や就職後にそのまま通用するレベルまで身につきます。
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 print-avoid-break">
                    <p className="text-xs font-mono-tabular font-semibold text-cyan-700">SKILL 03</p>
                    <h4 className="mt-1 text-base font-bold text-slate-900">高度なコミュニケーション能力</h4>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      戦況を一瞬で仲間に伝える正確な「報連相（コール）」、思い通りにいかない時に感情をコントロールするアンガーマネジメント、意見がぶつかった際に建設的な解決策を探る協調性など、実社会で最も求められる対人能力が鍛えられます。
                    </p>
                  </div>
                </div>

                <div className="mt-7 print-avoid-break">
                  <h3 className="text-base font-bold text-slate-900 mb-3">
                    部員全員が身につける基本Windowsショートカットキー
                  </h3>
                  {/* Mobile Card List */}
                  <div className="md:hidden space-y-2.5">
                    {WINDOWS_SHORTCUTS.map((sc) => (
                      <div key={sc.keys} className="rounded-lg border border-slate-200 bg-slate-50/70 p-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-tabular text-xs font-bold text-cyan-800 bg-cyan-50 border border-cyan-200 rounded px-2 py-0.5">
                            {sc.keys}
                          </span>
                          <span className="text-xs font-semibold text-slate-900">{sc.action}</span>
                        </div>
                        <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{sc.usage}</p>
                      </div>
                    ))}
                  </div>
                  {/* Desktop Table */}
                  <div className="hidden md:block overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead className="bg-slate-100 text-slate-700">
                        <tr>
                          <th className="py-2.5 px-4 font-semibold border-b border-slate-200">キー操作</th>
                          <th className="py-2.5 px-4 font-semibold border-b border-slate-200">機能</th>
                          <th className="py-2.5 px-4 font-semibold border-b border-slate-200">部活・進路での活用場面</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 bg-white">
                        {WINDOWS_SHORTCUTS.map((sc) => (
                          <tr key={sc.keys}>
                            <td className="py-2.5 px-4 font-mono-tabular font-semibold text-slate-900 whitespace-nowrap">
                              {sc.keys}
                            </td>
                            <td className="py-2.5 px-4 text-slate-800">{sc.action}</td>
                            <td className="py-2.5 px-4 text-slate-600">{sc.usage}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            )}

            {/* ==================== 第2章 ==================== */}
            {isChapterVisible('chapter-2') && (
              <section id="chapter-2" className="print-section rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-4 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-medium text-cyan-700">
                  <Laptop className="w-4 h-4" aria-hidden="true" />
                  <span>第2章</span>
                  <span aria-hidden="true">·</span>
                  <span>入部準備・デバイス・共有PC運用ルール</span>
                </div>
                <h2 className="mt-2 text-xl sm:text-2xl font-bold text-slate-900 pb-4 border-b border-slate-200">
                  入部準備と環境構築
                </h2>

                <h3 className="mt-6 text-base sm:text-lg font-bold text-slate-900">
                  入部にあたり予め用意すべき必須アイテム（3点）
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  学校に備え付けのPCを利用できる環境であれば、最初から高価なゲーミング機材を購入する必要はありません。まずは以下の3つを各自で準備してください。
                </p>

                <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 print-avoid-break">
                    <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                      <Smartphone className="w-4 h-4 text-cyan-700" aria-hidden="true" />
                      1. スマートフォン
                    </div>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      部内の連絡ツール（Discord）の確認、およびゲームアカウントや大会サイトの「2段階認証（セキュリティ確認）」に必須となります。
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 print-avoid-break">
                    <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                      <Mail className="w-4 h-4 text-cyan-700" aria-hidden="true" />
                      2. 個人用メールアドレス
                    </div>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      ゲームアカウント登録や大会エントリーに使用します。卒業後に使えなくなる学校配布アドレスや保護者のアドレスは避け、自分専用のフリーメール（Gmail等）を作成してください。
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 print-avoid-break">
                    <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                      <MessageSquare className="w-4 h-4 text-cyan-700" aria-hidden="true" />
                      3. Discordアカウント
                    </div>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      連絡網・欠席報告・作戦会議（ボイスチャット）のすべてで使用します。アカウント作成後、第7章の手順に従って部のサーバーへ参加します。
                    </p>
                  </div>
                </div>

                <h3 className="mt-8 text-base sm:text-lg font-bold text-slate-900">
                  ステップアップ用：マイデバイスを揃えるメリットと選び方
                </h3>
                <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center print-avoid-break">
                  <div className="lg:col-span-5">
                    <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[4/3]">
                      {!gearImgFailed ? (
                        <img
                          src="/src/assets/images/setup_peripherals_desk_1795105194342.jpg"
                          alt="コンパクトキーボード、ゲーミングマウス、デスクマット、ヘッドセットの配置例"
                          referrerPolicy="no-referrer"
                          onError={() => setGearImgFailed(true)}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                          <Headphones className="w-8 h-8 text-slate-500 mb-2" aria-hidden="true" />
                          <p className="text-xs font-medium text-slate-600">マイデバイス構成イメージ</p>
                        </div>
                      )}
                    </div>
                    <p className="mt-2 text-xs text-slate-500">
                      図2-1：持ち運びしやすい標準的なマイデバイス一式（有線イヤホンでの代用も可）
                    </p>
                  </div>

                  <div className="lg:col-span-7 space-y-3 text-sm text-slate-700 leading-relaxed">
                    <p>
                      部のPCには標準の事務用デバイスが備え付けられていることが多いですが、<strong>複数人でPCを共有する部室環境では、自分の手になじむ「マイデバイス」を持参すると競技力と衛生面の両方で大きなメリット</strong>があります。
                    </p>
                    <ul className="space-y-2 list-disc pl-5 text-slate-700">
                      <li>
                        <strong>ゲーミングマウス ＆ マウスパッド（優先度・高）：</strong>
                        事務用マウスは素早く動かすとセンサーが飛びやすく、精密な操作が困難です。軽量なゲーミングマウス（5,000円前後〜）と大きめの布製マウスパッドを揃えるだけで操作精度が劇的に向上します。
                      </li>
                      <li>
                        <strong>定位感の良いイヤホン / ヘッドセット（優先度・高）：</strong>
                        音の情報や方向を正確に聞き分けるために重要です。部室からの持ち運びやすさと衛生面を考えると、まずはカナル型などの<strong>有線イヤホン＋変換プラグ</strong>でも十分戦えます。
                      </li>
                      <li>
                        <strong>コンパクトキーボード（優先度・中）：</strong>
                        複数キーの同時押しに対応したモデルだと誤作動が減ります。テンキーがないコンパクトなサイズは通学カバンに入れやすく、マウスを動かすスペースも広く確保できます。
                      </li>
                    </ul>
                  </div>
                </div>

                <h3 className="mt-8 text-base sm:text-lg font-bold text-slate-900">
                  共有PCを複数部員で使う交代制・曜日運用モデル
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  PC台数に対して部員数が多い場合でも、全員が公平にプレイし、かつチーム戦の質を高められるように曜日や時間でローテーションを組みます。
                </p>
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {WEEKLY_PC_ROTATION.map((rot) => (
                    <div key={rot.day} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 print-avoid-break">
                      <div className="flex items-center gap-2 text-xs font-semibold text-cyan-700">
                        <span className="font-mono-tabular">{rot.day}</span>
                        <span aria-hidden="true">·</span>
                        <span>{rot.focus}</span>
                      </div>
                      <p className="mt-2 text-sm text-slate-700 leading-relaxed">{rot.operation}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* ==================== 第3章 ==================== */}
            {isChapterVisible('chapter-3') && (
              <section id="chapter-3" className="print-section rounded-xl sm:rounded-2xl border border-red-200 bg-white p-4 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-semibold text-red-700">
                  <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                  <span>第3章</span>
                  <span aria-hidden="true">·</span>
                  <span>最重要規範・コンプライアンス</span>
                </div>
                <h2 className="mt-2 text-xl sm:text-2xl font-bold text-slate-900 pb-4 border-b border-slate-200">
                  【最重要】コンプライアンスとネットリテラシー
                </h2>

                <div className="mt-5 rounded-xl border border-red-200 bg-red-50/70 p-4 sm:p-5 print-avoid-break">
                  <div className="flex items-start gap-3">
                    <AlertOctagon className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="text-sm text-red-950 leading-relaxed">
                      <p className="font-bold">なぜ、これがマニュアルの中で「最重要」なのか</p>
                      <p className="mt-1">
                        オンラインゲームやSNSでの不適切な言動は、「個人の悪ふざけ」「匿名だから大丈夫」では済まされません。ひとつの不適切なIDや暴言スクリーンショットが拡散すれば、<strong>「チーム全体の大会出場停止・失格」</strong>や<strong>「学校全体の信用失墜・部活動の存続危機」</strong>に直結します。私たちは高校の名前を背負って活動している自覚を常に持ちます。
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  {COMPLIANCE_RULES.map((rule) => (
                    <div key={rule.category} className="rounded-xl border border-slate-200 bg-white p-5 print-avoid-break">
                      <h3 className="text-base font-bold text-slate-900">{rule.category}</h3>
                      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="rounded-lg border border-red-200 bg-red-50/40 p-3.5">
                          <p className="text-xs font-bold text-red-700 mb-1">絶対に禁止（NG例）</p>
                          <p className="text-sm text-slate-800 leading-relaxed">{rule.ngExamples}</p>
                        </div>
                        <div className="rounded-lg border border-emerald-200 bg-emerald-50/40 p-3.5">
                          <p className="text-xs font-bold text-emerald-800 mb-1">部の標準ルール（OK基準）</p>
                          <p className="text-sm text-slate-800 leading-relaxed">{rule.okStandards}</p>
                        </div>
                      </div>
                      <p className="mt-3 text-xs text-slate-600">
                        <strong className="text-slate-800">違反時のリスク：</strong>
                        {rule.consequence}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* ==================== 第4章 ==================== */}
            {isChapterVisible('chapter-4') && (
              <section id="chapter-4" className="print-section rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-4 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-medium text-cyan-700">
                  <Users className="w-4 h-4" aria-hidden="true" />
                  <span>第4章</span>
                  <span aria-hidden="true">·</span>
                  <span>新入部員オンボーディング</span>
                </div>
                <h2 className="mt-2 text-xl sm:text-2xl font-bold text-slate-900 pb-4 border-b border-slate-200">
                  入部後最初に行うべきステップ
                </h2>

                <div className="mt-6 space-y-5">
                  <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-5 print-avoid-break">
                    <div className="flex items-center gap-2 text-xs font-mono-tabular font-bold text-cyan-700">
                      <span>STEP 01</span>
                      <span aria-hidden="true">·</span>
                      <span>対面の場づくり</span>
                    </div>
                    <h3 className="mt-1 text-base font-bold text-slate-900">オリエンテーションの開催</h3>
                    <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                      新入部員を迎えたら、いきなりゲームを起動するのではなく、まず部室に集まってオリエンテーションを行います。新入生同士はもちろん、先輩とも打ち解けられるよう、自己紹介や好きなタイトルを話すアイスブレイクを実施します。あわせて部室PCの起動・終了手順、鍵の管理、清掃のルールを共有します。
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-5 print-avoid-break">
                    <div className="flex items-center gap-2 text-xs font-mono-tabular font-bold text-cyan-700">
                      <span>STEP 02</span>
                      <span aria-hidden="true">·</span>
                      <span>ネット上の安全と品位</span>
                    </div>
                    <h3 className="mt-1 text-base font-bold text-slate-900">活動名（プレイヤーネーム）の決定</h3>
                    <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                      個人情報を守るため<strong>本名は絶対に使わず</strong>、かつ大会公式配信で実況・解説の方にフルで読み上げられても恥ずかしくない健全なニックネームを決めます。一度決めると大会登録やDiscordニックネームとして長く使うため、下のチェックツールで確認してから確定させましょう。
                    </p>
                    <PlayerNameChecker />
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-5 print-avoid-break">
                    <div className="flex items-center gap-2 text-xs font-mono-tabular font-bold text-cyan-700">
                      <span>STEP 03</span>
                      <span aria-hidden="true">·</span>
                      <span>競技タイトルと交代運用</span>
                    </div>
                    <h3 className="mt-1 text-base font-bold text-slate-900">体験期間とメインタイトルの選択</h3>
                    <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                      入部直後から1つのゲームに無理に絞る必要はありません。まずは2〜3週間の体験期間を設け、部内で活動している複数の競技タイトル（FPS、MOBA、バトルロイヤル、格闘ゲームなど各校の採用タイトル）に触れてみましょう。その上で「自分が大会を目指して本気で取り組みたいメインタイトル」を決定し、PCの曜日割りや交代ルールを全員で共有します。
                    </p>
                  </div>
                </div>
              </section>
            )}

            {/* ==================== 第5章 ==================== */}
            {isChapterVisible('chapter-5') && (
              <section id="chapter-5" className="print-section rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-4 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-medium text-cyan-700">
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>第5章</span>
                  <span aria-hidden="true">·</span>
                  <span>年間カレンダー・2大大会・練成会</span>
                </div>
                <h2 className="mt-2 text-xl sm:text-2xl font-bold text-slate-900 pb-4 border-b border-slate-200">
                  年間スケジュールと目標大会
                </h2>

                <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4 print-avoid-break">
                  <div className="rounded-xl border border-cyan-200 bg-cyan-50/40 p-5">
                    <p className="text-xs font-mono-tabular font-semibold text-cyan-800">夏（6月〜8月頃）</p>
                    <h3 className="mt-1 text-lg font-bold text-slate-900">STAGE:0（ステージゼロ）</h3>
                    <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                      国内最大級の高校対抗eスポーツ大会。夏の大きな目標として、まずは地区予選・オンライン予選での<strong>「初戦突破」</strong>やブロック上位進出をチーム全員の共通目標として照準を合わせます。
                    </p>
                  </div>
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-5">
                    <p className="text-xs font-mono-tabular font-semibold text-emerald-800">秋（10月〜12月頃）</p>
                    <h3 className="mt-1 text-lg font-bold text-slate-900">NASEF JAPAN 全日本高校eスポーツ選手権</h3>
                    <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                      秋〜冬にかけて開催される全国の高校生が競う公式大会。夏の大会で見つかった課題を修正し、ここでも<strong>「初戦突破・さらにその先の本戦進出」</strong>を目指して年間を通じた実力を測ります。
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/70 p-5 print-avoid-break">
                  <h3 className="text-base font-bold text-slate-900">
                    他校・eスポーツ専門学校との「練成会（合同練習試合）」への積極参加
                  </h3>
                  <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                    公式大会の雰囲気や緊張感は、部内での練習試合だけでは体験できません。近隣のeスポーツ専門学校や他校が開催する「練成会」には、日程が合うメンバーで積極的に参加しましょう。他校の生徒の立ち回りや挨拶・礼儀を間近で見ることが、自分たちの実力を客観視する何よりの刺激と学びになります。
                  </p>
                </div>

                {/* Mobile Annual Schedule Cards */}
                <div className="mt-5 md:hidden space-y-3 print-avoid-break">
                  {ANNUAL_SCHEDULE.map((row) => (
                    <div key={row.period} className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                      <div className="flex items-center gap-2 text-xs font-semibold text-cyan-800">
                        <span className="font-mono-tabular">{row.period}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-slate-900">{row.phase}</span>
                      </div>
                      <div className="mt-2 space-y-1.5 text-xs leading-relaxed">
                        <p className="text-slate-700">
                          <strong className="text-slate-900">部員：</strong>
                          {row.studentTask}
                        </p>
                        <p className="text-slate-600">
                          <strong className="text-slate-800">顧問：</strong>
                          {row.advisorTask}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Desktop Annual Schedule Table */}
                <div className="hidden md:block mt-6 overflow-x-auto rounded-xl border border-slate-200 print-avoid-break">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead className="bg-slate-100 text-slate-700">
                      <tr>
                        <th className="py-2.5 px-4 font-semibold border-b border-slate-200 whitespace-nowrap">時期</th>
                        <th className="py-2.5 px-4 font-semibold border-b border-slate-200">主な活動フェーズ</th>
                        <th className="py-2.5 px-4 font-semibold border-b border-slate-200">部員の動き</th>
                        <th className="py-2.5 px-4 font-semibold border-b border-slate-200">顧問の先生への確認事項</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {ANNUAL_SCHEDULE.map((row) => (
                        <tr key={row.period}>
                          <td className="py-3 px-4 font-mono-tabular font-semibold text-slate-900 whitespace-nowrap align-top">
                            {row.period}
                          </td>
                          <td className="py-3 px-4 font-semibold text-slate-800 align-top">{row.phase}</td>
                          <td className="py-3 px-4 text-slate-600 align-top leading-relaxed">{row.studentTask}</td>
                          <td className="py-3 px-4 text-slate-600 align-top leading-relaxed">{row.advisorTask}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Advisor Reminder Box */}
                <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 sm:p-5 print-avoid-break">
                  <h3 className="text-base font-bold text-emerald-950 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
                    顧問の先生向け：大会エントリー手続き・必要書類リマインダー
                  </h3>
                  <p className="mt-2 text-sm text-emerald-900 leading-relaxed">
                    ゲームの技術指導ができなくても、大会出場の「公的承認」や学校生活との調整は顧問の先生のサポートが不可欠です。エントリー締切の2〜3週間前を目安に、部長と以下を確認してください。
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm text-emerald-950 list-disc pl-5">
                    <li><strong>在学証明書・学校長承諾書：</strong> 事務室発行や公印が必要な書類は発行に数日かかるため早めに手配する。</li>
                    <li><strong>保護者同意書：</strong> 大会主催者指定の書式（またはWeb同意フォーム）の提出漏れがないか確認する。</li>
                    <li><strong>学校メールアドレスでの代表連絡先登録：</strong> 卒業で失効しない顧問管理の連絡窓口を維持する。</li>
                    <li><strong>休日開催・遠征時の出欠および定期考査前の活動時間調整：</strong> 学業との両立を最優先にスケジュールを確認する。</li>
                  </ul>
                </div>
              </section>
            )}

            {/* ==================== 第6章 ==================== */}
            {isChapterVisible('chapter-6') && (
              <section id="chapter-6" className="print-section rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-4 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-medium text-cyan-700">
                  <Target className="w-4 h-4" aria-hidden="true" />
                  <span>第6章</span>
                  <span aria-hidden="true">·</span>
                  <span>目標の階層化とマンダラチャート</span>
                </div>
                <h2 className="mt-2 text-xl sm:text-2xl font-bold text-slate-900 pb-4 border-b border-slate-200">
                  目標設定のフレームワーク
                </h2>

                <p className="mt-4 text-sm sm:text-base text-slate-700 leading-relaxed max-w-3xl">
                  「なんとなく集まって、なんとなくランクマッチを回す」だけでは、目標とする大会で勝ち進むことは難しくなります。限られた部活時間と機材で結果を出すために、目標を以下の3つの階層に分けて明確にします。
                </p>

                <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 print-avoid-break">
                  <div className="rounded-xl border border-slate-200 bg-slate-900 text-white p-4">
                    <p className="text-xs font-mono-tabular text-cyan-300">TIER 1 · 大目標（チーム）</p>
                    <h3 className="mt-1 text-base font-bold">大会での到達点</h3>
                    <p className="mt-1.5 text-sm text-slate-300">
                      例：「夏のSTAGE:0 初戦突破」「秋のNASEF 予選ブロック突破」など、チーム全員が同じ方向を向く旗印。
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs font-mono-tabular text-cyan-700 font-semibold">TIER 2 · 小目標（月・週単位）</p>
                    <h3 className="mt-1 text-base font-bold text-slate-900">連携・戦術の習熟</h3>
                    <p className="mt-1.5 text-sm text-slate-600">
                      例：「週次のチーム練習で連携パターンを2つ完成させる」「基本戦術を全部員が共有する」。
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs font-mono-tabular text-emerald-700 font-semibold">TIER 3 · 個人目標（毎日）</p>
                    <h3 className="mt-1 text-base font-bold text-slate-900">個人のランク・基礎習慣</h3>
                    <p className="mt-1.5 text-sm text-slate-600">
                      例：「目標ランク到達」「練習前の基礎トレーニング15分」「プレー中の報告を簡潔に行う」。
                    </p>
                  </div>
                </div>

                {/* Interactive Mandala Chart */}
                <MandalaChart />
              </section>
            )}

            {/* ==================== 第7章 ==================== */}
            {isChapterVisible('chapter-7') && (
              <section id="chapter-7" className="print-section rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-4 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-medium text-cyan-700">
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>第7章</span>
                  <span aria-hidden="true">·</span>
                  <span>連絡網・サーバー設定・運用手順</span>
                </div>
                <h2 className="mt-2 text-xl sm:text-2xl font-bold text-slate-900 pb-4 border-b border-slate-200">
                  Discord（ディスコード）完全操作ガイド
                </h2>

                <div className="mt-4 space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed max-w-3xl">
                  <p>
                    <strong>そもそもDiscordとは？：</strong> 高校の部活動に置き換えると、部の<strong>「職員室兼・部室連絡ノート」</strong>です。日々の連絡事項、大会要項の共有、欠席連絡、オンライン時の作戦会議（ボイスチャット）や画面共有を使った反省会まで、部のコミュニケーションを一つにまとめる必須ツールです。
                  </p>
                </div>

                {/* Critical Distinction: Username vs Server Nickname */}
                <div className="mt-6 rounded-xl border border-cyan-200 bg-cyan-50/40 p-5 print-avoid-break">
                  <h3 className="text-base font-bold text-slate-900">
                    最重要ポイント：「ユーザー名」と「サーバーニックネーム」の違い
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
                    別のゲームコミュニティや友達と使っているアカウントをそのまま部のサーバーに入れると、「誰が誰だか分からない」「学年が分からない」という混乱が起きます。必ず以下の違いを理解し、部のサーバー内だけ名前を切り替えましょう。
                  </p>

                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-lg border border-slate-200 bg-white p-4">
                      <p className="text-xs font-mono-tabular font-semibold text-slate-500">グローバル設定</p>
                      <h4 className="mt-1 text-sm font-bold text-slate-900">ユーザー名（アカウント名）</h4>
                      <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        Discord全体で共通して使う自分のアカウント名（例：<span className="font-mono-tabular">taro_99</span>）。外部サーバーでも表示されるため、変更すると友達との通話に影響が出ます。
                      </p>
                    </div>
                    <div className="rounded-lg border border-cyan-300 bg-white p-4">
                      <p className="text-xs font-mono-tabular font-semibold text-cyan-700">部のサーバー限定設定（変更必須）</p>
                      <h4 className="mt-1 text-sm font-bold text-slate-900">サーバーニックネーム</h4>
                      <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        「部のサーバー」の中だけで表示される名前。他サーバーには一切影響しません。必ず<strong>「学年_活動名（例：1年_タロウ）」</strong>に設定してください。
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 rounded-lg border border-slate-200 bg-white p-4 text-xs sm:text-sm text-slate-700">
                    <p className="font-bold text-slate-900 mb-1.5">サーバーニックネームの変更手順（30秒で完了）</p>
                    <ol className="list-decimal pl-5 space-y-1">
                      <li>PCまたはスマホで部のDiscordサーバーを開く。</li>
                      <li>画面左上の<strong>サーバー名（例：〇〇高校eスポーツ部）をタップ／クリック</strong>する。</li>
                      <li>メニューから<strong>「サーバープロフィールを編集」</strong>を選ぶ。</li>
                      <li>「サーバーニックネーム」欄に <strong>学年_活動名</strong>（例：<span className="font-mono-tabular">1年_タロウ</span>）を入力して「保存」を押す。</li>
                    </ol>
                  </div>

                  <DiscordNicknameBuilder />
                </div>

                {/* Server & Channel Blueprint */}
                <h3 className="mt-8 text-base sm:text-lg font-bold text-slate-900">
                  サーバー作成・チャンネル構成の基本テンプレート
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  チャンネルが散らかりすぎないよう、「テキスト（連絡・研究）」と「ボイス（通話・会議）」を用途別に整理して運用します。各校の採用タイトルに合わせて適宜チャンネルを追加してください。
                </p>

                <div className="mt-4 space-y-4">
                  {DISCORD_CHANNELS.map((group) => (
                    <div key={group.category} className="rounded-xl border border-slate-200 overflow-hidden print-avoid-break">
                      <div className="bg-slate-100 px-4 py-2.5 border-b border-slate-200">
                        <h4 className="text-sm font-bold text-slate-900">{group.category}</h4>
                      </div>
                      <div className="divide-y divide-slate-200 bg-white">
                        {group.channels.map((ch) => (
                          <div key={ch.name} className="px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                            <div className="sm:w-64 shrink-0 flex items-center gap-2">
                              <span className="text-[11px] font-mono-tabular font-semibold text-cyan-700">
                                {ch.type}
                              </span>
                              <span className="text-sm font-mono-tabular font-semibold text-slate-900">
                                {ch.name}
                              </span>
                            </div>
                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{ch.rule}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* ==================== 第8章 ==================== */}
            {isChapterVisible('chapter-8') && (
              <section id="chapter-8" className="print-section rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-4 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-medium text-cyan-700">
                  <TrendingUp className="w-4 h-4" aria-hidden="true" />
                  <span>第8章</span>
                  <span aria-hidden="true">·</span>
                  <span>自走して伸び続ける共通練習サイクル</span>
                </div>
                <h2 className="mt-2 text-xl sm:text-2xl font-bold text-slate-900 pb-4 border-b border-slate-200">
                  自主練習とレベルアップの4ステップ（共通練習法）
                </h2>

                <p className="mt-4 text-sm sm:text-base text-slate-700 leading-relaxed max-w-3xl">
                  自分たちで試行錯誤して強くなるチームには共通の「学び方の型」があります。プレイするゲームタイトルが変わっても普遍的に使える、以下の4ステップを部の共通練習サイクルとして定着させましょう。
                </p>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {PRACTICE_FOUR_STEPS.map((item) => (
                    <div key={item.step} className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 flex flex-col justify-between print-avoid-break">
                      <div>
                        <div className="flex items-center gap-2 text-xs font-mono-tabular font-bold text-cyan-700">
                          <span>STEP {item.step}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-sans font-medium text-slate-500">{item.subtitle}</span>
                        </div>
                        <h3 className="mt-1.5 text-base font-bold text-slate-900">{item.title}</h3>
                        <p className="mt-2.5 text-sm text-slate-700 leading-relaxed">{item.detail}</p>
                      </div>
                      <div className="mt-4 rounded-lg border border-cyan-200 bg-white p-3 text-xs text-slate-700 leading-relaxed">
                        <strong className="text-cyan-800">実践のコツ：</strong>
                        {item.actionTip}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Weekly Practice Menu Example (3 days x 2 hours) */}
                <div className="mt-8 pt-6 border-t border-slate-200">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">
                      4ステップを組み合わせた週間練習メニュー例（週3回・1日2時間）
                    </h3>
                    <span className="text-xs font-mono-tabular text-cyan-700 font-semibold">
                      1回あたり 計120分モデル
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    「ただ試合を繰り返すだけ」にならないよう、1週間の中でステップ1〜4をバランスよく組み込む標準スケジュール例です。各校の活動日数やテスト期間に合わせて時間配分を調整してください。
                  </p>

                  <div className="mt-5 space-y-5">
                    {WEEKLY_PRACTICE_MENU.map((day) => (
                      <div
                        key={day.dayLabel}
                        className="rounded-xl border border-slate-200 bg-white overflow-hidden print-avoid-break"
                      >
                        <div className="bg-slate-900 text-white px-4 py-3 sm:px-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-mono-tabular font-bold text-cyan-300">
                              {day.dayLabel}
                            </span>
                            <span aria-hidden="true" className="text-slate-500">·</span>
                            <h4 className="text-sm sm:text-base font-bold text-white">{day.theme}</h4>
                          </div>
                          <p className="text-xs text-slate-300">{day.goal}</p>
                        </div>

                        <div className="divide-y divide-slate-100">
                          {day.blocks.map((block) => (
                            <div
                              key={`${day.dayLabel}-${block.time}`}
                              className="p-3.5 sm:px-5 sm:py-3.5 flex flex-col md:flex-row md:items-start gap-2 md:gap-4"
                            >
                              <div className="md:w-44 shrink-0 flex items-center md:flex-col md:items-start gap-2 md:gap-0.5">
                                <span className="font-mono-tabular text-xs font-bold text-slate-900">
                                  {block.time}
                                </span>
                                <span className="text-[11px] font-mono-tabular text-slate-500">
                                  （{block.duration}）
                                </span>
                                <span className="text-[11px] font-mono-tabular font-semibold text-cyan-700 md:mt-0.5">
                                  {block.steps}
                                </span>
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="text-sm font-bold text-slate-900">{block.activity}</p>
                                <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                                  {block.detail}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* ==================== 第9章 ==================== */}
            {isChapterVisible('chapter-9') && (
              <section id="chapter-9" className="print-section rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-4 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-medium text-emerald-700">
                  <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                  <span>第9章</span>
                  <span aria-hidden="true">·</span>
                  <span>顧問・部長の交代・継続運用台帳</span>
                </div>
                <h2 className="mt-2 text-xl sm:text-2xl font-bold text-slate-900 pb-4 border-b border-slate-200">
                  顧問・部長向け 引き継ぎチェックリスト
                </h2>

                <p className="mt-4 text-sm sm:text-base text-slate-700 leading-relaxed max-w-3xl">
                  顧問の先生の異動や毎年の世代交代があっても、部の活動とルールが途切れないようにするための管理チェックリストです。各校の機材環境や校則に合わせて項目を自由に編集・追加・削除できます。学期末や年度末に画面を共有しながら確認し、必要に応じて印刷してファイルへ保管してください。
                </p>

                <HandoverChecklist />
              </section>
            )}
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="no-print border-t border-slate-200 bg-white py-6 mt-auto">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>高校eスポーツ部 運営・活動マニュアル（汎用・自主運営標準版）</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => window.print()}
              className="hover:text-slate-900 underline underline-offset-4 transition-colors"
            >
              印刷 / PDF保存
            </button>
            <button
              type="button"
              onClick={downloadStandaloneHtml}
              className="hover:text-slate-900 underline underline-offset-4 transition-colors"
            >
              単一HTMLファイルをダウンロード
            </button>
          </div>
        </div>
      </footer>
      <OfflineIndicator />
    </div>
  );
}
