import type { Metadata, Viewport } from "next";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./(pages)/pages.css";
import { site } from "@/config/site";
import { fontVariables } from "./fonts";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import NotFound from "./(pages)/not-found";

/**
 * Page 404 GLOBALE, PRÉ-GÉNÉRÉE au build (convention « global-not-found » de Next.js, option
 * experimental.globalNotFound dans next.config.ts).
 *
 * Pourquoi : jusqu'ici, la route dynamique (pages)/[...introuvable] attrapait toute adresse inconnue et appelait
 * notFound(). Chaque adresse inexistante (dont les scans automatisés de type /sauvegarde.sql) provoquait un rendu
 * React complet dans le Worker, avec dépassements de la limite CPU et réponses 503 (incident du 06/12/2026).
 *
 * Désormais, une adresse qui ne correspond à aucune route est traitée au niveau du routage : Next.js renvoie cette
 * page, rendue une seule fois au build (route /_not-found : .next/server/app/_not-found.html, statut 404 enregistré),
 * sans aucun rendu par requête. Next.js y ajoute lui-même <meta name="robots" content="noindex">.
 *
 * Pourquoi pas simplement app/not-found.tsx : pour avoir les styles des pages intérieures, il devrait importer
 * pages.css, et Next.js joint la 404 racine à TOUTES les pages (accueil compris). Cette page-ci ne passe par aucun
 * layout : elle importe elle-même ses styles, sans rien ajouter aux autres pages.
 *
 * Présentation identique à l'ancienne 404 : mêmes styles (globals.css et pages.css), mêmes polices (./fonts.ts,
 * partagé avec le layout pour ne rien ajouter aux autres pages), même en-tête,
 * même bloc « Page introuvable » ((pages)/not-found.tsx, réutilisé tel quel) et même pied de page.
 * Volontairement absents : animations, bandeau cookies et bouton WhatsApp (inutiles sur une page d'erreur), et
 * données structurées (une page d'erreur n'a pas à être décrite aux moteurs de recherche).
 */

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `Page introuvable | ${site.name}`,
  description: "La page que vous cherchez n'existe pas ou a été déplacée.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#34205F",
  width: "device-width",
  initialScale: 1,
};

export default function GlobalNotFound() {
  return (
    <html lang="fr-BE" className={fontVariables}>
      <body>
        <a href="#contenu" className="skip-link">
          Aller au contenu
        </a>
        <Header />
        <main id="contenu" tabIndex={-1}>
          <NotFound />
        </main>
        <Footer />
      </body>
    </html>
  );
}
