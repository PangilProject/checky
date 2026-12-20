import type { User } from "firebase/auth";
import { formatDateToYmd } from "./formatDate";

/**
 * 가입한 날(YYYY-MM-DD, 기기 시간대).
 *
 * Firebase Auth 가 계정을 만든 시각을 들고 있으므로 프로필 문서를 읽지 않아도 된다.
 */
export const getSignupYmd = (user: User | null): string | null => {
  const created = user?.metadata.creationTime;
  if (!created) return null;
  const date = new Date(created);
  return Number.isNaN(date.getTime()) ? null : formatDateToYmd(date);
};
