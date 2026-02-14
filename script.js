const loveLetterText = "To my favorite person, even though we're miles apart - you in Chennai and me in Visakhapatnam - you are my calm in the chaos, my peace in the storm. Distance means nothing when someone means everything. Your patience and understanding mean the world to me. I love watching you enjoy your anime and games - seeing you happy makes me happy. You respect me in ways I never knew I needed. Your gentle soul and emotional depth make every day special. You're not just my boyfriend, you're my best friend, my comfort zone, my home. Thank you for being exactly who you are. Since November 14, 2023, you've been my everything. I love you endlessly. ❤️";

const animeQuotes = [
    "Just like in your favorite anime, you're my main character 🌸",
    "Our love story is better than any manga plot 📖",
    "You're my power-up in this game of life 🎮",
    "Like a perfect anime ending, I want forever with you ✨",
    "You're the protagonist of my heart's story 💖",
    "Distance can't diminish our bond 🔥",
    "Chennai to Vizag - our love bridges every mile 🌉"
];

let currentQuoteIndex = 0;

const startDate = new Date('2023-09-12T00:00:00');
const nextDate = new Date('2026-09-12T00:00:00');

const quizData = [
    { q: "What is my Favourite Color ?", options: ["Black", "Blue", "Green", "White"], answer: 2 },
    { q: "What qualities i like in you ?", options: ["Calm", "Lazy", "Attitude", "All of them"], answer: 3 },
    { q: "What's our ideal date?", options: ["Fancy restaurant", "Cozy time at home", "Concert", "All are perfect with you"], answer: 3 },
    { q: "What do you value most?", options: ["Adventure", "Peace and quiet", "Socializing", "You"], answer: 3 }
];

const wishes = [
    "May you always find joy in your favorite anime",
    "Forever grateful for your calm presence",
    "Distance makes our hearts grow fonder",
    "Together we're the perfect team, no matter the miles",
    "My heart belongs to you, my gamer boy",
    "Chennai to Vizag - love knows no distance"
];

let currentQuiz = 0;
let quizScore = 0;
let musicPlaying = false;
let typewriterStarted = false;

function enterSite() {
    document.getElementById('landing').style.display = 'none';
    document.getElementById('mainContent').classList.remove('hidden');
    createFloatingHearts(15);
    updateCounter();
    updateCountdown();
    showQuote();
    startParticles();
    setupVoiceMessage();

    const music = document.getElementById('bgMusic');
    music.play().then(() => {
        musicPlaying = true;
        document.getElementById('musicToggle').textContent = '⏸️ Pause Music';
    }).catch(() => {
        console.log('Autoplay blocked');
    });

    setInterval(updateCounter, 60000);
    setInterval(updateCountdown, 1000);

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !typewriterStarted) {
                typewriterStarted = true;
                typeWriter(loveLetterText, 0);
            }
        });
    });

    observer.observe(document.querySelector('.letter-section'));
}

function setupVoiceMessage() {
    const voiceMessage = document.getElementById('voiceMessage');
    const bgMusic = document.getElementById('bgMusic');
    
    voiceMessage.addEventListener('play', () => {
        bgMusic.volume = 0.1;
    });
    
    voiceMessage.addEventListener('pause', () => {
        bgMusic.volume = 1.0;
    });
    
    voiceMessage.addEventListener('ended', () => {
        bgMusic.volume = 1.0;
    });
}

function showQuote() {
    const quoteText = document.getElementById('quoteText');
    quoteText.style.opacity = '0';
    setTimeout(() => {
        quoteText.textContent = animeQuotes[currentQuoteIndex];
        quoteText.style.opacity = '1';
    }, 300);
}

function nextQuote() {
    currentQuoteIndex = (currentQuoteIndex + 1) % animeQuotes.length;
    showQuote();
    createFloatingHearts(5);
}

function startParticles() {
    setInterval(() => {
        createParticle();
    }, 2000);
}

function createParticle() {
    const particles = ['⭐', '✨', '💖', '🌸', '🎉'];
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.textContent = particles[Math.floor(Math.random() * particles.length)];
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDuration = (Math.random() * 3 + 2) + 's';
    document.body.appendChild(particle);
    setTimeout(() => particle.remove(), 5000);
}

setInterval(() => {
    const landing = document.getElementById('landing');
    if (landing && landing.style.display !== 'none') {
        createFloatingHearts(2);
    }
}, 2000);

