'use client';
// TRPG 캐릭터 등록 (v1.9 — 페이지형)
import { useMemberWrite } from '@/lib/memberWrite';
import { PageTitle, EditableDesc } from '@/components/ui/PageText';
import { TCharForm } from '@/components/trpg/TCharForm';

export default function TCharNewPage() {
  const { canAdd } = useMemberWrite();
  if (!canAdd) {
    return (
      <section className="page">
        <div className="page-head"><PageTitle>TRPG CHARACTERS</PageTitle><p>로그인 후 이용할 수 있습니다</p></div>
      </section>
    );
  }
  return (
    <section className="page">
      <div className="page-head">
        <PageTitle>TRPG CHARACTERS</PageTitle>
        <EditableDesc k="tchars-new-desc" def="캐릭터 등록 — 표정별 이미지와 1:1 썸네일 위치" />
      </div>
      <TCharForm />
    </section>
  );
}
