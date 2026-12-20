import { useQuery } from "@tanstack/react-query";
import { routineKeys } from "@/shared/api/keys";
import { hasAnyRoutineOnce } from "@/shared/api/routine";

/**
 * 루틴을 하나라도 만든 적이 있는지.
 *
 * 홈의 시작 안내와 루틴 표의 빈 화면이 같은 캐시를 쓴다.
 * 필요할 때만 켜도록 enabled 를 받는다.
 */
export const useHasAnyRoutineQuery = (userId: string | undefined, enabled: boolean) =>
  useQuery({
    queryKey: routineKeys.exists(userId ?? ""),
    queryFn: () => hasAnyRoutineOnce(userId ?? ""),
    enabled: Boolean(userId) && enabled,
  });
