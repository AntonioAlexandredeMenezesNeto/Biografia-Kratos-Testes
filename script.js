// =========================================================
// FUNCIONALIDADES EXISTENTES + PERSISTÊNCIA DE TEMA
// =========================================================
const themeButton = document.querySelector('#theme-toggle');

const sunIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`;
const moonIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.463.402.807a6.5 6.5 0 0 0 8.268 8.268c.344-.215.829-.003.803.397"/></svg>`;

function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    themeButton.innerHTML = theme === 'black' ? sunIcon : moonIcon;
    localStorage.setItem('kratos_theme', theme);
}

// Carrega o tema salvo anteriormente (se existir)
const savedTheme = localStorage.getItem('kratos_theme');
if (savedTheme === 'black' || savedTheme === 'white') {
    applyTheme(savedTheme);
}

themeButton.addEventListener('click', () => {
    const currentTheme = document.documentElement.dataset.theme;
    const newTheme = currentTheme === 'black' ? 'white' : 'black';
    applyTheme(newTheme);
});

const curiositiesButton = document.querySelector('#curiosities_toggle');
const curiositiesContent = document.querySelector('#curiosities_content');

curiositiesButton.addEventListener('click', () => {
    const isHidden = curiositiesContent.hidden;
    curiositiesContent.hidden = !isHidden;

    curiositiesButton.innerHTML = isHidden
        ? `ESCONDER CURIOSIDADES
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>`
        : `VER CURIOSIDADES
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>`;
});

// =========================================================
// NOVA FUNCIONALIDADE 1: GERADOR DE CITAÇÕES DE KRATOS
// =========================================================
const quotes = [
    {
        text: '"Não seja desculpa. Seja melhor."',
        context: '— Kratos para Atreus (God of War, 2018)'
    },
    {
        text: '"O ciclo termina aqui. Devemos ser melhores do que isso."',
        context: '— Kratos ao enfrentar Baldur (God of War, 2018)'
    },
    {
        text: '"Feche seu coração para o desespero deles. Feche seu coração para o sofrimento deles."',
        context: '— Kratos ensinando disciplina em combate'
    },
    {
        text: '"A morte pode me ter quando merecer."',
        context: '— Kratos (God of War Ragnarök)'
    },
    {
        text: '"A guerra não é a única maneira. Não precisa ser."',
        context: '— Kratos buscando redenção nos Nove Reinos'
    }
];

const quoteTextEl = document.querySelector('#kratos-quote');
const quoteContextEl = document.querySelector('#kratos-quote-context');
const newQuoteBtn = document.querySelector('#new-quote-btn');
let currentQuoteIndex = 0;

if (newQuoteBtn) {
    newQuoteBtn.addEventListener('click', () => {
        let nextIndex;
        do {
            nextIndex = Math.floor(Math.random() * quotes.length);
        } while (nextIndex === currentQuoteIndex && quotes.length > 1);

        currentQuoteIndex = nextIndex;
        quoteTextEl.textContent = quotes[currentQuoteIndex].text;
        quoteContextEl.textContent = quotes[currentQuoteIndex].context;
    });
}

// =========================================================
// NOVA FUNCIONALIDADE 2: ARSENAL DE GUERRA (ABAS DINÂMICAS)
// =========================================================
const weaponsData = {
    leviathan: {
        name: 'Machado Leviatã',
        element: 'Elemento: Gelo',
        desc: 'Forjado pelos irmãos anões Brok e Sindri para Laufey (Faye), que o entregou a Kratos antes de partir. Pode ser arremessado e convocado de volta à mão a qualquer distância.',
        origin: 'Midgard / Nidavellir',
        power: 'Controle de grupo e congelamento'
    },
    blades: {
        name: 'Lâminas do Caos',
        element: 'Elemento: Fogo Primordial',
        desc: 'Forjadas nas profundezas do submundo por Ares e presas aos antebraços de Kratos por correntes queimadas em sua pele. Representam tanto sua maldição grega quanto sua força.',
        origin: 'Grécia / Submundo de Hades',
        power: 'Ataques rápidos em área e dano incendiário'
    },
    draupnir: {
        name: 'Lança Draupnir',
        element: 'Elemento: Vento',
        desc: 'Criada pela Dama da Forja em Svartalfheim a partir do anel mágico Draupnir e abençoada com o sangue de Kratos. Permite multiplicar lanças e detoná-las à distância.',
        origin: 'Svartalfheim',
        power: 'Precisão à distância e explosões rúnicas'
    }
};

const arsenalTabs = document.querySelectorAll('.arsenal_tab');
const weaponNameEl = document.querySelector('#weapon-name');
const weaponElementEl = document.querySelector('#weapon-element');
const weaponDescEl = document.querySelector('#weapon-desc');
const weaponOriginEl = document.querySelector('#weapon-origin');
const weaponPowerEl = document.querySelector('#weapon-power');

arsenalTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
        arsenalTabs.forEach((btn) => btn.classList.remove('active'));
        tab.classList.add('active');

        const key = tab.dataset.weapon;
        const weapon = weaponsData[key];
        if (weapon) {
            weaponNameEl.textContent = weapon.name;
            weaponElementEl.textContent = weapon.element;
            weaponDescEl.textContent = weapon.desc;
            weaponOriginEl.innerHTML = `<strong>Origem:</strong> ${weapon.origin}`;
            weaponPowerEl.innerHTML = `<strong>Especialidade:</strong> ${weapon.power}`;
        }
    });
});

// =========================================================
// NOVA FUNCIONALIDADE 3: FILTRO DE INTEGRANTES EM TEMPO REAL
// =========================================================
const searchMemberInput = document.querySelector('#search-member');
const memberCards = document.querySelectorAll('#integrantes-list .integrante');
const memberCountEl = document.querySelector('#member-count');

if (searchMemberInput) {
    searchMemberInput.addEventListener('input', (event) => {
        const query = event.target.value.trim().toLowerCase();
        let visibleCount = 0;

        memberCards.forEach((card) => {
            const name = card.textContent.toLowerCase();
            const matches = name.includes(query);
            card.classList.toggle('hidden', !matches);
            if (matches) visibleCount++;
        });

        memberCountEl.textContent = `Exibindo ${visibleCount} de ${memberCards.length} integrantes`;
    });
}