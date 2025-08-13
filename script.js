// Love Story Website JavaScript
class LoveStoryWebsite {
    constructor() {
        this.currentPage = 1;
        this.totalPages = 11;
        this.isAnimating = false;
        this.storyStarted = false;
        this.musicEnabled = true;
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.updateNavigation();
        this.addKeyboardSupport();
        this.addTouchSupport();
        this.startBackgroundAnimation();
        this.addPageTransitionEffects();
        this.initTouchFlower();
        this.initMusicControl();
    }
    
    initMusicControl() {
        const musicControl = document.getElementById('musicControl');
        const bgMusic = document.getElementById('bgMusic');
        
        if (musicControl && bgMusic) {
            // Set initial volume
            bgMusic.volume = 0.3;
            
            // Add click event to toggle music
            musicControl.addEventListener('click', () => this.toggleMusic());
            
            // Add touch event for mobile
            musicControl.addEventListener('touchstart', (e) => {
                e.preventDefault();
                this.toggleMusic();
            });
            
            // Try to start music on first user interaction
            document.addEventListener('click', () => this.startMusic(), { once: true });
            document.addEventListener('touchstart', () => this.startMusic(), { once: true });
            document.addEventListener('keydown', () => this.startMusic(), { once: true });
            
            // Start music when flower is touched
            const touchFlower = document.getElementById('touchFlower');
            if (touchFlower) {
                touchFlower.addEventListener('click', () => this.startMusic());
                touchFlower.addEventListener('touchstart', () => this.startMusic());
            }
        }
    }
    
    startMusic() {
        const bgMusic = document.getElementById('bgMusic');
        if (bgMusic && this.musicEnabled) {
            bgMusic.play().catch(error => {
                console.log('Music autoplay prevented:', error);
            });
        }
    }
    
    toggleMusic() {
        const bgMusic = document.getElementById('bgMusic');
        const musicControl = document.getElementById('musicControl');
        const musicText = musicControl.querySelector('.music-text');
        
        if (this.musicEnabled) {
            // Mute music
            bgMusic.pause();
            this.musicEnabled = false;
            musicControl.classList.add('muted');
            musicText.textContent = 'Music: OFF';
        } else {
            // Unmute music
            bgMusic.play();
            this.musicEnabled = true;
            musicControl.classList.remove('muted');
            musicText.textContent = 'Music: ON';
        }
    }
    
    initTouchFlower() {
        const touchFlower = document.getElementById('touchFlower');
        if (touchFlower) {
            touchFlower.addEventListener('click', () => this.handleFlowerClick());
            touchFlower.addEventListener('touchstart', (e) => {
                e.preventDefault();
                this.handleFlowerClick();
            });
        }
    }
    
    handleFlowerClick() {
        if (this.storyStarted) return;
        
        this.storyStarted = true;
        const touchFlower = document.getElementById('touchFlower');
        const touchMessage = document.querySelector('.touch-message');
        
        // Add click animation
        touchFlower.classList.add('clicked');
        
        // Add bloom effect
        setTimeout(() => {
            touchFlower.classList.add('bloom');
        }, 300);
        
        // Create flower particles
        this.createFlowerParticles();
        
        // Fade out the touch flower
        setTimeout(() => {
            touchFlower.style.animation = 'fadeOut 1s ease-out forwards';
            if (touchMessage) {
                touchMessage.style.animation = 'fadeOut 1s ease-out forwards';
            }
        }, 1000);
        
        // Start the story after animation
        setTimeout(() => {
            this.nextPage();
        }, 2000);
    }
    
