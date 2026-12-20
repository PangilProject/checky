import { useId } from "react";
import { Button, Text } from "@/shared/ui/primitives";

const STEPS = [
  {
    title: "카테고리 만들기",
    description: "업무, 운동처럼 할 일을 묶는 단위예요.",
  },
  {
    title: "한 번 할 일은 할 일 목록에",
    description: "날짜마다 따로 쌓이고, 다 못 한 건 다른 날로 옮길 수 있어요.",
  },
  {
    title: "계속할 일은 루틴에",
    description: "요일을 정하면 위 루틴 표에 매주 나와요.",
  },
] as const;

/**
 * 카테고리가 하나도 없을 때 할 일 목록 자리에 두는 시작 안내.
 *
 * 할 일과 루틴은 카테고리 안에서만 만들 수 있어, 첫 행동은 언제나 카테고리 만들기다.
 * 그 순서와 이유만 적고 평가나 재촉은 하지 않는다.
 */
export const StartGuideCard = ({ onCreateCategory }: { onCreateCategory: () => void }) => {
  const titleId = useId();
  return (
  <section
    aria-labelledby={titleId}
    className="mt-4 rounded-xl border border-line bg-surface-raised px-5 py-4"
  >
    <Text as="h4" variant="body" className="font-bold" id={titleId}>
      Checky는 이렇게 시작해요
    </Text>
    <Text variant="caption" tone="muted" as="p" className="mb-3">
      할 일과 루틴은 카테고리 안에 만들어요.
    </Text>
    <ol className="flex flex-col gap-3">
      {STEPS.map((step, index) => {
        const isCurrent = index === 0;
        return (
          <li key={step.title} className="flex items-start gap-3">
            <span
              aria-hidden
              className={`flex size-6 shrink-0 items-center justify-center rounded-full border text-xs ${
                isCurrent ? "border-line-strong font-bold" : "border-line text-content-muted"
              }`}
            >
              {index + 1}
            </span>
            <div className="min-w-0 flex-1">
              <Text variant="bodySm" className="font-bold">
                {step.title}
              </Text>
              <Text variant="caption" tone="muted" as="p">
                {step.description}
              </Text>
            </div>
            {isCurrent && (
              <Button size="sm" onClick={onCreateCategory} className="shrink-0 font-bold">
                카테고리 만들기
              </Button>
            )}
          </li>
        );
      })}
    </ol>
    <Text variant="caption" tone="muted" as="p" className="mt-3 border-t border-line pt-2.5">
      체크한 것은 달력과 기록 탭에 남아요.
    </Text>
  </section>
  );
};
