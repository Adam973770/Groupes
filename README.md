# Projet 1 : Groupes
## Commande du projet :
- ```npm install``` : dans le dossier *client* pour installer le package
- ```npm install``` : dans le dossier *server* pour installer le package
- ```npm run build``` : dans le dossier *client* pour créer les fichiers du dossier *server/public*
- ```npm run start``` dans le dossier *server* pour lancer le serveur

## Requêtes : 
Voici les différentes requêtes utilisées pour voir si les routes fonctionne, à utiliser après avoir lancer le serveur node et le serveur MongoDb :
- */* : **http://localhost:3000**
- */groups* : **http://localhost:3000/groups**
- */students* : **http://localhost:3000/students**

## Base de données 
Dans le dossier **server**, créer le dossier pour les données du serveur MongoDb :
```bash
mkdir dbData
```

Démarer le serveur mongodb depuis le dossier **server** :
```bash
mongod --dbpath dbData
```

## Fonctionnalités :
Toute les fonctionnalités présentés dans la vidéo du projet ont été réalisées.

## Routes API REST :
### student
- GET `/students/` : Affiche la page d'acceuil de la page de gestion des étudiants
- GET `/students/list` : Affiche la liste de tous les étudiants dans la base de données
- POST `/students/` : Crée un nouvel étudiant
- GET `/students/:studentId` : Affiche les détails d'un étudiant précis
- DELETE `/students/:studentId` : Supprime un étudiant
- PUT `/students/:studentId` : Met à jour les informations d'un étudiant

### groups
- GET `/groups/` : Affiche la page d'acceuil de la page de gestion des groupes
- POST `/groups/create` : Crée un nouveau groupe
- GET `/groups/students/withNoGroup` : Affiche la liste des étudiant qui n'appartiennent à aucun groupe
- GET `/groups/:groupNumber/students` : Affiche la liste des étudiants d'un groupe précis
- PUT `/groups/:studentId/remove` : Permet de retirer un étudiant d'un groupe
- PUT `/groups/:studentId/assign` : Permet d'assigner un étudiant à un groupe