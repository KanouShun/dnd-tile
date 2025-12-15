import React, { type FC } from "react";
import { type UniqueIdentifier } from "@dnd-kit/core";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import OverLaySortableItem from "./OverLaySortableItem";
import { type Items } from "./types";
import Item from "./Item";

interface Props {
  itemId: UniqueIdentifier;
}

const SortableItem: FC<Props> = ({ itemId }) => {
  const { active, setNodeRef, transform, transition, attributes, listeners } =
    useSortable({ id: itemId });

  const style = {
    opacity: itemId === active?.id ? 0 : 1,
    // border: itemId === active?.id ? 0 : 1,
    // color: itemId === active?.id ? "red" : "black",
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <Item id={itemId} />
    </div>
  );
};

export default SortableItem;
