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
        aria-label={UI_COPY.install.button[lang]}
        title={UI_COPY.install.button[lang]}
        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#EAB308]/35 bg-[#EAB308]/15 text-[#FDE68A] transition-colors hover:bg-[#EAB308]/25 shrink-0 cursor-pointer"
      >
        <Download className="h-3.5 w-3.5" strokeWidth={1.7} />
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          aria-label={UI_COPY.install.iosButton[lang]}
          title={UI_COPY.install.iosButton[lang]}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-slate-300 transition-colors hover:text-[#FDE68A] shrink-0 cursor-pointer"
        >
          <Share className="h-3.5 w-3.5" strokeWidth={1.7} />
        </button>

        {showIOSGuide && (
          <div
            className="animate-fade-in fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
          >
            <div className="animate-sheet-up w-full max-w-md rounded-t-[28px] border border-white/10 bg-[#0F1420]/95 p-6 pb-safe shadow-2xl backdrop-blur-xl">
              <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/15" aria-hidden="true" />
              <div className="flex items-start justify-between gap-4">
                <h3 id="ios-install-title" className="font-editorial text-lg font-medium text-[#F8FAFC]">
                  {UI_COPY.install.iosTitle[lang]}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label={UI_COPY.today.closeBtn[lang]}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-3 space-y-2 text-sm leading-relaxed text-slate-300">
                <p>{UI_COPY.install.iosStep1[lang]}</p>
                <p>{UI_COPY.install.iosStep2[lang]}</p>
              </div>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 min-h-[46px] w-full rounded-2xl bg-[#EAB308] px-4 py-2.5 text-sm font-semibold text-[#090D16] hover:bg-[#FDE68A] cursor-pointer"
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
