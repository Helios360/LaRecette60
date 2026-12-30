# Admin La Recette 60 — prise en main

## Acces

URL : http://192.168.1.75:3004/admin

Compte admin :
- **Email** : `admin@larecette60.local`
- **Mot de passe** : `Admin123!`

## Se connecter

1. Aller sur http://192.168.1.75:3004
2. Cliquer **Mon compte** (en haut a droite)
3. Remplir email + mot de passe, cliquer **Se connecter**
4. La barre de navigation affiche alors un lien **Admin**

## Sections

### Tableau de bord (`/admin`)
Stats en un coup d'oeil : nombre de clients, articles, commandes en attente / terminees. Les prochaines livraisons sont listees en bas.

### Clients (`/admin/clients`)
Liste de tous les clients inscrits. Vous pouvez modifier leurs infos (nom, telephone, adresse) ou changer leur role.

### Calendrier (`/admin/calendar`)
Vue calendrier des commandes avec date de livraison. Cliquez sur une commande pour voir le detail (articles, options, montant) et changer son statut (en attente / terminee / annulee).

### Articles (`/admin/articles`)
Gestion de la carte :
- **Ajouter** un article : titre, sous-titre, categorie, prix, image de couverture, description HTML
- **Modifier** ou **supprimer** un article existant

### Proprietes (`/admin/proprietes`)
Types de personnalisation (Taille, Garniture, Decoration...). Chaque type a un nom technique, un libelle et un ordre d'affichage. Ces types sont ensuite utilises dans les categories pour creer des options concretes avec prix.

### Categories (`/admin/categories`)
Gerez les categories utilisees pour classer les articles (ex: Gateaux, Entremets, Cookies...). Dans chaque categorie, vous pouvez aussi gerer les options de personnalisation (associees aux types de proprietes).

## Notes

- L'interface est en francais
- Seuls les comptes avec le role **admin** (role=1) peuvent acceder a `/admin`
- Les clients normaux (role=0 ou null) voient uniquement la partie publique du site