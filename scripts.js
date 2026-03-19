/* global document, IntersectionObserver */

const siteConfig = {
  brandName: 'Koriipop',
  city: 'Mindelo, São Vicente',
  phone: '+238 954 70 70',
  whatsapp: '2389547070',
  eyebrow: 'Takeaway coreano em Mindelo',
  headline: 'O irresistível sabor coreano autêntico, agora em Cabo Verde.',
  subheadline:
    'A Koriipop leva uma experiência coreana única para Mindelo, com atendimento por encomenda e foco em sabor marcante.',
  heroOffer: 'Atendimento de takeaway às sextas, sábados e domingos.',
  primaryCta: 'Ligar para encomendar',
  secondaryCta: 'Pedir no WhatsApp',
  finalTitle: 'Peça agora e receba o sabor coreano da Koriipop.',
  finalText:
    'Fale connosco por chamada ou WhatsApp e confirme a sua encomenda de forma simples.',
  finalCta: 'Ligar para pedir agora',
  pills: ['Sabor coreano autêntico', 'Takeaway em Mindelo', 'Atendimento rápido', 'Sexta a domingo'],
  quickPoints: [
    'Sabor coreano autêntico no mercado local',
    'Pedido rápido por chamada ou WhatsApp',
    'Operação focada em takeaway',
    'Atendimento nos dias de maior procura',
  ],
  dishes: [
    {
      name: 'Korean Fried Chicken',
      description: 'Frango crocante com molho coreano intenso e equilibrado.',
      price: '2.900$00',
      image: 'assets/koriipop/Korean Fried Chicken.webp',
    },
    {
      name: 'Bibimbap Especial',
      description: 'Arroz, vegetais, proteína e molho gochujang em harmonia.',
      price: '3.200$00',
      image: 'assets/koriipop/Bibimbap Especial.webp',
    },
    {
      name: 'Tteokbokki Picante',
      description: 'Bolinhos de arroz no molho clássico coreano, quente e marcante.',
      price: '2.400$00',
      image: 'assets/koriipop/Tteokbokki Picante.webp',
    },
    {
      name: 'Combo Koriipop',
      description: 'Seleção para partilhar e experimentar os sabores da casa.',
      price: '4.700$00',
      image: 'assets/koriipop/Combo Koriipop.webp',
    },
    {
      name: 'Kimbap da Casa',
      description: 'Rolos frescos e saborosos, perfeitos para takeaway.',
      price: '1.900$00',
      image: 'assets/koriipop/Kimbap da Casa.webp',
    },
    {
      name: 'Sobremesa Coreana',
      description: 'Toque doce para fechar a experiência com autenticidade.',
      price: '1.500$00',
      image: 'assets/koriipop/Sobremesa Coreana.webp',
    },
  ],
  benefits: [
    {
      title: 'Autenticidade real',
      text: 'Sabor coreano original para quem procura algo diferente em Mindelo.',
    },
    {
      title: 'Pedido sem complicação',
      text: 'Contacto direto por chamada e WhatsApp para encomendar rápido.',
    },
    {
      title: 'Dias estratégicos',
      text: 'Operação concentrada de sexta a domingo, com maior procura.',
    },
    {
      title: 'Marca com personalidade',
      text: 'Visual forte em vermelho, preto e branco, alinhado à identidade da Koriipop.',
    },
  ],
  testimonials: [
    {
      quote:
        'Finalmente encontramos sabor coreano autêntico em Mindelo. Muito bom!',
      author: 'Cliente Koriipop',
    },
    {
      quote:
        'Atendimento rápido e comida impecável. Recomendo para o fim de semana.',
      author: 'Cliente local',
    },
    {
      quote:
        'A proposta é diferente de tudo que já provei em Cabo Verde.',
      author: 'Cliente recorrente',
    },
  ],
  faq: [
    {
      q: 'Quais dias a Koriipop atende?',
      a: 'Atendemos às sextas, sábados e domingos.',
    },
    {
      q: 'Como posso fazer a encomenda?',
      a: 'Pode encomendar por chamada ou WhatsApp no número oficial da Koriipop.',
    },
    {
      q: 'A Koriipop faz takeaway em Mindelo?',
      a: 'Sim. A operação está focada em takeaway em Mindelo, São Vicente.',
    },
  ],
  theme: {
    primary: '#ff3b3b',
    primary2: '#c81717',
    accent: '#d8b08c',
  },
};

