import React, {useEffect, useState} from 'react';
import {Sparkles, X} from 'lucide-react';
import type {PreviewAdRequest} from '../lib/adManager';
import type {Lang} from '../types';

interface AdPreviewOverlayProps {
  request: PreviewAdRequest | null;
  lang: Lang;
  onDismiss: () => void;
}

/**
 * Refined fullscreen AdMob simulation overlay shown strictly on web/AI Studio previews
 * where no native Capacitor/WebView AdMob bridge is attached.
 */
export const AdPreviewOverlay: React.FC<AdPreviewOverlayProps> = ({
  request,
  lang,
  onDismiss,
}) => {
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    if (!request) {
      setSecondsLeft(0);
      return;
    }
    setSecondsLeft(request.skipDelaySeconds);
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [request]);

  if (!request) return null;

  const isAppOpen = request.format === 'appOpen';
  const canClose = secondsLeft <= 0;

  return (
    <div
      className="animate-fade-in fixed inset-0 z-[100] flex flex-col items-center justify-between bg-[#050811]/97 px-6 py-6 backdrop-blur-xl pt-safe pb-safe"
      role="dialog"
      aria-modal="true"
      aria-label={isAppOpen ? 'App Open Ad Preview' : 'Interstitial Ad Preview'}
    >
      {/* Top Bar: Preview label & countdown / Close button */}
      <div className="flex w-full max-w-md items-center justify-between gap-3">
        <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[10.5px] font-medium text-slate-300">
          {lang === 'vi' ? 'Mô phỏng quảng cáo · Preview' : 'Ad Preview · Test Mode'}
        </span>

        <button
          type="button"
          disabled={!canClose}
          onClick={() => {
            if (!canClose) return;
            request.onClose();
            onDismiss();
          }}
          className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition-all ${
            canClose
              ? 'cursor-pointer bg-[#EAB308] text-[#090D16] hover:bg-[#FDE68A]'
              : 'cursor-not-allowed border border-white/15 bg-white/[0.05] text-slate-400'
          }`}
        >
          {canClose ? (
            <>
              <span>{lang === 'vi' ? 'Đóng / Skip' : 'Close / Skip'}</span>
              <X className="h-3.5 w-3.5" strokeWidth={2.2} />
            </>
          ) : (
            <span>
              {lang === 'vi' ? `Đóng sau ${secondsLeft}s` : `Skip in ${secondsLeft}s`}
            </span>
          )}
        </button>
      </div>

      {/* Center Card */}
      <div className="flex w-full max-w-sm flex-col items-center rounded-3xl border border-[#EAB308]/25 bg-[#0B1020]/90 px-6 py-9 text-center shadow-[0_24px_80px_rgba(0,0,0,0.7)]">
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#EAB308]/35 bg-[#EAB308]/10 text-[#FDE68A]">
          <Sparkles className="h-6 w-6" strokeWidth={1.6} />
        </div>

        <p className="mt-5 text-[11px] font-semibold tracking-wider text-[#FDE68A]/90 uppercase">
          {isAppOpen
            ? lang === 'vi'
              ? 'Quảng cáo Mở ứng dụng · App Open Ad'
              : 'App Open Ad · Fullscreen'
            : lang === 'vi'
            ? 'Quảng cáo Xen kẽ · Interstitial Ad'
            : 'Interstitial Ad · Fullscreen'}
        </p>

        <h2 className="mt-2 font-editorial text-2xl font-medium text-[#F8FAFC]">
          {lang === 'vi' ? 'Không gian nhà tài trợ' : 'Sponsor Spotlight'}
        </h2>

        <p className="mt-3 text-[12.5px] leading-relaxed text-slate-300">
          {lang === 'vi'
            ? 'Lớp mô phỏng toàn màn hình chỉ xuất hiện trên web để kiểm thử tần suất. Khi đóng gói với Capacitor / WebView, mã Google AdMob thật sẽ hiển thị tại đây.'
            : 'This fullscreen preview appears only on web previews to verify timing. Live Google AdMob inventory renders here once packaged natively.'}
        </p>

        <div className="mt-5 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-[10.5px] font-mono text-slate-400 break-all">
          {request.unitId}
        </div>
      </div>

      {/* Bottom Note */}
      <p className="max-w-sm text-center text-[11px] leading-relaxed text-slate-500">
        {lang === 'vi'
          ? 'Tần suất được giới hạn: cách nhau ≥ 3 phút, tối đa 3 lần/ngày và bỏ qua lần mở đầu tiên.'
          : 'Frequency-capped: ≥ 3 min spacing, max 3/day, and skipped on first launch.'}
      </p>
    </div>
  );
};
