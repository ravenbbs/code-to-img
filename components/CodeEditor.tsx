"use client";

import type { Ref } from "react";
import { Resizable } from "re-resizable";
import { config } from "ace-builds";
import AceEditor from "react-ace";

import "ace-builds/src-noconflict/mode-css";
import "ace-builds/src-noconflict/mode-html";
import "ace-builds/src-noconflict/mode-java";
import "ace-builds/src-noconflict/mode-javascript";
import "ace-builds/src-noconflict/mode-json";
import "ace-builds/src-noconflict/mode-python";
import "ace-builds/src-noconflict/mode-typescript";

import "ace-builds/src-noconflict/theme-dracula";
import "ace-builds/src-noconflict/theme-kuroir";
import "ace-builds/src-noconflict/theme-monokai";
import "ace-builds/src-noconflict/theme-one_dark";
import "ace-builds/src-noconflict/theme-solarized_dark";
import "ace-builds/src-noconflict/theme-terminal";
import "ace-builds/src-noconflict/theme-twilight";

import type { Language, Padding, Theme } from "@/utils/utilities";

// Solo se colorea el código: no hace falta el proceso que busca errores
config.setDefaultValue("session", "useWorker", false);

interface CodeEditorProps {
  background: string;
  code: string;
  language: Language;
  padding: Padding;
  imageRef: Ref<HTMLDivElement>;
  setCode: (code: string) => void;
  setTitle: (title: string) => void;
  theme: Theme;
  title: string;
}

function CodeEditor({
  background,
  code,
  language,
  padding,
  imageRef,
  setCode,
  setTitle,
  theme,
  title,
}: CodeEditorProps) {
  return (
    <Resizable
      defaultSize={{ width: 760, height: "auto" }}
      enable={{ left: true, right: true }}
      maxWidth="100%"
      minWidth={280}
      resizeRatio={2}
    >
      <div ref={imageRef} style={{ background, padding: padding.value }}>
        <div
          className="overflow-hidden rounded-xl"
          style={{ background: theme.background }}
        >
          <div className="flex h-14 items-center gap-3 px-4">
            <div className="flex gap-2" aria-hidden>
              <div className="h-3 w-3 rounded-full bg-[#FF5D5B]" />
              <div className="h-3 w-3 rounded-full bg-[#FFBB39]" />
              <div className="h-3 w-3 rounded-full bg-[#00CD4E]" />
            </div>
            <input
              type="text"
              aria-label="Título de la ventana"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className="w-full min-w-0 bg-transparent py-2 text-center text-sm font-medium leading-[17px]"
              style={{ color: theme.light ? "#4a4a4a" : "#b9b6c2" }}
            />
            <img className="h-7 w-7" src={language.icon} alt="" />
          </div>
          <div className="px-4 pb-5">
            <AceEditor
              name="editor-de-codigo"
              mode={language.mode}
              theme={theme.id}
              value={code}
              onChange={setCode}
              onLoad={(editor) =>
                editor.textInput
                  .getElement()
                  .setAttribute("aria-label", "Código")
              }
              width="100%"
              // Alto del ejemplo inicial (12 líneas de 24 px): evita un salto al cargar
              height="288px"
              fontSize={15}
              lineHeight={24}
              minLines={3}
              maxLines={Infinity}
              tabSize={2}
              showGutter={false}
              showPrintMargin={false}
              highlightActiveLine={false}
              wrapEnabled
              editorProps={{ $blockScrolling: true }}
            />
          </div>
        </div>
      </div>
      <div className="handle handle-left" />
      <div className="handle handle-right" />
    </Resizable>
  );
}

export default CodeEditor;
