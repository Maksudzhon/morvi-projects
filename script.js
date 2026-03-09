const projectsData = [
    {
        title: "Weather System App v3.9.3",
        links: { en: "Real-time global weather tracking system.", uz: "Global ob-havoni kuzatish tizimi.", ru: "Система отслеживания погоды в реальном времени." }
    },
    {
        title: "Gamified-Life v1.0",
        links: { en: "Gamified life management application.", uz: "O'yinlashtirilgan hayot boshqaruvi ilovasi.", ru: "Игровой подход к управлению жизнью." }
    },
    {
        title: "Weather System App Bot",
        links: { en: "Automated weather information bot.", uz: "Avtomatlashtirilgan ob-havo ma'lumotlar boti.", ru: "Автоматизированный бот для получения информации о погоде." }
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
    container.innerHTML = '';
    
    for(let i = 0; i < 10; i++) {
        const data = projectsData[i % projectsData.length];
        const card = document.createElement('div');
        card.className = 'project-card';
        card.style.animationDelay = `${i * 0.1}s`;
        
        card.innerHTML = `
            <a href="">${data.title} <i class="fas fa-arrow-right"></i></a>
            <p>${data.links[currentLang]}</p>
        `;
        container.appendChild(card);
    }
}

function changeLanguage(lang) {
    currentLang = lang;
    document.getElementById('title').innerHTML = `${translations[lang].title}<span>.</span>`;
    document.getElementById('subtitle').innerText = translations[lang].subtitle;
    
    // Tugmalarni aktiv qilish
    document.querySelectorAll('.lang-switcher span').forEach(s => s.classList.remove('active'));
    document.getElementById(`btn-${lang}`).classList.add('active');
    
    renderProjects();
}

// Dark/Light Mode toggle
const themeBtn = document.getElementById('theme-toggle');
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const icon = themeBtn.querySelector('i');
    icon.classList.toggle('fa-moon');
    icon.classList.toggle('fa-sun');
});

// Initial render
renderProjects();