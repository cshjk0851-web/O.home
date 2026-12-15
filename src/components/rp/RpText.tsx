import React from 'react';

/** 역극 말풍선 본문 — **지문** 또는 *지문* 은 옅은 회색 기울임(.nar)으로 그린다. 표식(*)은 화면에서 숨긴다. */
const RE = /\*\*([\s\S]+?)\*\*|\*([^*\n]+?)\*/g;

export default function RpText({ text }: { text: string }) {
  const out: React.ReactNode[] = [];
  let last = 0;
  let k = 0;
  for (const m of text.matchAll(RE)) {
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    out.push(<span key={k++} className="nar">{m[1] ?? m[2]}</span>);
    last = i + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
