const bots = [
    {
        name: 'Blacksmith',
        type: 'Hammer bot',
        weapon: 'Overhead hammer',
        maker: 'Al Kindle',
        tagline: 'Sturdy and built for endurance in slugfests.'
    },
    {
        name: 'Tombstone',
        type: 'Horizontal spinner',
        weapon: 'Bar spinner',
        maker: 'Ray Billings',
        tagline: 'Fast hits and explosive knockouts.'
    },
    {
        name: 'Bronco',
        type: 'Flipper',
        weapon: 'High-pressure pneumatic flipper',
        maker: 'Team Inertia Labs',
        tagline: 'Launches opponents out of the arena.'
    },
    {
        name: 'Hydra',
        type: 'Flipper',
        weapon: 'Hydraulic flipper',
        maker: 'Team Whyachi',
        tagline: 'Low profile with massive flipping power.'
    },
    {
        name: 'Free Shipping',
        type: 'Lifter',
        weapon: 'Forked lifter',
        maker: 'Gary Gin',
        tagline: 'Reliable control and crowd-pleasing grit.'
    },
    {
        name: 'Lock-Jaw',
        type: 'Control bot',
        weapon: 'Lifter and clamp',
        maker: 'Donald Hutson',
        tagline: 'Precision driving with a powerful clamp.'
    },
    {
        name: 'Death Roll',
        type: 'Vertical spinner',
        weapon: 'Drum spinner',
        maker: 'Queensland crew',
        tagline: 'Aggressive, chaotic, and explosive.'
    },
    {
        name: 'Bite Force',
        type: 'Vertical spinner',
        weapon: 'Titanium bar',
        maker: 'Paul Ventimiglia',
        tagline: 'Championship consistency and surgical hits.'
    },
    {
        name: 'Chomp',
        type: 'Hammer bot',
        weapon: 'Autonomous hammer',
        maker: 'Zoe Stephenson',
        tagline: 'Unique autonomous strategies and heavy armor.'
    },
    {
        name: 'Witch Doctor',
        type: 'Vertical spinner',
        weapon: 'Disk spinner',
        maker: 'Team Witch Doctor',
        tagline: 'Durable with a relentless weapon motor.'
    },
    {
        name: 'SawBlaze',
        type: 'Saw and lifter',
        weapon: 'Overhead saw',
        maker: 'Jamison Go',
        tagline: 'Control first, sparks later.'
    },
    {
        name: 'Minotaur',
        type: 'Drum spinner',
        weapon: 'Steel drum',
        maker: 'Team Riobotz',
        tagline: 'Compact, ferocious, and compacting.'
    },
    {
        name: 'End Game',
        type: 'Vertical spinner',
        weapon: 'Disc spinner',
        maker: 'Team End Game',
        tagline: 'Big hits with a calculated drive.'
    },
    {
        name: 'Hypershock',
        type: 'Vertical spinner',
        weapon: 'Rake-style spinner',
        maker: 'Will Bales',
        tagline: 'Speed demon with lightning-fast hits.'
    }
];

const upgrades = [
    {
        name: 'Weapon Motor Boost',
        description: 'Spin up faster and hit harder.',
        changes: { power: 2 }
    },
    {
        name: 'Armor Plating Kit',
        description: 'Adds layered titanium and impact bars.',
        changes: { armor: 2 }
    },
    {
        name: 'Drive Train Tune',
        description: 'Sharper turns and better traction.',
        changes: { mobility: 2 }
    },
    {
        name: 'Self-Righting Linkage',
        description: 'Recover quickly after flips.',
        changes: { armor: 1, mobility: 1 }
    },
    {
        name: 'Fork & Wedge Pack',
        description: 'Gain leverage in the opening rush.',
        changes: { power: 1, armor: 1 }
    }
];

const botState = {};
let selectedBot = null;

const botGrid = document.getElementById('bot-grid');
const botDetails = document.getElementById('bot-details');
const makerButton = document.getElementById('maker-button');
const makerDetails = document.getElementById('maker-details');
const upgradeList = document.getElementById('upgrade-list');
const upgradeLog = document.getElementById('upgrade-log');
const chatLog = document.getElementById('chat-log');
const chatMessage = document.getElementById('chat-message');
const chatSend = document.getElementById('chat-send');

const initialStats = {
    power: 6,
    armor: 6,
    mobility: 6
};

const chatResponses = [
    'We just swapped in a fresh weapon belt. Ready for hits.',
    'Keep the forks low and the weapon spinning.',
    'We prefer to control the center of the arena.',
    'The armor setup is dialed in for the next opponent.',
    'We are running a lighter wedge to gain speed.'
];

const makerLines = [
    'We are reinforcing the frame today and shaving weight.',
    'The weapon pulley is new. Expect faster spin-up.',
    'We tuned the drive modules for smoother pivots.',
    'We are adjusting the wedgelets to win the ground game.',
    'We swapped in backup batteries for consistent voltage.'
];

const randomItem = (items) => items[Math.floor(Math.random() * items.length)];

const ensureBotState = (botName) => {
    if (!botState[botName]) {
        botState[botName] = {
            stats: { ...initialStats },
            upgrades: []
        };
    }
    return botState[botName];
};

