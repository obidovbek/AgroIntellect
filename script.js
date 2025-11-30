// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.querySelector('.nav-menu');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
            }
        }
    });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 10, 15, 0.95)';
    } else {
        navbar.style.background = 'rgba(10, 10, 15, 0.8)';
    }
});

// Intersection Observer for Animations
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

// Observe all cards and sections
document.querySelectorAll('.glass, .problem-card, .agent-card, .team-card, .timeline-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// AI Agent Demo Modal
let currentAgent = null;

const agentData = {
    retail: {
        title: 'Smart Retail Agent',
        subtitle: 'Aholi uchun - Oddiy mijozlar',
        scenarios: [
            {
                user: "Humo kartamdan pul yechildi, lekin Payme'ga tushmadi. Nima bo'ldi?",
                ai: "Hurmatli mijoz! ✅ Sizning pul o'tkazmasini tekshirdim.\n\nTranzaksiya bank tomonidan tasdiqlangan, lekin Humo tizimida qisqa vaqtga ushlanib qolgan. 10-15 daqiqada pul avtomatik qaytadi yoki manzilga yetib boradi.\n\nXavotir olmang, pulingiz xavfsiz! 💚\n\nQo'shimcha yordam kerakmi?"
            },
            {
                user: "Balansim qancha?",
                ai: "Sizning asosiy Humo kartangizdagi balans: 2,450,000 so'm\n\nOxirgi tranzaksiya: Bugun, 14:23 - Payme orqali 150,000 so'm\n\nBoshqa savolingiz bormi? 😊"
            },
            {
                user: "Eng yaqin filial qayerda?",
                ai: "📍 Sizning joylashuvingizga eng yaqin filiallar:\n\n1. **Agrobank Chilonzor filiali**\n   📏 950 metr narida\n   🕐 09:00-18:00 (Dush-Juma)\n   ☎️ +998 71 123-45-67\n\n2. **Agrobank Yunusobod filiali**\n   📏 1.8 km narida\n   🕐 09:00-18:00 (Dush-Juma)\n\nYo'nalishni ko'rsataymi? 🗺️"
            }
        ]
    },
    business: {
        title: 'Biznes-Drayver Agent',
        subtitle: 'Tadbirkorlar uchun - SME',
        scenarios: [
            {
                user: "Mebel ishlab chiqaraman. Qandaydir tender yoki buyurtma bormi?",
                ai: "🎯 Ajoyib yangilik! Men sizning faoliyatingizga mos 2 ta tender topdim:\n\n**1. XORAZM - Maktab partalar yetkazib berish**\n💰 Summa: 500 mln so'm\n📅 Ariza muddati: 5 kun (30-noyabrgacha)\n👥 Ishtirokchilar: 3 ta (past raqobat!)\n✅ Sizning imkoniyatingiz: YUQORI\n\n**2. SAMARQAND - Ofis mebellar**\n💰 Summa: 320 mln so'm\n📅 Muddati: 7 kun\n👥 Ishtirokchilar: 7 ta\n\nBirinchi tender juda qulay! Bank kafolatini 1 soatda tayyorlab beramizmi? 🚀"
            },
            {
                user: "Ha, kafolat kerak. Qanday hujjatlar kerak?",
                ai: "Ajoyib! Bank kafolati uchun kerakli hujjatlar:\n\n📋 **Majburiy:**\n1. Kompaniya guvohnomasi (nusxasi)\n2. Oxirgi 3 oy bank ko'chirmalari\n3. Tender hujjatlari\n\n⏱️ **Jarayon:**\n• Hujjatlarni yuklang → 30 daqiqa tekshirish → Kafolat tayyor!\n• Stavka: 2.5% (standart)\n• Muddati: Tender muddatigacha\n\nOnlayn hujjat yuklash havolasini yuboraymi? 📎"
            }
        ]
    },
    agro: {
        title: 'Agronom-Bankir Agent',
        subtitle: 'Fermerlar uchun - Qishloq xo\'jaligi',
        scenarios: [
            {
                user: "Paxta uchun imtiyozli kredit olmoqchiman, shartlari qanaqa?",
                ai: "Assalomu alaykum ака! 🌱\n\nPaxta ekish uchun maxsus dasturimiz bor:\n\n💰 **Kredit Shartlari:**\n• Stavka: 12% yillik (oddiy kreditdan 2 marta arzon!)\n• Muddat: 12 oy (hosil yig'imigacha)\n• Summa: 100 mln so'mgacha\n\n📋 **Kerakli hujjatlar:**\n✅ Yer shartnomasi\n✅ Ekin rejasi\n\n🌾 **Agrotexnik Maslahat:**\nQaysi navni ekyapsiz? Sizning mintaqangiz (Andijon) uchun **C-6524** yoki **Bukhara-8** tavsiya etaman — hosildorligi 10% yuqori va kasalliklarga chidamli!\n\nQo'shimcha savol bormi? 💡"
            },
            {
                user: "Bug'doy uchun ham shunday dastur bormi?",
                ai: "Albatta, ака! Bug'doy ham davlat qo'llab-quvvatlash dasturiga kiradi:\n\n💰 **Bug'doy Krediti:**\n• Stavka: 13% yillik\n• Muddat: 10 oy\n• Summa: 80 mln so'mgacha\n• Imtiyoz: O'g'it xaridida 15% chegirma (hamkor kompaniyalar orqali)\n\n🌾 **Mintaqangiz uchun tavsiya:**\n• **Grom** - yuqori hosildor, +28 ts/ga\n• **Kroshka** - qurg'oqchilikka chidamli\n\nQachon ekkingiz keladi? Mavsum boshlanishidan oldin ariza topshirsangiz, 10 kun ichida mablag' hisobingizda bo'ladi! ⚡"
            }
        ]
    }
};

function openDemo(agentType) {
    currentAgent = agentType;
    const modal = document.getElementById('demoModal');
    const data = agentData[agentType];

    document.getElementById('demoTitle').textContent = data.title;
    document.getElementById('demoSubtitle').textContent = data.subtitle;

    const chatMessages = document.getElementById('chatMessages');
    chatMessages.innerHTML = `
        <div class="system-message">
            <p>👋 Salom! Men ${data.title}man. Sizga qanday yordam bera olaman?</p>
            <div class="quick-questions">
                <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 0.5rem;">Tez savollar:</p>
                ${data.scenarios.map((scenario, index) => `
                    <button class="quick-btn" onclick="askQuickQuestion(${index})">
                        ${scenario.user.substring(0, 40)}...
                    </button>
                `).join('')}
            </div>
        </div>
    `;

    modal.classList.add('active');
}

function closeDemo() {
    const modal = document.getElementById('demoModal');
    modal.classList.remove('active');
    currentAgent = null;
}

function askQuickQuestion(index) {
    const data = agentData[currentAgent];
    const scenario = data.scenarios[index];

    addMessageToChat('user', scenario.user);

    setTimeout(() => {
        addMessageToChat('ai', scenario.ai);
    }, 800);
}

function addMessageToChat(type, message) {
    const chatMessages = document.getElementById('chatMessages');

    // Remove quick questions if present
    const quickQuestions = chatMessages.querySelector('.quick-questions');
    if (quickQuestions && type === 'user') {
        quickQuestions.style.display = 'none';
    }

    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-bubble ${type}`;
    messageDiv.style.opacity = '0';
    messageDiv.style.transform = 'translateY(10px)';

    // Convert line breaks to <br>
    messageDiv.innerHTML = message.replace(/\n/g, '<br>');

    chatMessages.appendChild(messageDiv);

    // Animate in
    setTimeout(() => {
        messageDiv.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        messageDiv.style.opacity = '1';
        messageDiv.style.transform = 'translateY(0)';
    }, 10);

    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();

    if (!message || !currentAgent) return;

    addMessageToChat('user', message);
    input.value = '';

    // Simulate AI response
    setTimeout(() => {
        const responses = {
            retail: "Rahmat savolingiz uchun! Bu funksiya hozircha demo rejimida. Real tizimdа mеn sizning so'rovingizni to'liq tahlil qilib, aniq javob bergan bo'lardim. 😊",
            business: "Ajoyib savol! TO'LIQ versiyada men barcha tenderlarni real vaqtda monitoring qilaman va sizning biznesingizga mos takliflarni topib beraman. 🎯",
            agro: "Yaxshi savol, ака! Real tizimda men nafaqat kredit, balki ekin navlari, o'g'it, zamburug'lar va bozor narxlari haqida ham maslahat beraman. 🌾"
        };

        addMessageToChat('ai', responses[currentAgent] || "Rahmat! Bu demo rejim. Real tizimda men sizga to'liq yordam bera olaman.");
    }, 1000);
}

// Allow Enter key to send message
document.addEventListener('DOMContentLoaded', () => {
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeDemo();
    }
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const heroVisual = document.querySelector('.hero-visual');

    if (heroVisual && scrolled < 800) {
        heroVisual.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// Counter animation for stats
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    const isPercent = element.textContent.includes('%');

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + (isPercent ? '%' : '');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + (isPercent ? '%' : '');
        }
    }, 16);
}

// Observe stats and animate when visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            const number = entry.target.querySelector('.stat-number');
            if (number) {
                const targetText = number.textContent;
                const targetNumber = parseInt(targetText.replace(/[^0-9]/g, ''));

                if (!isNaN(targetNumber)) {
                    number.textContent = '0' + (targetText.includes('%') ? '%' : '');
                    animateCounter(number, targetNumber);
                    entry.target.classList.add('animated');
                }
            }
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-item').forEach(stat => {
    statsObserver.observe(stat);
});

// Agent node interaction
document.querySelectorAll('.agent-node').forEach(node => {
    node.addEventListener('click', function () {
        const agentType = this.dataset.agent;
        if (agentType) {
            openDemo(agentType);
        }
    });
});

// Add hover effect to connection lines
document.querySelectorAll('.agent-node').forEach(node => {
    node.addEventListener('mouseenter', function () {
        const index = Array.from(this.parentElement.querySelectorAll('.agent-node')).indexOf(this);
        const line = document.querySelector(`.line-${index + 1}`);
        if (line) {
            line.style.background = 'linear-gradient(to bottom, rgba(99, 102, 241, 1), transparent)';
            line.style.filter = 'drop-shadow(0 0 10px rgba(99, 102, 241, 0.8))';
        }
    });

    node.addEventListener('mouseleave', function () {
        const index = Array.from(this.parentElement.querySelectorAll('.agent-node')).indexOf(this);
        const line = document.querySelector(`.line-${index + 1}`);
        if (line) {
            line.style.background = 'linear-gradient(to bottom, var(--primary), transparent)';
            line.style.filter = 'none';
        }
    });
});

// Progress bar animation
const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const fill = entry.target.querySelector('.progress-fill');
            if (fill && !fill.classList.contains('animated')) {
                const width = fill.style.width;
                fill.style.width = '0%';
                setTimeout(() => {
                    fill.style.width = width;
                }, 100);
                fill.classList.add('animated');
            }
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.timeline-progress').forEach(progress => {
    progressObserver.observe(progress);
});

// Add typing indicator for AI responses
function showTypingIndicator() {
    const chatMessages = document.getElementById('chatMessages');
    const indicator = document.createElement('div');
    indicator.className = 'chat-bubble ai typing-indicator';
    indicator.innerHTML = `
        <span class="dot"></span>
        <span class="dot"></span>
        <span class="dot"></span>
    `;
    indicator.id = 'typingIndicator';
    chatMessages.appendChild(indicator);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    return indicator;
}

function removeTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) {
        indicator.remove();
    }
}

// Update the askQuickQuestion function to use typing indicator
function askQuickQuestion(index) {
    const data = agentData[currentAgent];
    const scenario = data.scenarios[index];

    addMessageToChat('user', scenario.user);

    const indicator = showTypingIndicator();

    setTimeout(() => {
        removeTypingIndicator();
        addMessageToChat('ai', scenario.ai);
    }, 1200);
}

// Add CSS for typing indicator dynamically
const style = document.createElement('style');
style.textContent = `
    .typing-indicator {
        display: flex;
        gap: 0.5rem;
        padding: 1rem 1.5rem;
    }
    
    .typing-indicator .dot {
        width: 8px;
        height: 8px;
        background: var(--primary);
        border-radius: 50%;
        animation: typingDot 1.4s infinite;
    }
    
    .typing-indicator .dot:nth-child(2) {
        animation-delay: 0.2s;
    }
    
    .typing-indicator .dot:nth-child(3) {
        animation-delay: 0.4s;
    }
    
    @keyframes typingDot {
        0%, 60%, 100% {
            transform: translateY(0);
            opacity: 0.4;
        }
        30% {
            transform: translateY(-10px);
            opacity: 1;
        }
    }
    
    .quick-btn {
        display: block;
        width: 100%;
        padding: 0.75rem 1rem;
        margin: 0.5rem 0;
        background: rgba(99, 102, 241, 0.1);
        border: 1px solid rgba(99, 102, 241, 0.3);
        border-radius: 12px;
        color: var(--text-primary);
        text-align: left;
        cursor: pointer;
        transition: all 0.3s ease;
        font-size: 0.9rem;
    }
    
    .quick-btn:hover {
        background: rgba(99, 102, 241, 0.2);
        border-color: rgba(99, 102, 241, 0.5);
        transform: translateX(5px);
    }
    
    .system-message {
        padding: 1rem;
        background: rgba(99, 102, 241, 0.05);
        border-radius: 12px;
        border: 1px solid rgba(99, 102, 241, 0.1);
    }
    
    .system-message p {
        margin-bottom: 1rem;
        color: var(--text-secondary);
    }
`;
document.head.appendChild(style);

console.log('🌾 AgroIntellect Demo Website Loaded Successfully!');
console.log('Built for AI500! Hackathon 2025');
