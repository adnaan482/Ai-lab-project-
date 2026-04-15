// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ===== PARTICLES =====
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const count = 25;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.width = (Math.random() * 3 + 1) + 'px';
    p.style.height = p.style.width;
    p.style.animationDuration = (Math.random() * 15 + 10) + 's';
    p.style.animationDelay = (Math.random() * 15) + 's';
    p.style.opacity = Math.random() * 0.5;
    container.appendChild(p);
  }
}
createParticles();

// ===== INTERSECTION OBSERVER (FADE-IN ANIMATION) =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.feature-card, .step-item, .subject-card, .testimonial-card').forEach((el, i) => {
  el.classList.add('fade-in');
  // Bug fix: don't apply delay to the very first card (i===0), it may already be in viewport
  // and observer fires immediately, but delay=0 still needs one tick to apply 'visible'
  el.style.transitionDelay = i === 0 ? '0ms' : (i % 3) * 80 + 'ms';
  observer.observe(el);
});

// ===== DEMO CHAT RESPONSES =====
const responses = {
  "what is the pythagorean theorem?": {
    question: "What is the Pythagorean theorem?",
    steps: [
      { icon: "🔍", label: "Understand the Problem", text: "You want to know the rule that connects the sides of a right triangle." },
      { icon: "🧠", label: "Concept Explanation", text: "The <strong>Pythagorean Theorem</strong> is a rule for <em>right triangles</em> (triangles with one 90° corner). It tells us how the three sides relate to each other." },
      { icon: "✏️", label: "Step-by-Step Solution", text: "The two shorter sides are called <strong>a</strong> and <strong>b</strong>. The longest side (opposite the right angle) is called the <strong>hypotenuse (c)</strong>.<br><br>The formula is: <span class='formula-inline'>a² + b² = c²</span><br><br>Example: If a = 3, b = 4 → c² = 9 + 16 = 25 → c = 5 ✅" },
      { icon: "📌", label: "Final Answer", text: "<strong>a² + b² = c²</strong> — The square of the hypotenuse equals the sum of squares of the other two sides." },
      { icon: "💡", label: "Quick Tip", text: "Remember the magic triple: <strong>3-4-5</strong>! It always works as a right triangle. Double it → 6-8-10 ✨" },
      { icon: "🧪", label: "Practice Question", text: "If a = 5 and b = 12, what is c? Try it yourself! 😊" }
    ]
  },
  "explain newton's laws of motion": {
    question: "Explain Newton's laws of motion",
    steps: [
      { icon: "🔍", label: "Understand the Problem", text: "You want to understand the 3 fundamental laws that explain how objects move." },
      { icon: "🧠", label: "Concept Explanation", text: "Sir Isaac Newton described <strong>3 laws</strong> that govern all motion in our universe. These are the foundation of classical mechanics." },
      { icon: "✏️", label: "Step-by-Step Solution", text: "<strong>Law 1 (Inertia):</strong> An object stays at rest or moving unless a force acts on it.<br><br><strong>Law 2 (F = ma):</strong> Force = Mass × Acceleration. More force = more acceleration! <span class='formula-inline'>F = ma</span><br><br><strong>Law 3 (Action-Reaction):</strong> For every action, there's an equal and opposite reaction." },
      { icon: "📌", label: "Final Answer", text: "<strong>1.</strong> Inertia | <strong>2.</strong> F = ma | <strong>3.</strong> Action = Reaction" },
      { icon: "💡", label: "Quick Tip", text: "Think of Law 3 like clapping — both hands feel the impact equally! 👏" },
      { icon: "🧪", label: "Practice Question", text: "A 10 kg ball has a force of 50 N applied. What is the acceleration? Use F = ma!" }
    ]
  },
  "what is photosynthesis?": {
    question: "What is photosynthesis?",
    steps: [
      { icon: "🔍", label: "Understand the Problem", text: "You want to know how plants make their own food using sunlight." },
      { icon: "🧠", label: "Concept Explanation", text: "<strong>Photosynthesis</strong> is the process plants use to convert sunlight, water, and CO₂ into glucose (food) and oxygen. It happens in the <strong>chloroplasts</strong> (the green parts of leaves)." },
      { icon: "✏️", label: "Step-by-Step Solution", text: "The plant absorbs sunlight using <strong>chlorophyll</strong> (the green pigment).<br><br>It takes in <strong>CO₂</strong> from air and <strong>water</strong> from roots.<br><br>The equation: <span class='formula-inline'>6CO₂ + 6H₂O + Light → C₆H₁₂O₆ + 6O₂</span>" },
      { icon: "📌", label: "Final Answer", text: "Plants use <strong>sunlight + CO₂ + water</strong> to produce <strong>glucose + oxygen</strong>." },
      { icon: "💡", label: "Quick Tip", text: "Photo = light, Synthesis = making. Photosynthesis = 'Making things with light' ☀️🌿" },
      { icon: "🧪", label: "Practice Question", text: "What would happen to a plant if you covered its leaves and blocked sunlight? Explain why." }
    ]
  },
  "how do loops work in programming?": {
    question: "How do loops work in programming?",
    steps: [
      { icon: "🔍", label: "Understand the Problem", text: "You want to understand how computers repeat actions without writing the same code over and over." },
      { icon: "🧠", label: "Concept Explanation", text: "A <strong>loop</strong> is a programming tool that repeats a block of code multiple times. Instead of writing 'print hello' 100 times, you write it once inside a loop!" },
      { icon: "✏️", label: "Step-by-Step Solution", text: "<strong>For Loop</strong> — repeat a specific number of times:<br><span class='formula-inline'>for i in range(5): print(i)</span><br><br><strong>While Loop</strong> — repeat while a condition is true:<br><span class='formula-inline'>while x > 0: x = x - 1</span>" },
      { icon: "📌", label: "Final Answer", text: "Loops let you <strong>repeat code</strong>. Use <code>for</code> when you know how many times, <code>while</code> when you don't." },
      { icon: "💡", label: "Quick Tip", text: "Think of a loop like a washing machine cycle — it keeps spinning until the clothes are clean! 🌀" },
      { icon: "🧪", label: "Practice Question", text: "Write a for loop that prints numbers 1 to 10. What happens if you forget the loop?" }
    ]
  },
  "what is compound interest?": {
    question: "What is compound interest?",
    steps: [
      { icon: "🔍", label: "Understand the Problem", text: "You want to know how money grows when interest is added on top of interest." },
      { icon: "🧠", label: "Concept Explanation", text: "<strong>Compound Interest</strong> means you earn interest not just on your original money, but also on the interest you've already earned. It's like a snowball rolling downhill — it keeps getting bigger!" },
      { icon: "✏️", label: "Step-by-Step Solution", text: "Formula: <span class='formula-inline'>A = P(1 + r/n)^(nt)</span><br><br>P = Principal, r = rate, n = times per year, t = years<br><br>Example: $1000 at 10% for 3 years → $1331" },
      { icon: "📌", label: "Final Answer", text: "Compound interest: <strong>A = P(1 + r/n)^(nt)</strong> — money grows exponentially!" },
      { icon: "💡", label: "Quick Tip", text: "The 'Rule of 72': divide 72 by the interest rate to find how many years to double your money! 💰" },
      { icon: "🧪", label: "Practice Question", text: "If you invest $500 at 8% compound interest for 5 years, what's the total amount?" }
    ]
  },
  "explain the water cycle": {
    question: "Explain the water cycle",
    steps: [
      { icon: "🔍", label: "Understand the Problem", text: "You want to understand how water moves continuously through our environment." },
      { icon: "🧠", label: "Concept Explanation", text: "The <strong>Water Cycle</strong> (Hydrological Cycle) is nature's way of recycling water. Water evaporates, rises, forms clouds, falls as rain, and the cycle repeats — endlessly!" },
      { icon: "✏️", label: "Step-by-Step Solution", text: "<strong>1. Evaporation</strong> — Sun heats water in oceans/rivers → turns to vapor 🌊<br><strong>2. Condensation</strong> — Vapor rises, cools, forms clouds ☁️<br><strong>3. Precipitation</strong> — Water falls as rain/snow 🌧️<br><strong>4. Collection</strong> — Water collects in rivers/oceans → cycle repeats 🔄" },
      { icon: "📌", label: "Final Answer", text: "<strong>Evaporation → Condensation → Precipitation → Collection → Repeat</strong>" },
      { icon: "💡", label: "Quick Tip", text: "Remember: <strong>ECPC</strong> — Every Cloud Produces Cycles! 🌍" },
      { icon: "🧪", label: "Practice Question", text: "What would happen if evaporation stopped? How would it affect the water cycle?" }
    ]
  }
};

