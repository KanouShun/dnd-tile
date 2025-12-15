import React from "react";
import DndTileEditor from "./components/tile/DndTileEditor";
import { TILE_DATA } from "./components/tile/constants";

const App = () => {
  return (
    <div className="h-screen w-screen bg-gray-200">
      <DndTileEditor tiles={TILE_DATA} droppableRows={6} />
    </div>
  );
};

export default App;

// import React from "react";
// // import SimpleSortablePage from "./SimpleSortablePage";
// import SortableContainer from "./components/sortableContainer/SortableContainer";

// const initialItemsMap = new Map([
//   ["items0", [1, 2, 3]],
//   ["items1", [4, 5, 6]],
//   ["items2", [7, 8, 9]],
//   ["items3", []],
// ]);

// const App = () => {
//   return (
//     <div className="w-screen h-screen bg-gray-300">
//       <div className="w-full h-full flex justify-center items-center">
//         <SortableContainer initialItemsMap={initialItemsMap} />
//       </div>
//     </div>
//   );
// };

// export default App;
