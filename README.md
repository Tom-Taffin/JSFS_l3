# Projet JavaScript Full Stack

Ce dépôt contient plusieurs exercices et projets mais le plus complet est projet2.

Ce projet est une application de vente entre utilisateurs. Chaque utilisateur peut mettre ses objets en vente, acheter ceux des autres, et gérer ses annonces en temps réel sans rechargement de page (Single Page Application).

---

## Prérequis

- Node.js
- MongoDB

---

## Installation

### 1. Installer les dépendances client

Depuis projet2/client :

```bash
npm install
```

### 2. Installer les dépendances serveur

Depuis projet2/server : 

```bash
npm install
```

---

## Lancer le projet

### Étape 1 — Démarrer MongoDB

Depuis la racine du projet :

```bash
mkdir dbData # si le dossier n'existe pas
mongod --dbpath ./dbData
```

Laisser ce terminal ouvert. MongoDB écoute par défaut sur le port `27017`.

### Étape 2 — Compiler le client avec Webpack

Depuis projet2/client:

```bash
npm run build
```

Les fichiers compilés sont déposés dans `server/public/`.

### Étape 3 — Démarrer le serveur Express

Depuis projet2/server:

```bash
npm start
```

L'application est accessible sur [http://localhost:3000](http://localhost:3000).

---

## Utilisation

### Accéder à l'application

Rendez-vous sur [http://localhost:3000/](http://localhost:3000/) pour accéder à l'application. Si vous n'êtes pas connecté, vous serez redirigé vers [http://localhost:3000/access/login](http://localhost:3000/access/login) pour vous connecter.

### Créer un compte

Rendez-vous sur [http://localhost:3000/access/register](http://localhost:3000/access/register) et remplissez le formulaire. Chaque nouvel utilisateur commence avec **200 €**.

### Se connecter

Rendez-vous sur [http://localhost:3000/access/login](http://localhost:3000/access/login).  
Après connexion, un cookie JWT est posé automatiquement et reste valide **10 minutes**.

### Fonctionnalités

| Fonctionnalité | Description |
|---|---|
| **Profil** | Zone d'information rappelant le nom de l'utilisateur et sa somme d'argent |
| **Déconnexion** | Invalide le cookie JWT |
| **Mes objets en vente** | Liste des objets que vous avez mis en vente |
| **Modifier le prix** | Le prix est modifié à chaque modification du champ de prix de l'objet |
| **Prix mal formé** | Si le prix est inférieur à 1 ou mal formé alors le prix redevient le prix initial |
| **Retirer un objet** | Supprime l'objet de la vente |
| **Mettre en vente** | Renseignez une description et un prix pour vendre un objet |
| **Objet mal formé** | Si l'objet mis en vente est mal formé alors un message d'erreur est affiché, indiquant la cause du problème |
| **Objets disponibles** | Liste des objets mis en vente par les autres utilisateurs |
| **Acheter** | Acheter l'objet d'un autre utilisateur (suppression de l'objet, crédit et débit d'argent) |
| **Bouton d'achat** | Le bouton est disponible uniquement si vous avez assez d'argent |
| **Dernier achat** | Le dernier objet acheté s'affiche en bas de page (remis à zéro au rechargement) |
| **Perte de connexion** | Lorsque le cookie JWT expire, n'importe quelle action redirige vers la page login |
| **Acces protégé** | Une redirection vers la page login est affectué si l'on tente d'acceder à l'application sans être connecté |

> **Note** : les modifications faites par un autre utilisateur (achat, ajout d'objet) ne sont pas visibles en temps réel. Il faut recharger la page pour les voir.

---

## Routes de l'API

| Méthode | Route | Auth | Description |
|---|---|---|---|
| GET | `/` | Non | Acceder à l'application de vente |
| GET | `/access/register` | Non | Acceder à la page de création de compte |
| GET | `/access/login` | Non | Acceder à la page de connexion |
| POST | `/access/register` | Non | Créer un compte |
| POST | `/access/login` | Non | Se connecter |
| GET | `/access/logout` | Non | Se déconnecter |
| GET | `/user` | Oui | Infos de l'utilisateur connecté |
| GET | `/item` | Oui | Mes objets en vente |
| GET | `/item/others` | Oui | Objets des autres utilisateurs |
| POST | `/item` | Oui | Mettre un objet en vente |
| DELETE | `/item/:itemId` | Oui | Retirer un objet de la vente |
| PUT | `/item/buy/:itemId` | Oui | Acheter un objet |
| PUT | `/item/:itemId` | Oui | Modifier le prix d'un objet |

---

## Auteur

Tom Taffin
