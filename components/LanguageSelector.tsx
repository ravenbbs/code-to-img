import { languages, type Language } from "@/utils/utilities";

interface LanguageSelectorProps {
  language: Language;
  setLanguage: (language: Language) => void;
}

function LanguageSelector({ language, setLanguage }: LanguageSelectorProps) {
  return (
    <label>
      <span className="etiqueta">Lenguaje</span>
      <select
        className="campo w-32"
        value={language.mode}
        onChange={(event) =>
          setLanguage(
            languages.find(({ mode }) => mode === event.target.value) ??
              languages[0]
          )
        }
      >
        {languages.map(({ mode, name }) => (
          <option key={mode} value={mode}>
            {name}
          </option>
        ))}
      </select>
    </label>
  );
}

export default LanguageSelector;
