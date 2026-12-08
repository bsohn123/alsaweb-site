# sohn-digital.com

Site vitrine de Sohn Digital : création de sites internet pour les commerces et artisans d'Alsace.
Version « La Route des sites » (novembre 2026).

HTML, CSS et JavaScript sans étape de compilation, plus un petit Worker Cloudflare pour la maquette automatique.

## Changement de nom : Alsaweb → Sohn Digital (décembre 2026)

Le site s'appelle désormais Sohn Digital, sur `sohn-digital.com`. Le Worker garde son nom technique `alsaweb-site`
(le renommer créerait un nouveau Worker et détacherait les domaines) ; idem pour la classe CSS `cta-alsaweb` et la variable `ALSAWEB_AGENT_TOKEN`, invisibles des visiteurs.

Mise en service. L'ordre compte : dès la fusion dans `main`, alsaweb.fr redirige vers sohn-digital.com,
qui doit donc déjà être relié au Worker (étapes 1 et 2) :

1. **Domaine sur Cloudflare** : fait le 8 décembre 2026. `sohn-digital.com` (acheté chez Hostinger) est dans Cloudflare,
   offre Free, serveurs de noms `jade.ns.cloudflare.com` et `lewis.ns.cloudflare.com` saisis chez Hostinger.
   Attendre que la zone passe en « Active ». Supprimer alors dans DNS → Records les enregistrements de parking importés
   de Hostinger (`A` sur `sohn-digital.com`, `CNAME` `www`) : sinon l'ajout du domaine au Worker est refusé.
2. **Relier le domaine au Worker.** Workers & Pages → `alsaweb-site` → Settings → Domains & Routes → Add → Custom domain :
   `sohn-digital.com`, puis `www.sohn-digital.com`. Garder `alsaweb.fr` relié : il redirige désormais page par page vers `sohn-digital.com` (variable `ANCIENS_DOMAINES`).
3. **E-mail.** Zone `sohn-digital.com` → Email → Email Routing : créer `contact@sohn-digital.com` → votre Gmail
   (accepter de remplacer les enregistrements `MX` et `TXT` de parking importés de Hostinger). Tester depuis une autre adresse que ce Gmail.
4. **Google.** Search Console : ajouter la propriété `sohn-digital.com` (type domaine), puis dans l'ancienne propriété `alsaweb.fr` → Paramètres → Changement d'adresse.
   Fiche Google Business : nouveau nom et nouveau site. Bing Webmaster Tools : importer depuis Search Console.
5. **Fin de transition** (date convenue avec Alsa-Web) : retirer `alsaweb.fr` de `ANCIENS_DOMAINES` et du Worker, et ne pas renouveler le domaine.

`img/partage.jpg` (image de partage) a été refaite avec le nouveau nom. Les visuels du dossier `instagram/` portent encore l'ancien nom : ne pas les republier tels quels.

## Contenu

- `index.html` : l'accueil. La route qui se trace au défilement (grand écran), le formulaire de maquette automatique, la carte en direct, la section « Deux façons de vous trouver » (Google et IA, avec le diagnostic gratuit qui remplace le mini-audit), les tarifs, la FAQ.
- `immersif.html` (servi sur `/immersif`) : l'offre premium pour les hôtels, gîtes et domaines. Le vol réutilise les images de la démo `exemples/le-gres-rose/seq/` sur ordinateur, et `seq-m/` sur téléphone (recadrées en portrait, une image sur deux : environ 2 Mo au lieu de 7). Réglage par les attributs `data-*` de `#vol`, voir `assets/immersif.js`.
- `labo/charge/` : la page de présentation de Charge (projet personnel, pas un client), en HTML autonome. Ouverte en plein écran depuis le bloc « Le labo » de l'accueil (fenêtre `#labo-fenetre`, `assets/labo.js`, chargée seulement au clic), non indexée (en-tête `/labo/*`). `apercu.webp` est l'image du bloc.
- `exemples/jardins-de-la-bruche/` : la démo de paysagiste (entreprise fictive, visuels IA Artlist), étape 2 de la route à la place de la menuiserie. Polices hébergées sur place. `menuiserie.html` reste en ligne mais n'est plus lié.
- `exemples/le-gres-rose/` : la démo d'hôtel immersif (hôtel fictif, visuels IA). Polices hébergées sur place, non indexée (en-tête `/exemples/*`).
- `assets/` : `site.css` (commun aux deux pages), `route.js`, `carte.js`, `formulaires.js`, `immersif.js`, `labo.js`, `menu.js` (menu sur téléphone).
- `data/sites.json` : les épingles de la carte en direct.
- `src/worker.js` : le Worker (API de maquette, relecture, maquettes privées). Non publié comme fichier.
- `agent/maquette-de-nuit.md` : le prompt de l'agent qui prépare les maquettes la nuit. Non publié.
- `exemples/`, `instagram/`, `404.html`, `mentions-legales.html`, `cgv.html` : inchangés, sauf la partie « Données personnelles » des mentions légales (nouveaux prestataires).