    createFlowerParticles() {
        const container = document.querySelector('.container');
        const flower = document.getElementById('touchFlower');
        const rect = flower.getBoundingClientRect();
        
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.innerHTML = ['🌸', '🌺', '🌷', '🌹', '💐'][Math.floor(Math.random() * 5)];
            particle.style.cssText = `
                position: fixed;
                font-size: ${Math.random() * 20 + 15}px;
                left: ${rect.left + rect.width / 2}px;
                top: ${rect.top + rect.height / 2}px;
                pointer-events: none;
                z-index: 1000;
                animation: flowerParticle 2s ease-out forwards;
            `;
            container.appendChild(particle);
            
            // Animate particle movement
            setTimeout(() => {
                const angle = (Math.PI * 2 * i) / 20;
                const distance = 100 + Math.random() * 100;
                const x = Math.cos(angle) * distance;
                const y = Math.sin(angle) * distance;
                
                particle.style.transform = `translate(${x}px, ${y}px) rotate(${Math.random() * 360}deg)`;
            }, 50);
            
            // Remove particle after animation
            setTimeout(() => {
                particle.remove();
            }, 2000);
        }
    }
    
    bindEvents() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        
        prevBtn.addEventListener('click', () => this.previousPage());
        nextBtn.addEventListener('click', () => this.nextPage());
        
        // Add click effects
        prevBtn.addEventListener('mousedown', () => this.addClickEffect(prevBtn));
        nextBtn.addEventListener('mousedown', () => this.addClickEffect(nextBtn));
        
        // Add book flip animation to next button
        nextBtn.addEventListener('click', () => this.addBookFlipEffect(nextBtn));
    }
    
    addClickEffect(button) {
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = '';
        }, 150);
    }
    
    addBookFlipEffect(button) {
        button.style.animation = 'bookFlip 0.6s ease-in-out';
        setTimeout(() => {
            button.style.animation = '';
        }, 600);
    }
    
    nextPage() {
        if (this.currentPage < this.totalPages && !this.isAnimating) {
            this.changePage(this.currentPage + 1);
        }
    }
    
    previousPage() {
        if (this.currentPage > 1 && !this.isAnimating) {
            this.changePage(this.currentPage - 1);
        }
    }
    
    changePage(newPage) {
        if (this.isAnimating) return;
        
        this.isAnimating = true;
        const currentPageElement = document.getElementById(`page${this.currentPage}`);
        const newPageElement = document.getElementById(`page${newPage}`);
        
        // Determine animation direction
        const direction = newPage > this.currentPage ? 1 : -1;
        
        // Add page flip effect
        this.addPageFlipEffect(currentPageElement, direction);
        
        // Animate current page out
        currentPageElement.style.transform = `translateX(${-100 * direction}%) rotateY(${15 * direction}deg)`;
        currentPageElement.style.opacity = '0';
        
        // Prepare new page
        newPageElement.style.transform = `translateX(${100 * direction}%) rotateY(${-15 * direction}deg)`;
        newPageElement.style.opacity = '0';
        newPageElement.classList.add('active');
        
        // Animate new page in
        setTimeout(() => {
            newPageElement.style.transform = 'translateX(0) rotateY(0deg)';
            newPageElement.style.opacity = '1';
            
            // Remove old page
            currentPageElement.classList.remove('active');
            currentPageElement.style.transform = '';
            currentPageElement.style.opacity = '';
            
            this.currentPage = newPage;
            this.updateNavigation();
            this.isAnimating = false;
            
            // Trigger page-specific animations
            this.triggerPageAnimations(newPage);
            
            // Add entrance sparkles
            this.addEntranceSparkles(newPageElement);
        }, 300);
    }
    
    addPageFlipEffect(element, direction) {
        element.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        element.style.transformStyle = 'preserve-3d';
        element.style.perspective = '1000px';
    }
    
    addEntranceSparkles(pageElement) {
        const content = pageElement.querySelector('.content');
        for (let i = 0; i < 10; i++) {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = ['✨', '⭐', '💫', '🌟'][Math.floor(Math.random() * 4)];
            sparkle.style.cssText = `
                position: absolute;
                font-size: 1.5rem;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: entranceSparkle 1s ease-out forwards;
                pointer-events: none;
                z-index: 10;
            `;
            content.appendChild(sparkle);
            
            setTimeout(() => {
                sparkle.remove();
            }, 1000);
        }
    }
    
    triggerPageAnimations(pageNumber) {
        const pageElement = document.getElementById(`page${pageNumber}`);
        
        // Add entrance animation to content
        const content = pageElement.querySelector('.content');
        content.style.animation = 'none';
        content.offsetHeight; // Trigger reflow
        content.style.animation = 'fadeInUp 1s ease-out';
        
        // Page-specific animations
        switch(pageNumber) {
            case 1:
                this.animateWelcomeHearts();
                break;
            case 2:
                this.animateReadySparkles();
                break;
            case 3:
                this.animateFloatingHearts();
                break;
            case 4:
                this.animateChatBubbles();
                break;
            case 5:
                this.animateGifts();
                break;
            case 6:
                this.animateSparkles();
                break;
            case 7:
                this.animateStorm();
                break;
            case 8:
                this.animatePeaceSymbols();
                break;
            case 9:
                this.animateSunrise();
                break;
            case 10:
                this.animateRings();
                break;
            case 11:
                this.animateFinalHearts();
                break;
        }
    }
    
    animateWelcomeHearts() {
        const hearts = document.querySelectorAll('.welcome-hearts span');
        hearts.forEach((heart, index) => {
            heart.style.animation = 'none';
            heart.offsetHeight;
            heart.style.animation = `welcomeFloat 4s ease-in-out infinite ${index * 1}s`;
        });
    }
    
    animateReadySparkles() {
        const sparkles = document.querySelectorAll('.ready-sparkles span');
        sparkles.forEach((sparkle, index) => {
            sparkle.style.animation = 'none';
            sparkle.offsetHeight;
            sparkle.style.animation = `readySparkle 3s ease-in-out infinite ${index * 0.8}s`;
        });
    }
    
    animateFloatingHearts() {
        const hearts = document.querySelectorAll('.floating-hearts span');
        hearts.forEach((heart, index) => {
            heart.style.animation = 'none';
            heart.offsetHeight;
            heart.style.animation = `float 3s ease-in-out infinite ${index * 0.5}s`;
        });
    }
    
    animateChatBubbles() {
        const bubbles = document.querySelectorAll('.bubble');
        bubbles.forEach((bubble, index) => {
            bubble.style.animation = 'none';
            bubble.offsetHeight;
            bubble.style.animation = `bubbleIn 0.5s ease-out ${index * 0.2}s`;
        });
    }
    
    animateGifts() {
        const gifts = document.querySelectorAll('.gift');
        gifts.forEach((gift, index) => {
            gift.style.animation = 'none';
            gift.offsetHeight;
            gift.style.animation = `bounce 2s ease-in-out infinite ${index * 0.5}s`;
        });
    }
    
    animateSparkles() {
        const sparkles = document.querySelectorAll('.sparkles span');
        sparkles.forEach((sparkle, index) => {
            sparkle.style.animation = 'none';
            sparkle.offsetHeight;
            sparkle.style.animation = `sparkle 2s ease-in-out infinite ${index * 0.5}s`;
        });
    }
    
    animateStorm() {
        const rain = document.querySelectorAll('.rain');
        rain.forEach((drop, index) => {
            drop.style.animation = 'none';
            drop.offsetHeight;
            drop.style.animation = `rain 1s linear infinite ${index * 0.3}s`;
        });
    }
    
    animatePeaceSymbols() {
        const symbols = document.querySelectorAll('.peace-symbols span');
        symbols.forEach((symbol, index) => {
            symbol.style.animation = 'none';
            symbol.offsetHeight;
            symbol.style.animation = `peace 3s ease-in-out infinite ${index * 1}s`;
        });
    }
    
    animateSunrise() {
        const sun = document.querySelector('.sun');
        const rainbow = document.querySelector('.rainbow');
        
        if (sun) {
            sun.style.animation = 'none';
            sun.offsetHeight;
            sun.style.animation = 'sunrise 4s ease-in-out infinite';
        }
        
        if (rainbow) {
            rainbow.style.animation = 'none';
            rainbow.offsetHeight;
            rainbow.style.animation = 'rainbow 4s ease-in-out infinite';
        }
    }
    
    animateRings() {
        const rings = document.querySelectorAll('.ring');
        rings.forEach((ring, index) => {
            ring.style.animation = 'none';
            ring.offsetHeight;
            ring.style.animation = `ringGlow 2s ease-in-out infinite ${index * 1}s`;
        });
    }
    
    animateFinalHearts() {
        const bigHeart = document.querySelector('.big-heart');
        const question = document.querySelector('.question');
        
        if (bigHeart) {
            bigHeart.style.animation = 'none';
            bigHeart.offsetHeight;
            bigHeart.style.animation = 'heartbeat 1s ease-in-out infinite';
        }
        
        if (question) {
            question.style.animation = 'none';
            question.offsetHeight;
            question.style.animation = 'questionPulse 2s ease-in-out infinite';
        }
    }
    
    updateNavigation() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const currentPageSpan = document.getElementById('currentPage');
        
        // Update page indicator
        currentPageSpan.textContent = this.currentPage;
        
        // Update button states
        prevBtn.disabled = this.currentPage === 1;
        nextBtn.disabled = this.currentPage === this.totalPages;
        
        // Add visual feedback
        if (this.currentPage === 1) {
            prevBtn.style.opacity = '0.5';
        } else {
            prevBtn.style.opacity = '1';
        }
        
        if (this.currentPage === this.totalPages) {
            nextBtn.style.opacity = '0.5';
        } else {
            nextBtn.style.opacity = '1';
        }
    }
    
    addKeyboardSupport() {
        document.addEventListener('keydown', (e) => {
            switch(e.key) {
                case 'ArrowRight':
                case ' ':
                    e.preventDefault();
                    if (this.storyStarted) {
                        this.nextPage();
                    } else {
                        this.handleFlowerClick();
                    }
                    break;
                case 'ArrowLeft':
                    e.preventDefault();
                    this.previousPage();
                    break;
                case 'm':
                case 'M':
                    e.preventDefault();
                    this.toggleMusic();
                    break;
            }
        });
    }
    
    addTouchSupport() {
        let startX = 0;
        let endX = 0;
        
        document.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });
        
        document.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            this.handleSwipe();
        });
        
        document.addEventListener('mousedown', (e) => {
            startX = e.clientX;
        });
        
        document.addEventListener('mouseup', (e) => {
            endX = e.clientX;
            this.handleSwipe();
        });
    }
    
    handleSwipe() {
        const swipeThreshold = 50;
        const diff = startX - endX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - next page
                if (this.storyStarted) {
                    this.nextPage();
                } else {
                    this.handleFlowerClick();
                }
            } else {
                // Swipe right - previous page
                this.previousPage();
            }
        }
    }
    
    startBackgroundAnimation() {
        // Create floating background elements
        this.createFloatingElements();
        
        // Add parallax effect
        document.addEventListener('mousemove', (e) => {
            this.handleParallax(e);
        });
    }
    
    createFloatingElements() {
        const container = document.querySelector('.container');
        
        for (let i = 0; i < 20; i++) {
            const element = document.createElement('div');
            element.className = 'floating-bg-element';
            element.innerHTML = ['❤️', '💕', '💖', '✨', '💫', '🌸', '🌺', '🌷'][Math.floor(Math.random() * 8)];
            element.style.cssText = `
                position: absolute;
                font-size: ${Math.random() * 20 + 10}px;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                opacity: ${Math.random() * 0.3 + 0.1};
                animation: float ${Math.random() * 10 + 10}s linear infinite;
                pointer-events: none;
                z-index: -1;
            `;
            container.appendChild(element);
        }
    }
    
    handleParallax(e) {
        const elements = document.querySelectorAll('.floating-bg-element');
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        elements.forEach((element, index) => {
            const speed = (index % 3 + 1) * 0.5;
            const x = (mouseX - 0.5) * speed * 50;
            const y = (mouseY - 0.5) * speed * 50;
            
            element.style.transform = `translate(${x}px, ${y}px)`;
        });
    }
    
    addPageTransitionEffects() {
        // Add hover effects to content
        document.addEventListener('mouseover', (e) => {
            if (e.target.classList.contains('content')) {
                e.target.style.transform = 'scale(1.02)';
                e.target.style.transition = 'transform 0.3s ease';
            }
        });
        
        document.addEventListener('mouseout', (e) => {
            if (e.target.classList.contains('content')) {
                e.target.style.transform = 'scale(1)';
            }
        });
    }
}

