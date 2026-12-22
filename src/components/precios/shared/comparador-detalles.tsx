"use client";

import {
  useId,
  useState,
  type ReactNode,
} from "react";

type Props = {
  children: ReactNode;
  defaultOpen?: boolean;
};

export function ComparadorDetalles({
  children,
  defaultOpen = false,
}: Props) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const contentId = useId();

  return (
    <div className="mt-5 border-t pt-4">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={() => setIsOpen((prev) => !prev)}
        className="
          flex w-full items-center justify-between
          gap-3 rounded-md py-2
          text-sm font-semibold
          text-primary
          transition-colors
          hover:opacity-80
          focus-visible:outline
          focus-visible:outline-offset-2
        "
      >
        <span>
          {isOpen ? "Ocultar detalles" : "Ver detalles"}
        </span>

        <span
          aria-hidden="true"
          className={`
            inline-block transition-transform duration-200
            ${isOpen ? "rotate-180" : ""}
          `}
        >
          ▼
        </span>
      </button>

      <div id={contentId} hidden={!isOpen}>
        <div className="space-y-4 pt-4">
          {children}
        </div>
      </div>
    </div>
  );
}