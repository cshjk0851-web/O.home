'use client';
// 서비스 워커 등록 — 웹앱 설치와 (이후) 푸시 알림에 필요하다. 실패해도 홈은 그대로 동작한다.
import { useEffect } from 'react';

export function SwRegister() {
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register('/sw.js').catch(() => { /* 무시 */ });
  }, []);
  return null;
}
