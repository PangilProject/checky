# shared/api 목록

`npm run api:catalog` 로 생성한다. 직접 고치지 말 것.
구조와 사용 규칙은 [README](./README.md) 를 볼 것.

## _common — 도메인 공통 유틸

배럴이 없어 파일에서 직접 가져다 쓴다.

| 이름 | 하는 일 | 파일 |
| --- | --- | --- |
| `mapDoc` | Firestore 문서를 도메인 타입으로 바꾼다. | `mappers.ts` |
| `updateOrderBatch` | 정렬 순서를 한 번에 저장한다. | `order.ts` |
| `userCollection` | users/{uid} 아래 컬렉션을 가리키는 경로를 만든다. | `refs.ts` |
| `userDoc` | users/{uid} 아래 문서 하나를 가리키는 경로를 만든다. | `refs.ts` |

## auth — 로그인, 프로필, 계정 삭제

배럴이 없어 파일에서 직접 가져다 쓴다.

| 이름 | 하는 일 | 파일 |
| --- | --- | --- |
| `AccountDeletionIncompleteError` | 계정 삭제가 데이터 삭제까지는 성공했지만 Auth 계정 삭제에서 실패한 경우. | `auth.ts` |
| `clearAdminCache` | 권한 조회 캐시를 비운다. | `adminAccess.ts` |
| `deleteAccount` | 계정과 데이터를 모두 지운다. | `auth.ts` |
| `deleteAllUserData` | 사용자에게 딸린 Firestore 데이터를 전부 지운다. | `userCleanup.ts` |
| `deleteUserDoc` | 사용자 프로필 문서를 지운다. 하위 데이터는 따로 지워야 한다. | `user.ts` |
| `ensureUserProfile` | 프로필 문서가 있는지 확인하고, 없으면 만든다. | `user.ts` |
| `getUserAccessInfoCached` | 사용자 문서를 한 번만 읽어 권한과 접속 기록을 함께 돌려준다. | `adminAccess.ts` |
| `signInWithGoogle` | Google 계정으로 로그인하고 사용자 문서를 맞춘다. | `auth.ts` |
| `updateLastActive` | 마지막 접속 시각을 기록한다. | `user.ts` |
| `updateLastLogin` | 구글 인증을 다시 거쳤을 때 마지막 로그인 시각을 갱신한다. | `user.ts` |

## category — 분류

| 이름 | 하는 일 | 파일 |
| --- | --- | --- |
| `applyCategoryOrderToCache` | 카테고리 순서를 캐시에 반영한다. | `cache.ts` |
| `Category` | 할 일과 루틴을 묶는 분류. 이름과 색을 가지며 사용자가 순서를 정한다. | `types.ts` |
| `CategoryStatus` | 분류가 쓰이는 중인지, 사용자가 끝낸 것인지 | `types.ts` |
| `createCategory` | 분류를 만들어 목록 맨 뒤에 붙인다. | `crud.ts` |
| `endCategory` | 분류를 종료 상태로 바꾼다. | `crud.ts` |
| `getCategoriesOnce` | 분류를 사용자가 정한 순서대로 읽는다. | `queries.ts` |
| `invalidateCategoryQueries` | 분류 변경 뒤 다시 읽어야 하는 캐시를 모두 무효화한다. | `invalidate.ts` |
| `restoreCategory` | 종료한 분류를 다시 활성으로 되돌린다. | `crud.ts` |
| `updateCategory` | 분류의 이름과 색을 바꾼다. 순서와 상태는 건드리지 않는다. | `crud.ts` |
| `updateCategoryOrder` | 분류 정렬 순서를 한 번에 저장한다. | `order.ts` |

## monthlyStats — 월간 집계 캐시

