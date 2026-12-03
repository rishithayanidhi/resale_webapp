import type { ReactNode } from "react";

export function Modal({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <dialog open aria-label={title}>
      <h2>{title}</h2>
      {children}
    </dialog>
  );
}
