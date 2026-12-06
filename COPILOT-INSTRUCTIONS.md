# Instructions pour GitHub Copilot — Site de Globale Voyages & Services

> **À coller dans Copilot** (ou à joindre) avec le contenu de `globale-voyages-site.zip`.
> Ce fichier décrit le site, ce qui est déjà fait, et ce que Copilot doit faire — et ne pas faire.

---

## 1. Ta mission, Copilot

Tu aides à mettre en ligne le site **statique** de l'agence de voyages *Globale Voyages & Services SARLU* (Conakry, Guinée) sur **GitHub Pages**.
Le site est **terminé et audité**. Ton rôle :

1. Vérifier que tous les fichiers listés en section 4 sont bien à la **racine** du dépôt (pas dans un sous-dossier).
2. Aider à activer GitHub Pages (section 5).
3. Une fois l'adresse publique connue, **remplacer `https://VOTRE-DOMAINE`** partout (section 6).
4. Ne **rien changer d'autre** sans l'accord explicite du propriétaire (section 7).

Réponds en **français**, étape par étape, de façon simple : le propriétaire n'est pas développeur.

---

## 2. Technologie

- HTML5 + CSS + JavaScript « vanilla ». **Aucun framework, aucune étape de build, aucun `npm install`.**
- Hébergement : **GitHub Pages**, branche `main`, dossier `/ (root)`.
- Fichier `.nojekyll` présent : GitHub sert les fichiers tels quels.
- Aucun serveur, aucune base de données, aucune clé API, aucun secret.

---

## 3. Informations officielles de l'entreprise (ne pas modifier)

| Élément | Valeur |
|---|---|
| Dénomination sociale | GLOBALE VOYAGES & SERVICES SARLU |
| Nom commercial / sigle | Globale Voyages & Services — « GV Services » |
| Forme | SARLU, capital 10 000 000 GNF |
| RCCM | GN.TCC.2025.B.10604 (Tribunal de Commerce de Conakry, 18/07/2025) |
| NIF | 239832108 |
| Siège social & agence | Petit Simbaya, en face de l'université Fayol Plus, Commune de Lambanyi, Conakry, Guinée |
| Téléphones | +224 624 30 08 42 (principal, WhatsApp) · +224 628 88 43 90 |
| E-mail | globalesvoyagesgn@gmail.com |
| Directeur de la publication | Thierno Hamidou Diallo |
| Hébergeur | GitHub, Inc. — 88 Colin P Kelly Jr St, San Francisco, CA 94107, États-Unis — +1 (877) 448-4820 |

Ces données doivent rester **identiques** sur toutes les pages : elles servent aux vérifications d'entreprise (Meta / WhatsApp Business, Google, banques).

---

## 4. Arborescence attendue à la racine du dépôt

```
.nojekyll
404.html                  ← page d'erreur (GitHub Pages la sert avec un vrai code 404)
index.html                ← accueil : services, programmes, visa Canada, à propos, FAQ, contact
mentions-legales.html
confidentialite.html      ← politique de confidentialité
conditions.html           ← conditions générales de vente
favicon.ico
site.webmanifest
robots.txt
sitemap.xml
COPILOT-INSTRUCTIONS.md   ← ce fichier
assets/
  style.css               ← styles (polices déclarées en @font-face locales)
  script.js               ← menu mobile, visionneuse d'affiches, formulaire → WhatsApp / e-mail
  og-image.jpg            ← image de partage réseaux sociaux 1200×630
  logo-mark.png, logo-mark-96.png, favicon-32.png, apple-touch-icon.png, icon-192.png, icon-512.png
  affiche-{chine,dubai,ecobank,amadeus}.jpg        ← originaux 1080×1080 (repli)
  affiche-{chine,dubai,ecobank,amadeus}.webp       ← plein format (visionneuse)
  affiche-{chine,dubai,ecobank,amadeus}-720.webp   ← format affiché dans la page
  fonts/
    inter-latin-{400,500,600,700}-normal.woff2
    poppins-latin-{300,600,700,800}-normal.woff2   ← licence SIL OFL 1.1
```

**Contrôle rapide** : l'URL `…/assets/style.css` doit s'ouvrir dans le navigateur une fois le site en ligne. Si elle donne 404, les fichiers ont été envoyés dans un sous-dossier : il faut les remonter à la racine.

---

## 5. Mise en ligne sur GitHub Pages

1. Dépôt **public** (obligatoire avec un compte gratuit). Nom conseillé : `<nom-utilisateur>.github.io` → le site sera à la racine `https://<nom-utilisateur>.github.io/`.
2. *Add file → Upload files* : glisser **le contenu** du dossier décompressé (pas le dossier lui-même). *Commit changes*.
3. *Settings → Pages* → Source : **Deploy from a branch** → `main` / `/ (root)` → *Save*.
4. Attendre 1 à 5 minutes, puis cocher **Enforce HTTPS**.
5. Tester : l'accueil, les 3 pages légales, le menu sur téléphone, le bouton WhatsApp, une URL inexistante (`/test`) → doit afficher la page 404.

