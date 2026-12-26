"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import html2canvas from "html2canvas";
import { Copy, Download } from "lucide-react";
import BackgroundSelector from "@/components/BackgroundSelector";
import Footer from "@/components/Footer";
import LanguageSelector from "@/components/LanguageSelector";
import PaddingSelector from "@/components/PaddingSelector";
import ThemeSelector from "@/components/ThemeSelector";
import {
  backgrounds,
  initialCode,
  languages,
  paddings,
  themes,
} from "@/utils/utilities";

// Ace necesita el navegador, así que no se carga en el servidor
const CodeEditor = dynamic(() => import("@/components/CodeEditor"), {
  ssr: false,
  loading: () => <p className="py-40 text-center">Cargando el editor…</p>,
});

// Partes del editor que no deben salir en la imagen
const hiddenInImage = [
  "handle",
  "ace_cursor-layer",
  "ace_marker-layer",
  "ace_text-input",
];

export default function Home() {
  const editorRef = useRef<HTMLDivElement>(null);
  const [language, setLanguage] = useState(languages[0]);
  const [theme, setTheme] = useState(themes[0]);
  const [background, setBackground] = useState(backgrounds[0]);
  const [padding, setPadding] = useState(paddings[1]);
  const [title, setTitle] = useState("fibonacci.js");
  const [code, setCode] = useState(initialCode);
  const [status, setStatus] = useState("");

  const createImage = async () => {
    if (!editorRef.current) throw new Error("El editor no está listo");

    const canvas = await html2canvas(editorRef.current, {
      backgroundColor: null,
      scale: Math.max(2, window.devicePixelRatio),
      logging: false,
      ignoreElements: (element) =>
        hiddenInImage.some((name) => element.classList.contains(name)),
      // html2canvas recorta el texto de los campos: en la imagen, el título es texto normal
      onclone: (_, element) => {
        const input = element.querySelector("input");
        if (!input) return;
        const text = document.createElement("div");
        text.className = input.className;
        text.style.color = input.style.color;
        text.textContent = title;
        input.replaceWith(text);
      },
    });

    return new Promise<Blob>((resolve, reject) =>
      canvas.toBlob(
        (blob) =>
          blob ? resolve(blob) : reject(new Error("No se creó la imagen")),
        "image/png"
      )
    );
  };

  const downloadImage = async () => {
    setStatus("Creando la imagen…");
    try {
      const url = URL.createObjectURL(await createImage());
      const link = document.createElement("a");
      const name = title.trim().replace(/[\\/:*?"<>|]+/g, "-");
      link.download = `${name || "codigo"}.png`;
      link.href = url;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setStatus("Imagen descargada");
    } catch {
      setStatus("No se pudo crear la imagen. Inténtalo de nuevo.");
    }
  };

  const copyImage = async () => {
    setStatus("Creando la imagen…");
    try {
      // Safari exige pasar la promesa, no la imagen ya creada
      await navigator.clipboard.write([
        new ClipboardItem({ "image/png": createImage() }),
      ]);
      setStatus("Imagen copiada");
    } catch {
      setStatus("Tu navegador no permitió copiarla. Prueba a descargarla.");
    }
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col px-4 pt-8 sm:px-6">
      <h1 className="text-2xl font-semibold text-[#ece9f3]">Code to Image</h1>
      <p className="mt-1">
        Pega tu código, elige el estilo y descarga la imagen.
      </p>

      <section
        aria-label="Estilo de la imagen"
        className="mt-6 flex flex-wrap items-end gap-x-6 gap-y-4 rounded-xl border border-[#2b2835] bg-[#110f17] p-4"
      >
        <LanguageSelector language={language} setLanguage={setLanguage} />
        <ThemeSelector theme={theme} setTheme={setTheme} />
        <PaddingSelector padding={padding} setPadding={setPadding} />
        <BackgroundSelector
          background={background}
          setBackground={setBackground}
        />
      </section>

      <div className="my-8 flex flex-1 items-center justify-center">
        <CodeEditor
          imageRef={editorRef}
          background={background}
          code={code}
          language={language}
          padding={padding}
          setCode={setCode}
          setTitle={setTitle}
          theme={theme}
          title={title}
        />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={downloadImage}
          className="flex h-11 items-center gap-2 rounded-lg bg-violet-600 px-5 font-medium text-white transition-colors hover:bg-violet-500"
        >
          <Download size={18} aria-hidden />
          Descargar PNG
        </button>
        <button
          type="button"
          onClick={copyImage}
          className="flex h-11 items-center gap-2 rounded-lg border border-[#2b2835] px-5 font-medium text-[#ece9f3] transition-colors hover:border-violet-400"
        >
          <Copy size={18} aria-hidden />
          Copiar imagen
        </button>
      </div>
      <p role="status" className="mt-3 min-h-6 text-center text-sm">
        {status}
      </p>

      <Footer />
    </main>
  );
}
