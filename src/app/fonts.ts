import { Geist, Inter, Caveat } from "next/font/google";

/**
 * Polices du site, déclarées UNE SEULE FOIS et partagées par le layout racine (app/layout.tsx) et la page 404
 * globale (app/global-not-found.tsx), qui ne passe par aucun layout. Déclarées séparément dans les deux fichiers,
 * elles produisaient deux jeux de règles @font-face, et le second était chargé par toutes les pages.
 */

/* Seule Geist (boutons, interface) est préchargée : les autres polices se chargent quand une page en a
   besoin, sans bloquer le premier affichage (préchargées toutes ensemble, elles pesaient 250 Ko). */
export const geist = Geist({ subsets: ["latin"], variable: "--font-geist", weight: ["400", "500", "600"] });
export const inter = Inter({ subsets: ["latin"], variable: "--font-inter", weight: ["400", "500"], preload: false });
/* Newsreader (titres) est servie depuis public/fonts (voir globals.css) : elle est préchargée uniquement sur
   les pages qui ont un en-tête de page (PageHeader), pas sur l'accueil qui ne l'utilise pas. */
export const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat", weight: ["400"], preload: false });

/** Classes à poser sur <html> (variables CSS des trois polices). */
export const fontVariables = `${geist.variable} ${inter.variable} ${caveat.variable}`;
