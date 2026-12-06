import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

export interface AccordionItemData {
  id?: string;
  question: string;
  answer: string;
  category?: string;
}

export function FaqAccordion({
  items,
  allowMultiple = false,
}: {
  items: AccordionItemData[];
  allowMultiple?: boolean;
}) {
  const [openIndices, setOpenIndices] = useState<number[]>([0]);
  const shouldReduceMotion = useReducedMotion();

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) => {
      if (prev.includes(idx)) {
        return prev.filter((i) => i !== idx);
      }
      return allowMultiple ? [...prev, idx] : [idx];
    });
  };

  return (
    <div className="divide-y divide-[#183D35]/14 border-t border-b border-[#183D35]/14">
      {items.map((item, idx) => {
        const isOpen = openIndices.includes(idx);
        const panelId = `faq-panel-${item.id ?? idx}`;
        const buttonId = `faq-btn-${item.id ?? idx}`;

        return (
          <div key={item.id ?? item.question} className="py-1">
            <button
              id={buttonId}
              type="button"
              onClick={() => toggleIndex(idx)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="flex w-full min-h-[56px] items-center justify-between gap-6 py-4 text-left transition-colors hover:text-[#102B25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35]"
            >
              <div>
                {item.category && (
                  <span className="mb-1 block text-xs text-[#C2A478] font-medium">
                    {item.category}
                  </span>
                )}
                <span className="font-serif text-xl font-medium text-[#183D35] sm:text-2xl">
                  {item.question}
                </span>
              </div>
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#183D35]/20 text-[#183D35]"
                aria-hidden="true"
              >
                {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.22 }}
                  className="pb-5 pr-10"
                >
                  <p className="max-w-3xl text-sm leading-relaxed text-[#183D35]/80 sm:text-base">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
