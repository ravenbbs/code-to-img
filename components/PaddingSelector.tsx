import { paddings, type Padding } from "@/utils/utilities";

interface PaddingSelectorProps {
  padding: Padding;
  setPadding: (padding: Padding) => void;
}

function PaddingSelector({ padding, setPadding }: PaddingSelectorProps) {
  return (
    <fieldset>
      <legend className="etiqueta">Margen</legend>
      <div className="campo flex items-center gap-1 !px-1">
        {paddings.map((option) => (
          <button
            key={option.name}
            type="button"
            aria-label={option.label}
            aria-pressed={option.name === padding.name}
            onClick={() => setPadding(option)}
            className={`h-8 min-w-9 rounded-md px-2 transition-colors ${
              option.name === padding.name
                ? "bg-violet-600 text-white"
                : "hover:bg-[#262232]"
            }`}
          >
            {option.name}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default PaddingSelector;
