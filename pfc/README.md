# Pierre-Feuille-Ciseaux Multijoueur

Jeu du Pierre-Feuille-Ciseaux en temps réel pour 2 joueurs.

## Prérequis

node.js doit être installé sur votre machine.

## Installation

```bash
# Installer les dépendances du serveur
# Dans pfc/server
npm install

# Installer les dépendances du client
# Dans pfc/client
npm install
```

## Développement

**Build client :**

```bash
# Dans pfc/client
npm run build
```

**Lancement du serveur :**

```bash
# Dans pfc/server
# Intaller nodemon en global si nécessaire
npm install nodemon --global
# Lancer nodemon
nodemon
```

**Accès :**

- Ouvrir http://localhost:8080 dans 2 navigateurs
- Cliquer sur "Jouer" sur les 2 navigateurs

## Jouer en réseau local

1. Lancer le serveur sur une machine.
2. Récupérer l'IP de cette machine : `ip a`.
3. Ouvrir http://localhost:8080 dans un navigateur sur cette machine.
4. Sur une autre machine : ouvrir `http://IP_DU_SERVEUR:8080` dans un navigateur.
