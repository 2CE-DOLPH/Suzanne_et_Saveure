// Données du menu (simulation d'un CMS externe)
const menuData = {
    burger: [
        {
            id: 101,
            name: "Burger Classique",
            description: "Steak haché, fromage, salade, tomate, sauce maison",
            image: "images/stekB.png",
            price: "75000 fng",
            category: "burger",
            options: [
                { name: "Simple", price: "65000 fng" },
                { name: "Double", price: "85000 fng" },
                { name: "Triple", price: "105000 fng" }
            ],
            fullDescription: "Un burger classique avec steak haché juteux, fromage fondant, salade croquante et notre sauce maison."
        },
        {
            id: 102,
            name: "Burger Poulet Crispy",
            description: "Poulet croustillant, cheddar, pickles, sauce épicée",
            image: "images/burkp.png",
            price: "80000 fng",
            category: "burger",
            options: [
                { name: "Simple", price: "70000 fng" },
                { name: "Double", price: "90000 fng" },
                { name: "Menu", price: "110000 fng" }
            ],
            fullDescription: "Poulet pané croustillant avec cheddar, pickles et une sauce légèrement épicée."
        },
        {
            id: 103,
            name: "Burger Végétarien",
            description: "Galette de légumes, fromage, avocat, sauce yaourt",
            image: "images/burger_végé.jpg",
            price: "70000 fng",
            category: "burger",
            options: [
                { name: "Simple", price: "60000 fng" },
                { name: "Double", price: "80000 fng" },
                { name: "Menu", price: "100000 fng" }
            ],
            fullDescription: "Option végétarienne savoureuse avec galette de légumes maison et sauce yaourt."
        }
    ],
    pizza: [
        {
            id: 201,
            name: "Pizza Margherita",
            description: "Tomate, mozzarella, basilic frais, huile d'olive",
            image: "images/pizza_fro.png",
            price: "90000 fng",
            category: "pizza",
            options: [
                { name: "Petite (26cm)", price: "70000 fng" },
                { name: "Moyenne (30cm)", price: "90000 fng" },
                { name: "Grande (33cm)", price: "110000 fng" }
            ],
            fullDescription: "Classique italienne avec tomates fraîches, mozzarella fondante et basilic."
        },
        {
            id: 202,
            name: "Pizza Pepperoni",
            description: "Tomate, mozzarella, pepperoni généreux",
            image: "images/pizza_fro.png",
            price: "100000 fng",
            category: "pizza",
            options: [
                { name: "Petite (26cm)", price: "80000 fng" },
                { name: "Moyenne (30cm)", price: "100000 fng" },
                { name: "Grande (33cm)", price: "120000 fng" }
            ],
            fullDescription: "Une favorite : pepperoni croustillant et fromage filant."
        },
        {
            id: 203,
            name: "Pizza Végétarienne",
            description: "Tomate, mozzarella, poivrons, olives, champignons, oignons",
            image: "images/pizza_vege.png",
            price: "95000 fng",
            category: "pizza",
            options: [
                { name: "Petite (26cm)", price: "75000 fng" },
                { name: "Moyenne (30cm)", price: "95000 fng" },
                { name: "Grande (33cm)", price: "115000 fng" }
            ],
            fullDescription: "Chargée de légumes frais pour une option gourmande et légère."
        }
    ],
    frite: [
        {
            id: 301,
            name: "Frites Classiques",
            description: "Pommes de terre fraîches, croustillantes et dorées",
            image: "images/frit_class.jpg",
            price: "25000 fng",
            category: "frite",
            options: [
                { name: "Petite", price: "20000 fng" },
                { name: "Moyenne", price: "25000 fng" },
                { name: "Grande", price: "30000 fng" }
            ],
            fullDescription: "Frites maison coupées à la main, double cuisson pour un croustillant parfait."
        },
        {
            id: 302,
            name: "Frites Cheddar & Bacon",
            description: "Cheddar fondant, éclats de bacon, ciboulette",
            image: "images/frit_ched_bac.jpg",
            price: "40000 fng",
            category: "frite",
            options: [
                { name: "Moyenne", price: "40000 fng" },
                { name: "Grande", price: "50000 fng" }
            ],
            fullDescription: "Frites généreusement nappées de cheddar fondu et de bacon croustillant."
        },
        {
            id: 303,
            name: "Frites Epicées",
            description: "Mélange d'épices maison, sauce piquante",
            image: "images/frit_épic.jpg",
            price: "30000 fng",
            category: "frite",
            options: [
                { name: "Petite", price: "25000 fng" },
                { name: "Moyenne", price: "30000 fng" },
                { name: "Grande", price: "35000 fng" }
            ],
            fullDescription: "Frites relevées avec un mélange d'épices maison pour les amateurs de piquant."
        }
    ],
    shawarma: [
        {
            id: 1,
            name: "Shawarma Poulet Classique",
            description: "Poulet mariné aux épices orientales, salade fraîche, sauce tahini",
            image: "images/shawp.png",
            price: "85000 fng",
            category: "shawarma",
            options: [
                { name: "Petit", price: "65000 fng" },
                { name: "Grand", price: "85000 fng" },
                { name: "Méga", price: "105000 fng" }
            ],
            fullDescription: "Notre shawarma signature avec du poulet mariné 24h dans un mélange d'épices secrètes, accompagné de salade fraîche, tomates, oignons et notre sauce tahini maison. Servi dans un pain pita chaud et moelleux."
        },
        {
            id: 2,
            name: "Shawarma Agneau Traditionnel",
            description: "Agneau tendre, oignons caramélisés, sauce yoghourt à la menthe",
            image: "images/shawv.png",
            price: "95000 fng",
            category: "shawarma",
            options: [
                { name: "Petit", price: "75000 fng" },
                { name: "Grand", price: "95000 fng" },
                { name: "Méga", price: "115000 fng" }
            ],
            fullDescription: "Shawarma d'agneau préparé selon la recette traditionnelle, avec des oignons caramélisés et une sauce yoghourt à la menthe fraîche qui apporte une touche de fraîcheur parfaite."
        },
        {
            id: 3,
            name: "Shawarma Végétarien",
            description: "Falafels maison, houmous, légumes grillés, sauce tahini",
            image: "images/shaw_végé.jpg",
            price: "75000 fng",
            category: "shawarma",
            options: [
                { name: "Petit", price: "55000 fng" },
                { name: "Grand", price: "75000 fng" },
                { name: "Méga", price: "95000 fng" }
            ],
            fullDescription: "Option végétarienne avec nos falafels maison aux pois chiches et épices, accompagnés de légumes grillés et de notre houmous crémeux."
        },
        {
            id: 4,
            name: "Shawarma Mixte",
            description: "Poulet et agneau, double portion de viande, toutes les sauces",
            image: "images/shaw_mixte.jpg",
            price: "105000 fng",
            category: "shawarma",
            options: [
                { name: "Petit", price: "85000 fng" },
                { name: "Grand", price: "105000 fng" },
                { name: "Méga", price: "125000 fng" }
            ],
            fullDescription: "Le meilleur des deux mondes ! Combinaison parfaite de poulet et d'agneau avec toutes nos sauces maison pour une expérience gustative complète."
        },
        {
            id: 5,
            name: "Shawarma Saumon",
            description: "Saumon frais grillé, avocat, salade de chou, sauce citron",
            image: "images/shaw_somon.jpg",
            price: "115000 fng",
            category: "shawarma",
            options: [
                { name: "Petit", price: "95000 fng" },
                { name: "Grand", price: "115000 fng" },
                { name: "Méga", price: "135000 fng" }
            ],
            fullDescription: "Variante premium avec du saumon frais grillé, avocat crémeux et une salade de chou croquante. La sauce citron apporte une touche de fraîcheur parfaite."
        }
    ],
    sandwich: [
        {
            id: 6,
            name: "Sandwich Thon Crudités",
            description: "Thon frais, salade, tomates, oignons, mayonnaise maison",
            image: "images/shanp.png",
            price: "65000 fng",
            category: "sandwich",
            options: [
                { name: "Petit", price: "45000 fng" },
                { name: "Grand", price: "65000 fng" },
                { name: "Méga", price: "85000 fng" }
            ],
            fullDescription: "Sandwich classique au thon frais avec des crudités croquantes et notre mayonnaise maison préparée avec des œufs frais et de l'huile d'olive."
        },
        {
            id: 7,
            name: "Sandwich Jambon Fromage",
            description: "Jambon de qualité, fromage emmental, beurre, baguette fraîche",
            image: "images/shand_froma.jpg",
            price: "55000 fng",
            category: "sandwich",
            options: [
                { name: "Petit", price: "35000 fng" },
                { name: "Grand", price: "55000 fng" },
                { name: "Méga", price: "75000 fng" }
            ],
            fullDescription: "Le sandwich parfait : jambon de qualité supérieure, emmental affiné et baguette fraîche du jour. Simple mais délicieux !"
        },
        {
            id: 8,
            name: "Sandwich Végétarien",
            description: "Légumes grillés, fromage de chèvre, pesto maison",
            image: "images/shand_végé.jpg",
            price: "60000 fng",
            category: "sandwich",
            options: [
                { name: "Petit", price: "40000 fng" },
                { name: "Grand", price: "60000 fng" },
                { name: "Méga", price: "80000 fng" }
            ],
            fullDescription: "Sandwich végétarien gourmet avec des légumes grillés, du fromage de chèvre crémeux et notre pesto maison aux herbes fraîches."
        },
        {
            id: 9,
            name: "Sandwich Poulet Curry",
            description: "Poulet curry, salade, oignons rouges, sauce curry douce",
            image: "images/shand_pou.jpg",
            price: "70000 fng",
            category: "sandwich",
            options: [
                { name: "Petit", price: "50000 fng" },
                { name: "Grand", price: "70000 fng" },
                { name: "Méga", price: "90000 fng" }
            ],
            fullDescription: "Sandwich au poulet curry avec une sauce douce et parfumée, accompagné de salade fraîche et d'oignons rouges pour un contraste parfait."
        },
        {
            id: 10,
            name: "Sandwich Saumon Avocat",
            description: "Saumon fumé, avocat, salade, citron, pain de mie complet",
            image: "images/shand_avo.jpg",
            price: "85000 fng",
            category: "sandwich",
            options: [
                { name: "Petit", price: "65000 fng" },
                { name: "Grand", price: "85000 fng" },
                { name: "Méga", price: "105000 fng" }
            ],
            fullDescription: "Sandwich premium au saumon fumé et avocat crémeux, sur pain de mie complet pour une option plus saine et nutritive."
        }
    ],
    boisson: [
        {
            id: 11,
            name: "Limonade Maison",
            description: "Citrons frais, sucre de canne, menthe fraîche",
            image: "images/limo.jpg",
            price: "35000 fng",
            category: "boisson",
            options: [
                { name: "Petit (25cl)", price: "25000 fng" },
                { name: "Grand (50cl)", price: "35000 fng" },
                { name: "Méga (75cl)", price: "45000 fng" }
            ],
            fullDescription: "Notre limonade maison préparée avec des citrons frais pressés, du sucre de canne et de la menthe fraîche pour une boisson rafraîchissante et naturelle."
        },
        {
            id: 12,
            name: "Thé à la Menthe",
            description: "Thé vert, menthe fraîche, miel, citron",
            image: "images/thé_vert.jpg",
            price: "30000 fng",
            category: "boisson",
            options: [
                { name: "Petit (25cl)", price: "20000 fng" },
                { name: "Grand (50cl)", price: "30000 fng" },
                { name: "Méga (75cl)", price: "40000 fng" }
            ],
            fullDescription: "Thé traditionnel à la menthe fraîche, sucré au miel et agrémenté d'une touche de citron pour un moment de détente authentique."
        },
        {
            id: 13,
            name: "Smoothie Fruits Rouges",
            description: "Fraise, framboise, myrtille, yaourt grec, miel",
            image: "images/smoothie.jpg",
            price: "45000 fng",
            category: "boisson",
            options: [
                { name: "Petit (30cl)", price: "35000 fng" },
                { name: "Grand (50cl)", price: "45000 fng" },
                { name: "Méga (70cl)", price: "55000 fng" }
            ],
            fullDescription: "Smoothie rafraîchissant aux fruits rouges frais, mélangé avec du yaourt grec crémeux et du miel pour une boisson saine et délicieuse."
        },
        {
            id: 14,
            name: "Café Turc",
            description: "Café moulu fin, cardamome, sucre, eau chaude",
            image: "images/café.jpg",
            price: "25000 fng",
            category: "boisson",
            options: [
                { name: "Petit", price: "20000 fng" },
                { name: "Grand", price: "25000 fng" },
                { name: "Méga", price: "30000 fng" }
            ],
            fullDescription: "Café turc authentique préparé avec du café moulu très fin, une touche de cardamome et du sucre, cuit dans une cezve traditionnelle."
        },
        {
            id: 15,
            name: "Jus d'Orange Pressé",
            description: "Oranges fraîches pressées, sans sucre ajouté",
            image: "images/jus_orange.jpg",
            price: "30000 fng",
            category: "boisson",
            options: [
                { name: "Petit (25cl)", price: "20000 fng" },
                { name: "Grand (50cl)", price: "30000 fng" },
                { name: "Méga (75cl)", price: "40000 fng" }
            ],
            fullDescription: "Jus d'orange 100% naturel, pressé à la minute avec des oranges fraîches et juteuses, sans aucun sucre ajouté pour un goût authentique."
        }
    ],
    dessert: [
        {
            id: 16,
            name: "Baklava Traditionnel",
            description: "Feuilles de filo, noix, miel, sirop de rose",
            image: "images/baklava.jpg",
            price: "45000 fng",
            category: "dessert",
            options: [
                { name: "1 pièce", price: "45000 fng" },
                { name: "3 pièces", price: "120000 fng" },
                { name: "6 pièces", price: "220000 fng" }
            ],
            fullDescription: "Baklava traditionnel préparé avec des feuilles de filo superposées, des noix fraîches, du miel et une touche de sirop de rose pour un dessert oriental authentique."
        },
        {
            id: 17,
            name: "Kunafa",
            description: "Fromage, semoule fine, sirop de sucre, pistaches",
            image: "images/Kunafa.jpg",
            price: "50000 fng",
            category: "dessert",
            options: [
                { name: "1 pièce", price: "50000 fng" },
                { name: "2 pièces", price: "90000 fng" },
                { name: "4 pièces", price: "160000 fng" }
            ],
            fullDescription: "Kunafa crémeux avec du fromage frais, de la semoule fine dorée et des pistaches concassées, arrosé de sirop de sucre parfumé."
        },
        {
            id: 18,
            name: "Mamoul aux Dattes",
            description: "Pâte sablée, dattes Medjool, noix, cannelle",
            image: "images/mamoul_dat.jpg",
            price: "35000 fng",
            category: "dessert",
            options: [
                { name: "1 pièce", price: "35000 fng" },
                { name: "3 pièces", price: "95000 fng" },
                { name: "6 pièces", price: "180000 fng" }
            ],
            fullDescription: "Mamoul traditionnel aux dattes Medjool, avec une pâte sablée parfumée à la cannelle et des noix pour un dessert oriental raffiné."
        },
        {
            id: 19,
            name: "Cheesecake Oriental",
            description: "Fromage frais, miel, fleur d'oranger, amandes",
            image: "images/cheesecake.jpg",
            price: "40000 fng",
            category: "dessert",
            options: [
                { name: "1 pièce", price: "40000 fng" },
                { name: "2 pièces", price: "70000 fng" },
                { name: "4 pièces", price: "130000 fng" }
            ],
            fullDescription: "Cheesecake avec une touche orientale : fromage frais, miel de fleurs et fleur d'oranger, surmonté d'amandes grillées pour un dessert fusion délicieux."
        },
        {
            id: 20,
            name: "Glace aux Épices",
            description: "Vanille, cannelle, cardamome, pistaches, sirop de rose",
            image: "images/glace_épices.jpg",
            price: "35000 fng",
            category: "dessert",
            options: [
                { name: "1 boule", price: "35000 fng" },
                { name: "2 boules", price: "60000 fng" },
                { name: "3 boules", price: "85000 fng" }
            ],
            fullDescription: "Glace vanille parfumée aux épices orientales (cannelle, cardamome), garnie de pistaches et d'un filet de sirop de rose pour un dessert rafraîchissant et exotique."
        }
    ]
};

