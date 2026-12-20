import type { useTaskList } from "../hooks/useTaskList";
import { TaskCategorySection } from "../components/TaskCategorySection";
import { TaskListSkeleton } from "../components/TaskListSkeleton";
import { useState } from "react";
import CategoryModal from "@/pages/CategoryPage/components/CategoryModal";
import { StartGuideCard } from "../components/StartGuideCard";
import { StartGuideBar } from "../components/StartGuideBar";
import { useStartGuide } from "../hooks/useStartGuide";

/**
 * 카테고리별 할 일 목록을 그린다.
 *
 * 데이터는 상위(TaskReportSection)가 읽어 내려 준다. 새로고침 버튼이 그쪽에
 * 있어 같은 결과를 함께 써야 하기 때문이다.
 */
export const TaskListSection = ({
  taskList,
  dateString,
}: {
  taskList: ReturnType<typeof useTaskList>;
  dateString: string;
}) => {
  const {
    categories,
    selectableCategories,
    tasks,
    taskLogMap,
    isLoading,
    addTask,
    toggleTask,
    reorderTasks,
  } = taskList;

  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const startGuide = useStartGuide({
    categoryCount: categories.length,
    dayTaskCount: tasks.filter((task) => task.date === dateString).length,
  });

  return (
    <div className="flex flex-col w-full">
      {isLoading ? (
        <TaskListSkeleton />
      ) : categories.length === 0 ? (
        // 카테고리가 없으면 할 일도 루틴도 만들 수 없다. 빈 자리에 시작 순서를 안내하고
        // 카테고리는 페이지를 옮기지 않고 여기서 바로 만들게 한다
        <StartGuideCard onCreateCategory={() => setIsCategoryModalOpen(true)} />
      ) : (
        <>
          {startGuide.isVisible && (
            <StartGuideBar
              hasTask={startGuide.hasTask}
              hasRoutine={startGuide.hasRoutine}
              onDismiss={startGuide.dismiss}
            />
          )}
          {categories.map((category) => (
            <TaskCategorySection
              key={category.id}
              category={category}
              selectableCategories={selectableCategories}
              tasks={tasks}
              taskLogMap={taskLogMap}
              dateString={dateString}
              onAddTask={addTask}
              onToggleTask={toggleTask}
              onReorder={(categoryId, nextTasks) =>
                reorderTasks({ categoryId, nextTasks })
              }
            />
          ))}
        </>
      )}

      {isCategoryModalOpen && (
        <CategoryModal mode="CREATE" onClose={() => setIsCategoryModalOpen(false)} />
      )}
    </div>
  );
};
