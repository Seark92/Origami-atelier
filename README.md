# L'Atelier Origami

Site vitrine B2C pour des créations artisanales en origami : bijoux et petites décorations faits main.

## Structure

- `index.html` — page d'accueil one-page : hero, histoire de la marque, étapes de fabrication, galerie et produits phares avec boutons « Acheter » (qui mènent à la boutique).
- `shop.html` — boutique complète : tous les articles, filtres bijoux / décorations, panier côté client (persisté en `localStorage`) et récapitulatif de commande.
- `assets/css/style.css` — styles et animations de scroll (IntersectionObserver).
- `assets/js/products.js` — catalogue des produits (source unique, utilisé par les deux pages).
- `assets/js/main.js` — navigation, animations d'apparition au scroll, produits phares, newsletter.
- `assets/js/shop.js` — rendu de la boutique, filtres, panier.
- `assets/img/*.svg` — illustrations origami (remplacez-les par vos photos si vous en avez).

## Lancer le site en local

Ouvrir simplement `index.html` dans un navigateur, ou servir le dossier :

```bash
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000

## Publier sur GitHub Pages

Dans les paramètres du dépôt : Pages → Source → branche `main`, dossier `/ (root)`. Le site sera disponible à l'adresse indiquée par GitHub.

## Personnaliser

- Nom de la marque : dans `index.html`, `shop.html` (titres, hero, pied de page) et `BRAND` dans `assets/js/products.js`.
- Produits : modifier le tableau `PRODUCTS` dans `assets/js/products.js` (id, nom, catégorie, prix, description, image, `featured: true` pour apparaître sur l'accueil).
- Le bouton « Passer commande » est une démo locale : branchez-le ensuite sur un vrai paiement (Stripe, PayPal…) côté serveur ou via un lien de paiement.
