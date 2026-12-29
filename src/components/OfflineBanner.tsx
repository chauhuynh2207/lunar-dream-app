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
      className="flex items-center justify-center gap-2 border-b border-[#FBBF24]/25 bg-[#FBBF24]/10 px-4 py-2 text-xs text-[#FDE68A]"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{UI_COPY.offline.banner[lang]}</span>
    </div>
  );
};