const renderBotGrid = () => {
    botGrid.innerHTML = '';
    bots.forEach((bot) => {
        const col = document.createElement('div');
        col.className = 'col-sm-6';

        const card = document.createElement('div');
        card.className = 'bot-card';
        card.dataset.bot = bot.name;

        const title = document.createElement('h4');
        title.textContent = bot.name;

        const subtitle = document.createElement('p');
        subtitle.className = 'text-muted';
        subtitle.textContent = `${bot.type} · ${bot.weapon}`;

        const tagline = document.createElement('p');
        tagline.textContent = bot.tagline;

        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'btn btn-default btn-sm';
        button.textContent = 'Inspect bot';
        button.addEventListener('click', () => selectBot(bot.name));

        card.append(title, subtitle, tagline, button);
        col.appendChild(card);
        botGrid.appendChild(col);
    });
};

const renderBotDetails = (bot) => {
    const state = ensureBotState(bot.name);
    botDetails.innerHTML = `
        <h4>${bot.name}</h4>
        <p class="text-muted">${bot.type} · ${bot.weapon}</p>
        <p>${bot.tagline}</p>
        <div class="stats">
            <p><strong>Power:</strong> ${state.stats.power}</p>
            <p><strong>Armor:</strong> ${state.stats.armor}</p>
            <p><strong>Mobility:</strong> ${state.stats.mobility}</p>
        </div>
        <p><strong>Active upgrades:</strong> ${state.upgrades.length ? state.upgrades.join(', ') : 'None yet.'}</p>
    `;
};

const renderUpgradeList = () => {
    upgradeList.innerHTML = '';
    upgrades.forEach((upgrade) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'btn btn-primary btn-sm';
        button.textContent = upgrade.name;
        button.addEventListener('click', () => applyUpgrade(upgrade));
        const description = document.createElement('p');
        description.className = 'text-muted upgrade-description';
        description.textContent = upgrade.description;
        upgradeList.appendChild(button);
        upgradeList.appendChild(description);
    });
};

const renderUpgradeLog = (bot) => {
    const state = ensureBotState(bot.name);
    const upgradesMarkup = state.upgrades.length
        ? `<ul>${state.upgrades.map((item) => `<li>${item}</li>`).join('')}</ul>`
        : '<p class="text-muted">No upgrades installed yet.</p>';
    upgradeLog.innerHTML = `
        <h4>${bot.name} upgrade log</h4>
        ${upgradesMarkup}
    `;
};

const setActiveCard = (botName) => {
    const cards = document.querySelectorAll('.bot-card');
    cards.forEach((card) => {
        card.classList.toggle('active', card.dataset.bot === botName);
    });
};

const selectBot = (botName) => {
    selectedBot = bots.find((bot) => bot.name === botName);
    if (!selectedBot) {
        return;
    }
    setActiveCard(selectedBot.name);
    renderBotDetails(selectedBot);
    renderUpgradeLog(selectedBot);
    addChatLine('System', `You are now chatting with ${selectedBot.name}.`);
};

const applyUpgrade = (upgrade) => {
    if (!selectedBot) {
        upgradeLog.innerHTML = '<p class="text-muted">Select a bot before applying upgrades.</p>';
        return;
    }
    const state = ensureBotState(selectedBot.name);
    if (state.upgrades.includes(upgrade.name)) {
        addChatLine('System', `${selectedBot.name} already has ${upgrade.name} installed.`);
        return;
    }
    state.upgrades.push(upgrade.name);
    Object.entries(upgrade.changes).forEach(([stat, value]) => {
        state.stats[stat] = Math.min(10, state.stats[stat] + value);
    });
    renderBotDetails(selectedBot);
    renderUpgradeLog(selectedBot);
    addChatLine(selectedBot.name, `${upgrade.name} installed. ${upgrade.description}`);
};

const addChatLine = (speaker, message) => {
    const item = document.createElement('li');
    const label = document.createElement('span');
    label.className = speaker === 'You' ? 'chat-user' : 'chat-bot';
    label.textContent = `${speaker}: `;
    const text = document.createElement('span');
    text.textContent = message;
    item.append(label, text);
    chatLog.appendChild(item);
    chatLog.scrollTop = chatLog.scrollHeight;
};

const sendChat = () => {
    const message = chatMessage.value.trim();
    if (!message) {
        return;
    }
    addChatLine('You', message);
    chatMessage.value = '';
    if (!selectedBot) {
        addChatLine('System', 'Select a bot to get a response from the pits.');
        return;
    }
    const reply = `${selectedBot.name}: ${randomItem(chatResponses)}`;
    addChatLine(selectedBot.name, reply.replace(`${selectedBot.name}: `, ''));
};

const updateMakerDetails = () => {
    if (!selectedBot) {
        makerDetails.innerHTML = '<p class="text-muted">Select a bot before chatting with the maker.</p>';
        return;
    }
    const line = randomItem(makerLines);
    makerDetails.innerHTML = `
        <h4>${selectedBot.name} maker notes</h4>
        <p><strong>Builder:</strong> ${selectedBot.maker}</p>
        <p>${line}</p>
    `;
};

chatSend.addEventListener('click', sendChat);
chatMessage.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        sendChat();
    }
});

makerButton.addEventListener('click', updateMakerDetails);

renderBotGrid();
renderUpgradeList();
