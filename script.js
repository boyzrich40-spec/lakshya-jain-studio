
const projects = [
  ['Certificate of Appreciation','Branding & Print','branding',1],
  ['Automotive Logo Study','Branding & Print','branding',2],
  ['Colour & Shape Study','Digital Art','digital',3],
  ['Graphic Designer Promotional Flyer','Posters & Ads','poster',4],
  ['Restaurant Food Menu','Social & Ads','social',5],
  ['Dabur Honey Packaging','Packaging','packaging',6],
  ['Mosquito Killer Packaging','Packaging','packaging',7],
  ['Rose Water Label Design','Packaging','packaging',8],
  ['Watch Product Illustration','Digital Art','digital',9],
  ['Lakshya International Cash Memo','Branding & Print','branding',10],
  ['Graphic Designer ID Card','Branding & Print','branding',11],
  ['Digital Art Collage','Digital Art','digital',12],
  ['Business Card Design','Branding & Print','branding',13],
  ['Lion Phone Photo Manipulation','Digital Art','digital',14],
  ['Black Charcoal Toothpaste Ad','Social & Ads','social',15],
  ['Lakshya Burgers — Best Deal','Social & Ads','social',16],
  ['Classic Home — Nonveg Food','Social & Ads','social',17],
  ['Lamborghini Gallardo Poster','Posters & Ads','poster',18],
  ['Mint Ice Cream Creative','Social & Ads','social',19],
  ['Fried Rice Fast Food Creative','Social & Ads','social',20],
  ['Air Flex Sneaker Ad','Social & Ads','social',21],
  ['It’s Time to Travel','Posters & Ads','poster',22],
  ['Dinosaur Screen Composite','Digital Art','digital',23],
  ['Cupcake Product Creative','Social & Ads','social',24],
  ['Potato Chips Packaging Mockup','Packaging','packaging',25],
  ['Richboyz Product Poster','Posters & Ads','poster',26],
  ['Premium Food Ads Collection','Social & Ads','social',27],
  ['Energy Drink Product Ad','Social & Ads','social',28],
  ['Modern Home for Sale','Posters & Ads','poster',29],
  ['Fresh Juice Banner','Social & Ads','social',30],
  ['Delicious Mango Ice Cream','Social & Ads','social',31],
  ['Car & Smartphone Composite','Digital Art','digital',32],
  ['Romantic Sunset Photo Manipulation','Digital Art','digital',33],
  ['Park Your Car Here','Posters & Ads','poster',34],
  ['Porsche 911 Poster','Posters & Ads','poster',35],
  ['New Arrival Sneaker Ad','Social & Ads','social',36],
  ['Multi-Brand Campaign Collection','Social & Ads','social',37],
  ['Black Panther Digital Artwork','Digital Art','digital',38],
  ['Momos Food Creative','Social & Ads','social',39],
  ['Chevrolet Impala Poster','Posters & Ads','poster',40],
  ['Dodge Viper SRT-10 Poster','Posters & Ads','poster',41],
  ['Business & Brand Ad Collection','Social & Ads','social',42],
  ['Luxury Perfume Product Visual','Packaging','packaging',43],
  ['Bella Vita Perfume Campaign','Social & Ads','social',44],
  ['Perfume Billboard Mockup','Posters & Ads','poster',45],
  ['Skyline Residences Campaign','Social & Ads','social',46],
  ['Prerana Wellness Shampoo Ad','Social & Ads','social',47],
  ['Dove Almond Milk Shower Gel Ad','Social & Ads','social',48]
];

const grid = document.getElementById('workGrid');
let shown = projects;
let current = 0;

// Image path: images are stored in the repository root
function imagePath(page) {
  return `page-${String(page).padStart(2, '0')}.jpg`;
}

// Portfolio gallery
function render(filter = 'all') {
  shown = projects.filter(
    p => filter === 'all' || p[2] === filter
  );

  grid.innerHTML = shown.map((p, i) => `
    <article class="work-card" data-index="${i}" tabindex="0">
      <div class="thumb">
        <img
          loading="lazy"
          src="${imagePath(p[3])}"
         alt="${p[0]} — ${p[1]} graphic design portfolio by Lakshya Jain"
        />
      </div>
      <div class="work-info">
        <div>
          <h3>${p[0]}</h3>
          <p>${p[1]} · PAGE ${p[3]}</p>
        </div>
        <b>↗</b>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('.work-card').forEach(card => {
    card.addEventListener('click', () => {
      openLightbox(Number(card.dataset.index));
    });

    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(Number(card.dataset.index));
      }
    });
  });
}

render();

// Portfolio category filters
document.querySelectorAll('.filter').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector('.filter.active')?.classList.remove('active');
    btn.classList.add('active');
    render(btn.dataset.filter);
  });
});

// Lightbox
const box = document.getElementById('lightbox');
const img = box.querySelector('img');
const caption = box.querySelector('figcaption');

function openLightbox(i) {
  current = i;
  const p = shown[current];

  img.src = imagePath(p[3]);
img.alt = `${p[0]} — ${p[1]} graphic design portfolio by Lakshya Jain`;

  caption.textContent =
    `${p[0]} · ${p[1]} · Portfolio page ${p[3]}`;

  box.classList.add('open');
  box.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  box.classList.remove('open');
  box.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function move(n) {
  openLightbox((current + n + shown.length) % shown.length);
}

box.querySelector('.lightbox-close').onclick = closeLightbox;
box.querySelector('.lightbox-prev').onclick = () => move(-1);
box.querySelector('.lightbox-next').onclick = () => move(1);

box.addEventListener('click', e => {
  if (e.target === box) closeLightbox();
});

document.addEventListener('keydown', e => {
  if (!box.classList.contains('open')) return;

  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') move(-1);
  if (e.key === 'ArrowRight') move(1);
});

// Scroll reveal animations
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
  });
} else {
  document.querySelectorAll('.reveal').forEach(el => {
    el.classList.add('visible');
  });
}

// Mobile navigation
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.topbar nav');

menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');

  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute(
    'aria-label',
    open ? 'Close navigation' : 'Open navigation'
  );
});

nav.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open navigation');
  });
});

// Automatic copyright year
document.getElementById('year').textContent =
  new Date().getFullYear();

// WhatsApp inquiry form
document.getElementById('inquiryForm').addEventListener('submit', e => {
  e.preventDefault();

  const d = new FormData(e.target);

  const msg = `Hi Lakshya, I'm ${d.get('name')}.
Email: ${d.get('email')}
Service: ${d.get('service')}
Project details: ${d.get('details') || 'Not provided'}`;

  window.open(
    `https://wa.me/918178468006?text=${encodeURIComponent(msg)}`,
    '_blank',
    'noopener'
  );
});