function buildResponse(data) {
  return `
    <div class="ai-response">
      ${data.steps.map(s => `
        <div class="step-body">
          <div class="step-header">${s.icon} ${s.label}</div>
          <div>${s.text}</div>
        </div>
      `).join('')}
    </div>
  `;
}

function getFallbackResponse(question) {
  return `
    <div class="ai-response">
      <div class="step-body">
        <div class="step-header">🔍 Understand the Problem</div>
        <div>Great question! You asked: <strong>"${question}"</strong></div>
      </div>
      <div class="step-body">
        <div class="step-header">🧠 Concept Explanation</div>
        <div>This is a wonderful topic to explore! As your AI tutor, I'm here to help you understand it deeply, not just give you a surface-level answer.</div>
      </div>
      <div class="step-body">
        <div class="step-header">✏️ Step-by-Step Solution</div>
        <div>In a full session, I would break this down step by step, covering:<br>• The core concept and background<br>• Key definitions and formulas<br>• Clear worked examples<br>• Common mistakes to avoid</div>
      </div>
      <div class="step-body">
        <div class="step-header">💡 Quick Tip</div>
        <div>The best way to learn is to <strong>ask follow-up questions</strong>. Try the sample questions in the sidebar to see a full explanation! 😊</div>
      </div>
      <div class="step-body">
        <div class="step-header">🧪 Practice Question</div>
        <div>Based on your question, what related topic would you like to explore next?</div>
      </div>
    </div>
  `;
}

