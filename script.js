const projectsData = [
    {
        title: "Weather System App v3.9.3",
        url: "https://weather-system-assistant-3-9-3bymorvi.netlify.app/", //
        links: { 
            en: "Real-time global weather tracking system.", 
            uz: "Global ob-havoni kuzatish tizimi.", 
            ru: "Система отслеживания погоды в реальном времени." 
        }
    },
    {
        title: "Gamified-Life v1.0",
        url: "https://gamified-life-morvi.vercel.app/", //
        links: { 
            en: "Gamified life management application.", 
            uz: "O'yinlashtirilgan hayot boshqaruvi ilovasi.", 
            ru: "Игровой подход к управлению жизнью." 
        }
    },
    {
        title: "Weather System App Bot",
        url: "https://t.me/weather_system_bot", //
        links: { 
            en: "Automated weather information bot.", 
            uz: "Avtomatlashtirilgan ob-havo ma'lumotlar boti.", 
            ru: "Автоматизированный бот для получения информации о погоде." 
        }
    }
];

const translations = {
    en: { title: "Projects", subtitle: "A collection of my work and experiments." },
    uz: { title: "Loyihalar", subtitle: "Mening barcha ishlarim va tajribalarim to'plami." },
    ru: { title: "Проекты", subtitle: "Коллекция моих работ и экспериментов." }
};

let currentLang = 'en';

function renderProjects() {
    const container = document.getElementById('projects-container');
    if (!container) return; // Xatolikni oldini olish
    container.innerHTML = '';
    
    // projectsData.length dan foydalanish dinamiklikni ta'minlaydi
    projectsData.forEach((data, i) => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.style.animationDelay = `${i * 0.1}s`;
        
        // target="_blank" va rel="noopener noreferrer" xavfsizlik uchun muhim
        card.innerHTML = `
            <a href="${data.url}" target="_blank" rel="noopener noreferrer">
                ${data.title} <i class="fas fa-arrow-right"></i>
            </a>
            <p>${data.links[currentLang]}</p>
        `;
        container.appendChild(card);
    });
}

function changeLanguage(lang) {
    currentLang = lang;
    const titleEl = document.getElementById('title');
    const subtitleEl = document.getElementById('subtitle');
    
    if (titleEl) titleEl.innerHTML = `${translations[lang].title}<span>.</span>`;
    if (subtitleEl) subtitleEl.innerText = translations[lang].subtitle;
    
    // Tugmalarni aktiv qilish
    document.querySelectorAll('.lang-switcher span').forEach(s => s.classList.remove('active'));
    const activeBtn = document.getElementById(`btn-${lang}`);
    if (activeBtn) activeBtn.classList.add('active');
    
    renderProjects();
}

// Dark/Light Mode toggle
const themeBtn = document.getElementById('theme-toggle');
if (themeBtn) {
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const icon = themeBtn.querySelector('i');
        if (icon) {
            icon.classList.toggle('fa-moon');
            icon.classList.toggle('fa-sun');
        }
    });
}

renderProjects();