// Add some additional CSS for floating background elements and new animations
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0% {
            transform: translateY(100vh) rotate(0deg);
        }
        100% {
            transform: translateY(-100px) rotate(360deg);
        }
    }
    
    @keyframes entranceSparkle {
        0% {
            opacity: 0;
            transform: scale(0) rotate(0deg);
        }
        50% {
            opacity: 1;
            transform: scale(1.2) rotate(180deg);
        }
        100% {
            opacity: 0;
            transform: scale(0) rotate(360deg);
        }
    }
    
    @keyframes flowerParticle {
        0% {
            opacity: 1;
            transform: scale(1) rotate(0deg);
        }
        100% {
            opacity: 0;
            transform: scale(0) rotate(360deg);
        }
    }
    
    @keyframes fadeOut {
        0% {
            opacity: 1;
            transform: scale(1);
        }
        100% {
            opacity: 0;
            transform: scale(0.8);
        }
    }
    
    .floating-bg-element {
        position: absolute;
        pointer-events: none;
        z-index: -1;
    }
    
    /* Add some extra love-themed animations */
    .content:hover .image-placeholder {
        animation: pulse 1s ease-in-out infinite;
    }
    
    .story-text:hover {
        color: #e91e63;
        transition: color 0.3s ease;
    }
    
    /* Add confetti effect for special moments */
    .confetti {
        position: absolute;
        width: 10px;
        height: 10px;
        background: linear-gradient(45deg, #ff6b9d, #c44569, #ff8fab, #fecfef);
        animation: confetti-fall 3s linear infinite;
    }
    
    @keyframes confetti-fall {
        0% {
            transform: translateY(-100vh) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
    
    /* Enhanced page transitions */
    .page {
        transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        transform-style: preserve-3d;
        perspective: 1000px;
    }
    
    /* Love particle effects */
    .love-particle {
        position: absolute;
        width: 4px;
        height: 4px;
        background: #ff6b9d;
        border-radius: 50%;
        animation: loveFloat 4s ease-in-out infinite;
    }
    
    @keyframes loveFloat {
        0%, 100% {
            transform: translateY(0) scale(1);
            opacity: 0.7;
        }
        50% {
            transform: translateY(-20px) scale(1.5);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// Initialize the website when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new LoveStoryWebsite();
    
    // Add some extra love touches
    setTimeout(() => {
        createConfetti();
        createLoveParticles();
    }, 2000);
});

// Confetti function for special effects
function createConfetti() {
    const container = document.querySelector('.container');
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.cssText = `
            left: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 3}s;
            animation-duration: ${Math.random() * 2 + 2}s;
        `;
        container.appendChild(confetti);
        
        // Remove confetti after animation
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

// Love particles function
function createLoveParticles() {
    const container = document.querySelector('.container');
    
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.className = 'love-particle';
        particle.style.cssText = `
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 4}s;
            animation-duration: ${Math.random() * 2 + 3}s;
        `;
        container.appendChild(particle);
    }
} 