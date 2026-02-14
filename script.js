document.addEventListener('DOMContentLoaded', () => {
    // --- Audio Control ---
    const bgMusic = document.getElementById('bg-music');
    const audioControl = document.getElementById('audio-control');
    const audioIcon = document.getElementById('audio-icon');

    // Attempt to autoplay (muted initially due to browser policies)
    bgMusic.volume = 0.5;

    audioControl.addEventListener('click', () => {
        if (bgMusic.paused) {
            bgMusic.play();
            audioIcon.classList.remove('fa-volume-mute');
            audioIcon.classList.add('fa-volume-up');
        } else {
            bgMusic.pause();
            audioIcon.classList.remove('fa-volume-up');
            audioIcon.classList.add('fa-volume-mute');
        }
    });

    // --- Boot Sequence ---
    const bootScreen = document.getElementById('boot-screen');
    const terminalText = document.getElementById('terminal-text');
    const mainContent = document.getElementById('main-content');

    const bootLines = [
        "Initializing ValentineOS v2.0...",
        "Loading Kernel modules... [OK]",
        "Mounting /dev/memories... [OK]",
        "Checking Happiness Levels... MAX",
        "Calibrating Love Sensors... 100%",
        "Connecting to Heart Server... Connected",
        "Executing GrandFinale.exe..."
    ];

    let lineIndex = 0;

    function typeBootLine() {
        if (lineIndex < bootLines.length) {
            const line = document.createElement('div');
            line.textContent = bootLines[lineIndex];
            terminalText.appendChild(line);
            lineIndex++;
            setTimeout(typeBootLine, 800); // Delay between lines
        } else {
            setTimeout(() => {
                bootScreen.style.opacity = '0';
                setTimeout(() => {
                    bootScreen.style.display = 'none';

                    // Smooth fade in for main content
                    mainContent.classList.remove('hidden');
                    // Force reflow/next frame
                    requestAnimationFrame(() => {
                        mainContent.classList.add('visible');
                    });
                }, 1000);
            }, 1000); // Wait a bit after last line
        }
    }

    // Start boot sequence
    setTimeout(typeBootLine, 500);

    // --- Timeline Interaction ---
    const timelineItems = document.querySelectorAll('.timeline-item');
    const timelineMessage = document.getElementById('timeline-message');

    timelineItems.forEach(item => {
        item.addEventListener('click', () => {
            const msg = item.getAttribute('data-msg');
            const day = item.getAttribute('data-day');

            // Highlight active
            timelineItems.forEach(i => i.style.borderColor = 'var(--glass-border)');
            item.style.borderColor = 'var(--primary-color)';

            // Show message with simple animation
            timelineMessage.style.opacity = '0';
            setTimeout(() => {
                timelineMessage.innerHTML = `<strong>${day}:</strong> ${msg}`;
                timelineMessage.style.opacity = '1';
                timelineMessage.classList.add('visible');
            }, 300);
        });
    });

    // --- Love Letter Typewriter ---
    const letterSection = document.getElementById('letter');
    const typewriterElement = document.getElementById('typewriter-letter');
    const letterText = `
My Dearest Manvi,

From the moment we started this journey, every day has been a new level unlocked.
You are my Player 1, my favorite line of code, and my forever duo.
Thank you for being the most beautiful glitch in my matrix.

This isn't just a finale; it's the beginning of our sequel.
I promise to debug your bad days and upgrade your happy ones.

Love always,
Darsh
    `;

    let letterIndex = 0;
    let isTyping = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !isTyping) {
                isTyping = true;
                typeLetter();
                observer.unobserve(letterSection); // Stop observing once triggered
            }
        });
    }, { threshold: 0.3 }); // Trigger slightly earlier

    observer.observe(letterSection);

    function typeLetter() {
        if (letterIndex < letterText.length) {
            typewriterElement.textContent += letterText.charAt(letterIndex);
            letterIndex++;
            setTimeout(typeLetter, 50); // Typing speed
        }
    }

    // --- Grand Finale ---
    const finalBtn = document.getElementById('final-btn');
    const endingScreen = document.getElementById('ending-screen');
    const closeEndingBtn = document.getElementById('close-ending');
    const questionContainer = document.getElementById('valentine-question');
    const successContainer = document.getElementById('valentine-success');
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');

    finalBtn.addEventListener('click', () => {
        // Reset state
        questionContainer.classList.remove('hidden');
        successContainer.classList.add('hidden'); // Ensure success is hidden initially

        createParticles();
        setTimeout(() => {
            endingScreen.classList.remove('hidden');
            endingScreen.style.display = 'flex';
        }, 1500); // Delay for particles to explode
    });

    closeEndingBtn.addEventListener('click', () => {
        endingScreen.classList.add('hidden');
        setTimeout(() => {
            endingScreen.style.display = 'none';
        }, 500);
    });

    // Moving "No" button
    noBtn.addEventListener('mouseover', () => {
        const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
        const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

        noBtn.style.position = 'fixed';
        noBtn.style.left = `${x}px`;
        noBtn.style.top = `${y}px`;
    });

    // "Yes" button
    yesBtn.addEventListener('click', () => {
        questionContainer.classList.add('hidden');
        successContainer.classList.remove('hidden');
        createParticles(); // More particles!
    });

    function createParticles() {
        const particleCount = 100;
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');

            // Random styling
            const size = Math.random() * 10 + 5 + 'px';
            particle.style.width = size;
            particle.style.height = size;
            particle.style.background = Math.random() > 0.5 ? 'var(--primary-color)' : 'var(--secondary-color)';
            particle.style.position = 'fixed';
            particle.style.top = '50%';
            particle.style.left = '50%';
            particle.style.borderRadius = '50%';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '9999';

            document.body.appendChild(particle);

            // Animation
            const x = (Math.random() - 0.5) * window.innerWidth;
            const y = (Math.random() - 0.5) * window.innerHeight;

            particle.animate([
                { transform: 'translate(0, 0)', opacity: 1 },
                { transform: `translate(${x}px, ${y}px)`, opacity: 0 }
            ], {
                duration: 1500 + Math.random() * 1000,
                easing: 'cubic-bezier(0, .9, .57, 1)',
                fill: 'forwards'
            });

            // Cleanup
            setTimeout(() => {
                particle.remove();
            }, 2500);
        }
    }
});
