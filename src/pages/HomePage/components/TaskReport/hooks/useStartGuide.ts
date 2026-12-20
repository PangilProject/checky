import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/shared/hooks/useAuth";
import { useHasAnyRoutineQuery } from "@/shared/hooks/useHasAnyRoutineQuery";
import { taskKeys } from "@/shared/api/keys";
import { hasAnyTaskOnce } from "@/shared/api/task";
import { getSignupYmd } from "@/shared/utils/getSignupYmd";

/**
 * 이날 이후 가입한 계정에만 한 줄 안내를 보인다.
 * 카테고리가 이미 있는 기존 사용자에게 시작 안내가 갑자기 뜨지 않게 한다.
 */
const START_GUIDE_SINCE = "2026-12-20";

type ClosedReason = "dismissed" | "done";

const storageKey = (userId: string) => `checky:startGuide:${userId}`;

/** 사파리 프라이빗 모드처럼 저장소 접근이 막힌 환경도 있으므로 실패를 흡수한다 */
const readClosed = (userId: string): ClosedReason | null => {
  try {
    const value = localStorage.getItem(storageKey(userId));
    return value === "dismissed" || value === "done" ? value : null;
  } catch {
    return null;
  }
};

const writeClosed = (userId: string, reason: ClosedReason) => {
  try {
    localStorage.setItem(storageKey(userId), reason);
  } catch {
    // 저장하지 못하면 다음 방문에 다시 보일 뿐이다
  }
};

/**
 * 카테고리를 만든 뒤 할 일 목록 위에 남는 한 줄 시작 안내의 상태.
 *
 * 단계는 실제 데이터로 판단한다(할 일·루틴이 하나라도 있는지). 둘 다 생기거나 사용자가 닫으면
 * 이 기기에 표시해 두고 더는 조회하지 않는다. 조회는 각각 한 건만 읽는다.
 */
export const useStartGuide = ({
  categoryCount,
  dayTaskCount,
}: {
  categoryCount: number;
  dayTaskCount: number;
}) => {
  const { user } = useAuth();
  const userId = user?.uid ?? "";
  const queryClient = useQueryClient();
  const [closed, setClosed] = useState(() => readClosed(userId));

  const signupYmd = getSignupYmd(user);
  const isCandidate =
    categoryCount > 0 &&
    !closed &&
    signupYmd !== null &&
    signupYmd >= START_GUIDE_SINCE;

  const taskQuery = useQuery({
    queryKey: taskKeys.exists(userId),
    queryFn: () => hasAnyTaskOnce(userId),
    enabled: Boolean(userId) && isCandidate && dayTaskCount === 0,
  });
  const routineQuery = useHasAnyRoutineQuery(userId, isCandidate);

  const hasTask = dayTaskCount > 0 || taskQuery.data === true;
  const hasRoutine = routineQuery.data === true;
  const isDone = hasTask && hasRoutine;

  // 보고 있는 날에 할 일이 생기면 캐시도 맞춰 둔다. 다른 날로 옮겨 가도 단계가 되돌아가지 않는다
  useEffect(() => {
    if (userId && dayTaskCount > 0) queryClient.setQueryData(taskKeys.exists(userId), true);
  }, [queryClient, userId, dayTaskCount]);

  useEffect(() => {
    if (userId && isCandidate && isDone) writeClosed(userId, "done");
  }, [userId, isCandidate, isDone]);

  const dismiss = () => {
    writeClosed(userId, "dismissed");
    setClosed("dismissed");
  };

  return {
    // 조회가 끝나기 전에 그리면 이미 마친 단계가 잠깐 남은 것처럼 보인다
    isVisible: isCandidate && !isDone && !taskQuery.isLoading && !routineQuery.isLoading,
    hasTask,
    hasRoutine,
    dismiss,
  };
};
