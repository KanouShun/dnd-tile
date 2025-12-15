import React, { type FC, useCallback } from "react";
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import type { TileData } from "./types";

interface Props {
  tile: TileData;
  onResizeStart: (
    tileId: number,
    edge: "top" | "right" | "bottom" | "left"
  ) => void;
  isResizing?: boolean;
  gridSize?: number;
  gap?: number;
}

const DraggableTile: FC<Props> = ({
  tile,
  onResizeStart,
  isResizing = false,
  gridSize = 0,
  gap = 8,
}) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: tile.id,
      data: tile.data,
    });

  const [x, y] = tile.data.position;
  const [w, h] = tile.data.size;

  // リサイズ中は絶対配置、それ以外はグリッド配置
  const style: React.CSSProperties =
    isResizing && gridSize > 0
      ? {
          position: "absolute" as const,
          // CSS Gridの正確な計算:
          // 全体の幅から全gap分を引いた残りがセルの合計幅
          // totalGapWidth = (gridSize - 1) * gap
          // cellWidth = (100% - totalGapWidth) / gridSize
          //
          // 位置x のタイルの left:
          //   - セル x個分の幅 = cellWidth * x
          //   - その前の gap x個分 = gap * x
          //   = (100% - totalGapWidth) / gridSize * x + gap * x
          //   = (100% - totalGapWidth) * x / gridSize + gap * x
          //
          // 幅w のタイルの width:
          //   - セル w個分の幅 = cellWidth * w
          //   - 内部の gap (w-1)個分 = gap * (w - 1)
          //   = (100% - totalGapWidth) * w / gridSize + gap * (w - 1)

          left: `calc((100% - ${(gridSize - 1) * gap}px) / ${gridSize} * ${x} + ${x * gap}px)`,
          top: `calc((100% - ${(gridSize - 1) * gap}px) / ${gridSize} * ${y} + ${y * gap}px)`,
          width: `calc((100% - ${(gridSize - 1) * gap}px) / ${gridSize} * ${w} + ${(w - 1) * gap}px)`,
          height: `calc((100% - ${(gridSize - 1) * gap}px) / ${gridSize} * ${h} + ${(h - 1) * gap}px)`,
          transform: CSS.Translate.toString(transform),
          opacity: isDragging ? 0.5 : 1,
          cursor: "grab",
          touchAction: "none",
        }
      : {
          gridColumnStart: Math.round(x) + 1,
          gridRowStart: Math.round(y) + 1,
          gridColumnEnd: Math.round(x + w) + 1,
          gridRowEnd: Math.round(y + h) + 1,
          transform: CSS.Translate.toString(transform),
          opacity: isDragging ? 0.5 : 1,
          cursor: "grab",
          touchAction: "none",
        };

  const handleResizeMouseDown = useCallback(
    (e: React.MouseEvent, edge: "top" | "right" | "bottom" | "left") => {
      e.stopPropagation();
      e.preventDefault();
      onResizeStart(tile.id, edge);
    },
    [tile.id, onResizeStart]
  );

  return (
    <div
      ref={setNodeRef}
      data-id={tile.id}
      style={style}
      className="bg-blue-400 text-white rounded-lg p-4 flex items-center justify-center font-semibold shadow-md hover:bg-blue-500 transition-colors relative group"
    >
      {/* ドラッグ可能な内容エリア */}
      <div
        {...listeners}
        {...attributes}
        className="absolute inset-0 flex items-center justify-center"
        style={{ cursor: "grab", userSelect: "none" }}
      >
        {tile.data.title}
      </div>

      {/* リサイズハンドル - 上 */}
      <div
        className="absolute top-0 left-0 right-0 h-2 cursor-ns-resize opacity-0 group-hover:opacity-100 hover:bg-blue-600 z-10"
        onMouseDown={(e) => handleResizeMouseDown(e, "top")}
      />

      {/* リサイズハンドル - 右 */}
      <div
        className="absolute top-0 right-0 bottom-0 w-2 cursor-ew-resize opacity-0 group-hover:opacity-100 hover:bg-blue-600 z-10"
        onMouseDown={(e) => handleResizeMouseDown(e, "right")}
      />

      {/* リサイズハンドル - 下 */}
      <div
        className="absolute bottom-0 left-0 right-0 h-2 cursor-ns-resize opacity-0 group-hover:opacity-100 hover:bg-blue-600 z-10"
        onMouseDown={(e) => handleResizeMouseDown(e, "bottom")}
      />

      {/* リサイズハンドル - 左 */}
      <div
        className="absolute top-0 left-0 bottom-0 w-2 cursor-ew-resize opacity-0 group-hover:opacity-100 hover:bg-blue-600 z-10"
        onMouseDown={(e) => handleResizeMouseDown(e, "left")}
      />
    </div>
  );
};

export default DraggableTile;
