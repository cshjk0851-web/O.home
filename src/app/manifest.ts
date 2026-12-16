import type { MetadataRoute } from 'next';
import { siteMeta } from '@/lib/siteMeta';

/** 웹앱 매니페스트 — 「홈 화면에 추가」/「앱 설치」로 앱처럼 열린다. 이름은 사이트 제목(환경설정)에서. */
export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const { title } = await siteMeta();
  const name = (title || 'O.HOME').replace(/ — 개인홈$/, '').trim() || 'O.HOME';
  return {
    name,
    short_name: name.slice(0, 12),
    start_url: '/',
    display: 'standalone',
    background_color: '#f1ebe3',
    theme_color: '#f1ebe3',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
