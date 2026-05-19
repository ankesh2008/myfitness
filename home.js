// ===========================
// SCROLL REVEAL
// ===========================
document.addEventListener("DOMContentLoaded", () => {
    const reveals = document.querySelectorAll(".scroll-reveal");
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    }, { root: null, threshold: 0.15, rootMargin: "0px 0px -50px 0px" });
    reveals.forEach(reveal => observer.observe(reveal));
});

// ===========================
// BMI CALCULATOR
// ===========================
function calculateBMI() {
    const weight = parseFloat(document.getElementById('bmi-weight').value);
    const height = parseFloat(document.getElementById('bmi-height').value) / 100;

    if (!weight || !height || weight <= 0 || height <= 0) {
        alert('Please enter valid weight and height values.');
        return;
    }

    const bmi = (weight / (height * height)).toFixed(1);
    const resultEl = document.getElementById('bmiResult');
    const numberEl = document.getElementById('bmiNumber');
    const categoryEl = document.getElementById('bmiCategory');
    const descEl = document.getElementById('bmiCategoryDesc');
    const suggestionsEl = document.getElementById('bmiSuggestions');
    const ringFill = document.getElementById('ringFill');

    // Show result
    resultEl.style.display = 'block';
    resultEl.style.opacity = '0';
    resultEl.style.transform = 'translateY(20px)';
    setTimeout(() => {
        resultEl.style.transition = 'all 0.5s ease';
        resultEl.style.opacity = '1';
        resultEl.style.transform = 'translateY(0)';
    }, 50);

    // Animate number counting up
    let current = 0;
    const target = parseFloat(bmi);
    const increment = target / 40;
    const counter = setInterval(() => {
        current += increment;
        if (current >= target) { current = target; clearInterval(counter); }
        numberEl.textContent = current.toFixed(1);
    }, 30);

    // Ring progress (circumference = 2 * PI * 50 = ~314)
    const circumference = 2 * Math.PI * 50;
    const clamped = Math.min(Math.max(bmi, 10), 40);
    const progress = (clamped - 10) / 30;
    ringFill.style.strokeDasharray = circumference;
    ringFill.style.strokeDashoffset = circumference * (1 - progress);

    // Category logic
    let color, category, desc, suggestions;
    if (bmi < 18.5) {
        color = '#60a5fa'; category = 'Underweight';
        desc = 'You are below the healthy weight range. Focus on building a caloric surplus.';
        ringFill.style.stroke = '#60a5fa';
        suggestions = [
            { icon: '🍗', title: 'Increase Calories', desc: 'Aim for a 300–500 kcal daily surplus from whole foods like rice, chicken, and dairy.' },
            { icon: '🏋️', title: 'Strength Train', desc: 'Lift heavy 3–4x per week to build lean muscle mass rather than just gaining fat.' },
            { icon: '🥛', title: 'Protein First', desc: 'Target 1.6–2.2g of protein per kg of body weight daily to support muscle growth.' },
            { icon: '📋', title: 'Try a Bulking Plan', desc: 'Follow our structured bulking workout plans designed for lean mass gain.', link: 'workout-plans.html' }
        ];
    } else if (bmi < 25) {
        color = '#10b981'; category = 'Healthy Weight';
        desc = 'Great job! You are in the ideal BMI range. Focus on maintaining and building.';
        ringFill.style.stroke = '#10b981';
        suggestions = [
            { icon: '💪', title: 'Maintain & Build', desc: 'Stay consistent with training. This is the best time to build muscle on a body recomp.' },
            { icon: '🥗', title: 'Balanced Macros', desc: 'Keep hitting your protein targets and eat a balanced diet with healthy fats and carbs.' },
            { icon: '🏃', title: 'Add Cardio', desc: 'Add 2–3 cardio sessions per week to improve cardiovascular health and endurance.' },
            { icon: '📋', title: 'Explore Plans', desc: 'Try our PPL or Full Body programs to optimize your physique further.', link: 'workout-plans.html' }
        ];
    } else if (bmi < 30) {
        color = '#f59e0b'; category = 'Overweight';
        desc = 'You are slightly above the healthy range. A structured plan will get you there.';
        ringFill.style.stroke = '#f59e0b';
        suggestions = [
            { icon: '🔥', title: 'Caloric Deficit', desc: 'Aim for a moderate 300–500 kcal daily deficit. Avoid crash diets — slow and steady wins.' },
            { icon: '🏃', title: 'Daily Movement', desc: "Add 30–45 min of walking or cardio every day. It's simple but incredibly effective." },
            { icon: '🥦', title: 'High-Volume Eating', desc: 'Fill your plate with vegetables, lean proteins, and minimize refined carbs and sugar.' },
            { icon: '📋', title: 'Start a Plan', desc: 'Our beginner and full body programs are great starting points.', link: 'workout-plans.html' }
        ];
    } else {
        color = '#ef4444'; category = 'Obese';
        desc = 'This is a high-risk BMI range. Sustainable lifestyle changes are essential.';
        ringFill.style.stroke = '#ef4444';
        suggestions = [
            { icon: '🩺', title: 'See a Doctor', desc: 'Consult a healthcare professional before starting any intense fitness program.' },
            { icon: '🚶', title: 'Start Walking', desc: "Begin with 30–60 min of walking daily. It's low-impact and highly effective for fat loss." },
            { icon: '🥗', title: 'Clean Up Your Diet', desc: 'Eliminate processed foods, sugary drinks, and excessive refined carbs immediately.' },
            { icon: '📋', title: 'Beginner Plan', desc: 'Our beginner workout plan is specifically designed for a safe and effective start.', link: 'workout-plans.html' }
        ];
    }

    categoryEl.textContent = category;
    categoryEl.style.color = color;
    descEl.textContent = desc;

    suggestionsEl.innerHTML = suggestions.map(s => `
        <div class="bmi-sugg-card">
            <div class="bmi-sugg-icon">${s.icon}</div>
            <div class="bmi-sugg-text">
                <strong>${s.title}</strong>
                <p>${s.desc}</p>
                ${s.link ? `<a href="${s.link}" class="bmi-sugg-link">View Plans →</a>` : ''}
            </div>
        </div>
    `).join('');
}

