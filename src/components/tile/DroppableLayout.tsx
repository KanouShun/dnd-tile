import React, { type FC } from "react";
import { useDroppable } from "@dnd-kit/core";
import type { IPosition } from "./types";

// Droppable の敷き詰め

interface DroppableLayoutProps {
  rows: number;
}

const DroppableLayout: FC<DroppableLayoutProps> = ({ rows }) => {
  // 略
  // rows の分だけ [{x: 0, y: 0}, {x: 1, y: 0}, {x: 2, y: 0}, ..., {x: 5, y: 5}] のような配列を用意して DroppableTile を並べる

  const positions = [...Array(rows)].flatMap((_, y) =>
    [...Array(rows)].map((_, x) => ({ x, y } as IPosition))
  );

  return positions.map((position, index) => (
    <DroppableTile key={index} position={position} />
  ));
};

interface DroppableTileProps {
  position: IPosition;
}

const DroppableTile: FC<DroppableTileProps> = ({ position }) => {
  const { setNodeRef, isOver } = useDroppable({
    id: `droppable-${position.x}-${position.y}`,
    data: { position },
  });

  return (
    <div
      ref={setNodeRef}
      style={{
        gridColumnStart: position.x + 1,
        gridRowStart: position.y + 1,
        gridColumnEnd: position.x + 2,
        gridRowEnd: position.y + 2,
        border: "1px dashed #ccc",
        backgroundColor: isOver ? "rgba(59, 130, 246, 0.1)" : "transparent",
        transition: "background-color 0.2s",
      }}
    />
  );
};

export default DroppableLayout;