Si le dépôt porte un autre nom (site sous `https://<utilisateur>.github.io/<depot>/`), tout fonctionne aussi : les liens sont relatifs et la page 404 s'adapte automatiquement.

---

## 6. Seule modification prévue : l'adresse du site

> ✅ Fait le 6 décembre 2026 : `https://VOTRE-DOMAINE` a été remplacé par `https://elhadjhamidou224-svg.github.io/Globale-Voyages`. À refaire seulement si un nom de domaine personnalisé est ajouté.

Le texte **`https://VOTRE-DOMAINE`** est un emplacement réservé. Quand l'adresse définitive est connue (ex. `https://globalevoyages.github.io` ou un domaine acheté), remplace-le **exactement**, sans barre oblique finale, dans ces fichiers :

| Fichier | Où |
|---|---|
| `index.html` | `<link rel="canonical">`, balises `og:url`, `og:image`, `twitter:image`, et le bloc JSON-LD (`url`, `logo`, `image`) |
| `mentions-legales.html` | `canonical`, `og:url`, `og:image`, `twitter:image` |
| `confidentialite.html` | idem |
| `conditions.html` | idem |
| `sitemap.xml` | les 4 balises `<loc>` |
| `robots.txt` | la ligne `Sitemap:` |

Vérification : après remplacement, une recherche de `VOTRE-DOMAINE` dans le dépôt ne doit plus rien trouver.

**Domaine personnalisé (plus tard)** : créer à la racine un fichier `CNAME` contenant uniquement le domaine (ex. `www.globalevoyages.com`), configurer le DNS chez le registraire selon la documentation GitHub Pages, puis refaire le remplacement ci-dessus avec le nouveau domaine.

---

## 7. Règles à respecter (ne pas faire sans accord)

- ❌ Ne pas modifier les informations légales (section 3), les textes des pages légales, ni les numéros RCCM / NIF.
- ❌ Ne pas ajouter Google Fonts, Google Analytics, pixel Meta, chat, CDN ou tout script tiers : le site n'a **aucun cookie ni traceur**, c'est pour cela qu'il n'a pas de bandeau cookies et que la politique de confidentialité le dit. Tout ajout de ce type impose de mettre à jour `confidentialite.html` et d'ajouter un bandeau de consentement.
- ❌ Ne pas remplacer le formulaire par un service d'envoi (Formspree, etc.) sans accord : il prépare un message WhatsApp / e-mail, rien n'est stocké.
- ❌ Ne pas renommer ni supprimer de fichiers dans `assets/` (les pages y font référence).
- ❌ Ne pas inventer de prix, d'horaires, de témoignages ou de promesses.
- ✅ Garder le site en français (`lang="fr"`).

---

## 8. Audit déjà réalisé (20 points — 6 décembre 2026)

| Point | État |
|---|---|
| Politique de confidentialité, CGV, mentions légales | Présentes, liées depuis toutes les pages |
| Secrets / clés | Aucun |
| HTTPS | Tous les liens en https ; activer *Enforce HTTPS* |
| Cookies / traceurs | Aucun ; polices et images hébergées sur le site |
| Titres, descriptions, H1 | Uniques par page |
| Open Graph / X Card | Présents (adresse à finaliser, section 6) |
| Favicon | `.ico` + PNG 32/180/192/512 + manifeste |
| Sitemap / robots | Présents (adresse à finaliser) |
| Textes alternatifs | Conformes |
| Images | WebP + chargement différé ; accueil ≈ 310 Ko |
| Contraste WCAG AA | Conforme (vérifié sur les 5 pages) |
| Mobile | Aucun débordement de 320 à 1440 px ; cibles tactiles ≥ 44 px |
| Page 404 | Présente |
| Liens internes | Aucun lien cassé |
| Formulaire | Champs requis + limites de longueur ; aucun envoi serveur |
| Mesure d'audience | Aucune (volontairement) |

**Points en attente côté propriétaire** (ne pas les traiter sans lui) :
- Politique d'annulation / remboursement à préciser dans `conditions.html`.
- Service d'aide au visa Canada : statut de représentant à faire valider par un professionnel.
- Mention « Visa + billet d'avion en 24 h » (offre Dubaï) à confirmer.
- Mise à jour du siège au RCCM (le registre indique encore Koloma II, C/Gbessia).

---

## 9. Checklist finale avant d'annoncer le site

- [ ] Tous les fichiers sont à la racine du dépôt.
- [ ] GitHub Pages activé, HTTPS forcé.
- [ ] `VOTRE-DOMAINE` remplacé partout.
- [ ] Testé sur téléphone et ordinateur.
- [ ] Bouton WhatsApp et lien e-mail testés.
- [ ] Aperçu de partage testé (coller l'adresse dans WhatsApp ou dans l'outil de débogage de partage de Facebook).
- [ ] Page `/test` → affiche la page 404.
