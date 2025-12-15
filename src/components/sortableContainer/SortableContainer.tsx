import {
  DndContext,
  DragOverlay,
  closestCorners,
  type Active,
  type Collision,
  type CollisionDetection,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
  type Over,
  type UniqueIdentifier,
} from "@dnd-kit/core";
import React, { useState, type FC } from "react";
import { type Items } from "./types";
import SortableColumn from "./SortableColumn";
import Item from "./Item";
import { arrayMove, type SortableData } from "@dnd-kit/sortable";

interface Props {
  initialItemsMap: Map<UniqueIdentifier, Items>;
}

function arrayRemove<T>(arr: T[], index: number) {
  return arr.filter((_, i) => i !== index);
}

function arrayInsert<T>(arr: T[], index: number, value: T) {
  return [...arr.slice(0, index), value, ...arr.slice(index)];
}

const SortableContainer: FC<Props> = ({ initialItemsMap }) => {
  const [itemsMap, setItemsMap] = useState(initialItemsMap);
  const [activeId, setActiveId] = useState<UniqueIdentifier | null>(null);

  const detectCollision = (
    args: Parameters<CollisionDetection>[0]
  ): Collision[] => {
    const cornerCollisions = closestCorners(args);

    const closestColumn = cornerCollisions.find((c) => itemsMap.has(c.id));

    if (typeof closestColumn === "undefined") return cornerCollisions;

    // const collision = cornerCollisions.filter(({ data }) => {
    //   if (typeof data === "undefined") return false;

    //   const droppableData = data.droppableContainer?.data?.current as
    //     | SortableData
    //     | undefined;

    //   if (typeof droppableData === "undefined") return false;

    //   const { containerId } = droppableData.sortable;
    //   return closestColumn.id === containerId;
    // });

    const collision = cornerCollisions.filter(({ data }) => {
      if (typeof data === "undefined") return false;

      // if (data.droppableContainer?.disabled as boolean) return false;

      const droppableData = data.droppableContainer?.data?.current as
        | SortableData
        | undefined;

      if (typeof droppableData === "undefined") {
        return closestColumn.id === data.droppableContainer!.id;
      }

      const { containerId } = droppableData.sortable;
      return closestColumn.id === containerId;
    });

    return collision;
  };

  // 現在動かしているオブジェクトのIDを取得
  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    setActiveId(active.id);
  };

  const getFromData = (active: Active): SortableData["sortable"] => {
    const activeData = active.data.current as SortableData;
    return activeData.sortable;
  };

  const getToData = (over: Over): SortableData["sortable"] => {
    const items = itemsMap.get(over.id);

    if (typeof items === "undefined") {
      const overData = over.data.current as SortableData;
      return overData.sortable;
    }

    return {
      containerId: over.id,
      items,
      index: NaN,
    };
  };

  // ドラッグ中の
  const getData = (event: { active: Active; over: Over | null }) => {
    const { active, over } = event;

    if (over === null) return null;
    if (active.id === over.id) return null;

    const from = getFromData(active);
    const to = getToData(over);
    // console.log({ over: over });

    return { from, to };
  };

  // ドラッグアイテムがドロップ可能なコンテナの上に移動されたときに発火
  const handleDragOver = (event: DragOverEvent) => {
    const data = getData(event);
    // console.log(data);

    if (data === null) return;
    const { from, to } = data;

    if (from.containerId === to.containerId) return null;

    const item = from.items[from.index];

    const newFromItems = arrayRemove(from.items, from.index);
    const newToItems = arrayInsert(to.items, to.index, item);

    setItemsMap(
      new Map([
        ...itemsMap.entries(),
        [from.containerId, newFromItems],
        [to.containerId, newToItems],
      ])
    );
  };

  // ドラッグアイテムがドロップされた後に発火
  const handleDragEnd = (event: DragEndEvent) => {
    const data = getData(event);
    if (data == null) return;
    const { from, to } = data;
    const newFromItems = arrayMove(from.items, from.index, to.index);

    setItemsMap(
      new Map([...itemsMap.entries(), [from.containerId, newFromItems]])
    );
  };

  return (
    <div className="m-32 gap-2 flex flex-row">
      <DndContext
        collisionDetection={detectCollision}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        {Array.from(itemsMap).map(([columnId, items]) => (
          <SortableColumn key={columnId} columnId={columnId} items={items} />
        ))}

        <DragOverlay>
          {activeId === null ? null : <Item id={activeId} />}
        </DragOverlay>
      </DndContext>
    </div>
  );
};

export default SortableContainer;
