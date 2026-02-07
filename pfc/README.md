# Pierre-Feuille-Ciseaux Multijoueur

Jeu Pierre-Feuille-Ciseaux en temps réel pour 2 joueurs.

## Installation
```bash
# Installer les dépendances du serveur
cd server
npm install

# Installer les dépendances du client
cd ../client
npm install
```

## Développement

**Terminal 1 - Build client automatique :**
```bash
cd client
npm run watch
```

**Terminal 2 - Serveur :**
```bash
cd server
# Intaller nodemon en global si nécessaire
npm install nodemon --global
# Lancer nodemon
nodemon
```

**Accès :**
- Ouvrir http://localhost:8080 dans 2 navigateurs
- Cliquer sur "Jouer" sur les 2 navigateurs


## Jouer en réseau local

1. Lancer le serveur sur un PC
2. Récupérer l'IP : `ip a`
3. Sur un autre PC : ouvrir `http://IP_DU_SERVEUR:8080`