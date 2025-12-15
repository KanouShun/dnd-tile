import React, { type FC } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface Item {
  id: number;
  title: string;
}

interface Props {
  item: Item;
}

const BaseSimpleSortableItem: FC<Props> = ({ item }) => {
  const {
    isDragging,
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    setActivatorNodeRef,
  } = useSortable({ id: item.id });

  return (
    <div
      className={`border px-1 py-2 min-w-65 ${
        isDragging ? "bg-gray-200 z-50 shadow-2xl" : "bg-white"
      }`}
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
    >
      <div className="flex">
        <span
          ref={setActivatorNodeRef}
          className={`select-none px-1 mr-2`}
          style={{ cursor: isDragging ? "grabbing" : "grab" }}
          {...listeners}
          {...attributes}
        >
          ++
        </span>
        <div>{JSON.stringify(item)}</div>
      </div>
    </div>
  );
};

export default BaseSimpleSortableItem;