| 이름 | 하는 일 | 파일 |
| --- | --- | --- |
| `buildMonthlyActivityCountMap` | 한 달치 기록을 날짜별 개수로 센다. 반환값은 `YYYY-MM-DD` -> DayCount 다. | `countMonth.ts` |
| `collectAffectedMonths` | 바뀐 날짜들이 걸쳐 있는 달을 모은다. | `helpers/collectAffectedMonths.ts` |
| `convertToMonthlyStatsDays` | 날짜별 Map 을 monthlyStats 문서에 넣을 형태로 바꾼다. | `helpers/convertToMonthlyStatsDays.ts` |
| `countMissedPatches` | — | `missedPatches.ts` |
| `DayCount` | 세는 도중 쓰는 하루치 칸. 합산값과 함께 task/routine 몫을 따로 든다. | `countMonth.ts` |
| `getMonthlyStatsByMonthOnce` | 한 달치 집계 문서를 읽는다. | `queries.ts` |
| `getMonthlyStatsMonthsOnce` | 집계 문서가 이미 만들어져 있는 달의 목록을 읽는다. | `queries.ts` |
| `MONTHLY_STATS_SPLIT_VERSION` | 몫이 나뉜 문서 세대. 이 버전 이상이어야 스코프 재계산이 가능하다. | `types.ts` |
| `MonthlyActivitySummary` | 하루치 요약. 그날 할 일과 루틴을 합쳐 전체·완료·남은 개수를 센다. | `types.ts` |
| `MonthlyRoutine` | — | `countMonth.ts` |
| `MonthlyRoutineLog` | — | `countMonth.ts` |
| `MonthlyStats` | 한 달치 요약을 담는 문서. | `types.ts` |
| `MonthlyTask` | — | `countMonth.ts` |
| `MonthlyTaskLog` | — | `countMonth.ts` |
| `patchMonthlyStatsByDayDeltas` | 하루의 집계를 증감값만큼 조정한다. 할 일 경로 전용이다. | `queries.ts` |
| `patchMonthlyStatsCompletionByDay` | 하루의 완료 수만 고친다. | `queries.ts` |
| `patchMonthlyStatsDayCache` | 완료 개수가 바뀐 것을 월간 집계 캐시에 먼저 반영한다. | `cache.ts` |
| `RangeSummary` | — | `helpers/summarizeRange.ts` |
| `RangeSummaryDay` | 기간 안의 하루. 오늘 이후 날짜는 upcoming 이며 합계에 들어가지 않는다. | `helpers/summarizeRange.ts` |
| `recalculateMonthlyStatsByMonth` | 원본 기록에서 한 달치 집계를 다시 계산해 덮어쓴다. | `recalculate.ts` |
| `refreshCalendarConsistency` | 달력과 리포트가 실제 기록과 어긋나지 않게 맞춘다. | `helpers/refreshCalendarConsistency.ts` |
| `summarizeRange` | 여러 달의 monthlyStats 에서 한 기간의 개수를 모은다. | `helpers/summarizeRange.ts` |
| `toPercent` | 완료 ÷ 전체를 반올림한 백분율. 전체가 0 이면 null 이다(0% 와 "셀 것이 없음"을 가른다). | `helpers/summarizeRange.ts` |
| `upsertMonthlyStatsByMonth` | 넘긴 날짜만 덮어쓰고 나머지 날짜는 그대로 둔다. | `queries.ts` |

## notice — 공지 (사용자별이 아닌 최상위 컬렉션)

| 이름 | 하는 일 | 파일 |
| --- | --- | --- |
| `createNotice` | 공지를 만든다. 쓰기 1회다. | `crud.ts` |
| `deleteNotice` | 공지를 지운다. 되돌릴 수 없다. | `crud.ts` |
| `getNoticesOnce` | 공지를 고정 항목이 위로 오도록 정렬해 읽는다. | `queries.ts` |
| `Notice` | 운영자가 올리는 공지. 모든 사용자가 같은 목록을 본다. | `types.ts` |
| `setNoticePinned` | 상단 고정만 바꾼다. | `crud.ts` |
| `updateNotice` | 공지 내용을 고친다. 쓰기 1회다. | `crud.ts` |

## routine — 반복 루틴

| 이름 | 하는 일 | 파일 |
| --- | --- | --- |
| `applyRoutineOrderToReportCache` | 홈의 주간 루틴 표를 새 루틴 순서로 맞춘다. | `cache.ts` |
| `buildRoutineDays` | startDate ~ endDate 의 날마다 상태를 매긴다. 날짜가 잘못되면 빈 배열이다. | `history.ts` |
| `createRoutine` | 루틴을 만든다. | `crud.ts` |
| `deleteRoutine` | 루틴과 그 수행 기록(routineLogs)을 함께 지운다. | `crud.ts` |
| `getRoutineLogsByMonthOnce` | 그달의 루틴 수행 기록을 읽는다. | `queries.ts` |
| `getRoutineReportByWeek` | 한 주 동안의 루틴 수행 현황을 표 형태로 만든다. | `report.ts` |
| `getRoutinesByMonthOnce` | 그달에 걸쳐 있는 루틴을 읽는다. | `queries.ts` |
| `getRoutinesOnce` | 사용자의 루틴을 모두 읽는다. 루틴 화면이 분류별로 묶어 그릴 때 쓴다. | `queries.ts` |
| `hasAnyRoutineOnce` | 루틴을 하나라도 만든 적이 있는지 본다. 처음 쓰는 사용자 안내가 쓴다. | `queries.ts` |
| `Routine` | 정해진 요일마다 되풀이하는 습관. | `types.ts` |
| `RoutineCategory` | 한 분류와 그 분류에 속한 루틴들. 루틴 화면이 분류별로 묶어 보여줄 때 쓴다. | `types.ts` |
| `RoutineCount` | — | `history.ts` |
| `RoutineDay` | — | `history.ts` |
| `RoutineDayStatus` | done: 했음 / missed: 해야 했는데 못 함 / off: 루틴 기간 안의 쉬는 날 | `history.ts` |
| `RoutineHistorySummary` | — | `history.ts` |
| `RoutineReport` | 주간 리포트 전체. 한 주 정보와 루틴별 줄 목록으로 이루어진다. | `types.ts` |
| `RoutineReportRow` | 리포트의 루틴 한 줄. checks 는 날짜별 수행 여부다. | `types.ts` |
| `RoutineScheduleHistoryItem` | 반복 요일을 바꾼 이력 한 건. effectiveFrom 부터 days 가 적용된다. | `types.ts` |
| `RoutineScheduleSegment` | 반복 요일 이력 한 구간. from ~ until 은 보여 주는 기간 안으로 잘라 둔 날짜다 | `history.ts` |
| `summarizeRoutineDays` | 펼친 날들을 합계·요일별·반복 요일 이력 구간별로 센다. | `history.ts` |
| `updateRoutine` | 루틴을 고친다. | `crud.ts` |
| `updateRoutineOrder` | 루틴 정렬 순서를 한 번에 저장한다. | `order.ts` |

