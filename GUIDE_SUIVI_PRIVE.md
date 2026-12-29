# Mise en service du suivi pédagogique privé — Kiné PGA

**Situation actuelle :** les pages du suivi sont préparées, mais la synchronisation est **désactivée** tant que ton propre projet Supabase n'est pas connecté. Les réponses déjà enregistrées localement ne sont ni effacées ni publiées.

## 1. Créer le service privé
1. Crée un projet sur https://supabase.com/dashboard (compte personnel du responsable pédagogique). Choisis un mot de passe solide et active la double authentification sur ce compte.
2. Dans le projet, ouvre **SQL Editor**, colle le contenu de `suivi_prive.sql` et exécute-le. Le script crée les tables et leurs règles **Row Level Security** (RLS). Ces règles, et non le fait de cacher un bouton, protègent les données.
3. Dans **Authentication → Users**, crée un compte e-mail pour le coach et un compte distinct pour l'étudiant. Utilise des mots de passe différents. Désactive l'inscription libre si seuls ces deux utilisateurs sont autorisés.
4. Retourne dans SQL Editor et exécute séparément, en remplaçant uniquement TON_ADRESSE_EMAIL par l'adresse du compte coach :

```sql
insert into public.pga_coaches (user_id)
select id from auth.users where email = 'TON_ADRESSE_EMAIL'
on conflict (user_id) do nothing;
```

Vérifie que la requête a bien trouvé ton compte coach. Personne d'autre ne doit être ajouté à cette table.

## 2. Relier le site (pas de mot de passe dans GitHub)
Dans **Project Settings → API Keys** (ou **Connect** selon la présentation Supabase), récupère :
- l'URL de ton projet (format `https://xxxxx.supabase.co`) ;
- la **publishable key** (ou la clé publique `anon`, si c'est celle présentée).

Dans GitHub, modifie uniquement le fichier `tracking_config.js` et colle ces deux valeurs, par exemple :

```js
window.PGA_TRACKING_CONFIG={
  url:"https://TONPROJET.supabase.co",
  publishableKey:"sb_publishable_..."
};
```

**NE JAMAIS COLLER** la clé `secret`, `service_role`, ton mot de passe Supabase, ton mot de passe étudiant ou un jeton personnel dans GitHub ou dans cette conversation. Une clé **publishable** est prévue pour le navigateur, à condition d'avoir bien activé les règles RLS.

## 3. Tester la confidentialité AVANT l'utilisation
- Sur le compte étudiant : le menu **Compte / suivi privé** apparaît. Connecte l'étudiant et fais-lui écrire une réponse fictive, puis évalue une question et ouvre un module. Vérifie que le site indique une synchronisation réussie.
- Sur ton propre compte coach : connecte-toi au même menu, depuis ton appareil. Le tableau de bord doit afficher uniquement les comptes étudiants autorisés, leurs réponses et leurs statistiques.
- Vérifie que le compte étudiant n'a **aucun accès** aux réponses d'un autre étudiant et ne peut pas se faire passer pour le coach.
- Sur un navigateur non connecté, les progressions distantes ne doivent pas être lisibles. Vérifie cela avec les règles RLS.
- Si l'un de ces tests échoue, n'utilise pas le suivi partagé avant correction.

## 4. Données déjà enregistrées
- Lors de la première connexion de l'étudiant, si aucun enregistrement distant n'existe, les réponses locales de cet appareil sont envoyées vers son compte.
- Si un enregistrement distant existe déjà, il prime : le contenu local est sauvegardé préalablement dans une copie interne au navigateur. **N'efface pas les données Safari/Firefox avant vérification.**
- Les réponses continuent d'être enregistrées localement même si le réseau est indisponible. Les tentatives de synchronisation nécessitent un accès réseau.
- La progression **mesure l'utilisation du parcours et l'autoévaluation**, elle ne constitue pas un score d'examen officiel ni une preuve que l'audio a été écouté intégralement.

## 5. Confidentialité et gestion
- Demande le consentement de l'étudiant avant d'activer le partage de ses réponses.
- Ne demande pas de données médicales ou sensibles dans les réponses libres.
- Les données sont stockées dans le projet Supabase choisi. Configure la conservation/suppression des données et la région du projet suivant les exigences applicables.
- La sécurité dépend aussi de la protection du compte coach et des réglages du projet.
- Aucun identifiant personnel, mot de passe ou clé secrète n'est stocké dans ce dépôt public.

## Aide au diagnostic
Si le menu reste invisible : le fichier `tracking_config.js` n'est pas renseigné.
Si la connexion échoue : vérifie l'URL, la clé publique, les comptes et leurs identifiants.
Si le tableau de bord coach est vide : vérifie la commande d'ajout du coach dans `pga_coaches` et une première synchronisation depuis le compte étudiant.
Si un message RLS ou permission apparaît : reprends les règles de `suivi_prive.sql`, sans désactiver RLS.
