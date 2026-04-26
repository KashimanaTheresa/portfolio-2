// =============================================
// SMOOTH SCROLL BEHAVIOR & ANIMATIONS
// =============================================

// Intersection Observer for fade-in animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Apply observer to sections on load
window.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('.section');
  sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(section);
  });
});

// =============================================
// NAVBAR EFFECTS
// =============================================

const navbar = document.querySelector('.navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;

  // Add shadow on scroll
  if (currentScroll > 10) {
    navbar.style.boxShadow = '0 4px 12px rgba(0, 217, 255, 0.1)';
  } else {
    navbar.style.boxShadow = 'none';
  }

  // Hide/show navbar on scroll
  if (currentScroll > lastScrollTop && currentScroll > 80) {
    navbar.style.transform = 'translateY(-100%)';
  } else {
    navbar.style.transform = 'translateY(0)';
  }

  lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
}, false);

// =============================================
// SMOOTH LINK NAVIGATION
// =============================================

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

// =============================================
// ACTIVE LINK HIGHLIGHTING
// =============================================

const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section, .hero');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').slice(1) === current) {
      link.style.color = 'var(--accent-cyan)';
    } else {
      link.style.color = 'var(--text-secondary)';
    }
  });
});

// =============================================
// PARALLAX EFFECT (Optional Enhancement)
// =============================================

const heroVisual = document.querySelector('.hero-visual');
if (heroVisual) {
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector('.hero');
    const heroOffset = heroSection.offsetTop;
    const distance = scrolled - heroOffset;

    if (distance < window.innerHeight) {
      heroVisual.style.transform = `translateY(${distance * 0.3}px)`;
    }
  });
}

// =============================================
// CARD HOVER EFFECTS
// =============================================

const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
  card.addEventListener('mouseenter', function() {
    projectCards.forEach(c => c.style.opacity = c === this ? '1' : '0.7');
  });

  card.addEventListener('mouseleave', function() {
    projectCards.forEach(c => c.style.opacity = '1');
  });
});

// =============================================
// EXPERIENCE ITEMS ANIMATION
// =============================================

const experienceItems = document.querySelectorAll('.experience-item');
experienceItems.forEach((item, index) => {
  item.style.opacity = '0';
  item.style.animation = `slideInLeft 0.6s ease-out ${index * 0.2}s forwards`;
});

// Add keyframe animation
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInLeft {
    from {
      opacity: 0;
      transform: translateX(-30px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
`;
document.head.appendChild(style);

// =============================================
// CONTACT FORM EMAIL LINK
// =============================================

const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
emailLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    // Email links will open the user's default email client
    // No need to prevent default behavior
  });
});

// =============================================
// CODE WINDOW SYNTAX HIGHLIGHTING (Bonus)
// =============================================

// Add simple syntax highlighting colors
const codeElement = document.querySelector('.code-window code');
if (codeElement) {
  const text = codeElement.textContent;
  // This is a simple example - in production you'd use a library like Prism.js
  
  const highlighted = text
    .replace(/(const|let|var|function|return|if|else)\b/g, '<span style="color: var(--accent-pink);">$1</span>')
    .replace(/(['"][^'"]*['"])/g, '<span style="color: var(--accent-green);">$1</span>')
    .replace(/(\d+)/g, '<span style="color: var(--accent-blue);">$1</span>');
  
  // Only apply if changes were made
  if (highlighted !== text) {
    codeElement.innerHTML = highlighted;
  }
}

// =============================================
// PAGE LOAD ANIMATIONS
// =============================================

window.addEventListener('load', () => {
  document.body.style.animation = 'pageLoad 0.5s ease-out';
});

// Add keyframe for page load
const pageLoadStyle = document.createElement('style');
pageLoadStyle.textContent = `
  @keyframes pageLoad {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`;
document.head.appendChild(pageLoadStyle);

// =============================================
// SCROLL TO TOP BUTTON (Optional)
// =============================================

const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '↑';
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.style.cssText = `
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, var(--accent-cyan), var(--accent-blue));
  color: var(--bg-primary);
  border: none;
  border-radius: 50%;
  font-size: 1.5rem;
  cursor: pointer;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
  z-index: 100;
  font-weight: bold;
  box-shadow: 0 4px 12px rgba(0, 217, 255, 0.3);
`;

document.body.appendChild(scrollToTopBtn);

window.addEventListener('scroll', () => {
  if (window.pageYOffset > 300) {
    scrollToTopBtn.style.opacity = '1';
    scrollToTopBtn.style.visibility = 'visible';
  } else {
    scrollToTopBtn.style.opacity = '0';
    scrollToTopBtn.style.visibility = 'hidden';
  }
});

scrollToTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

scrollToTopBtn.addEventListener('mouseover', () => {
  scrollToTopBtn.style.transform = 'scale(1.1)';
});

scrollToTopBtn.addEventListener('mouseout', () => {
  scrollToTopBtn.style.transform = 'scale(1)';
});

// =============================================
// CONSOLE MESSAGE
// =============================================

console.log(
  '%cWelcome to Theresa\'s Portfolio! 👋',
  'font-size: 16px; font-weight: bold; color: #00d9ff;'
);
console.log(
  '%cFull-Stack Developer | Frontend Craftsman | AI Enthusiast',
  'font-size: 12px; color: #a8b0c9;'
);
