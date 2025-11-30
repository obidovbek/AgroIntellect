// Tab Switching Logic
document.addEventListener('DOMContentLoaded', () => {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            // Add active class to clicked
            btn.classList.add('active');
            const tabId = btn.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });
});

// Demo Chat Simulation Logic
const demos = {
    retail: {
        steps: [
            { text: "Tekshirmoqdaman... 🔍", delay: 1000 },
            { text: "Hurmatli mijoz, tranzaksiya bank tomonidan tasdiqlangan. Ammo Humo tizimida texnik ushlanib qolish kuzatilmoqda.", delay: 2500 },
            { text: "Xavotir olmang, pulingiz 15 daqiqa ichida qaytadi yoki manzilga yetib boradi. Men buni nazoratga oldim. ✅", delay: 4500 }
        ]
    },
    business: {
        steps: [
            { text: "Sizning faoliyatingiz: Mebel ishlab chiqarish. Hudud: Xorazm.", delay: 1000 },
            { text: "Diqqat! Xorazm viloyati hokimligi 500 ta parta uchun tender e'lon qildi. Byudjet: 500 mln so'm.", delay: 3000 },
            { text: "Sizning imkoniyatlaringiz yuqori. Bank kafolatini hoziroq rasmiylashtiraymi? (Komissiya: 0.5%) 📄", delay: 5000 }
        ]
    },
    farmer: {
        steps: [
            { text: "Paxta hosildorligini oshirish uchun 'Agro-Texnika' krediti mos keladi.", delay: 1500 },
            { text: "Shartlari: Yillik 22%, 3 yil muddatga. Imtiyozli davr: 6 oy.", delay: 3500 },
            { text: "Sizga 300 mln so'm ajratilishi mumkin. Oylik to'lov taxminan 10.2 mln so'm bo'ladi. Arizani boshlaymizmi? 🚜", delay: 6000 }
        ]
    }
};

function runDemo(type) {
    const chatBody = document.getElementById(`chat-${type}`);
    const btn = document.querySelector(`#${type} .suggestion-btn`);
    
    // Disable button
    btn.disabled = true;
    btn.style.opacity = "0.5";
    btn.textContent = "So'rov yuborildi...";

    // Add User Message
    const userMsg = document.createElement('div');
    userMsg.className = 'message user';
    userMsg.textContent = btn.getAttribute('onclick').match(/"([^"]+)"/)[1]; // Extract text from onclick
    chatBody.appendChild(userMsg);
    scrollToBottom(chatBody);

    // Simulate AI typing and responding
    let currentStep = 0;
    const scenario = demos[type];

    function nextStep() {
        if (currentStep < scenario.steps.length) {
            const step = scenario.steps[currentStep];
            setTimeout(() => {
                const aiMsg = document.createElement('div');
                aiMsg.className = 'message ai';
                aiMsg.textContent = step.text;
                chatBody.appendChild(aiMsg);
                scrollToBottom(chatBody);
                
                currentStep++;
                nextStep();
            }, step.delay);
        } else {
            // Reset button after demo finishes (optional)
            setTimeout(() => {
                btn.textContent = "Qayta ishga tushirish ↻";
                btn.disabled = false;
                btn.style.opacity = "1";
                btn.onclick = () => resetChat(type);
            }, 2000);
        }
    }

    nextStep();
}

function scrollToBottom(element) {
    element.scrollTop = element.scrollHeight;
}

function resetChat(type) {
    const chatBody = document.getElementById(`chat-${type}`);
    // Keep only the first welcome message
    const firstMsg = chatBody.firstElementChild;
    chatBody.innerHTML = '';
    chatBody.appendChild(firstMsg);
    
    // Reset button
    const btn = document.querySelector(`#${type} .suggestion-btn`);
    const originalText = type === 'retail' ? '"Humo kartamdan pul yechildi, lekin tushmadi"' : 
                         type === 'business' ? '"Menga mos tenderlarni ko\'rsat"' : 
                         '"Paxta uchun kredit olmoqchiman, shartlari qanaqa?"';
    
    btn.textContent = originalText;
    btn.onclick = () => runDemo(type);
}
