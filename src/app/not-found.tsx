import NotFound from "./(pages)/not-found";

/*
 * 404 des appels à notFound() hors d'un segment qui a sa propre 404. Les adresses qui ne correspondent à aucune
 * route sont servies par la page 404 globale pré-générée (app/global-not-found.tsx).
 */
export default NotFound;
