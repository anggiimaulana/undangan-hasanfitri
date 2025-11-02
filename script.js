// Initialize AOS
        AOS.init({
            duration: 800,
            once: true,
            offset: 50
        });

        // Elements
        const cover = document.getElementById('cover');
        const openBtn = document.getElementById('openBtn');
        const mainContent = document.getElementById('mainContent');
        const navBar = document.getElementById('navBar');
        const musicControl = document.getElementById('musicControl');
        const musicIcon = document.getElementById('musicIcon');
        const bgMusic = document.getElementById('bgMusic');
        let isPlaying = false;

        // Open Invitation
        openBtn.addEventListener('click', () => {
            cover.classList.add('hidden');
            mainContent.classList.remove('hidden');
            navBar.classList.remove('hidden');
            musicControl.classList.remove('hidden');
            musicControl.classList.add('flex');
            navBar.style.display = 'block';
            
            // Play music
            bgMusic.play().then(() => {
                isPlaying = true;
                musicIcon.classList.remove('fa-play');
                musicIcon.classList.add('fa-pause');
            }).catch(err => {
                console.log('Autoplay prevented:', err);
            });
            
            // Reinitialize AOS
            setTimeout(() => {
                AOS.refresh();
            }, 100);
        });

        // Music Control
        musicControl.addEventListener('click', () => {
            if (isPlaying) {
                bgMusic.pause();
                musicIcon.classList.remove('fa-pause');
                musicIcon.classList.add('fa-play');
                isPlaying = false;
            } else {
                bgMusic.play();
                musicIcon.classList.remove('fa-play');
                musicIcon.classList.add('fa-pause');
                isPlaying = true;
            }
        });

        // Smooth Scroll
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });