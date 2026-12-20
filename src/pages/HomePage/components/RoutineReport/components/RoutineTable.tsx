import { Text } from "@/shared/ui/primitives";
import { FaCheckCircle } from "react-icons/fa";
import { LuCircleDashed } from "react-icons/lu";
import type { ReactNode } from "react";
import type { RoutineReport } from "@/shared/api/routine";
import { GoDash } from "react-icons/go";
import { getWeekendTextClass } from "@/shared/constants/dateLabels";
import { getCategoryTextColor } from "@/shared/constants/colors";
import { getTodayYmd } from "@/shared/utils/formatDate";
import { Link } from "react-router-dom";

interface RoutineTableProps {
  report: RoutineReport;
  onToggle: (routineId: string, date: string, current: boolean) => void;
  /** 루틴을 한 번도 만든 적이 없다. 이번 주만 빈 것과 구분해 이 표가 무엇인지 알려 준다 */
  hasNoRoutineYet?: boolean;
}

/**
 * 주간 루틴 리포트 테이블을 렌더링합니다.
 * 요일별 체크 상태 토글과 루틴별 합계 표시를 담당합니다.
 */
export const RoutineTable = ({ report, onToggle, hasNoRoutineYet = false }: RoutineTableProps) => {
  const { week, rows } = report;

  if (rows.length === 0) {
    return (
      <div className="w-full flex flex-col items-center gap-2 pt-20">
        <Text variant="bodySm" tone="muted">
          {hasNoRoutineYet
            ? "요일을 정한 루틴이 여기에 매주 나와요."
            : "해당 기간에 루틴이 없습니다."}
        </Text>
        {hasNoRoutineYet && (
          <Link to="/routine" className="text-xs text-accent hover:opacity-70">
            루틴 만들러 가기
          </Link>
        )}
      </div>
    );
  }

  function getDay(dateString: string): string {
    return dateString.split("-")[2];
  }

  return (
    // 좁은 화면에서 페이지 전체가 가로로 밀리지 않도록 표 자체만 스크롤시킨다
    <div className="w-full overflow-x-auto">
      <table border={1} cellPadding={8} className="w-full min-w-85">
        {/* auto 레이아웃은 내용 폭에 비례해 열을 나눠, 합계가 두 자리가 되면 열 경계가 밀린다.
            요일·합계 열 폭을 고정하고 루틴 열이 나머지를 갖게 한다. */}
        <colgroup>
          <col />
          {week.days.map((day) => (
            <col key={day.date} className="w-[8%]" />
          ))}
          <col className="w-[15%]" />
        </colgroup>
        <thead>
          <tr className="border-b border-content-muted">
            <TD className="border-r border-content-muted">루틴</TD>
            {week.days.map((day) => {
              return (
                <TD key={day.date} className={getWeekendTextClass(day.day)}>
                  <div className="flex flex-col items-center">
                    <Text variant="caption">{day.label}</Text>
                    <Text variant="caption">{getDay(day.date)}</Text>
                  </div>
                </TD>
              );
            })}
            <TD className="border-l border-content-muted">합계</TD>
          </tr>
        </thead>

        <tbody>
          {rows.map((row) => {
            const doneCount = Object.values(row.checks).filter(Boolean).length;
            const totalCount = Object.keys(row.checks).length;

            return (
              <tr key={row.routineId}>
                {/* 1. 루틴 이름 (긴 이름이 표 폭을 밀어내지 않도록 제한) */}
                <TD className="border-r border-content-muted max-w-32 wrap-break-word">
                  {row.routineTitle}
                </TD>

                {/* 2. 일자 별 루틴 현황 */}
                {week.days.map((day) => {
                  const hasCheck = day.date in row.checks;

                  // 2-1. 루틴 반복 요일이 아닌 경우
                  if (!hasCheck) {
                    return (
                      <TD key={day.date}>
                        <GoDash size={20} color="var(--color-content-muted)" />
                      </TD>
                    );
                  }

                  // 체크 여부
                  const checked = row.checks[day.date];

                  // 2-2. 루틴 반복 요일인 경우
                  return (
                    <TD key={day.date}>
                      <button
                        onClick={() =>
                          onToggle(row.routineId, day.date, checked)
                        }
                        aria-label={`${row.routineTitle} ${Number(day.date.slice(5, 7))}월 ${Number(day.date.slice(8, 10))}일`}
                        aria-pressed={checked}
                        className="pressable"
                      >
                        {checked ? (
                          <FaCheckCircle size={20} color={getCategoryTextColor(row.category.color)} />
                        ) : (
                          <LuCircleDashed
                            size={20}
                            color={getCategoryTextColor(row.category.color)}
                          />
                        )}
                      </button>
                    </TD>
                  );
                })}

                {/* 3. 루틴 합계 */}
                <TD className="border-l border-content-muted">
                  <Text variant="bodySm" className="tabular-nums whitespace-nowrap">
                    {`${doneCount} / ${totalCount}`}
                  </Text>
                </TD>
              </tr>
            );
          })}
        </tbody>

        <RoutineTotalRow report={report} />
      </table>
    </div>
  );
};

/**
 * 요일별 합계 행. 그날 한 루틴 수 / 예정 루틴 수를 보여 준다.
 *
 * 오늘 이후는 아직 할 수 없는 날이라 "–" 로 둔다. 맨 끝 칸은 위 행들의 합계와 같은 규칙으로
 * 이번 주 전체를 센다(오늘 이후 예정도 분모에 들어간다).
 */
const RoutineTotalRow = ({ report }: { report: RoutineReport }) => {
  const { week, rows } = report;
  const today = getTodayYmd();

  const dayCells = week.days.map((day) => {
    const scheduled = rows.filter((row) => day.date in row.checks);
    const done = scheduled.filter((row) => row.checks[day.date]).length;
    return { day, done, total: scheduled.length };
  });
  const weekDone = dayCells.reduce((sum, cell) => sum + cell.done, 0);
  const weekTotal = dayCells.reduce((sum, cell) => sum + cell.total, 0);

  return (
    <tfoot>
      <tr className="border-t border-content-muted">
        <TD className="border-r border-content-muted">
          <Text variant="bodySm" className="font-bold">
            합계
          </Text>
        </TD>
        {dayCells.map(({ day, done, total }) => (
          <TD key={day.date}>
            <span
              className={`text-xs tabular-nums whitespace-nowrap ${getWeekendTextClass(day.day) ?? "text-content-muted"}`}
            >
              {day.date > today || total === 0 ? "–" : `${done}/${total}`}
            </span>
          </TD>
        ))}
        <TD className="border-l border-content-muted">
          <Text variant="bodySm" className="font-bold tabular-nums whitespace-nowrap">
            {`${weekDone} / ${weekTotal}`}
          </Text>
        </TD>
      </tr>
    </tfoot>
  );
};

interface TDProps {
  children: ReactNode;
  className?: string;
}

const TD = ({ children, className }: TDProps) => {
  return (
    <td
      className={`
        h-10
        hover:bg-surface-hover
        ${className ?? ""}
      `}
    >
      <div className="flex items-center justify-center h-full">
        {typeof children === "string" ? (
          <Text variant="bodySm">{children}</Text>
        ) : (
          children
        )}
      </div>
    </td>
  );
};
