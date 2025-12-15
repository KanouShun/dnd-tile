import React, { useState } from "react";
import {
  DndContext,
  DragOverlay,
  closestCenter,
  type DragEndEvent,
  type DragStartEvent,
  type UniqueIdentifier,
} from "@dnd-kit/core";
import { SortableContext, arrayMove } from "@dnd-kit/sortable";
import SimpleSortableItem from "./SimpleSortableItem";
import SimpleSortableSource from "./SimpleSortableSource";

interface Item {
  id: number;
  title: string;
}

const initialItems: Item[] = [
  { id: 1, title: "買い物" },
  { id: 2, title: "掃除" },
  { id: 3, title: "勉強" },
  { id: 4, title: "料理" },
  { id: 5, title: "洗濯" },
  { id: 6, title: "散歩" },
];

const SimpleSortablePage = () => {
  const [activeId, setActiveId] = useState<UniqueIdentifier | null>(null);
  const [items, setItems] = useState(initialItems);
  const activeItem = items.find((x) => x.id === activeId);

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over === null || active.id === over.id) return;

    const oldIndex = items.findIndex((item) => item.id === active.id);
    const newIndex = items.findIndex((item) => item.id === over.id);
    const newItems = arrayMove(items, oldIndex, newIndex);
    setItems(newItems);
    setActiveId(null);
  };

  return (
    <div className="w-150 h-150 bg-white flex justify-center items-start overflow-hidden">
      <div className="mt-10 py-2 px-4 h-full">
        <DndContext
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <SortableContext items={items}>
            <div className="min-h-4/5 min-w-60  flex justify-start items-start flex-col gap-y-3 bg-red-200 px-3 py-5">
              {items.map((item) => (
                <SimpleSortableItem key={item.id} item={item} />
              ))}
            </div>
          </SortableContext>

          <DragOverlay>
            {activeItem && <SimpleSortableSource item={activeItem} />}
          </DragOverlay>
        </DndContext>
      </div>
    </div>
  );
};

export default SimpleSortablePage;
