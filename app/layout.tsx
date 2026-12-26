import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
const codigo = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-codigo",
});

const titulo = "Code to Image";
const descripcion =
  "Convierte tu código en una imagen lista para compartir en redes, presentaciones o documentación.";

export const metadata: Metadata = {
  metadataBase: new URL("https://code-to-img-project.vercel.app"),
  title: titulo,
  description: descripcion,
  authors: { name: "Julio Condor", url: "https://github.com/ravenbbs" },
  creator: "Julio Condor",
  category: "technology",
  alternates: { canonical: "/" },
  openGraph: {
    title: titulo,
    description: descripcion,
    url: "/",
    siteName: titulo,
    locale: "es",
    type: "website",
    images: [
      {
        url: "/captura.jpg",
        width: 1200,
        height: 750,
        alt: "Editor de Code to Image con un ejemplo en JavaScript",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: titulo,
    description: descripcion,
    creator: "@ravenbbs",
    images: ["/captura.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.className} ${codigo.variable}`}>
        {children}
      </body>
    </html>
  );
}
