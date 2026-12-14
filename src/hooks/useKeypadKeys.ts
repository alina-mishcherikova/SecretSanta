import { useEffect } from "react";

type Handlers = {
  onKey: (key: string) => void;
  onSubmit?: () => void;
  onEscape?: () => void;
};

/** Lets a physical keyboard drive the on-screen keypad: digits, Backspace, Enter and Escape. */
export default function useKeypadKeys({ onKey, onSubmit, onEscape }: Handlers) {
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const { key, target } = event;
      if (/^\d$/.test(key)) onKey(key);
      else if (key === "Backspace") onKey("delete");
      // Enter on a focused button already clicks it.
      else if (
        key === "Enter" &&
        onSubmit &&
        !(target instanceof HTMLButtonElement)
      )
        onSubmit();
      else if (key === "Escape" && onEscape) onEscape();
      else return;
      event.preventDefault();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });
}
