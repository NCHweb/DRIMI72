document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-scroll]').forEach((button) => {
    button.addEventListener('click', () => {
      const target = document.getElementById(button.dataset.scroll);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

  const chatBody = document.getElementById('chatBody');
  const messages = [
    { type: 'user', text: "J'ai un nid sous la toiture, je pense que ce sont des guêpes." },
    { type: 'bot', text: "Merci. Le nid est-il accessible depuis l'extérieur ? Dans quelle commune êtes-vous ?" },
    { type: 'user', text: "Je suis près du Mans, à environ 4 mètres de hauteur." },
    { type: 'bot', text: "Parfait, laissez vos coordonnées. Hervé vous rappelle pour préparer l'intervention." }
  ];

  messages.forEach((message, index) => {
    window.setTimeout(() => {
      if (!chatBody) return;
      const bubble = document.createElement('p');
      bubble.className = `bubble ${message.type}`;
      bubble.textContent = message.text;
      chatBody.appendChild(bubble);
    }, 900 + index * 1200);
  });
});
