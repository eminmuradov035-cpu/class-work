import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { accordionData, type AccordionItem } from "./types/accordion";

type AccordionPanelProps = {
  item: AccordionItem;
  isOpen: boolean;
  onToggle: (id: number) => void;
};

function AccordionPanel({ item, isOpen, onToggle }: AccordionPanelProps) {
  const contentId = useId();

  return (
    <div className="border-b border-slate-200 last:border-b-0">
      <button
        type="button"
        onClick={() => onToggle(item.id)}
        aria-expanded={isOpen}
        aria-controls={contentId}
        className="flex w-full items-center justify-between gap-4 bg-slate-50 px-6 py-5 text-left text-lg font-medium text-slate-800 transition hover:bg-slate-100"
      >
        <span>{item.title}</span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-slate-600 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        id={contentId}
        className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="space-y-4 border-t border-slate-200 bg-white px-6 py-5 text-base leading-7 text-slate-500">
            <p>{item.content}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [openId, setOpenId] = useState<number | null>(accordionData[0]?.id ?? null);

  const handleToggle = (id: number) => {
    setOpenId((currentId) => (currentId === id ? null : id));
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10 sm:px-6">
      <section className="w-full max-w-[740px]">
        <h1 className="mb-10 max-w-[640px] text-2xl font-medium leading-tight tracking-tight text-slate-950 sm:text-[2rem]">

        </h1>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {accordionData.map((item) => (
            <AccordionPanel
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={handleToggle}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
