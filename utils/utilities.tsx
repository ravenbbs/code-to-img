export interface Language {
  name: string;
  mode: string;
  icon: string;
}

export interface Theme {
  id: string;
  name: string;
  background: string;
  light?: boolean;
}

export interface Padding {
  name: string;
  label: string;
  value: string;
}

export const languages: Language[] = [
  { name: "JavaScript", mode: "javascript", icon: "/icons/javascript.svg" },
  { name: "TypeScript", mode: "typescript", icon: "/icons/typescript.svg" },
  { name: "HTML", mode: "html", icon: "/icons/html.svg" },
  { name: "CSS", mode: "css", icon: "/icons/css.svg" },
  { name: "JSON", mode: "json", icon: "/icons/json.svg" },
  { name: "Python", mode: "python", icon: "/icons/python.svg" },
  { name: "Java", mode: "java", icon: "/icons/java.svg" },
];

export const themes: Theme[] = [
  { id: "dracula", name: "Dracula", background: "#282a36" },
  { id: "monokai", name: "Monokai", background: "#272822" },
  { id: "one_dark", name: "One Dark", background: "#282c34" },
  { id: "solarized_dark", name: "Solarized Dark", background: "#002b36" },
  { id: "terminal", name: "Terminal", background: "#000000" },
  { id: "twilight", name: "Twilight", background: "#141414" },
  { id: "kuroir", name: "Kuroir", background: "#e8e9e8", light: true },
];

export const paddings: Padding[] = [
  { name: "S", label: "Margen pequeño", value: "1rem" },
  { name: "M", label: "Margen mediano", value: "2rem" },
  { name: "L", label: "Margen grande", value: "3rem" },
  { name: "XL", label: "Margen muy grande", value: "4rem" },
];

export const backgrounds = [
  "linear-gradient(337deg, #654ea3, #da98b4)",
  "linear-gradient(140deg, #a58efb, #e9bff8)",
  "linear-gradient(354deg, #ff75b5, #ffb86c)",
  "linear-gradient(270deg, #fc6767, #ec008c)",
  "linear-gradient(140deg, #ffcf73, #ff7a2f)",
  "linear-gradient(90deg, #93f9b9, #1d976c)",
  "linear-gradient(315deg, #53d4fa, #01bafb)",
  "linear-gradient(140deg, #8ec7fb, #1c55aa)",
  "linear-gradient(270deg, #514a9d, #24c6dc)",
  "linear-gradient(315deg, #e8bce8 0%, #9eeef9 50%, #f9dada 100%)",
  "#000000",
  "#ffffff",
];

export const initialCode = `// Calcula los primeros números de Fibonacci
function fibonacci(cantidad) {
  const serie = [0, 1];

  while (serie.length < cantidad) {
    serie.push(serie.at(-1) + serie.at(-2));
  }

  return serie.slice(0, cantidad);
}

console.log(fibonacci(10));`;
