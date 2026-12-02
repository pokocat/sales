import { useState } from "react";
import { HelpCircle, X } from "lucide-react";

export function BusinessRuleNote({
  title,
  children,
  className = "",
}: {
  title: string;
  children: string[];
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label={`${title}说明`}
        title={`${title}说明`}
        onClick={(event) => {
          event.stopPropagation();
          setOpen(true);
        }}
        className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-gray-400 transition-colors hover:bg-[#F1FFD0] hover:text-[#557400] ${className}`}
      >
        <HelpCircle className="h-4 w-4" />
      </button>
      {open && (
        <div
          className="fixed inset-0 z-[90] flex items-end justify-center bg-black/45 p-3"
          onClick={() => setOpen(false)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-label={`${title}说明`}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-[420px] overflow-hidden rounded-[18px] bg-white shadow-2xl"
          >
            <header className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
              <div className="flex items-center gap-2 text-[13px] font-black text-gray-950">
                <HelpCircle className="h-4 w-4 text-[#557400]" />
                {title}
              </div>
              <button
                type="button"
                aria-label="关闭说明"
                onClick={() => setOpen(false)}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 text-gray-500"
              >
                <X className="h-4 w-4" />
              </button>
            </header>
            <div className="space-y-2.5 px-4 py-3.5">
              {children.map((line, index) => (
                <p key={`${index}-${line}`} className="text-[11px] font-medium leading-5 text-gray-600">
                  {line}
                </p>
              ))}
            </div>
            <footer className="border-t border-gray-100 px-4 py-3">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="h-9 w-full rounded-[10px] bg-black text-[11px] font-black text-[#CCFF00]"
              >
                我知道了
              </button>
            </footer>
          </section>
        </div>
      )}
    </>
  );
}
