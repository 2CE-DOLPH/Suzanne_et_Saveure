# 🍽️ Site Vitrine "Chez Mamie" - Cuisine Maison

## 📋 Description

Site vitrine moderne et responsive pour un restaurant proposant une cuisine maison authentique. Le site présente le restaurant, son menu complet et permet aux visiteurs de prendre contact facilement.

## ✨ Fonctionnalités

### 🏠 Page d'accueil
- **Hero section** avec présentation du restaurant
- **Section "À propos"** avec l'histoire et les valeurs
- **Boutons d'action** : Voir le menu et Commander sur WhatsApp

### 🍽️ Menu interactif
- **Plats** répartis en 5 catégories :
  - Burgers (classique, poulet crispy, végétarien)
  - Pizzas (margherita, pepperoni, végétarienne)
  - Frites (classiques, cheddar & bacon, épicées)
  - Shawarmas (poulet, agneau, végétarien, mixte, saumon)
  - Sandwichs (thon, jambon-fromage, végétarien, poulet curry, saumon-avocat)
  - Boissons (limonade, thé menthe, smoothie, café turc, jus orange)
  - Desserts (baklava, kunafa, mamoul, cheesecake oriental, glace épices)
- **Filtres par catégorie** pour une navigation facile
- **Modal détaillée** pour chaque plat avec :
  - Image en grand format
  - Description complète
  - Options de taille/quantité avec prix
  - Bouton de commande WhatsApp direct

### 📞 Contact et commandes
- **Formulaire de contact** complet
- **Informations détaillées** (téléphone, email, adresse, horaires)
- **Bouton WhatsApp flottant** pour commander rapidement
- **Liens vers réseaux sociaux**

### 📱 Design responsive
- **Mobile-first** design
- **Navigation mobile** avec menu hamburger
- **Animations fluides** et transitions
- **Images optimisées** et lazy loading

## 🛠️ Technologies utilisées

- **HTML5** : Structure sémantique
- **CSS3** : Design moderne avec variables CSS et Grid/Flexbox
- **JavaScript Vanilla** : Interactions et gestion du menu
- **Font Awesome** : Icônes
- **Cloudinary** : Hébergement des images (démo)

## 📁 Structure des fichiers

```
mon-site-vitrine/
├── index.html          # Page principale
├── style.css           # Styles et design
├── script.js           # Fonctionnalités JavaScript
└── README.md           # Documentation
```

## 🚀 Installation et déploiement

### 1. Hébergement local
```bash
# Ouvrir le dossier dans un navigateur
# Ou utiliser un serveur local
python -m http.server 8000
# Puis ouvrir http://localhost:8000
```

### 2. Déploiement sur GitHub Pages
1. Créer un repository GitHub
2. Uploader les fichiers
3. Aller dans Settings > Pages
4. Sélectionner la branche main
5. Le site sera accessible à `https://votre-username.github.io/votre-repo`

### 3. Déploiement sur un hébergeur web
- Uploader les fichiers via FTP/SFTP
- Le site fonctionne immédiatement

## 🔧 Personnalisation

### Modifier les informations du restaurant

#### Coordonnées et horaires
Éditer dans `index.html` :
```html
<!-- Section contact -->
<div class="contact-item">
    <i class="fas fa-phone"></i>
    <span>+224 629 130 669</span> <!-- Votre numéro -->
</div>
```

#### Numéro WhatsApp
Remplacer dans tous les fichiers :
```javascript
// Remplacer 224629130669 par votre numéro
"https://wa.me/224629130669?text=Bonjour! Je voudrais commander"
```

### Modifier le menu

#### Ajouter/modifier des plats
Éditer dans `script.js` :
```javascript
const menuData = {
    shawarma: [
        {
            id: 1,
            name: "Nom du plat",
            description: "Description courte",
            image: "URL de l'image",
            price: "8.50",
            category: "shawarma",
            options: [
                { name: "Petit", price: "6.50" },
                { name: "Grand", price: "8.50" }
            ],
            fullDescription: "Description complète du plat"
        }
    ]
};
```

