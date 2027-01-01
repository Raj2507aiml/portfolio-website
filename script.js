// Footer year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Top scroll progress bar
const progressBar = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
  if (progressBar) {
    progressBar.style.width = `${pct}%`;
  }
});


// Mobile drawer toggle
const menuBtn = document.getElementById('menuBtn');
const drawer = document.getElementById('drawer');
menuBtn?.addEventListener('click', () => {
  drawer?.classList.toggle('open');
});
drawer?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => drawer.classList.remove('open'));
});

// Toolkit accordion
document.querySelectorAll('.acc-trigger').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.acc-item');
    const isActive = item?.classList.contains('active');
    document.querySelectorAll('.acc-item').forEach((el) => {
      el.classList.remove('active');
      const icon = el.querySelector('.acc-icon');
      if (icon) icon.textContent = '+';
    });
    if (!isActive && item) {
      item.classList.add('active');
      const icon = item.querySelector('.acc-icon');
      if (icon) icon.textContent = '−';
    }
  });
});

// Project stack & details toggles
document.querySelectorAll('button.stack-toggle').forEach((btn) => {
  btn.addEventListener('click', () => {
    const drawerEl = btn.closest('.work-copy')?.querySelector('.stack-drawer');
    const isOpen = drawerEl?.classList.toggle('open');
    const span = btn.querySelector('span');
    if (span) span.textContent = isOpen ? '−' : '+';
  });
});

// Intersection reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// Floating AI Assistant
const aiFab = document.getElementById('aiFab');
const aiPanel = document.getElementById('aiPanel');
const aiClose = document.getElementById('aiClose');
const aiMessages = document.getElementById('aiMessages');
const aiForm = document.getElementById('aiForm');
const aiInput = document.getElementById('aiInput');

function toggleAI(open) {
  if (!aiPanel || !aiFab) return;
  aiPanel.classList.toggle('open', open);
  aiFab.style.display = open ? 'none' : 'inline-flex';
}

aiFab?.addEventListener('click', () => toggleAI(true));
aiClose?.addEventListener('click', () => toggleAI(false));

function getAIReply(q) {
  const text = q.toLowerCase();
  if (text.includes('project') || text.includes('work')) {
    return 'Raj built Daily Work Log (HTML/CSS/JS, Node.js, MySQL), Intern_Pro (React, Vite, Firebase, Vercel), and his Portfolio Website.';
  }
  if (text.includes('skill') || text.includes('stack') || text.includes('tech')) {
    return 'Languages: C, C++, Python, JavaScript. Frontend: HTML, CSS, React. Backend & DB: Node.js, Express, MySQL, Firebase. Tools: Git, GitHub, VS Code, Vercel.';
  }
  if (text.includes('edu') || text.includes('college') || text.includes('niet')) {
    return 'Raj is a 3rd-year B.Tech CSE (AI & ML) student at NIET Noida (Expected 2028), with 73% in 12th (2023) and 80.8% in 10th (2021).';
  }
  if (text.includes('achieve') || text.includes('leetcode') || text.includes('codetantra')) {
    return 'Raj has solved 100+ coding problems on CodeTantra and practices Data Structures & Algorithms on LeetCode.';
  }
  if (text.includes('contact') || text.includes('email') || text.includes('phone') || text.includes('hire')) {
    return 'You can reach Raj at rajcseaiml1234@gmail.com, +91 7786898038, or via GitHub (Raj2507aiml) and LinkedIn (raj-gupta).';
  }
  return 'I can help with Raj’s projects, tech stack, education, achievements, or contact details. Try one of the quick buttons below!';
}

function sendAIQuery(query) {
  if (!aiMessages || !query.trim()) return;
  const userMsg = document.createElement('div');
  userMsg.className = 'ai-msg user';
  userMsg.textContent = query;
  aiMessages.appendChild(userMsg);

  const botMsg = document.createElement('div');
  botMsg.className = 'ai-msg bot';
  botMsg.textContent = getAIReply(query);
  aiMessages.appendChild(botMsg);
  aiMessages.scrollTop = aiMessages.scrollHeight;
}

aiForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!aiInput) return;
  sendAIQuery(aiInput.value);
  aiInput.value = '';
});

document.querySelectorAll('#aiChips button').forEach((btn) => {
  btn.addEventListener('click', () => {
    const q = btn.getAttribute('data-q');
    if (q) sendAIQuery(q);
  });
});