// État de l'application
let currentCategory = 'all';
let currentDish = null;

// Éléments DOM
const menuGrid = document.getElementById('menuGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const modal = document.getElementById('dishModal');
const modalContent = document.getElementById('modalContent');
const closeBtn = document.querySelector('.close');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const contactForm = document.getElementById('contactForm');

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    initializeMenu();
    setupEventListeners();
    setupMobileMenu();
    setupContactForm();
});

// Initialisation du menu
function initializeMenu() {
    renderMenu();
}

// Configuration des écouteurs d'événements
function setupEventListeners() {
    // Filtres de catégories
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;
            filterMenu(category);
            updateActiveFilter(btn);
        });
    });

    // Modal
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Navigation smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Configuration du menu mobile
function setupMobileMenu() {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Fermer le menu mobile lors du clic sur un lien
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Configuration du formulaire de contact
function setupContactForm() {
    contactForm.addEventListener('submit', handleContactSubmit);
}

// Gestion de la soumission du formulaire
function handleContactSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    // Simulation d'envoi (remplacer par votre logique d'envoi)
    console.log('Données du formulaire:', data);
    
    // Afficher un message de succès
    showMessage('Message envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.', 'success');
    
    // Réinitialiser le formulaire
    contactForm.reset();
}

// Affichage des messages
function showMessage(text, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = text;
    
    const contactForm = document.getElementById('contactForm');
    contactForm.insertBefore(messageDiv, contactForm.firstChild);
    
    // Supprimer le message après 5 secondes
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

// Filtrage du menu
function filterMenu(category) {
    currentCategory = category;
    renderMenu();
}

// Mise à jour du filtre actif
function updateActiveFilter(clickedBtn) {
    filterBtns.forEach(btn => btn.classList.remove('active'));
    clickedBtn.classList.add('active');
}

// Rendu du menu
function renderMenu() {
    menuGrid.innerHTML = '';
    
    let itemsToShow = [];
    
    if (currentCategory === 'all') {
        Object.values(menuData).forEach(category => {
            itemsToShow.push(...category);
        });
    } else {
        itemsToShow = menuData[currentCategory] || [];
    }
    
    itemsToShow.forEach(item => {
        const menuItem = createMenuItem(item);
        menuGrid.appendChild(menuItem);
    });
}

// Création d'un élément de menu
function createMenuItem(item) {
    const menuItem = document.createElement('div');
    menuItem.className = 'menu-item';
    menuItem.dataset.id = item.id;
    
    menuItem.innerHTML = `
        <div class="menu-item-image">
            <img src="${item.image}" alt="${item.name}" loading="lazy">
            <span class="menu-item-category">${getCategoryLabel(item.category)}</span>
        </div>
        <div class="menu-item-content">
            <h3 class="menu-item-title">${item.name}</h3>
            <p class="menu-item-description">${item.description}</p>
            <p class="menu-item-price">À partir de ${item.price}</p>
        </div>
    `;
    
    menuItem.addEventListener('click', () => {
        openModal(item);
    });
    
    return menuItem;
}

// Obtenir le label de catégorie
function getCategoryLabel(category) {
    const labels = {
        'burger': 'Burger',
        'pizza': 'Pizza',
        'frite': 'Frites',
        'shawarma': 'Shawarma',
        'sandwich': 'Sandwich',
        'boisson': 'Boisson',
        'dessert': 'Dessert'
    };
    return labels[category] || category;
}

// Ouverture de la modal
function openModal(dish) {
    currentDish = dish;
    modalContent.innerHTML = createModalContent(dish);
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Fermeture de la modal
function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    currentDish = null;
}

// Création du contenu de la modal
function createModalContent(dish) {
    return `
        <img src="${dish.image}" alt="${dish.name}" class="modal-dish-image">
        <h2 class="modal-dish-title">${dish.name}</h2>
        <p class="modal-dish-description">${dish.fullDescription}</p>
        
        <div class="modal-dish-options">
            <h3>Options disponibles :</h3>
            ${dish.options.map(option => `
                <div class="modal-dish-option">
                    <span class="modal-dish-option-name">${option.name}</span>
                    <span class="modal-dish-option-price">${option.price}</span>
                </div>
            `).join('')}
        </div>
        
        <div class="hero-buttons">
            <a href="https://wa.me/224629130669?text=Bonjour! Je voudrais commander ${dish.name}" 
               class="btn btn-whatsapp" target="_blank">
                <i class="fab fa-whatsapp"></i> Commander sur WhatsApp
            </a>
        </div>
    `;
}

// Gestion du scroll de la navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = 'var(--white)';
        navbar.style.backdropFilter = 'none';
    }
});

