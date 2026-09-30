import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** Fonts for next/og images. Satori needs TTF/OTF, so these are static cuts of Archivo. */
export async function ogFonts() {
  const dir = join(process.cwd(), "src/app/fonts");
  const [wide, regular] = await Promise.all([
    readFile(join(dir, "og-archivo-wide-bold.ttf")),
    readFile(join(dir, "og-archivo-regular.ttf")),
  ]);
  return [
    {
      name: "Archivo Wide",
      data: wide,
      weight: 700 as const,
      style: "normal" as const,
    },
    {
      name: "Archivo",
      data: regular,
      weight: 400 as const,
      style: "normal" as const,
    },
  ];
}

export const ogColors = {
  ink: "#000000",
  paper: "#f2efe9",
  dim: "#a29e96",
  faint: "#7d7973",
  line: "#43413c",
  panel: "#0e0e0d",
  marigold: "#ffb347",
};