function setTheme(theme) {
  const root = document.documentElement;
  root.style.setProperty('--primary', theme.primary);
  root.style.setProperty('--primary-2', theme.primary2);
  root.style.setProperty('--accent', theme.accent);
}

function setTextTokens() {
  const tokens = document.querySelectorAll('[data-text]');
  tokens.forEach((node) => {
    const key = node.getAttribute('data-text');
    if (Object.prototype.hasOwnProperty.call(siteConfig, key)) {
      node.textContent = siteConfig[key];
    }
  });
}

function sanitizePhone(phone) {
  return phone.replace(/[^\d+]/g, '');
}

function setupLinks() {
  const tel = `tel:${sanitizePhone(siteConfig.phone)}`;
  const waMessage = encodeURIComponent(
    `Olá! Quero fazer uma encomenda na ${siteConfig.brandName}. Podem enviar o menu de hoje?`
  );
  const wa = `https://wa.me/${siteConfig.whatsapp}?text=${waMessage}`;

  document.querySelectorAll('.call-link').forEach((a) => {
    a.setAttribute('href', tel);
  });

  document.querySelectorAll('.wa-link').forEach((a) => {
    a.setAttribute('href', wa);
    a.setAttribute('target', '_blank');
    a.setAttribute('rel', 'noopener noreferrer');
  });

  const line = document.getElementById('contact-line');
  if (line) {
    line.textContent = `${siteConfig.brandName} | ${siteConfig.phone}`;
  }
}

function renderPills() {
  const root = document.getElementById('hero-pills');
  const quick = document.getElementById('quick-points');
  if (!root || !quick) return;

  root.innerHTML = siteConfig.pills.map((item) => `<span class="pill">${item}</span>`).join('');
  quick.innerHTML = siteConfig.quickPoints.map((item) => `<li>${item}</li>`).join('');
}

function renderMenu() {
  const root = document.getElementById('menu-list');
  if (!root) return;
  root.innerHTML = siteConfig.dishes
    .map(
      (dish) => `
      <article>
        <img class="dish-image" src="${dish.image}" alt="${dish.name}" loading="lazy" />
        <h3>${dish.name}</h3>
        <p class="muted">${dish.description}</p>
        <span class="price">${dish.price}</span>
      </article>
    `
    )
    .join('');
}

function renderBenefits() {
  const root = document.getElementById('benefits-list');
  if (!root) return;
  root.innerHTML = siteConfig.benefits
    .map(
      (item) => `
      <article>
        <h3>${item.title}</h3>
        <p class="muted">${item.text}</p>
      </article>
    `
    )
    .join('');
}

function renderTestimonials() {
  const root = document.getElementById('testimonials-list');
  if (!root) return;
  root.innerHTML = siteConfig.testimonials
    .map(
      (item) => `
      <article>
        <p class="quote">"${item.quote}"</p>
        <p class="author">${item.author}</p>
      </article>
    `
    )
    .join('');
}

function renderFaq() {
  const root = document.getElementById('faq-list');
  if (!root) return;
  root.innerHTML = siteConfig.faq
    .map(
      (item) => `
      <article class="faq-item">
        <h3>${item.q}</h3>
        <p>${item.a}</p>
      </article>
    `
    )
    .join('');
}

function revealOnScroll() {
  const blocks = document.querySelectorAll('.reveal');
  if (!blocks.length) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );
  blocks.forEach((block) => observer.observe(block));
}

function setYear() {
  const year = document.getElementById('year');
  if (year) year.textContent = `© ${new Date().getFullYear()}`;
}

function init() {
  setTheme(siteConfig.theme);
  setTextTokens();
  setupLinks();
  renderPills();
  renderMenu();
  renderBenefits();
  renderTestimonials();
  renderFaq();
  revealOnScroll();
  setYear();
}

init();