// Animation des éléments au scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observer les éléments du menu
document.addEventListener('DOMContentLoaded', () => {
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        observer.observe(item);
    });
});

// Gestion des erreurs d'images
document.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        e.target.src = 'https://res.cloudinary.com/demo/image/upload/v1/samples/food/placeholder.jpg';
        e.target.alt = 'Image non disponible';
    }
}, true);

// Fonction utilitaire pour formater les prix
function formatPrice(price) {
    return parseFloat(price).toFixed(2);
}

// Fonction utilitaire pour valider les emails
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Fonction utilitaire pour valider les numéros de téléphone
function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

// Export des données du menu pour utilisation externe
window.menuData = menuData;

// Fonction pour mettre à jour le menu depuis un CMS externe
function updateMenuFromCMS(newData) {
    Object.assign(menuData, newData);
    renderMenu();
}

// Fonction pour ajouter un nouveau plat
function addNewDish(category, dish) {
    if (!menuData[category]) {
        menuData[category] = [];
    }
    menuData[category].push(dish);
    renderMenu();
}

// Fonction pour supprimer un plat
function removeDish(category, dishId) {
    if (menuData[category]) {
        menuData[category] = menuData[category].filter(dish => dish.id !== dishId);
        renderMenu();
    }
}

// Gestion des raccourcis clavier
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
        closeModal();
    }
});

