import React, { type FC } from "react";
import { useDroppable, type UniqueIdentifier } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

interface Props {
  columnId: UniqueIdentifier;
}

const EmptySortableColumn: FC<Props> = ({ columnId }) => {
  const { setNodeRef } = useDroppable({
    id: columnId,
  });
  return (
    <SortableContext
      id={String(columnId)}
      items={[]}
      strategy={verticalListSortingStrategy}
    >
      <div className=" bg-slate-200 w-24 p-2 flex-1">
        <div className="gap-4 flex flex-col">
          <div
            ref={setNodeRef}
            className="text-gray-400 text-center bg-amber-50"
          >
            Drop here
          </div>
        </div>
      </div>
    </SortableContext>
  );
};

export default EmptySortableColumn;