## Déploiement sur Cloudflare

Inchangé : chaque push sur `main` redéploie (`npx wrangler deploy`).

**À chaque modification d'un fichier de `assets/`** (ou de `legal.css`), changez le `?v=AAAAMMJJ` qui suit son nom dans les pages,
pour que les visiteurs déjà venus reçoivent la nouvelle version. Les en-têtes (`_headers`) demandent aussi au navigateur de revérifier ces fichiers à chaque visite.
Tel quel, le site fonctionne dès le premier push : tant que la maquette automatique n'est pas activée,
le formulaire de maquette envoie la demande à Formspree, comme avant. Aucune demande n'est perdue.

## Photo de l'accueil

Le bloc « Vous parlez à celui qui construit votre site » affiche `img/baptiste.jpg` dès que le fichier existe (carré, environ 600 × 600 px). Sans fichier, l'emplacement se retire tout seul.

## Carte en direct

Tant que `sites` est vide, la section carte et ses liens restent cachés (attribut `data-carte`) : la carte apparaît d'elle-même avec le premier client.
Quand un site client est mis en ligne, ajoutez une entrée dans `data/sites.json`, puis push :

```json
{ "nom": "Winstub du Cerf", "activite": "Restaurant", "commune": "Obernai",
  "lat": 48.4622, "lon": 7.4819, "url": "https://winstub-du-cerf.fr", "mise_en_ligne": "2027-01-15" }
```

Coordonnées : clic droit sur le lieu dans Google Maps, puis cliquer sur les chiffres pour les copier.
L'épingle clignote pendant 30 jours après `mise_en_ligne`. Uniquement des clients réels.

## Maquette automatique : activation (une fois)

Le parcours : le prospect remplit le formulaire → la demande est enregistrée → l'agent de nuit prépare la maquette →
vous recevez un e-mail avec un aperçu et un bouton « Valider et envoyer » (ou « Refaire » avec vos consignes) →
le prospect reçoit sa maquette par e-mail, à une adresse privée. Rien ne part sans votre validation.

1. **Stockage.** Tableau de bord Cloudflare → Storage & Databases → KV → Create : `sohn-digital-maquettes`.
   Copiez son identifiant, puis dans `wrangler.jsonc` décommentez le bloc `kv_namespaces` et collez l'identifiant.
2. **Secrets.** Workers & Pages → `alsaweb-site` → Settings → Variables and Secrets → ajouter, en type *Secret* :
   - `AGENT_TOKEN` : une longue suite aléatoire (par exemple le résultat de `openssl rand -hex 32`) ;
   - `SIGNATURE_SECRET` : une autre suite aléatoire, différente (signe les liens de relecture) ;
   - `RESEND_API_KEY` : voir l'étape 3.
3. **Envoi des e-mails (Resend, offre gratuite).** Créez un compte sur resend.com, ajoutez le domaine `sohn-digital.com`,
   copiez les enregistrements DNS qu'il donne dans le DNS Cloudflare, attendez la vérification, puis créez une clé d'API.
   Les e-mails partent de `maquette@sohn-digital.com` ; les réponses arrivent sur `contact@sohn-digital.com`.
4. **L'agent de nuit.** Créez une tâche planifiée Claude chaque soir (par exemple 23 h 40) avec le contenu de
   `agent/maquette-de-nuit.md`, et la variable d'environnement `ALSAWEB_AGENT_TOKEN` égale à `AGENT_TOKEN`.
5. **Adresses en sous-domaine (facultatif).** Par défaut, les maquettes sont sur `sohn-digital.com/m/<nom>`.
   Pour `<nom>.sohn-digital.com` : DNS Cloudflare → ajouter un enregistrement `AAAA`, nom `*`, contenu `100::`, proxy activé ;
   puis Workers → `alsaweb-site` → Domains & Routes → Add route : `*.sohn-digital.com/*`, zone `sohn-digital.com` ;
   enfin passez `SOUS_DOMAINES` à `"1"` dans `wrangler.jsonc`.

Chaque adresse de maquette se termine par quatre caractères aléatoires (`au-cerf-dor-k7q2`) : impossible à deviner.
Demandes et maquettes sont effacées automatiquement au bout d'un an. Cinq demandes au plus par jour et par adresse IP.

## Offre immersive

Le formulaire de `/immersif` passe par la même API, sans maquette automatique : vous recevez la demande par e-mail
(avec la capacité du lieu) et rappelez sous 24 h.

## Tester en local

```
printf 'AGENT_TOKEN=test\nSIGNATURE_SECRET=test2\n' > .dev.vars
npx wrangler dev
```

Avec un bloc `kv_namespaces` actif, Wrangler simule le stockage en local. Sans `RESEND_API_KEY`, les e-mails sont seulement écrits dans la console.
