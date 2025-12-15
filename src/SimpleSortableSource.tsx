import React, { type FC } from "react";
import {
  type DraggableAttributes,
  type DraggableSyntheticListeners,
} from "@dnd-kit/core";

interface Item {
  id: number;
  title: string;
}

interface Props {
  item: Item;
  handlerProps?: {
    setActivatorNodeRef: (element: HTMLElement | null) => void;
    attributes: DraggableAttributes;
    listeners?: DraggableSyntheticListeners;
    isDragging?: boolean;
  };
}

const SimpleSortableSource: FC<Props> = ({ item, handlerProps }) => {
  return (
    <div
      className={`border px-1 py-2 min-w-65 flex bg-white ${
        handlerProps ? "" : "shadow-xl"
      }`}
    >
      <span
        ref={handlerProps?.setActivatorNodeRef}
        className={`select-none px-1 mr-2`}
        style={{ cursor: handlerProps ? "grab" : "grabbing" }}
        {...handlerProps?.listeners}
        {...handlerProps?.attributes}
      >
        ++
      </span>
      <div>{JSON.stringify(item)}</div>
    </div>
  );
};

export default SimpleSortableSource;