// ===========================
// CALORIE CALCULATOR
// ===========================
let selectedGender = 'male';

function setGender(btn) {
    selectedGender = btn.dataset.value;
    document.querySelectorAll('.cal-toggle').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

function animateCount(el, from, to, duration) {
    const start = performance.now();
    function update(time) {
        const elapsed = time - start;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(from + (to - from) * ease).toLocaleString();
        if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
}

function calculateCalories() {
    const age      = parseFloat(document.getElementById('cal-age').value);
    const weight   = parseFloat(document.getElementById('cal-weight').value);
    const height   = parseFloat(document.getElementById('cal-height').value);
    const activity = parseFloat(document.getElementById('cal-activity').value);

    if (!age || !weight || !height || age <= 0 || weight <= 0 || height <= 0) {
        alert('Please fill in all fields with valid values.');
        return;
    }

    // Mifflin-St Jeor BMR
    let bmr;
    if (selectedGender === 'male') {
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    const maintenance = Math.round(bmr * activity);
    const cutting     = Math.round(maintenance - 450);
    const bulking     = Math.round(maintenance + 400);

    // Macros for maintenance (protein 30%, carbs 40%, fat 30%)
    const protein = Math.round((maintenance * 0.30) / 4);
    const carbs   = Math.round((maintenance * 0.40) / 4);
    const fat     = Math.round((maintenance * 0.30) / 9);

    const resultsEl = document.getElementById('calResults');
    const cardsEl   = document.getElementById('calCards');
    const macrosEl  = document.getElementById('calMacros');
    const noteEl    = document.getElementById('calMacroNote');

    noteEl.innerHTML = `<span>📊 Based on your stats — <strong>${selectedGender === 'male' ? 'Male' : 'Female'}</strong>, ${age} yrs, ${weight}kg, ${height}cm</span>`;

    cardsEl.innerHTML = `
        <div class="cal-card cal-cut">
            <div class="cal-card-icon">🔥</div>
            <div class="cal-card-label">Fat Loss</div>
            <div class="cal-card-cal" id="calCut">0</div>
            <div class="cal-card-sub">kcal / day</div>
            <div class="cal-card-tip">~450 kcal deficit · Lose ~0.5kg/week</div>
            <a href="diet.html" class="cal-card-link">View Cut Plans →</a>
        </div>
        <div class="cal-card cal-maintain">
            <div class="cal-card-icon">⚖️</div>
            <div class="cal-card-label">Maintenance</div>
            <div class="cal-card-cal" id="calMaintain">0</div>
            <div class="cal-card-sub">kcal / day</div>
            <div class="cal-card-tip">TDEE · Maintain current weight</div>
            <a href="diet.html" class="cal-card-link">View Plans →</a>
        </div>
        <div class="cal-card cal-bulk">
            <div class="cal-card-icon">💪</div>
            <div class="cal-card-label">Muscle Gain</div>
            <div class="cal-card-cal" id="calBulk">0</div>
            <div class="cal-card-sub">kcal / day</div>
            <div class="cal-card-tip">+400 kcal surplus · Lean bulk</div>
            <a href="diet.html" class="cal-card-link">View Bulk Plans →</a>
        </div>
    `;

    macrosEl.innerHTML = `
        <div class="cal-macros-title">Suggested Macros <span>(at Maintenance)</span></div>
        <div class="cal-macro-bars">
            <div class="cal-macro-bar-item">
                <div class="cal-macro-label"><span class="cal-macro-dot protein-dot"></span> Protein</div>
                <div class="cal-macro-bar-bg"><div class="cal-macro-bar-fill protein-fill" style="width:${Math.min(protein/3,100)}%"></div></div>
                <div class="cal-macro-value" id="macroProtein">0g</div>
            </div>
            <div class="cal-macro-bar-item">
                <div class="cal-macro-label"><span class="cal-macro-dot carb-dot"></span> Carbohydrates</div>
                <div class="cal-macro-bar-bg"><div class="cal-macro-bar-fill carb-fill" style="width:${Math.min(carbs/4,100)}%"></div></div>
                <div class="cal-macro-value" id="macroCarbs">0g</div>
            </div>
            <div class="cal-macro-bar-item">
                <div class="cal-macro-label"><span class="cal-macro-dot fat-dot"></span> Fats</div>
                <div class="cal-macro-bar-bg"><div class="cal-macro-bar-fill fat-fill" style="width:${Math.min(fat/1.5,100)}%"></div></div>
                <div class="cal-macro-value" id="macroFat">0g</div>
            </div>
        </div>
    `;

    // Reveal results panel
    resultsEl.style.opacity = '1';
    resultsEl.style.transform = 'translateX(0)';

    // Animate counters
    setTimeout(() => {
        animateCount(document.getElementById('calCut'),     0, cutting,     900);
        animateCount(document.getElementById('calMaintain'), 0, maintenance, 900);
        animateCount(document.getElementById('calBulk'),    0, bulking,      900);
    }, 100);
    setTimeout(() => {
        document.getElementById('macroProtein').textContent = protein + 'g';
        document.getElementById('macroCarbs').textContent   = carbs + 'g';
        document.getElementById('macroFat').textContent     = fat + 'g';
    }, 500);
}

// ===========================
// DARK / LIGHT MODE TOGGLE
// ===========================
function toggleTheme() {
    const isLight = document.body.classList.toggle('light-mode');
    document.getElementById('themeIcon').textContent = isLight ? '🌙' : '☀️';
    localStorage.setItem('mf-theme', isLight ? 'light' : 'dark');
}

// Apply saved theme on load
(function () {
    if (localStorage.getItem('mf-theme') === 'light') {
        document.body.classList.add('light-mode');
        const icon = document.getElementById('themeIcon');
        if (icon) icon.textContent = '🌙';
    }
})();

// ===========================
// WATER INTAKE TRACKER
// ===========================
const WATER_GOAL = 8;
const waterTips = [
    '💧 Start your day with a glass of water!',
    '🌊 Great start! Keep it flowing.',
    '💪 Halfway there! Your muscles thank you.',
    '🔥 Past halfway! Stay consistent.',
    '⚡ Almost full! One more push.',
    '🎉 Goal reached! Incredible hydration!',
    '🏆 Above and beyond! Elite hydration level.',
];

function getWaterData() {
    const today = new Date().toDateString();
    const data = JSON.parse(localStorage.getItem('mf-water') || '{}');
    if (data.date !== today) return { date: today, glasses: 0 };
    return data;
}

function saveWaterData(glasses) {
    localStorage.setItem('mf-water', JSON.stringify({ date: new Date().toDateString(), glasses }));
}

function renderWater() {
    const { glasses } = getWaterData();
    const pct = Math.min(Math.round((glasses / WATER_GOAL) * 100), 100);

    document.getElementById('waterCount').textContent = glasses;
    document.getElementById('waterProgressFill').style.width = pct + '%';
    document.getElementById('waterProgressText').textContent = pct + '% of daily goal';

    const tipIdx = Math.min(Math.floor(glasses / (WATER_GOAL / waterTips.length)), waterTips.length - 1);
    document.getElementById('waterTip').textContent = waterTips[tipIdx];

    let html = '';
    for (let i = 0; i < WATER_GOAL; i++) {
        const filled = i < glasses;
        html += `<div class="water-glass ${filled ? 'glass-filled' : ''}" onclick="addWater()" title="Click to add glass">
            <div class="glass-body"><div class="glass-liquid ${filled ? 'liquid-show' : ''}"></div></div>
            <div class="glass-num">${i + 1}</div>
        </div>`;
    }
    document.getElementById('waterGlasses').innerHTML = html;
}

function addWater() {
    const data = getWaterData();
    if (data.glasses >= 12) return;
    data.glasses++;
    saveWaterData(data.glasses);
    renderWater();
}

function resetWater() {
    saveWaterData(0);
    renderWater();
}

renderWater();

// ===========================
// WORKOUT CHECKLIST
// ===========================
const exercises = [
    { id: 'w1',  name: 'Push Ups',      sets: '4 × 15',  icon: '🤸', muscle: 'Chest' },
    { id: 'w2',  name: 'Pull Ups',       sets: '4 × 10',  icon: '🧗', muscle: 'Back' },
    { id: 'w3',  name: 'Squats',         sets: '4 × 20',  icon: '🏋️', muscle: 'Legs' },
    { id: 'w4',  name: 'Bench Press',    sets: '3 × 12',  icon: '💪', muscle: 'Chest' },
    { id: 'w5',  name: 'Deadlift',       sets: '3 × 8',   icon: '⚡', muscle: 'Full Body' },
    { id: 'w6',  name: 'Shoulder Press', sets: '3 × 12',  icon: '🔝', muscle: 'Shoulders' },
    { id: 'w7',  name: 'Bicep Curls',    sets: '3 × 15',  icon: '💪', muscle: 'Arms' },
    { id: 'w8',  name: 'Tricep Dips',    sets: '3 × 15',  icon: '🔻', muscle: 'Arms' },
    { id: 'w9',  name: 'Plank',          sets: '3 × 60s', icon: '🧱', muscle: 'Core' },
    { id: 'w10', name: 'Lunges',         sets: '3 × 12',  icon: '🚶', muscle: 'Legs' },
    { id: 'w11', name: 'Cable Rows',     sets: '3 × 12',  icon: '🔗', muscle: 'Back' },
    { id: 'w12', name: 'Leg Press',      sets: '4 × 15',  icon: '🦵', muscle: 'Legs' },
];

function getCheckData() {
    const today = new Date().toDateString();
    const data = JSON.parse(localStorage.getItem('mf-checklist') || '{}');
    if (data.date !== today) return { date: today, checked: [] };
    return data;
}

function toggleExercise(id) {
    const data = getCheckData();
    const idx = data.checked.indexOf(id);
    if (idx === -1) data.checked.push(id);
    else data.checked.splice(idx, 1);
    localStorage.setItem('mf-checklist', JSON.stringify(data));
    renderChecklist();
}

function renderChecklist() {
    const { checked } = getCheckData();
    const total = exercises.length;
    const done  = checked.length;
    const pct   = Math.round((done / total) * 100);

    const circumference = 2 * Math.PI * 32;
    const fill = document.getElementById('checkRingFill');
    fill.style.strokeDasharray  = circumference;
    fill.style.strokeDashoffset = circumference * (1 - pct / 100);
    fill.style.stroke = pct === 100 ? '#10b981' : '#0ea5e9';
    document.getElementById('checkRingText').textContent = pct + '%';

    document.getElementById('checklistGrid').innerHTML = exercises.map(ex => {
        const isDone = checked.includes(ex.id);
        return `
            <div class="check-card ${isDone ? 'check-done' : ''}" onclick="toggleExercise('${ex.id}')">
                <div class="check-icon">${ex.icon}</div>
                <div class="check-info">
                    <div class="check-name">${ex.name}</div>
                    <div class="check-meta">${ex.sets} · ${ex.muscle}</div>
                </div>
                <div class="check-box ${isDone ? 'checked' : ''}">
                    ${isDone ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>' : ''}
                </div>
            </div>`;
    }).join('');
}

function resetChecklist() {
    localStorage.setItem('mf-checklist', JSON.stringify({ date: new Date().toDateString(), checked: [] }));
    renderChecklist();
}

renderChecklist();

// ===========================
// AUTH SYSTEM
// ===========================
function getUsers() { return JSON.parse(localStorage.getItem('mf-users') || '[]'); }
function saveUsers(users) { localStorage.setItem('mf-users', JSON.stringify(users)); }
function getCurrentUser() { return JSON.parse(localStorage.getItem('mf-current-user') || 'null'); }

function openAuthModal() {
    const user = getCurrentUser();
    document.getElementById('authBackdrop').classList.add('auth-open');
    document.body.style.overflow = 'hidden';
    if (user) showUserView(user);
    else { switchTab('login'); showForms(); }
}

function closeAuthModal(e) {
    if (e && e.target !== document.getElementById('authBackdrop')) return;
    document.getElementById('authBackdrop').classList.remove('auth-open');
    document.body.style.overflow = '';
}

function switchTab(tab) {
    document.getElementById('loginForm').style.display  = tab === 'login'  ? 'flex' : 'none';
    document.getElementById('signupForm').style.display = tab === 'signup' ? 'flex' : 'none';
    document.getElementById('userView').style.display   = 'none';
    document.getElementById('tabLogin').classList.toggle('active',  tab === 'login');
    document.getElementById('tabSignup').classList.toggle('active', tab === 'signup');
    document.getElementById('loginError').textContent  = '';
    document.getElementById('signupError').textContent = '';
}

function showForms() {
    document.getElementById('userView').style.display  = 'none';
    document.getElementById('loginForm').style.display = 'flex';
    document.getElementById('tabLogin').classList.add('active');
    document.getElementById('tabSignup').classList.remove('active');
}

function showUserView(user) {
    document.getElementById('loginForm').style.display   = 'none';
    document.getElementById('signupForm').style.display  = 'none';
    document.getElementById('userView').style.display    = 'flex';
    document.getElementById('authWelcome').textContent   = 'Welcome, ' + user.name + '!';
    document.getElementById('authUserEmail').textContent = user.email;
    document.getElementById('authAvatar').textContent    = user.name.charAt(0).toUpperCase();
    document.getElementById('statJoined').textContent    = user.joined || '2026';
}

function updateNavbar(user) {
    const wrap = document.getElementById('authNavWrap');
    if (user) {
        wrap.innerHTML = `
            <div class="auth-nav-user" onclick="openAuthModal()">
                <div class="auth-nav-avatar">${user.name.charAt(0).toUpperCase()}</div>
                <span>${user.name.split(' ')[0]}</span>
            </div>`;
    } else {
        wrap.innerHTML = `<button class="auth-nav-btn" onclick="openAuthModal()">LOG IN</button>`;
    }
}

function handleSignup(e) {
    e.preventDefault();
    const name  = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim().toLowerCase();
    const pass  = document.getElementById('signupPassword').value;
    const errEl = document.getElementById('signupError');

    const users = getUsers();
    if (users.find(u => u.email === email)) {
        errEl.textContent = '⚠ An account with this email already exists.'; return;
    }
    const newUser = { name, email, password: btoa(pass), joined: new Date().getFullYear().toString() };
    users.push(newUser);
    saveUsers(users);
    localStorage.setItem('mf-current-user', JSON.stringify(newUser));
    updateNavbar(newUser);
    showUserView(newUser);
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const pass  = document.getElementById('loginPassword').value;
    const errEl = document.getElementById('loginError');

    const users = getUsers();
    const user  = users.find(u => u.email === email && u.password === btoa(pass));
    if (!user) { errEl.textContent = '⚠ Incorrect email or password.'; return; }

    localStorage.setItem('mf-current-user', JSON.stringify(user));
    updateNavbar(user);
    showUserView(user);
}

function handleLogout() {
    localStorage.removeItem('mf-current-user');
    updateNavbar(null);
    closeAuthModal(null);
}

function togglePass(id, btn) {
    const input = document.getElementById(id);
    if (input.type === 'password') { input.type = 'text'; btn.textContent = '🙈'; }
    else { input.type = 'password'; btn.textContent = '👁'; }
}

// Init auth state on page load
updateNavbar(getCurrentUser());
