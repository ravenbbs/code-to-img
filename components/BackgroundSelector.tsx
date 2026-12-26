import { backgrounds } from "@/utils/utilities";

interface BackgroundSelectorProps {
  background: string;
  setBackground: (background: string) => void;
}

function BackgroundSelector({
  background,
  setBackground,
}: BackgroundSelectorProps) {
  return (
    <fieldset>
      <legend className="etiqueta">Fondo</legend>
      <div className="flex min-h-[40px] flex-wrap items-center gap-2">
        {backgrounds.map((option, i) => (
          <button
            key={option}
            type="button"
            aria-label={`Fondo ${i + 1}`}
            aria-pressed={option === background}
            onClick={() => setBackground(option)}
            className={`h-7 w-7 rounded-full border-2 transition-transform hover:scale-110 ${
              option === background ? "border-violet-300" : "border-[#2b2835]"
            }`}
            style={{ background: option, backgroundOrigin: "border-box" }}
          />
        ))}
      </div>
    </fieldset>
  );
}

export default BackgroundSelector;
