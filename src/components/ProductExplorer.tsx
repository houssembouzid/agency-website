"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

type Item = { id: string; name: string; panel: ReactNode };

/** Product switcher: a list beside the screen, a swipeable row on phones.
    Panels are rendered on the server, so all their text is in the HTML. */
export function ProductExplorer({ label, items }: { label: string; items: Item[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: KeyboardEvent) {
    const side = document.documentElement.dir === "rtl" ? -1 : 1;
    const step = { ArrowDown: 1, ArrowUp: -1, ArrowRight: side, ArrowLeft: -side }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + items.length) % items.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10">
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="-mx-5 flex overflow-x-auto border-line px-5 [scrollbar-width:none] max-lg:border-b lg:mx-0 lg:flex-col lg:overflow-visible lg:border-s lg:px-0"
      >
        {items.map((item, i) => (
          <button
            key={item.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`demo-tab-${item.id}`}
            aria-selected={i === active}
            aria-controls={`demo-${item.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className="shrink-0 whitespace-nowrap border-transparent px-4 py-3 text-start font-medium text-muted transition-colors hover:text-fg focus-visible:-outline-offset-2 aria-selected:border-accent aria-selected:text-accent-deep max-lg:border-b-2 lg:-ms-px lg:border-s-2 lg:py-3.5 lg:ps-6 lg:text-xl"
          >
            {item.name}
          </button>
        ))}
      </div>
      {items.map((item, i) => (
        <div key={item.id} role="tabpanel" id={`demo-${item.id}`} aria-labelledby={`demo-tab-${item.id}`} hidden={i !== active}>
          {item.panel}
        </div>
      ))}
    </div>
  );
}
