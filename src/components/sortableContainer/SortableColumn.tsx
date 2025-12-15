import React, { type FC } from "react";
import { useDroppable, type UniqueIdentifier } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import SortableItem from "./SortableItem";
// import Placeholder from "../Placeholder";

interface Props {
  columnId: UniqueIdentifier;
  items: UniqueIdentifier[];
}

const SortableColumn: FC<Props> = ({ columnId, items }) => {
  const { setNodeRef } = useDroppable({
    id: columnId,
  });
  return (
    <SortableContext
      id={String(columnId)}
      items={items}
      strategy={verticalListSortingStrategy}
      // disabled={columnId === "items0"}
    >
      <div className=" bg-slate-200 w-24 p-2 flex-1" ref={setNodeRef}>
        <div className="gap-4 flex flex-col">
          {items.map((id) => (
            <SortableItem key={id} itemId={id} />
          ))}
        </div>
      </div>
    </SortableContext>
  );
};

export default SortableColumn;

// import React, { type FC } from "react";
// import { useDroppable, type UniqueIdentifier } from "@dnd-kit/core";
// import {
//   SortableContext,
//   verticalListSortingStrategy,
// } from "@dnd-kit/sortable";
// import SortableItem from "./SortableItem";
// import Placeholder from "../Placeholder";

// interface Props {
//   columnId: UniqueIdentifier;
//   items: UniqueIdentifier[];
// }

// const SortableColumn: FC<Props> = ({ columnId, items }) => {
//   const { setNodeRef } = useDroppable({
//     id: columnId,
//   });
//   return (
//     <SortableContext
//       id={String(columnId)}
//       items={items}
//       strategy={verticalListSortingStrategy}
//     >
//       <div className=" bg-slate-200 w-24 p-2 flex-1" ref={setNodeRef}>
//         <div className="gap-4 flex flex-col">
//           {items.length > 0 ? (
//             items.map((id) => <SortableItem key={id} itemId={id} />)
//           ) : (
//             <Placeholder key={`${columnId}-ph`} id={`${columnId}-ph`} />
//           )}
//         </div>
//       </div>
//     </SortableContext>
//   );
// };

// export default SortableColumn;
