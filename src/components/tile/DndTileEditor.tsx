import React, { useState, useCallback } from "react";
import {
  DndContext,
  pointerWithin,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import DroppableLayout from "./DroppableLayout";
import DraggableTile from "./DraggableTile";
import type { TileData } from "./types";

// タイル編集 UI 全体の管理

interface Props {
  tiles: TileData[];
  droppableRows: number;
}

function DndTileEditor({ tiles: initialTiles, droppableRows }: Props) {
  const [tiles, setTiles] = useState<TileData[]>(initialTiles);
  const [grabOffset, setGrabOffset] = useState<{ x: number; y: number } | null>(
    null
  );
  const [resizing, setResizing] = useState<{
    tileId: number;
    edge: "top" | "right" | "bottom" | "left";
    startX: number;
    startY: number;
    originalSize: [number, number];
    originalPosition: [number, number];
  } | null>(null);

  const handleResizeStart = useCallback(
    (tileId: number, edge: "top" | "right" | "bottom" | "left") => {
      const tile = tiles.find((t) => t.id === tileId);
      if (!tile) return;

      const originalSize = tile.data.size;
      const originalPosition = tile.data.position;

      const handleMouseMove = (e: MouseEvent) => {
        const gridContainer = document.querySelector(
          '[style*="display: grid"]'
        ) as HTMLElement;
        if (!gridContainer) return;

        const rect = gridContainer.getBoundingClientRect();
        const cellWidth = rect.width / droppableRows;
        const cellHeight = rect.height / droppableRows;

        // マウス位置を連続的な値として計算（小数点含む）
        const mouseGridX = (e.clientX - rect.left) / cellWidth;
        const mouseGridY = (e.clientY - rect.top) / cellHeight;

        setTiles((prevTiles) =>
          prevTiles.map((t) => {
            if (t.id !== tileId) return t;

            const [origW, origH] = originalSize;
            const [origX, origY] = originalPosition;
            let newW = origW;
            let newH = origH;
            let newX = origX;
            let newY = origY;

            switch (edge) {
              case "right":
                newW = Math.max(0.5, mouseGridX - origX);
                break;
              case "bottom":
                newH = Math.max(0.5, mouseGridY - origY);
                break;
              case "left": {
                const rightEdge = origX + origW;
                newX = Math.min(rightEdge - 0.5, mouseGridX);
                newW = rightEdge - newX;
                break;
              }
              case "top": {
                const bottomEdge = origY + origH;
                newY = Math.min(bottomEdge - 0.5, mouseGridY);
                newH = bottomEdge - newY;
                break;
              }
            }

            // グリッド範囲内に収める
            if (newX < 0) {
              newW += newX;
              newX = 0;
            }
            if (newY < 0) {
              newH += newY;
              newY = 0;
            }
            if (newX + newW > droppableRows) {
              newW = droppableRows - newX;
            }
            if (newY + newH > droppableRows) {
              newH = droppableRows - newY;
            }

            return {
              ...t,
              data: {
                ...t.data,
                size: [newW, newH] as [number, number],
                position: [newX, newY] as [number, number],
              },
            };
          })
        );
      };

      const handleMouseUp = () => {
        // マウスを離したときにグリッドに吸着
        setTiles((prevTiles) =>
          prevTiles.map((t) => {
            if (t.id !== tileId) return t;

            const [w, h] = t.data.size;
            const [x, y] = t.data.position;

            // 四捨五入でグリッドに吸着
            const snappedW = Math.max(1, Math.round(w));
            const snappedH = Math.max(1, Math.round(h));
            const snappedX = Math.max(
              0,
              Math.min(droppableRows - snappedW, Math.round(x))
            );
            const snappedY = Math.max(
              0,
              Math.min(droppableRows - snappedH, Math.round(y))
            );

            return {
              ...t,
              data: {
                ...t.data,
                size: [snappedW, snappedH] as [number, number],
                position: [snappedX, snappedY] as [number, number],
              },
            };
          })
        );

        setResizing(null);
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
      };

      setResizing({
        tileId,
        edge,
        startX: 0,
        startY: 0,
        originalSize,
        originalPosition,
      });

      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    },
    [tiles, droppableRows]
  );

  const handleDragStart = useCallback(
    (event: DragStartEvent) => {
      const { active, activatorEvent } = event;

      if (!activatorEvent || !(activatorEvent instanceof MouseEvent)) return;

      // ドラッグ要素のDOM要素を取得
      const draggedElement = document.querySelector(
        `[data-id="${active.id}"]`
      ) as HTMLElement;
      if (!draggedElement) return;

      const rect = draggedElement.getBoundingClientRect();
      const mouseX = activatorEvent.clientX;
      const mouseY = activatorEvent.clientY;

      // 要素内でのマウス位置（ピクセル単位）
      const relativeX = mouseX - rect.left;
      const relativeY = mouseY - rect.top;

      // タイルのサイズ（グリッド単位）を取得
      const tile = tiles.find((t) => t.id === active.id);
      if (!tile) return;

      const [tileWidth, tileHeight] = tile.data.size;

      // セル単位でのオフセットを計算
      const cellWidth = rect.width / tileWidth;
      const cellHeight = rect.height / tileHeight;

      const gridX = Math.floor(relativeX / cellWidth);
      const gridY = Math.floor(relativeY / cellHeight);

      setGrabOffset({ x: gridX, y: gridY });
      // console.log(`つかんだ位置: x=${gridX}, y=${gridY} (幅${tileWidth}×高さ${tileHeight}のタイル)`);
    },
    [tiles]
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;

      if (!over) return;

      if (over.id.toString().startsWith("droppable-")) {
        const droppedPosition = over.data.current?.position;
        if (!droppedPosition) return;

        setTiles((prevTiles) =>
          prevTiles.map((tile) => {
            if (tile.id === active.id) {
              const [tileWidth, tileHeight] = tile.data.size;

              // つかんだ位置のオフセットを考慮
              const offsetX = grabOffset?.x ?? 0;
              const offsetY = grabOffset?.y ?? 0;

              const newX = droppedPosition.x - offsetX;
              const newY = droppedPosition.y - offsetY;

              // グリッドからはみ出るかチェック（負の値もチェック）
              const wouldOverflow =
                newX < 0 ||
                newY < 0 ||
                newX + tileWidth > droppableRows ||
                newY + tileHeight > droppableRows;

              if (wouldOverflow) {
                return tile; // 元の位置を維持
              }

              return {
                ...tile,
                data: {
                  ...tile.data,
                  position: [newX, newY] as [number, number],
                },
              };
            }
            return tile;
          })
        );
      }
    },
    [droppableRows, grabOffset]
  );

  return (
    <DndContext
      id="collectionTileEditor"
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      collisionDetection={pointerWithin}
    >
      <div className="w-full h-full flex justify-center items-center">
        <div className="relative w-[600px] h-[600px] bg-white rounded-lg shadow-xl p-4">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${droppableRows}, 1fr)`,
              gridTemplateRows: `repeat(${droppableRows}, 1fr)`,
              gap: "8px",
              width: "100%",
              height: "100%",
            }}
          >
            <DroppableLayout rows={droppableRows} />

            {tiles.map((tile) => (
              <DraggableTile
                key={tile.id}
                tile={tile}
                onResizeStart={handleResizeStart}
                isResizing={resizing?.tileId === tile.id}
                gridSize={droppableRows}
                gap={8}
              />
            ))}
          </div>
        </div>
      </div>
    </DndContext>
  );
}

export default DndTileEditor;
