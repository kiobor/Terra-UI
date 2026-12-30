import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { cn } from "../../lib/cn";
import { useIsomorphicLayoutEffect } from "../../lib/useIsomorphicLayoutEffect";
import { mergeRefs } from "../../lib/mergeRefs";
import { buttonVariants } from "../Button";

const VIEWPORT_GAP = 8;

interface PopoverProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Button content, which also names the dialog. */
  label: React.ReactNode;
  children: React.ReactNode;
  contentClassName?: string;
}

/** Disclosure with a non-modal dialog: focus is not trapped and the panel closes when focus leaves. */
const Popover = React.forwardRef<HTMLButtonElement, PopoverProps>(
  ({ label, children, className, contentClassName, id, onClick, ...props }, ref) => {
    const generatedId = useId();
    const buttonId = id ?? generatedId;
    const panelId = `${generatedId}-panel`;
    const [open, setOpen] = useState(false);
    // In chiusura: il pannello è ancora nel DOM ma il bottone si dichiara già chiuso.
    const [closing, setClosing] = useState(false);
    const close = useCallback(() => {
      setClosing(false);
      setOpen(false);
    }, []);

    const rootRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement | null>(null);
    const mergedRef = useMemo(() => mergeRefs(buttonRef, ref), [ref]);
    const panelRef = useRef<HTMLDivElement>(null);

    // Gli eventi dei portali risalgono l'albero React ma non il DOM: qui contains() non basta.
    const insideEventRef = useRef<Event | null>(null);
    const markInside = (e: React.SyntheticEvent) => {
      insideEventRef.current = e.nativeEvent;
    };

    useEffect(() => {
      if (!open) return;
      // Non onBlur: dentro un portale si sa solo a focus arrivato, dopo gli handler di React.
      const closeIfOutside = (e: Event) => {
        if (e === insideEventRef.current || rootRef.current?.contains(e.target as Node)) return;
        close();
      };
      document.addEventListener("pointerdown", closeIfOutside);
      document.addEventListener("focusin", closeIfOutside);
      return () => {
        document.removeEventListener("pointerdown", closeIfOutside);
        document.removeEventListener("focusin", closeIfOutside);
      };
    }, [open, close]);

    // Come in Menu: Firefox passa aria-expanded a NVDA in ritardo, il focus deve arrivare dopo.
    useEffect(() => {
      if (!closing) return;
      const timer = setTimeout(() => {
        buttonRef.current?.focus();
        close();
      }, 50);
      return () => clearTimeout(timer);
    }, [closing, close]);

    // shortcut: posizione calcolata solo all'apertura e solo in orizzontale; per resize, scroll
    // o contenitori che ritagliano serve un posizionamento vero.
    useIsomorphicLayoutEffect(() => {
      const panel = panelRef.current;
      if (!open || !panel) return;
      const { left, right } = panel.getBoundingClientRect();
      const overflow = right - (document.documentElement.clientWidth - VIEWPORT_GAP);
      if (overflow > 0) panel.style.left = `${-Math.min(overflow, left - VIEWPORT_GAP)}px`;
    }, [open]);

    return (
      // Il wrapper riceve gli eventi del bottone, del pannello e dei suoi portali.
      <div
        ref={rootRef}
        className="relative inline-block"
        onPointerDownCapture={markInside}
        onFocusCapture={markInside}
        onKeyDown={(e) => {
          if (!open || e.key !== "Escape" || e.defaultPrevented) return;
          const target = e.target as Element;
          // Un dialogo modale in un portale gestisce il proprio Escape.
          if (!e.currentTarget.contains(target) && target.closest('[aria-modal="true"]')) return;
          e.preventDefault();
          e.stopPropagation();
          if (document.activeElement === buttonRef.current) close();
          else setClosing(true);
        }}
      >
        <button
          type="button"
          {...props}
          ref={mergedRef}
          id={buttonId}
          aria-haspopup="dialog"
          aria-expanded={open && !closing}
          aria-controls={open ? panelId : undefined}
          className={cn(buttonVariants({ variant: "secondary" }), className)}
          onClick={(e) => {
            onClick?.(e);
            if (e.defaultPrevented) return;
            // Safari non dà il focus ai bottoni cliccati: senza, Escape non arriverebbe.
            e.currentTarget.focus();
            if (open) close();
            else setOpen(true);
          }}
        >
          {label}
        </button>
        {open && (
          <div
            ref={panelRef}
            id={panelId}
            role="dialog"
            aria-labelledby={buttonId}
            tabIndex={-1}
            className={cn(
              "absolute left-0 top-full z-50 mt-2 w-72 max-w-[calc(100vw-1rem)] rounded-(--terra-surface-radius) border border-border bg-surface p-4 text-sm text-foreground shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              "animate-[fadeIn_150ms_ease-out]",
              contentClassName,
            )}
          >
            {children}
          </div>
        )}
      </div>
    );
  },
);

Popover.displayName = "Popover";

export { Popover, type PopoverProps };