function addMessage(container, html, isUser) {
  const div = document.createElement('div');
  div.className = `demo-msg ${isUser ? 'user-msg' : ''}`;
  div.innerHTML = html;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

// Bug fix: guard flag prevents multiple simultaneous requests (spam)
let isWaiting = false;

function sendMessage(question) {
  const messages = document.getElementById('demoMessages');
  const input = document.getElementById('demoInput');

  // Bug fix: trim check & spam guard
  if (!question.trim() || isWaiting) return;
  isWaiting = true;

  // User message
  addMessage(messages, `<div class="user-bubble">${question}</div>`, true);

  // Bug fix: clear input AFTER capturing the value (already captured via param)
  input.value = '';

  // Typing indicator
  const typingId = 'typing-' + Date.now();
  const typingDiv = document.createElement('div');
  typingDiv.className = 'demo-msg';
  typingDiv.id = typingId;
  typingDiv.innerHTML = `<div class="ai-bubble"><span class="dot" style="display:inline-block;width:7px;height:7px;background:var(--primary);border-radius:50%;animation:typing-dot 1.4s ease-in-out infinite;margin:0 2px;"></span><span class="dot" style="display:inline-block;width:7px;height:7px;background:var(--primary);border-radius:50%;animation:typing-dot 1.4s ease-in-out 0.2s infinite;margin:0 2px;"></span><span class="dot" style="display:inline-block;width:7px;height:7px;background:var(--primary);border-radius:50%;animation:typing-dot 1.4s ease-in-out 0.4s infinite;margin:0 2px;"></span></div>`;
  messages.appendChild(typingDiv);
  messages.scrollTop = messages.scrollHeight;

  // Bug fix: safer key matching — check exact first, then partial (avoids short keys eating long queries)
  const key = question.toLowerCase().trim();
  const keys = Object.keys(responses);
  const matched = keys.find(k => k === key)
    || keys.find(k => key.includes(k))
    || keys.find(k => k.includes(key));

  setTimeout(() => {
    const typing = document.getElementById(typingId);
    if (typing) typing.remove();

    const responseHTML = matched
      ? buildResponse(responses[matched])
      : getFallbackResponse(question);

    addMessage(messages, responseHTML, false);
    isWaiting = false; // Bug fix: release lock after response is shown
  }, 1200 + Math.random() * 800);
}

// Demo send button
document.getElementById('demoSend').addEventListener('click', () => {
  const val = document.getElementById('demoInput').value;
  sendMessage(val);
});

document.getElementById('demoInput').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    // Bug fix: capture value BEFORE sendMessage clears the input
    const val = document.getElementById('demoInput').value;
    sendMessage(val);
  }
});

// Sample question buttons
document.querySelectorAll('.sample-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const q = btn.getAttribute('data-q');
    document.getElementById('demoInput').value = q;
    sendMessage(q);
    document.getElementById('demo').scrollIntoView({ behavior: 'smooth' });
  });
});

// ===== SMOOTH ACTIVE NAV =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 100) current = sec.getAttribute('id');
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? 'var(--primary-light)' : '';
  });
}, { passive: true });
