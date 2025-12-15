import React, { type FC, type PropsWithChildren } from "react";

interface Props {
  id: number;
  ref: (element: HTMLElement | null) => void;
}

const DraggableContainer: FC<PropsWithChildren<Props>> = ({
  id,
  ref,
  children,
}) => {
  return <div ref={ref}>{children}</div>;
};

export default DraggableContainer;
