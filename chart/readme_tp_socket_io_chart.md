# TP Socket.io

## Taffin Tom

## Présentation

Ce TP a pour objectif de réaliser une application client–serveur. Le serveur envoie périodiquement des données numériques aux clients connectés. Côté client, chaque nouvelle donnée reçue met à jour dynamiquement un graphique réalisé avec **Chart.js**.

---

## Mise en place de socket.io

### Connexion client–serveur

Un serveur de sockets a été ajouté côté serveur à l’aide de **socket.io**. La gestion des connexions est centralisée dans un contrôleur dédié (`ioController.js`).

Côté client, une connexion est ouverte depuis `myChart.js`. Lorsqu’un client se connecte :

1. Le serveur envoie un message `ping`.
2. Le client affiche ce message dans la console du navigateur.
3. Le client répond par un message `pong`.
4. Le serveur affiche ce message dans sa console en précisant l’identifiant du socket.

---

## Envoi périodique de données

### Génération des données

Le serveur génère un nombre entier aléatoire compris entre 2 et 8 et l’envoie périodiquement aux clients connectés.

À chaque envoi, un message est affiché dans la console du serveur afin de tracer l’activité.

---

## Réception et affichage côté client

Dans un premier temps, le client se contente d’afficher dans la console du navigateur la valeur reçue depuis le serveur.

Ensuite, cette valeur est utilisée pour mettre à jour le graphique Chart.js.

---

## Question 7

### Version 1 – Données identiques pour tous les clients

Dans la première version, un seul timer global est utilisé côté serveur. À chaque déclenchement un nombre aléatoire est généré et envoyé à tous les clients connectés.Ainsi tous les clients reçoivent la même valeur au même moment.

*(Cette version est laissée en commentaire dans le code.)*

---

### Version 2 – Données différentes pour chaque client

Dans la seconde version, un timer est créé pour chaque client lors de sa connexion.
Chaque socket possède son propre `setInterval`. Ainsi chaque client reçoit donc une suite de nombres indépendante.

*(Cette version est active dans le code, l’ancienne restant commentée et expliquée.)*

---

## Gestion des déconnexions et fuite mémoire

### Problème observé

Lorsqu’un client se déconnecte (fermeture de l’onglet) :
- le timer associé continue à s’exécuter,
- le serveur continue d’émettre des messages,
- la mémoire et le CPU sont inutilement sollicités.

---

### Solution mise en place

Pour corriger ce problème une Map est ajoutée dans le contrôleur socket avec pour clé l'id du socket et pour valeur l'id du timer associé.
À la connexion d’un client, on crée un timer puis on le stocke dans la Map.
À la déconnexion on récupère le timer associé à la socket déconnectée, on l'arrête puis on l'enlève de la map.

Après cette correction, aucun message n’est envoyé après la déconnexion d’un client, et la fuite mémoire est supprimée.

---

## Conclusion

Ce TP a permis de :
- mettre en place une communication temps réel avec socket.io,
- comprendre la différence entre diffusion globale et individuelle des messages,
- manipuler dynamiquement un graphique Chart.js,
- identifier et corriger un problème classique de fuite mémoire lié aux timers.

