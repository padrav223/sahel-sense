# Jamana Lakana

Jamana Lakana est une plateforme citoyenne de signalement et de suivi des problèmes de proximité au Mali.

## Modules
- **Application citoyenne** — `index.html` : carte, liste, recherche, filtres, signalements en direct.
- **Nouveau signalement** — `signaler.html` : catégorie, photo, GPS, commune/quartier, signalement hors ligne.
- **Centre de pilotage** — `pilotage.html` : connexion du personnel habilité, indicateurs, priorités, registre filtrable, mise à jour des statuts et export CSV.

## Technologies
- HTML, CSS et JavaScript sans étape de compilation.
- Supabase : PostgreSQL, Auth, Storage et Realtime.
- Leaflet et OpenStreetMap pour la cartographie.
- Service Worker et IndexedDB pour le mode hors ligne côté citoyen.

## Mise en service du premier compte administrateur
1. Dans Supabase, ouvrir **Authentication → Users** et créer/inviter l'adresse e-mail professionnelle du premier administrateur.
2. Copier l'UUID de cet utilisateur.
3. Dans **SQL Editor**, exécuter la requête ci-dessous en remplaçant l'UUID et le nom :

```sql
insert into public.staff (user_id, full_name, role, active)
values ('UUID-DE-L-UTILISATEUR', 'Nom de l’administrateur', 'admin', true);
```

4. Ouvrir `pilotage.html` et se connecter avec le compte professionnel. Les comptes non présents dans `public.staff` ou désactivés sont refusés.

## Sécurité
- Le navigateur utilise uniquement la clé publique Supabase (anon/publishable), jamais une clé `service_role`.
- Les opérations du personnel sont contrôlées par les politiques Row Level Security déjà présentes dans Supabase.
- Ne jamais publier de mot de passe ni de clé secrète dans le dépôt.
- Les changements de statut sont enregistrés dans le journal par les déclencheurs de la base.

## Publication

Le dépôt publie l'application statique avec GitHub Pages via GitHub Actions. Le workflow `.github/workflows/deploy-pages.yml` déploie automatiquement chaque mise à jour poussée sur `main`.

- Application citoyenne : `index.html`
- Déclaration : `signaler.html`
- Centre de pilotage : `pilotage.html`

Dans **Settings → Pages**, la source de publication doit être réglée sur **GitHub Actions**. Le déploiement se vérifie dans l'onglet **Actions** du dépôt.
