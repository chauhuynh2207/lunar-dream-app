import React, {useState} from 'react';
import {Download, Share, X} from 'lucide-react';
import {usePWAInstall} from '../hooks/usePWAInstall';
import {UI_COPY} from '../lib/i18n';
import type {Lang} from '../types';

interface PWAInstallButtonProps {
  lang: Lang;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({lang}) => {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#FBBF24] px-3 py-1.5 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-[#FDE68A] whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Download className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{UI_COPY.install.button[lang]}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-[#FBBF24]/50 hover:text-[#FDE68A] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Share className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{UI_COPY.install.iosButton[lang]}</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
          >
            <div className="w-full max-w-sm rounded-t-3xl border border-slate-800 bg-[#151F35] p-6 shadow-2xl sm:rounded-2xl">
              <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-slate-700 sm:hidden" aria-hidden="true" />
              <div className="flex items-start justify-between gap-4">
                <h3 id="ios-install-title" className="font-editorial text-lg font-medium text-[#F8FAFC]">
                  {UI_COPY.install.iosTitle[lang]}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label={UI_COPY.today.closeBtn[lang]}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-100 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-300">
                <p>{UI_COPY.install.iosStep1[lang]}</p>
                <p>{UI_COPY.install.iosStep2[lang]}</p>
              </div>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-6 min-h-[44px] w-full rounded-xl bg-[#FBBF24] px-4 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#FDE68A] cursor-pointer"
              >
                {UI_COPY.today.closeBtn[lang]}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
