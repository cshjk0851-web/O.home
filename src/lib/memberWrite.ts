'use client';
// 회원도 쓸 수 있는 메뉴 (TRPG·기록 등) — 새로 쓰기는 로그인한 누구나, 수정·삭제는 **내가 쓴 것만**(관리자는 전부).
// 글쓴이는 서버 행의 authorId에서 오며(firebaseBackend.fetchList가 이 메뉴들에 한해 항목에 실어 준다),
// 서버 규칙도 같은 기준(작성자 본인 · 관리자)으로 수정·삭제를 허용하므로 화면과 서버가 어긋나지 않는다.
import { useAuth } from './auth';

export function useMemberWrite() {
  const { user, isAdmin } = useAuth();
  const canAdd = isAdmin || !!user;
  // 항목 타입에 authorId 칸이 없어도 받을 수 있게 object로 받아 읽는다 (서버가 런타임에 실어 준다)
  const canManage = (item?: object | null) => {
    const a = (item as { authorId?: string } | null | undefined)?.authorId;
    return isAdmin || (!!user && !!a && a === user.id);
  };
  return { user, isAdmin, canAdd, canManage };
}
