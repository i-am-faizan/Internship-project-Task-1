import * as React from "react";
import { Plus, Minus } from "lucide-react";
import { cn } from "../../lib/utils";

interface AccordionItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

export const AccordionItem: React.FC<AccordionItemProps> = ({
  question,
  answer,
  isOpen,
  onToggle,
}) => {
  return (
    <div className="mb-4">
      <button
        onClick={onToggle}
        className={cn(
          "w-full rounded-lg bg-[#1F1F1F] px-6 py-4 text-left text-white flex items-center justify-between transition-all",
          isOpen && "bg-[#2A2A2A]"
        )}
      >
        <span className="text-base font-medium">{question}</span>
        {isOpen ? (
          <Minus className="h-5 w-5 text-white" />
        ) : (
          <Plus className="h-5 w-5 text-white" />
        )}
      </button>
      {isOpen && answer && (
        <div className="mt-2 px-6 py-4 bg-[#1F1F1F] rounded-lg text-gray-300 text-sm">
          {answer}
        </div>
      )}
    </div>
  );
};

