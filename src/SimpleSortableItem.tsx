import React, { type FC } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import SimpleSortableSource from "./SimpleSortableSource";

interface Item {
  id: number;
  title: string;
}

interface Props {
  item: Item;
}

const SimpleSortableItem: FC<Props> = ({ item }) => {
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
    // DndOverlay配下には全体の要素とトランスフォームの計算が不要
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0 : 1,
      }}
    >
      <SimpleSortableSource
        item={item}
        handlerProps={{
          setActivatorNodeRef,
          attributes,
          listeners,
          isDragging,
        }}
      />
    </div>
  );
};

export default SimpleSortableItem;
