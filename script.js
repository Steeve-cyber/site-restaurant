// Menu Data
const menuData = {
    european: [
        {
            name: "Beef Bourguignon",
            description: "Classic French beef stew with red wine sauce",
            price: "75,000 Ar"
        },
        {
            name: "Chicken Cordon Bleu",
            description: "Breaded chicken filled with ham and cheese",
            price: "65,000 Ar"
        },
        // Add more items as needed
    ],
    malagasy: [
        {
            name: "Romazava",
            description: "Traditional Malagasy meat and vegetable stew",
            price: "45,000 Ar"
        },
        {
            name: "Ravitoto",
            description: "Cassava leaves with pork",
            price: "40,000 Ar"
        },
        // Add more items as needed
    ],
    pizzas: [
        {
            name: "Margherita",
            description: "Fresh tomatoes, mozzarella, and basil",
            price: "55,000 Ar"
        },
        {
            name: "Quattro Formaggi",
            description: "Four cheese blend pizza",
            price: "65,000 Ar"
        },
        // Add more items as needed
    ]
};

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Form Validation
const reservationForm = document.getElementById('reservationForm');
if (reservationForm) {
    reservationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        if (validateForm()) {
            alert('Reservation submitted successfully!');
            this.reset();
        }
    });
}

function validateForm() {
    // Add form validation logic here
    return true;
}

// Scroll Reveal
window.addEventListener('scroll', revealOnScroll);

function revealOnScroll() {
    const elements = document.querySelectorAll('.fade-in');
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('active');
        }
    });
}

// Initialize Menu Items
function initializeMenu() {
    // Add menu items to DOM
    Object.keys(menuData).forEach(category => {
        const container = document.querySelector(`.menu-category.${category} .menu-items`);
        if (container) {
            menuData[category].forEach(item => {
                const menuItem = document.createElement('div');
                menuItem.className = 'menu-item fade-in';
                menuItem.innerHTML = `
                    <h4>${item.name}</h4>
                    <p>${item.description}</p>
                    <span class="price">${item.price}</span>
                `;
                container.appendChild(menuItem);
            });
        }
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initializeMenu();
    revealOnScroll();
});
