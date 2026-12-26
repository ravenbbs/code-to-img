import { themes, type Theme } from "@/utils/utilities";

interface ThemeSelectorProps {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

function ThemeSelector({ theme, setTheme }: ThemeSelectorProps) {
  return (
    <label>
      <span className="etiqueta">Tema</span>
      <select
        className="campo w-36"
        value={theme.id}
        onChange={(event) =>
          setTheme(
            themes.find(({ id }) => id === event.target.value) ?? themes[0]
          )
        }
      >
        {themes.map(({ id, name }) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </select>
    </label>
  );
}

export default ThemeSelector;
