import type { Active, UniqueIdentifier } from "@dnd-kit/core";
import type { FC } from "react";

interface Props {
  id: UniqueIdentifier;
}

export const Item: FC<Props> = ({ id }) => {
  return (
    <div className="bg-white border border-blue-600 h-16 flex items-center justify-center">
      {id}
    </div>
  );
};

export default Item;
