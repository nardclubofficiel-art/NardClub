# Nard Club

Le backgammon classé, à l’iranienne. Parties en direct contre les joueurs du club ou contre trois IA (Facile, Normale, Pahlavan), videau, sept ligues de *Mes* à *Pahlavan*.

Site statique publié avec GitHub Pages. Comptes et parties en ligne : Firebase (Authentication + Firestore).

- `index.html` : l’application
- `config.js` : configuration Firebase du projet
- `nard-auth.js` : connexion, pseudo, suppression de compte
- `firestore.rules` : règles de sécurité de la base (à coller dans la console Firebase)
- `legal.html` : mentions légales, confidentialité, conditions d’utilisation
- `sw.js`, `manifest.webmanifest`, `icons/` : installation sur téléphone et jeu hors connexion
