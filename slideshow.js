document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const currentSlideEl = document.getElementById('current-slide');
    const totalSlidesEl = document.getElementById('total-slides');
    const progressBar = document.getElementById('progress-bar');
    const restartBtn = document.getElementById('restart-btn');
    
    let currentSlide = 0;
    const totalSlides = slides.length;

    // Initialize
    totalSlidesEl.textContent = totalSlides;
    updateProgress();

    // Console Easter Egg Hint
    console.log('%c👋 Halló vefforritari!', 'color: #38bdf8; font-size: 20px; font-weight: bold;');
    console.log('%cEr eitthvað sem þú ert að leita að? Prófaðu að skrifa "dev" á lyklaborðið...', 'color: #94a3b8; font-size: 14px;');

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active', 'prev');
            if (i === index) {
                slide.classList.add('active');
            } else if (i < index) {
                slide.classList.add('prev');
            }
        });
        
        currentSlideEl.textContent = index + 1;
        updateProgress();
    }

    function nextSlide() {
        if (currentSlide < totalSlides - 1) {
            currentSlide++;
            showSlide(currentSlide);
        }
    }

    function prevSlide() {
        if (currentSlide > 0) {
            currentSlide--;
            showSlide(currentSlide);
        }
    }

    function updateProgress() {
        const progress = ((currentSlide + 1) / totalSlides) * 100;
        progressBar.style.width = `${progress}%`;
    }

    // Event Listeners
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
    restartBtn.addEventListener('click', () => {
        currentSlide = 0;
        showSlide(currentSlide);
    });

    // Keyboard Navigation
    document.addEventListener('keydown', (e) => {
        const keys = ['ArrowRight', 'ArrowLeft', ' '];
        
        if (keys.includes(e.key)) {
            e.preventDefault(); 
            if (e.key === 'ArrowRight' || e.key === ' ') {
                nextSlide();
            } else if (e.key === 'ArrowLeft') {
                prevSlide();
            }
        }
    });

    // --- Animation Logic ---
    const canvas = document.getElementById('bg-canvas');
    const ctx = canvas.getContext('2d');
    let animationId;
    let mode = 'constellation'; // 'constellation' or 'matrix'

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Constellation Effect (Normal Mode)
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.size = Math.random() * 2 + 1;
        }
        update() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        }
        draw() {
            ctx.fillStyle = 'rgba(56, 189, 248, 0.5)';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    let particles = [];
    function initConstellation() {
        particles = [];
        for (let i = 0; i < 50; i++) particles.push(new Particle());
    }

    function animateConstellation() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        // Draw connections
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 150) {
                    ctx.strokeStyle = `rgba(56, 189, 248, ${1 - dist / 150})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        animationId = requestAnimationFrame(animateConstellation);
    }

    // Matrix Effect (Hacker Mode)
    const characters = '01';
    const fontSize = 14;
    let drops = [];

    function initMatrix() {
        const columns = canvas.width / fontSize;
        drops = [];
        for (let i = 0; i < columns; i++) {
            drops[i] = 1;
        }
    }

    function animateMatrix() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#0F0';
        ctx.font = fontSize + 'px monospace';

        for (let i = 0; i < drops.length; i++) {
            const text = characters.charAt(Math.floor(Math.random() * characters.length));
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
        animationId = requestAnimationFrame(animateMatrix);
    }

    // Start Animation
    initConstellation();
    animateConstellation();

    // --- End Animation Logic ---

    // Easter Egg Logic
    let secretCode = 'dev';
    let inputBuffer = '';

    document.addEventListener('keydown', (e) => {
        // Add key to buffer
        if (e.key.length === 1) { // Only single characters
            inputBuffer += e.key.toLowerCase();
        }
        
        // Keep buffer correct length
        if (inputBuffer.length > secretCode.length) {
            inputBuffer = inputBuffer.slice(-secretCode.length);
        }

        // Check match
        if (inputBuffer === secretCode) {
            activateHackerMode();
        }
    });

    function activateHackerMode() {
        document.body.classList.toggle('hacker-mode');
        cancelAnimationFrame(animationId);
        
        if (document.body.classList.contains('hacker-mode')) {
            mode = 'matrix';
            initMatrix();
            animateMatrix();
            console.log('%c💻 HACKER MODE ACTIVATED', 'color: #00ff00; font-size: 25px; font-weight: bold; background: #000; padding: 10px;');
            alert('SYSTEM BREACHED... Accessing Mainframe...\n\nJust kidding! Welcome to Hacker Mode.');
        } else {
            mode = 'constellation';
            initConstellation();
            animateConstellation();
            console.log('Hacker mode deactivated.');
        }
    }
});
