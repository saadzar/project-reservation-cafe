# PowerPoint 4 Slides - Cafe Reserve

## Slide 1 - Presentation du projet
**Titre**
Cafe Reserve - Application web de reservation pour un cafe

**Texte a mettre dans le slide**
- Projet de digitalisation des reservations d'un cafe.
- Le client peut voir les tables disponibles selon la date et l'heure.
- L'administrateur peut suivre et gerer les demandes de reservation.

**Ce que tu peux dire**
Ce projet a pour objectif d'organiser les reservations dans un cafe avec une application web simple, moderne et pratique pour le client et pour l'administration.

---

## Slide 2 - Travail realise
**Titre**
Les fonctionnalites developpees

**Texte a mettre dans le slide**
- Frontend avec React et Vite pour une interface moderne.
- Backend avec Laravel pour gerer les API et la logique metier.
- Authentification complete: login, register, logout.
- Reservation reliee a une table, une date, une heure et un nombre de places.
- Dashboard admin pour confirmer, annuler ou terminer une reservation.
- Tests fonctionnels valides: 13 tests passes.

**Ce que tu peux dire**
Dans ce projet, j'ai travaille sur la partie interface et sur la partie backend. J'ai relie les tables, les utilisateurs et les reservations, puis j'ai ajoute une partie administration pour gerer les demandes.

---

## Slide 3 - Plan de fonctionnement
**Titre**
Comment l'application fonctionne

**Texte a mettre dans le slide**
1. Le client consulte les tables disponibles.
2. Il choisit une table depuis la galerie ou le catalogue.
3. Il se connecte ou cree un compte.
4. Il remplit le formulaire de reservation.
5. La demande est envoyee avec le statut `pending`.
6. L'admin confirme, annule ou marque la reservation comme terminee.

**Points techniques a citer**
- Une table reservee sur le meme creneau n'apparait plus comme disponible.
- Les roles sont separes: `customer` et `admin`.
- Les reservations confirmees sont visibles dans la timeline publique.

**Ce que tu peux dire**
Le plan du projet est base sur un workflow clair: choisir une table, envoyer une demande, puis laisser l'administrateur valider la reservation pour eviter les conflits entre clients.

---

## Slide 4 - Interface et design
**Titre**
Presentation de l'interface

**Texte a mettre dans le slide**
- Page d'accueil avec hero section, contact et apercu de 4 tables.
- Page catalogue avec tri, filtre par nombre de places et pagination.
- Page booking dediee pour une table avec image, details et formulaire.
- Pages admin pour suivre les reservations et gerer les roles utilisateurs.
- Design chaleureux avec couleurs cafe, cartes arrondies et style moderne.

**Captures recommandees**
- `storage/app-page-fixed.png`
- `storage/header-compact.png`

**Ce que tu peux dire**
J'ai choisi une interface claire et elegante inspiree de l'univers d'un cafe. L'utilisateur trouve rapidement les tables, les informations de contact et l'etape de reservation.

---

## Conclusion rapide
Si tu veux finir la presentation en une phrase:

Cafe Reserve est une application complete de reservation qui combine une interface moderne, une logique metier claire et un espace admin pour une gestion efficace du cafe.