#### Utiliser vos propres images
1. **Cloudinary** (recommandé) :
   - Créer un compte sur [cloudinary.com](https://cloudinary.com)
   - Uploader vos images
   - Remplacer les URLs dans `script.js`

2. **Autres hébergeurs** :
   - Imgur, ImgBB, ou votre propre serveur
   - Remplacer les URLs dans `script.js`

### Modifier les couleurs
Éditer dans `style.css` :
```css
:root {
    --primary-color: #2c5aa0;    /* Couleur principale */
    --secondary-color: #f8f9fa;  /* Couleur secondaire */
    --accent-color: #25d366;     /* Couleur d'accent (WhatsApp) */
}
```

### Modifier le nom du restaurant
Remplacer "Chez Mamie" par votre nom dans :
- `index.html` (titre, logo, textes)
- `style.css` (commentaires)
- `script.js` (commentaires)

## 📱 Intégration avec un CMS externe

Le site est conçu pour fonctionner avec un CMS externe. Utilisez ces fonctions JavaScript :

```javascript
// Mettre à jour tout le menu
updateMenuFromCMS(nouveauMenu);

// Ajouter un plat
addNewDish('shawarma', nouveauPlat);

// Supprimer un plat
removeDish('shawarma', idDuPlat);
```

## 🔍 SEO et optimisation

### Meta tags
Le site inclut déjà :
- Description meta tag
- Viewport pour mobile
- Charset UTF-8

### Images
- **Alt text** descriptif pour chaque image
- **Lazy loading** pour améliorer les performances
- **Responsive images** avec CSS

### Performance
- **CSS optimisé** avec variables et animations
- **JavaScript vanilla** (pas de framework lourd)
- **Images optimisées** via Cloudinary

## 📞 Support et maintenance

### Ajouter de nouveaux plats
1. Éditer `script.js`
2. Ajouter l'objet du plat dans la bonne catégorie
3. Inclure une image sur Cloudinary
4. Tester le site

### Modifier les prix
Éditer directement dans `script.js` :
```javascript
price: "8.50",  // Prix principal
options: [
    { name: "Petit", price: "6.50" },  // Prix petit format
    { name: "Grand", price: "8.50" }   // Prix grand format
]
```

### Ajouter de nouvelles catégories
1. Ajouter le bouton filtre dans `index.html`
2. Créer la catégorie dans `script.js`
3. Ajouter le label dans la fonction `getCategoryLabel()`

## 🎨 Personnalisation avancée

### Ajouter des animations
```css
/* Dans style.css */
@keyframes slideIn {
    from { transform: translateX(-100%); }
    to { transform: translateX(0); }
}

.menu-item {
    animation: slideIn 0.5s ease-out;
}
```

### Modifier la navigation
```css
/* Changer la couleur de la navbar */
.navbar {
    background: votre-couleur;
}
```

### Ajouter des sections
1. Ajouter le HTML dans `index.html`
2. Ajouter les styles dans `style.css`
3. Ajouter les interactions dans `script.js`

## 📊 Analytics et suivi

### Google Analytics
Ajouter dans `<head>` de `index.html` :
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Suivi des commandes WhatsApp
Les liens WhatsApp incluent déjà un message pré-rempli pour faciliter le suivi.

## 🚨 Dépannage

### Images qui ne s'affichent pas
- Vérifier les URLs dans `script.js`
- S'assurer que les images sont accessibles publiquement
- Vérifier la console du navigateur pour les erreurs

### Menu qui ne se charge pas
- Vérifier que `script.js` est bien chargé
- Vérifier la console pour les erreurs JavaScript
- S'assurer que l'ID `menuGrid` existe dans `index.html`

### Formulaire qui ne fonctionne pas
- Vérifier que `contactForm` a l'ID correct
- Implémenter la logique d'envoi dans `handleContactSubmit()`
- Tester avec la console ouverte

## 📈 Évolutions futures

### Fonctionnalités suggérées
- **Système de réservation** en ligne
- **Galerie photos** du restaurant
- **Blog/actualités** culinaires
- **Système de livraison** intégré
- **Avis clients** et notation
- **Menu saisonnier** automatique
- **Intégration** avec les plateformes de livraison

### Améliorations techniques
- **PWA** (Progressive Web App)
- **Service Worker** pour le cache offline
- **Base de données** pour le menu dynamique
- **API REST** pour la gestion du contenu
- **Système d'authentification** pour l'admin

## 📞 Contact

Pour toute question ou assistance :
- **Email** : kouroumadelphin4@gmail.com
- **Téléphone** : +224 629 130 669
- **WhatsApp** : Disponible 24h/24

---

**Développé avec ❤️ pour Chez Mamie**  
*Site vitrine professionnel et moderne pour votre restaurant*
