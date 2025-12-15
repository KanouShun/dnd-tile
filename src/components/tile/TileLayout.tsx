import React, { type FC, type ReactNode } from "react";
import type { TileData } from "./types";

interface Props {
  items: TileData[];
  factory: (tile: TileData) => ReactNode;
}

const TileLayout: FC<Props> = ({ items, factory }) => {
  return (
    <div className="w-full h-full flex justify-center items-center">
      <div className="w-160 h-160 bg-white">
        <div style={{ display: "grid" }}>{items.map((x) => factory(x))}</div>
      </div>
    </div>
  );
};

export default TileLayout;
