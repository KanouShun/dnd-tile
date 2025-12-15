import type { UniqueIdentifier } from "@dnd-kit/core";
import { useSortable } from "@dnd-kit/sortable";
import type { FC } from "react";

interface Props {
  id: UniqueIdentifier;
}

const Placeholder: FC<Props> = ({ id }) => {
  const { setNodeRef } = useSortable({ id });
  return <div ref={setNodeRef}></div>;
};

export default Placeholder;
