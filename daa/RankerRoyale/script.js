const participants = [
    { id: 'p1', name: 'Alex Nova', score: 1050, avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d' },
    { id: 'p2', name: 'Sammy Tech', score: 980, avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' },
    { id: 'p3', name: 'Chris Coder', score: 820, avatar: 'https://i.pravatar.cc/150?u=a04258a2462d826712d' },
    { id: 'p4', name: 'Jordan Dev', score: 710, avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704c' },
    { id: 'p5', name: 'Taylor Swift', score: 650, avatar: 'https://i.pravatar.cc/150?u=a04258114e29026302d' },
    { id: 'p6', name: 'Morgan Script', score: 500, avatar: 'https://i.pravatar.cc/150?u=a04258114e29026301d' },
    { id: 'p7', name: 'Jamie Hacker', score: 420, avatar: 'https://i.pravatar.cc/150?u=104258114e29026302d' }
];

const leaderboardEl = document.getElementById('leaderboard');
const addPointsBtn = document.getElementById('add-points-btn');

const CARD_HEIGHT = 85;
const CARD_GAP = 16;
let isSorting = false;

// Initialize the board
function renderInitialBoard() {
    leaderboardEl.innerHTML = '';
    
    // Set container height based on elements
    leaderboardEl.style.height = `${participants.length * (CARD_HEIGHT + CARD_GAP)}px`;

    participants.forEach((p, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.id = p.id;
        
        card.style.transform = `translateY(${index * (CARD_HEIGHT + CARD_GAP)}px)`;

        card.innerHTML = `
            <div class="rank-and-info">
                <div class="rank" data-rank="${index + 1}">#${index + 1}</div>
                <div class="avatar" style="background-image: url('${p.avatar}')"></div>
                <div class="name">${p.name}</div>
            </div>
            <div class="score-container">
                <div class="score-label">Points</div>
                <div class="score" id="score-${p.id}">${p.score}</div>
            </div>
        `;
        
        leaderboardEl.appendChild(card);
    });
}

function updatePositions() {
    participants.forEach((p, index) => {
        const card = document.getElementById(p.id);
        if (card) {
            card.style.transform = `translateY(${index * (CARD_HEIGHT + CARD_GAP)}px)`;
            const rankEl = card.querySelector('.rank');
            rankEl.textContent = `#${index + 1}`;
            rankEl.setAttribute('data-rank', index + 1);
        }
    });
}

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function bubbleSortLeaderboard() {
    if (isSorting) return;
    isSorting = true;
    addPointsBtn.disabled = true;

    let n = participants.length;
    let swapped;
    
    do {
        swapped = false;
        for (let i = n - 1; i > 0; i--) {
            // We want descending order
            if (participants[i].score > participants[i - 1].score) {
                // Visual Highlight
                const cardUp = document.getElementById(participants[i].id);
                const cardDown = document.getElementById(participants[i - 1].id);
                
                cardUp.classList.add('bubbling-up');
                cardDown.classList.add('bubbling-down');

                // Logic Swap
                let temp = participants[i];
                participants[i] = participants[i - 1];
                participants[i - 1] = temp;
                
                swapped = true;

                // Update DOM Transforms
                updatePositions();

                // Wait for animation frame
                await sleep(650); // Matches CSS transition duration roughly

                // Remove Highlights
                cardUp.classList.remove('bubbling-up');
                cardDown.classList.remove('bubbling-down');
            }
        }
    } while (swapped);

    isSorting = false;
    addPointsBtn.disabled = false;
}

function simulatePoints() {
    if (isSorting) return;
    
    // Give 1-3 random participants a points boost
    const numToBoost = Math.floor(Math.random() * 3) + 1;
    
    for(let i=0; i<numToBoost; i++) {
        // Favor those lower down to cause more bubble ups
        let p;
        if(Math.random() > 0.4) {
             const randomIdx = Math.floor(Math.random() * (participants.length / 2)) + Math.floor(participants.length / 2);
             p = participants[randomIdx] || participants[participants.length - 1];
        } else {
             const randomIdx = Math.floor(Math.random() * participants.length);
             p = participants[randomIdx];
        }

        const pointsAdded = Math.floor(Math.random() * 200) + 50;
        p.score += pointsAdded;
        
        const scoreEl = document.getElementById(`score-${p.id}`);
        scoreEl.textContent = p.score;
        scoreEl.classList.add('updated');
        
        setTimeout(() => scoreEl.classList.remove('updated'), 400);
    }
    
    // Start sort after score update effects
    setTimeout(bubbleSortLeaderboard, 800);
}

// Initial Setup
renderInitialBoard();

addPointsBtn.addEventListener('click', simulatePoints);
