import localFont from "next/font/local";

const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter",
});

const archivoBlack = localFont({
  src: "./fonts/archivo-black-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-archivo-black",
});

const montserrat = localFont({
  src: "./fonts/montserrat-latin-700-normal.woff2",
  weight: "700",
  variable: "--font-montserrat",
});

const poppins = localFont({
  src: [
    { path: "./fonts/poppins-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/poppins-latin-800-normal.woff2", weight: "800" },
  ],
  variable: "--font-poppins",
});

export const fontVariables = [inter, archivoBlack, montserrat, poppins].map((font) => font.variable).join(" ");
