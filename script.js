document.addEventListener('DOMContentLoaded', function() {
    const getAppBtn = document.querySelector('.get-app-btn');
    const downloadBtn = document.querySelector('.download-btn');
    
    // Button click effect with ripple animation for Get App button
    getAppBtn.addEventListener('click', function(e) {
        // Add click animation
        this.style.transform = 'translateY(0) scale(0.95)';
        
        setTimeout(() => {
            this.style.transform = 'translateY(-2px) scale(1)';
        }, 150);
        
        // Create ripple effect
        const rect = this.getBoundingClientRect();
        const ripple = document.createElement('span');
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            left: ${x}px;
            top: ${y}px;
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
        
        console.log('Get App clicked!');
        // Add your app store redirect logic here
        // window.open('https://your-app-store-link', '_blank');
    });
    
    // Download button functionality
    downloadBtn.addEventListener('click', function(e) {
        this.style.transform = 'translateY(0) scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'translateY(-2px) scale(1)';
        }, 150);
        console.log('Download clicked!');
        // Add download logic here
    });
    
    // Add hover effects for Get App button
    getAppBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
    });
    
    getAppBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
    
    // Add hover effects for Download button
    downloadBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
    });
    
    downloadBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
    
    // Process step hover effects
    const processSteps = document.querySelectorAll('.process-step');
    processSteps.forEach(step => {
        step.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.background = 'rgba(139, 92, 246, 0.1)';
        });

        step.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.background = 'rgba(255, 255, 255, 0.02)';
        });
    });
    
    // Keyboard accessibility
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            if (document.activeElement === getAppBtn) {
                e.preventDefault();
                getAppBtn.click();
            } else if (document.activeElement === downloadBtn) {
                e.preventDefault();
                downloadBtn.click();
            }
        }
    });
    
    // Add loading animation to the page
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });
    
    // Add entrance animation to elements
    const phoneContainer = document.querySelector('.phone-container');
    const contentSection = document.querySelector('.content-section');
    
    // Set initial state for animations
    phoneContainer.style.opacity = '0';
    phoneContainer.style.transform = 'translateX(-50px) scale(0.8)';
    contentSection.style.opacity = '0';
    contentSection.style.transform = 'translateX(50px)';
    
    // Animate elements on load
    setTimeout(() => {
        phoneContainer.style.transition = 'all 0.8s ease';
        phoneContainer.style.opacity = '1';
        phoneContainer.style.transform = 'translateX(0) scale(1)';
        
        contentSection.style.transition = 'all 0.8s ease 0.3s';
        contentSection.style.opacity = '1';
        contentSection.style.transform = 'translateX(0)';
    }, 200);

    // Scroll animations for process sections
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe elements for animations
    const animatedElements = document.querySelectorAll('.fade-in');
    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // Add stagger effect to process steps
    const processStepsAll = document.querySelectorAll('.process-step');
    processStepsAll.forEach((step, index) => {
        step.style.animationDelay = `${index * 0.1}s`;
    });

    // Initial animation for process sections
    setTimeout(() => {
        document.querySelectorAll('.fade-in').forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('visible');
            }, index * 200);
        });
    }, 1000);
});