## routineLog — 루틴 수행 기록

| 이름 | 하는 일 | 파일 |
| --- | --- | --- |
| `getRoutineLogsByRoutineOnce` | 루틴 하나의 기간 기록을 읽는다. 루틴 기록 창이 쓴다. | `queries.ts` |
| `RoutineLog` | 루틴을 그날 했는지 남기는 기록. 루틴 하나와 날짜 하나에 기록도 하나다. | `types.ts` |
| `toggleRoutineLog` | 루틴의 특정 날짜 수행 여부를 저장한다. | `crud.ts` |

## task — 날짜가 정해진 할 일

| 이름 | 하는 일 | 파일 |
| --- | --- | --- |
| `createTask` | 할 일을 만들어 그날 그 분류의 맨 뒤에 붙인다. | `crud.ts` |
| `deleteTaskWithLogs` | 할 일과 그 완료 기록을 함께 지운다. | `crud.ts` |
| `getTasksByDateOnce` | 하루치 할 일을 읽는다. 홈 화면이 오늘 목록을 그릴 때 쓴다. | `queries.ts` |
| `getTasksByMonthOnce` | 그달의 할 일을 읽는다. 달력과 월간 집계를 다시 셀 때 쓴다. | `queries.ts` |
| `getTasksByRangeOnce` | 기간의 할 일을 읽는다. 기록 화면이 한 주·한 달을 돌아볼 때 쓴다. | `queries.ts` |
| `hasAnyTaskOnce` | 할 일을 하나라도 만든 적이 있는지 본다. 처음 쓰는 사용자 안내가 쓴다. | `queries.ts` |
| `markTaskMonthsStale` | 할 일이 바뀐 달의 달 단위 캐시를 낡음으로 표시한다. | `cache.ts` |
| `Task` | 특정 날짜에 하기로 한 할 일. date 는 `YYYY-MM-DD`, time 은 정한 경우에만 있다. | `types.ts` |
| `updateTaskOrder` | 할 일 정렬 순서를 한 번에 저장한다. | `order.ts` |
| `updateTaskWithDateMove` | 할 일을 고치고, 날짜나 분류가 바뀌면 옮긴다. | `crud.ts` |

## taskLog — 할 일 완료 기록

| 이름 | 하는 일 | 파일 |
| --- | --- | --- |
| `getTaskLogsByDateOnce` | 하루치 완료 기록을 읽는다. 할 일 목록에 체크 표시를 그릴 때 쓴다. | `queries.ts` |
| `getTaskLogsByMonthOnce` | 그달의 완료 기록을 읽는다. | `queries.ts` |
| `getTaskLogsByRangeOnce` | 기간의 완료 기록을 읽는다. 기록 화면이 쓴다. | `queries.ts` |
| `TaskLog` | 할 일을 그날 체크했는지 남기는 기록. 할 일 하나와 날짜 하나에 기록도 하나다. | `types.ts` |
| `toggleTaskLog` | 할 일의 완료 여부를 뒤집는다. | `crud.ts` |

## taskSetting — 할 일 설정 화면의 복합 동작

| 이름 | 하는 일 | 파일 |
| --- | --- | --- |
| `copyAllTasksToDate` | 하루치 할 일을 다른 날짜로 복사한다. | `actions.ts` |
| `deleteAllTasksByDate` | 하루치 할 일을 완료 기록과 함께 모두 지운다. | `actions.ts` |
| `deleteUncompletedTasks` | 끝내지 못한 할 일을 그 완료 기록과 함께 지운다. | `actions.ts` |
| `moveUncompletedTasksToDate` | 끝내지 못한 할 일을 고른 날짜로 옮긴다. | `actions.ts` |

---

공개 항목 98개.
