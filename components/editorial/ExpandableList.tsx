"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";

type ExpandableItem = {
  key: string;
  node: ReactNode;
};

type ExpandableListProps = {
  items: ExpandableItem[];
  visible?: number;
  label: string;
  moreLabel?: string;
  lessLabel?: string;
};

export default function ExpandableList({
  items,
  visible = 4,
  label,
  moreLabel = "View more",
  lessLabel = "Show less",
}: ExpandableListProps) {
  const [expanded, setExpanded] = useState(false);
  const hasMore = items.length > visible;
  const shown = expanded ? items : items.slice(0, visible);
  const peekItem = !expanded && hasMore ? items[visible] : null;

  return (
    <div>
      <ul aria-label={label} className="m-0 list-none p-0">
        <AnimatePresence initial={false}>
          {shown.map((item, idx) => (
            <motion.li
              key={item.key}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className={idx > 0 ? "border-t border-line" : undefined}
            >
              {item.node}
            </motion.li>
          ))}
        </AnimatePresence>
        {peekItem && (
          <li
            aria-hidden="true"
            className="list-peek-mask border-t border-line"
          >
            {peekItem.node}
          </li>
        )}
      </ul>

      {hasMore && (
        <div className="flex justify-center border-t border-dashed border-line py-3.5">
          <motion.button
            type="button"
            aria-expanded={expanded}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setExpanded((prev) => !prev)}
            className="tactile-surface inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-4 font-mono text-[11.5px] font-medium text-ink"
          >
            {expanded ? (
              <>
                <Minus size={13} aria-hidden="true" />
                <span>{lessLabel}</span>
              </>
            ) : (
              <>
                <Plus size={13} aria-hidden="true" />
                <span>{moreLabel}</span>
              </>
            )}
          </motion.button>
        </div>
      )}
    </div>
  );
}
