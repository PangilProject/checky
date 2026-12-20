import { Link } from "react-router-dom";
import { IoClose } from "react-icons/io5";
import { Text } from "@/shared/ui/primitives";

/**
 * 카테고리를 만든 뒤 할 일 목록 위에 남는 한 줄 시작 안내.
 * 아직 하지 않은 단계만 적는다. 할 일과 루틴이 모두 생기거나 닫으면 사라진다.
 */
export const StartGuideBar = ({
  hasTask,
  hasRoutine,
  onDismiss,
}: {
  hasTask: boolean;
  hasRoutine: boolean;
  onDismiss: () => void;
}) => (
  <div className="mt-4 flex items-center gap-3 rounded-md border border-line bg-surface-raised px-3 py-2">
    <span aria-hidden className="flex gap-1">
      {[true, hasTask, hasRoutine].map((done, index) => (
        <span
          key={index}
          className={`size-2 rounded-full border ${
            done ? "border-content bg-content" : "border-content-muted"
          }`}
        />
      ))}
    </span>
    <Text variant="caption" className="min-w-0 flex-1">
      다음:{" "}
      {!hasTask && (
        <>
          카테고리 옆 <b>+</b>로 할 일 추가
        </>
      )}
      {!hasTask && !hasRoutine && " · "}
      {!hasRoutine && (
        <Link to="/routine" className="text-accent hover:opacity-70">
          루틴 만들기
        </Link>
      )}
    </Text>
    <button
      type="button"
      aria-label="시작 안내 닫기"
      onClick={onDismiss}
      className="text-content-muted pressable"
    >
      <IoClose size={16} />
    </button>
  </div>
);
