import React, {useEffect, useState} from 'react';
import {WifiOff} from 'lucide-react';
import {UI_COPY} from '../lib/i18n';
import type {Lang} from '../types';

interface OfflineBannerProps {
  lang: Lang;
}

export const OfflineBanner: React.FC<OfflineBannerProps> = ({lang}) => {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="flex shrink-0 items-center justify-center gap-1.5 border-b border-[#EAB308]/20 bg-[#EAB308]/10 px-3 py-1.5 text-[11px] text-[#FDE68A]"
    >
      <WifiOff className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span className="truncate">{UI_COPY.offline.banner[lang]}</span>
    </div>
  );
};
