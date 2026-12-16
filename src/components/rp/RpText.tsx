import React from 'react';

/** 역극 말풍선 본문 — **지문** · *지문* · (지문) 은 옅은 회색 기울임(.nar)으로 그린다. * 표식은 화면에서 숨기고, 괄호는 쓴 그대로 보여 준다. */
const RE = /\*\*([\s\S]+?)\*\*|\*([^*\n]+?)\*|\((?:[^()]|\([^()]*\))*\)/g;   // 마지막 갈래: 괄호 지문 (한 겹 중첩까지)

export default function RpText({ text }: { text: string }) {
  const out: React.ReactNode[] = [];
  let last = 0;
  let k = 0;
  for (const m of text.matchAll(RE)) {
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    out.push(<span key={k++} className="nar">{m[1] ?? m[2] ?? m[0].replace(/\*+/g, '')}</span>);
    last = i + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
