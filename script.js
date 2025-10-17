const TESTIMONIALS = [
  {
    quote: "ApexFM transformed our maintenance strategy—response times are now best-in-class.",
    name: "Helen Shaw",
    title: "Head of Estates, Retail Group"
  },
  {
    quote: "Outstanding mobilisation across 120 sites. Compliance is visible and under control.",
    name: "Martin Lee",
    title: "Operations Director, Logistics"
  },
  {
    quote: "Their CAFM and 24/7 helpdesk give us total transparency.",
    name: "Priya Patel",
    title: "Facilities Lead, Healthcare"
  },
  {
    quote: "Energy optimisation delivered a 14% reduction in year one.",
    name: "Chris O'Neill",
    title: "Property Manager, Offices"
  },
  {
    quote: "Professional, safe, and proactive—projects landed with zero disruption.",
    name: "Amira Khan",
    title: "Site Lead, Manufacturing"
  },
  {
    quote: "Reliable engineers and clear reporting—we finally trust our data.",
    name: "James Carter",
    title: "Head of Real Estate, Tech"
  }
];

function chunk(array, size) {
  const result = [];
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }
  return result;
}

function createTestimonialItem({ quote, name, title }) {
  const li = document.createElement('li');
  li.className = 'testimonial';

  const q = document.createElement('p');
  q.className = 'quote';
  q.textContent = `“${quote}”`;

  const meta = document.createElement('div');
  meta.className = 'meta';

  const nameEl = document.createElement('span');
  nameEl.className = 'name';
  nameEl.textContent = name;

  const titleEl = document.createElement('span');
  titleEl.className = 'title';
  titleEl.textContent = title;

  meta.appendChild(nameEl);
  meta.appendChild(titleEl);

  li.appendChild(q);
  li.appendChild(meta);

  return li;
}

function mountTestimonials(regionEl, data, visible = 3) {
  const listEl = regionEl.querySelector('.testimonials-grid');
  if (!listEl) return () => {};

  const groups = chunk(data, visible);
  let idx = 0;

  function render(nextIndex) {
    const items = groups[nextIndex];
    const existing = Array.from(listEl.children);
    existing.forEach((el) => el.classList.add('exit'));

    // After transition, replace content
    window.setTimeout(() => {
      listEl.innerHTML = '';
      items.forEach((item) => listEl.appendChild(createTestimonialItem(item)));
    }, 350);
  }

  // initial
  render(idx);

  const interval = window.setInterval(() => {
    idx = (idx + 1) % groups.length;
    render(idx);
  }, 10000);

  return () => window.clearInterval(interval);
}

function validateEmail(value) {
  return /.+@.+\..+/.test(value);
}

function mountForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const status = document.getElementById('formStatus');
  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const message = document.getElementById('message');

  const errName = document.getElementById('error-name');
  const errEmail = document.getElementById('error-email');
  const errMessage = document.getElementById('error-message');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let valid = true;
    errName.textContent = '';
    errEmail.textContent = '';
    errMessage.textContent = '';

    if (!name.value.trim()) {
      errName.textContent = 'Please enter your name';
      valid = false;
    }
    if (!validateEmail(email.value.trim())) {
      errEmail.textContent = 'Please enter a valid email';
      valid = false;
    }
    if (!message.value.trim()) {
      errMessage.textContent = 'Please tell us a little about your needs';
      valid = false;
    }

    if (!valid) return;

    // Simulate success for static site
    status.textContent = 'Thanks! Your message has been sent.';
    form.reset();
  });
}

function mountTickers() {
  // Duplicate content to make infinite effect seamless if needed later
  document.querySelectorAll('.ticker__track').forEach((track) => {
    const spans = Array.from(track.children);
    spans.forEach((s) => track.appendChild(s.cloneNode(true)));
  });
}

function init() {
  document.getElementById('year').textContent = String(new Date().getFullYear());

  // Testimonials: mount each region independently
  const regions = document.querySelectorAll('[data-testimonials-region]');
  regions.forEach((region) => {
    mountTestimonials(region, TESTIMONIALS, 3);
  });

  mountTickers();
  mountForm();
}

document.addEventListener('DOMContentLoaded', init);
