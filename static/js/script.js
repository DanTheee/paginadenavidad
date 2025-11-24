// Función para el botón sorpresa
document.getElementById('surprise-btn').addEventListener('click', function() {
    const surpriseMessage = document.getElementById('surprise-message');
    surpriseMessage.classList.toggle('hidden');
    
    if (!surpriseMessage.classList.contains('hidden')) {
        this.textContent = '🎄 ¡Ocultar Mensaje!';
    } else {
        this.textContent = '🎁 ¡Sorpresa Navideña!';
    }
});

// Contador regresivo para Navidad
function updateCountdown() {
    const now = new Date().getTime();
    const currentYear = new Date().getFullYear();
    let christmas = new Date(currentYear, 11, 25).getTime(); // 25 de diciembre
    
    // Si ya pasó la Navidad de este año, calcular para el próximo año
    if (now > christmas) {
        christmas = new Date(currentYear + 1, 11, 25).getTime();
    }
    
    const distance = christmas - now;
    
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    document.getElementById('countdown').innerHTML = 
        `${days}d ${hours}h ${minutes}m ${seconds}s`;
    
    if (distance < 0) {
        document.getElementById('countdown').innerHTML = "¡Es Navidad! 🎄🎅";
    }
}

// Actualizar el contador cada segundo
setInterval(updateCountdown, 1000);
updateCountdown();

// Crear copos de nieve estáticos
function createSnowflakes() {
    const snowContainer = document.querySelector('.snow-container');
    
    for (let i = 0; i < 15; i++) {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        snowflake.innerHTML = ['❄', '❅', '❆'][Math.floor(Math.random() * 3)];
        snowflake.style.left = Math.random() * 100 + '%';
        snowflake.style.top = Math.random() * 100 + '%';
        snowflake.style.fontSize = (Math.random() * 10 + 15) + 'px';
        snowContainer.appendChild(snowflake);
    }
}

// Crear copos de nieve al cargar la página
createSnowflakes();

// Mensajes navideños aleatorios
const christmasMessages = [
    "🎄 ¡La magia de la Navidad está en el corazón de cada aprendiz!",
    "⭐ Que brillen como las estrellas que guiaron a los Reyes Magos",
    "🎁 El mejor regalo es ver su crecimiento académico",
    "🕊️ Paz, amor y sabiduría para todos nuestros estudiantes",
    "🌟 Cada día de aprendizaje es un regalo especial",
    "🎅 Ho ho ho! ¡Siguen siendo estudiantes ejemplares!",
    "🔔 Que suenen las campanas de la alegría en sus hogares"
];

// Cambiar mensaje cada 5 segundos
let messageIndex = 0;
function rotateMessages() {
    const cards = document.querySelectorAll('.card p');
    if (cards.length > 0) {
        cards[0].style.opacity = '0';
        setTimeout(() => {
            cards[0].textContent = christmasMessages[messageIndex];
            cards[0].style.opacity = '1';
            messageIndex = (messageIndex + 1) % christmasMessages.length;
        }, 500);
    }
}

// Iniciar rotación de mensajes
setInterval(rotateMessages, 5000);



// Carrusel de imágenes
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-item');
const totalSlides = slides.length;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    slides[index].classList.add('active');
}

document.getElementById('next-btn').addEventListener('click', function() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
});

document.getElementById('prev-btn').addEventListener('click', function() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    showSlide(currentSlide);
});

// Auto-avanzar carrusel cada 4 segundos
setInterval(() => {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}, 4000);