// Gestion du responsive pour les images
function handleImageResponsiveness() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', () => {
            img.style.opacity = '1';
        });
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
    });
}

// Initialisation des images responsives
document.addEventListener('DOMContentLoaded', handleImageResponsiveness);

// Fonction pour sauvegarder les préférences utilisateur
function saveUserPreferences(preferences) {
    localStorage.setItem('userPreferences', JSON.stringify(preferences));
}

// Fonction pour charger les préférences utilisateur
function loadUserPreferences() {
    const preferences = localStorage.getItem('userPreferences');
    return preferences ? JSON.parse(preferences) : {};
}

// Fonction pour afficher un toast de notification
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}

// Ajout des styles CSS pour les toasts
const toastStyles = `
<style>
.toast {
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 1rem 1.5rem;
    background: var(--white);
    color: var(--text-color);
    border-radius: var(--border-radius);
    box-shadow: var(--shadow);
    z-index: 3000;
    transform: translateX(100%);
    transition: transform 0.3s ease;
}

.toast.show {
    transform: translateX(0);
}

.toast-info {
    border-left: 4px solid var(--primary-color);
}

.toast-success {
    border-left: 4px solid #28a745;
}

.toast-error {
    border-left: 4px solid #dc3545;
}
</style>
`;

document.head.insertAdjacentHTML('beforeend', toastStyles);
