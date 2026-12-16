'use client';
// TRPG 캐릭터 수정 (v1.9 — 페이지형)
import { useParams } from 'next/navigation';
import { useMemberWrite } from '@/lib/memberWrite';
import { useLocalList } from '@/lib/postStore';
import { TrpgChar, TCHAR_SEED } from '@/lib/tcharStore';
import { PageTitle, EditableDesc } from '@/components/ui/PageText';
import { TCharForm } from '@/components/trpg/TCharForm';

export default function TCharEditPage() {
  const { id } = useParams<{ id: string }>();
  const { canManage } = useMemberWrite();
  const [list, , loaded] = useLocalList<TrpgChar>('ohome.tchars.v1', TCHAR_SEED);
  if (!loaded) return <section className="page" />;
  if (!canManage(list.find(x => x.id === id))) {
    return (
      <section className="page">
        <div className="page-head"><PageTitle>TRPG CHARACTERS</PageTitle><p>내가 등록한 캐릭터만 수정할 수 있습니다</p></div>
      </section>
    );
  }
  return (
    <section className="page">
      <div className="page-head">
        <PageTitle>TRPG CHARACTERS</PageTitle>
        <EditableDesc k="tchars-edit-desc" def="캐릭터 수정" />
      </div>
      <TCharForm editId={id} />
    </section>
  );
}
