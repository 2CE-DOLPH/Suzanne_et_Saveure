# 🚀 Guide de Déploiement Rapide

## 📋 Prérequis

- Un compte GitHub (gratuit)
- Vos images de plats (ou utiliser les images de démo)
- Votre numéro WhatsApp

## ⚡ Déploiement en 5 minutes

### 1. Préparer vos fichiers

1. **Modifier le numéro WhatsApp** dans tous les fichiers :
   - `index.html` (lignes avec `wa.me/33612345678`)
   - `script.js` (lignes avec `33612345678`)
   - `menu-config.json` (section contact)

2. **Remplacer vos informations** dans `index.html` :
   - Nom du restaurant
   - Adresse
   - Horaires
   - Email de contact

3. **Ajouter vos images** :
   - Créer un compte sur [Cloudinary.com](https://cloudinary.com)
   - Uploader vos photos de plats
   - Remplacer les URLs dans `script.js` ou `menu-config.json`

### 2. Déployer sur GitHub Pages

1. **Créer un repository** :
   - Aller sur [github.com](https://github.com)
   - Cliquer "New repository"
   - Nommer : `mon-restaurant-site`
   - Cocher "Public"
   - Cliquer "Create repository"

2. **Uploader les fichiers** :
   - Glisser-déposer tous vos fichiers dans le repository
   - Ou utiliser "Upload files" dans GitHub

3. **Activer GitHub Pages** :
   - Aller dans "Settings" (onglet)
   - Scroller vers "Pages" (menu gauche)
   - Source : "Deploy from a branch"
   - Branch : "main"
   - Cliquer "Save"

4. **Votre site est en ligne !** 
   - URL : `https://votre-username.github.io/mon-restaurant-site`
   - Le déploiement prend 2-3 minutes

## 🔧 Personnalisation rapide

### Changer les couleurs
Éditer `style.css` ligne 8-15 :
```css
:root {
    --primary-color: #2c5aa0;    /* Votre couleur principale */
    --secondary-color: #f8f9fa;  /* Couleur secondaire */
    --accent-color: #25d366;     /* Couleur WhatsApp */
}
```

### Modifier le menu
Éditer `menu-config.json` :
- Changer les noms de plats
- Modifier les prix
- Ajouter/supprimer des options
- Remplacer les images

### Ajouter votre logo
1. Uploader votre logo sur Cloudinary
2. Remplacer dans `index.html` :
```html
<div class="nav-logo">
    <img src="URL_DE_VOTRE_LOGO" alt="Votre Restaurant" class="logo-img">
</div>
```

## 📱 Tester votre site

### Test local
1. Ouvrir le dossier dans un navigateur
2. Ou lancer un serveur local :
```bash
python -m http.server 8000
# Puis ouvrir http://localhost:8000
```

### Test mobile
- Utiliser les outils de développement du navigateur
- Tester sur votre téléphone
- Vérifier que le menu hamburger fonctionne

## 🚨 Problèmes courants

### Images qui ne s'affichent pas
- Vérifier que les URLs sont accessibles
- Tester les liens dans un nouvel onglet
- Vérifier la console du navigateur (F12)

### Menu qui ne se charge pas
- Vérifier que `script.js` est bien chargé
- Regarder la console pour les erreurs
- S'assurer que tous les fichiers sont uploadés

### Site qui ne se met pas à jour
- GitHub Pages peut prendre 5-10 minutes
- Vérifier que les changements sont bien commités
- Vider le cache du navigateur (Ctrl+F5)

## 📊 Suivi et maintenance

### Mettre à jour le menu
1. Éditer `menu-config.json`
2. Commit et push sur GitHub
3. Le site se met à jour automatiquement

### Ajouter de nouveaux plats
1. Ajouter dans `menu-config.json`
2. Inclure une image sur Cloudinary
3. Tester localement avant de déployer

### Modifier les prix
Éditer directement dans `menu-config.json` :
```json
{
  "price": "9.50",
  "options": [
    { "name": "Petit", "price": "7.50" },
    { "name": "Grand", "price": "9.50" }
  ]
}
```

## 🌐 Déploiement sur un hébergeur web

### Via FTP/SFTP
1. Récupérer vos identifiants FTP
2. Utiliser FileZilla ou WinSCP
3. Uploader tous les fichiers dans le dossier public_html

### Via cPanel
1. Aller dans "File Manager"
2. Naviguer vers public_html
3. Uploader tous les fichiers
4. Le site est immédiatement accessible

## 📞 Support

### En cas de problème
1. Vérifier la console du navigateur (F12)
2. Consulter le README.md pour plus de détails
3. Vérifier que tous les fichiers sont présents

### Besoin d'aide ?
- Consulter la documentation complète (README.md)
- Vérifier les exemples dans le code
- Tester étape par étape

## ✅ Checklist de déploiement

- [ ] Numéro WhatsApp modifié
- [ ] Informations du restaurant mises à jour
- [ ] Images uploadées sur Cloudinary
- [ ] Fichiers uploadés sur GitHub
- [ ] GitHub Pages activé
- [ ] Site testé sur mobile
- [ ] Menu fonctionne correctement
- [ ] Formulaire de contact testé
- [ ] Bouton WhatsApp fonctionne

---

**🎉 Félicitations ! Votre site est maintenant en ligne !**

Votre restaurant a maintenant une présence web professionnelle et moderne. Les clients peuvent facilement consulter votre menu, voir vos plats en photos et vous contacter directement via WhatsApp.