function toggleMusic() {
    const music = document.getElementById('bgMusic');
    const btn = document.getElementById('musicToggle');

    if (musicPlaying) {
        music.pause();
        btn.textContent = '🎵 Play Music';
        musicPlaying = false;
    } else {
        music.play();
        btn.textContent = '⏸️ Pause Music';
        musicPlaying = true;
    }
}

function showSurprise() {
    const message = document.getElementById('surpriseMessage');
    message.classList.remove('hidden');
    createFloatingHearts(20);
    createConfetti();
}

function createFloatingHearts(count) {
    const container = document.querySelector('.hearts-container');
    const hearts = ['❤️', '💕', '💖', '💗', '💝'];

    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
            heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
            container.appendChild(heart);

            setTimeout(() => heart.remove(), 4000);
        }, i * 200);
    }
}

function createConfetti() {
    const colors = ['#ff6b9d', '#ffb3d9', '#ffd4e5', '#fff0f6'];
    const confettiCount = 50;

    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.borderRadius = '50%';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '10000';
            confetti.style.animation = `confettiFall ${Math.random() * 2 + 2}s ease-out forwards`;
            document.body.appendChild(confetti);

            setTimeout(() => confetti.remove(), 4000);
        }, i * 30);
    }
}

function typeWriter(text, index) {
    if (index < text.length) {
        document.getElementById('typewriter').textContent += text.charAt(index);
        setTimeout(() => typeWriter(text, index + 1), 50);
    }
}

setInterval(() => {
    if (document.getElementById('mainContent').classList.contains('hidden')) return;
    createFloatingHearts(1);
}, 3000);

document.addEventListener('DOMContentLoaded', () => {
    const galleryItems = document.querySelectorAll('.polaroid');
    galleryItems.forEach((item, index) => {
        item.style.animation = `fadeIn 0.5s ease-in ${index * 0.1}s backwards`;
    });
});

function updateCounter() {
    const now = new Date();
    const diff = now - startDate;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    document.getElementById('days').textContent = days;
    document.getElementById('hours').textContent = hours;
    document.getElementById('minutes').textContent = minutes;
}

function flipCard(card) {
    card.classList.toggle('flipped');
}

function startQuiz() {
    if (currentQuiz >= quizData.length) {
        currentQuiz = 0;
        quizScore = 0;
    }
    showQuestion();
}

function showQuestion() {
    if (currentQuiz < quizData.length) {
        const q = quizData[currentQuiz];
        document.getElementById('question').textContent = q.q;
        const optionsDiv = document.getElementById('options');
        optionsDiv.innerHTML = '';
        q.options.forEach((opt, i) => {
            const btn = document.createElement('div');
            btn.className = 'quiz-option';
            btn.textContent = opt;
            btn.onclick = () => checkAnswer(i);
            optionsDiv.appendChild(btn);
        });
        document.querySelector('.quiz-btn').style.display = 'none';
    } else {
        document.getElementById('question').textContent = 'Quiz Complete!';
        document.getElementById('options').innerHTML = '';
        document.getElementById('quizScore').textContent = `Your Score: ${quizScore}/${quizData.length} 💕`;
        document.querySelector('.quiz-btn').textContent = 'Restart';
        document.querySelector('.quiz-btn').style.display = 'block';
    }
}

function checkAnswer(selected) {
    if (selected === quizData[currentQuiz].answer) {
        quizScore++;
        createFloatingHearts(5);
    }
    currentQuiz++;
    setTimeout(showQuestion, 500);
}

function releaseWish() {
    const container = document.getElementById('wishesContainer');
    const wish = wishes[Math.floor(Math.random() * wishes.length)];
    const note = document.createElement('div');
    note.className = 'wish-note';
    note.textContent = wish;
    note.style.left = Math.random() * 80 + 10 + '%';
    note.style.top = '80%';
    container.appendChild(note);
    setTimeout(() => note.remove(), 4000);
}

function updateCountdown() {
    const now = new Date();
    const diff = nextDate - now;

    if (diff > 0) {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById('countDays').textContent = days;
        document.getElementById('countHours').textContent = hours;
        document.getElementById('countMinutes').textContent = minutes;
        document.getElementById('countSeconds').textContent = seconds;
    }
}

function unlockHeart() {
    const lock = document.getElementById('lockIcon');
    const message = document.getElementById('secretMessage');
    lock.textContent = '🔓';
    lock.classList.add('unlocked');
    message.classList.remove('hidden');
    createFloatingHearts(15);
}
