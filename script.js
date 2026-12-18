
/* ==========================================
   LAKSHYA JAIN STUDIO
   Main Website JavaScript
========================================== */


/* ==========================================
   1. PORTFOLIO PROJECTS
========================================== */

const projects = [
  ['Certificate of Appreciation', 'Branding & Print', 'branding', 1],
  ['Automotive Logo Study', 'Branding & Print', 'branding', 2],
  ['Colour & Shape Study', 'Digital Art', 'digital', 3],
  ['Graphic Designer Promotional Flyer', 'Posters & Ads', 'poster', 4],
  ['Restaurant Food Menu', 'Social & Ads', 'social', 5],
  ['Dabur Honey Packaging', 'Packaging', 'packaging', 6],
  ['Mosquito Killer Packaging', 'Packaging', 'packaging', 7],
  ['Rose Water Label Design', 'Packaging', 'packaging', 8],
  ['Watch Product Illustration', 'Digital Art', 'digital', 9],
  ['Lakshya International Cash Memo', 'Branding & Print', 'branding', 10],
  ['Graphic Designer ID Card', 'Branding & Print', 'branding', 11],
  ['Digital Art Collage', 'Digital Art', 'digital', 12],
  ['Business Card Design', 'Branding & Print', 'branding', 13],
  ['Lion Phone Photo Manipulation', 'Digital Art', 'digital', 14],
  ['Black Charcoal Toothpaste Ad', 'Social & Ads', 'social', 15],
  ['Lakshya Burgers — Best Deal', 'Social & Ads', 'social', 16],
  ['Classic Home — Nonveg Food', 'Social & Ads', 'social', 17],
  ['Lamborghini Gallardo Poster', 'Posters & Ads', 'poster', 18],
  ['Mint Ice Cream Creative', 'Social & Ads', 'social', 19],
  ['Fried Rice Fast Food Creative', 'Social & Ads', 'social', 20],
  ['Air Flex Sneaker Ad', 'Social & Ads', 'social', 21],
  ['It’s Time to Travel', 'Posters & Ads', 'poster', 22],
  ['Dinosaur Screen Composite', 'Digital Art', 'digital', 23],
  ['Cupcake Product Creative', 'Social & Ads', 'social', 24],
  ['Potato Chips Packaging Mockup', 'Packaging', 'packaging', 25],
  ['Richboyz Product Poster', 'Posters & Ads', 'poster', 26],
  ['Premium Food Ads Collection', 'Social & Ads', 'social', 27],
  ['Energy Drink Product Ad', 'Social & Ads', 'social', 28],
  ['Modern Home for Sale', 'Posters & Ads', 'poster', 29],
  ['Fresh Juice Banner', 'Social & Ads', 'social', 30],
  ['Delicious Mango Ice Cream', 'Social & Ads', 'social', 31],
  ['Car & Smartphone Composite', 'Digital Art', 'digital', 32],
  ['Romantic Sunset Photo Manipulation', 'Digital Art', 'digital', 33],
  ['Park Your Car Here', 'Posters & Ads', 'poster', 34],
  ['Porsche 911 Poster', 'Posters & Ads', 'poster', 35],
  ['New Arrival Sneaker Ad', 'Social & Ads', 'social', 36],
  ['Multi-Brand Campaign Collection', 'Social & Ads', 'social', 37],
  ['Black Panther Digital Artwork', 'Digital Art', 'digital', 38],
  ['Momos Food Creative', 'Social & Ads', 'social', 39],
  ['Chevrolet Impala Poster', 'Posters & Ads', 'poster', 40],
  ['Dodge Viper SRT-10 Poster', 'Posters & Ads', 'poster', 41],
  ['Business & Brand Ad Collection', 'Social & Ads', 'social', 42],
  ['Luxury Perfume Product Visual', 'Packaging', 'packaging', 43],
  ['Bella Vita Perfume Campaign', 'Social & Ads', 'social', 44],
  ['Perfume Billboard Mockup', 'Posters & Ads', 'poster', 45],
  ['Skyline Residences Campaign', 'Social & Ads', 'social', 46],
  ['Prerana Wellness Shampoo Ad', 'Social & Ads', 'social', 47],
  ['Dove Almond Milk Shower Gel Ad', 'Social & Ads', 'social', 48]
];


/* ==========================================
   2. PORTFOLIO ELEMENTS
========================================== */

const grid = document.getElementById('workGrid');

let shown = projects;
let current = 0;


/* ==========================================
   3. IMAGE PATH
   Images are stored in repository root
========================================== */

function imagePath(page) {
  return `page-${String(page).padStart(2, '0')}.jpg`;
}


/* ==========================================
   4. PORTFOLIO RENDER
========================================== */

function render(filter = 'all') {

  if (!grid) return;

  shown = projects.filter(project => {
    return filter === 'all' || project[2] === filter;
  });

  grid.innerHTML = shown.map((project, index) => {

    const title = project[0];
    const category = project[1];
    const page = project[3];

    return `
      <article class="work-card" data-index="${index}" tabindex="0" role="button" aria-label="View ${title}">

        <div class="thumb">

          <img
            loading="lazy"
            src="${imagePath(page)}"
            alt="${title} — ${category} graphic design portfolio by Lakshya Jain"
            onerror="this.style.display='none'; this.parentElement.style.background='#29251c';"
          >

        </div>

        <div class="work-info">

          <div>
            <h3>${title}</h3>
            <p>${category} · PAGE ${page}</p>
          </div>

          <b>↗</b>

        </div>

      </article>
    `;

  }).join('');


  // Click and keyboard support

  grid.querySelectorAll('.work-card').forEach(card => {

    card.addEventListener('click', () => {
      openLightbox(Number(card.dataset.index));
    });

    card.addEventListener('keydown', event => {

      if (event.key === 'Enter' || event.key === ' ') {

        event.preventDefault();

        openLightbox(Number(card.dataset.index));

      }

    });

  });

}


// Initial portfolio load

render();


/* ==========================================
   5. PORTFOLIO FILTERS
========================================== */

document.querySelectorAll('.filter').forEach(button => {

  button.addEventListener('click', () => {

    document.querySelector('.filter.active')?.classList.remove('active');

    button.classList.add('active');

    render(button.dataset.filter);

  });

});


/* ==========================================
   6. LIGHTBOX ELEMENTS
========================================== */

const box = document.getElementById('lightbox');

const lightboxImage = box?.querySelector('img');

const caption = box?.querySelector('figcaption');


/* ==========================================
   7. OPEN LIGHTBOX
========================================== */

function openLightbox(index) {

  if (!box || !lightboxImage || !caption || !shown.length) return;

  current = index;

  const project = shown[current];

  if (!project) return;

  lightboxImage.src = imagePath(project[3]);

  lightboxImage.alt =
    `${project[0]} — ${project[1]} graphic design portfolio by Lakshya Jain`;

  caption.textContent =
    `${project[0]} · ${project[1]} · Portfolio page ${project[3]}`;

  box.classList.add('open');

  box.setAttribute('aria-hidden', 'false');

  document.body.style.overflow = 'hidden';

}


/* ==========================================
   8. CLOSE LIGHTBOX
========================================== */

function closeLightbox() {

  if (!box) return;

  box.classList.remove('open');

  box.setAttribute('aria-hidden', 'true');

  document.body.style.overflow = '';

}


/* ==========================================
   9. PREVIOUS / NEXT PROJECT
========================================== */

function move(direction) {

  if (!shown.length) return;

  const nextIndex =
    (current + direction + shown.length) % shown.length;

  openLightbox(nextIndex);

}


// Lightbox buttons

box?.querySelector('.lightbox-close')?.addEventListener(
  'click',
  closeLightbox
);

box?.querySelector('.lightbox-prev')?.addEventListener(
  'click',
  () => move(-1)
);

box?.querySelector('.lightbox-next')?.addEventListener(
  'click',
  () => move(1)
);


// Close when clicking outside the image

box?.addEventListener('click', event => {

  if (event.target === box) {
    closeLightbox();
  }

});


/* ==========================================
   10. LIGHTBOX KEYBOARD CONTROLS
========================================== */

document.addEventListener('keydown', event => {

  if (!box?.classList.contains('open')) return;

  if (event.key === 'Escape') {
    closeLightbox();
  }

  if (event.key === 'ArrowLeft') {
    move(-1);
  }

  if (event.key === 'ArrowRight') {
    move(1);
  }

});


/* ==========================================
   11. SCROLL REVEAL ANIMATIONS
========================================== */

const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {

  const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add('visible');

        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.12
  });


  revealElements.forEach(element => {
    observer.observe(element);
  });

} else {

  revealElements.forEach(element => {
    element.classList.add('visible');
  });

}


/* ==========================================
   12. MOBILE NAVIGATION
========================================== */

const menu = document.querySelector('.menu-toggle');

const nav = document.querySelector('.topbar nav');


if (menu && nav) {

  menu.addEventListener('click', () => {

    const isOpen = nav.classList.toggle('open');

    menu.setAttribute('aria-expanded', String(isOpen));

    menu.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation' : 'Open navigation'
    );

  });


  // Close menu after clicking any navigation link

  nav.querySelectorAll('a').forEach(link => {

    link.addEventListener('click', () => {

      nav.classList.remove('open');

      menu.setAttribute('aria-expanded', 'false');

      menu.setAttribute('aria-label', 'Open navigation');

    });

  });

}


/* ==========================================
   13. AUTOMATIC COPYRIGHT YEAR
========================================== */

const yearElement = document.getElementById('year');

if (yearElement) {

  yearElement.textContent = new Date().getFullYear();

}


/* ==========================================
   14. WHATSAPP CONTACT FORM
========================================== */

const inquiryForm = document.getElementById('inquiryForm');

if (inquiryForm) {

  inquiryForm.addEventListener('submit', event => {

    event.preventDefault();

    const formData = new FormData(inquiryForm);

    const name = formData.get('name') || '';

    const email = formData.get('email') || '';

    const service = formData.get('service') || '';

    const details = formData.get('details') || 'Not provided';


    const message = `Hi Lakshya,

I'm ${name}.

Email: ${email}

Service: ${service}

Project details: ${details}

I visited your website and would like to discuss my project.`;


    const whatsappURL =
      `https://wa.me/918178468006?text=${encodeURIComponent(message)}`;


    window.open(whatsappURL, '_blank', 'noopener,noreferrer');

  });

}


/* ==========================================
   END OF LAKSHYA JAIN STUDIO JAVASCRIPT
========================================== */


/* ==========================================
   15. PREMIUM HEADER + ACCESSIBILITY DETAILS
========================================== */

const studioHeader = document.querySelector('.topbar');

function updateHeaderState() {
  if (!studioHeader) return;
  studioHeader.classList.toggle('scrolled', window.scrollY > 24);
}

updateHeaderState();
window.addEventListener('scroll', updateHeaderState, { passive: true });

// Expose selected portfolio filter state to assistive technology.
document.querySelectorAll('.filter').forEach(button => {
  button.setAttribute('aria-pressed', button.classList.contains('active') ? 'true' : 'false');
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(filterButton => {
      filterButton.setAttribute('aria-pressed', filterButton === button ? 'true' : 'false');
    });
  });
});

// Escape closes the mobile navigation when it is open.
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const mobileNav = document.querySelector('.topbar nav');
  const menuButton = document.querySelector('.menu-toggle');
  if (mobileNav?.classList.contains('open')) {
    mobileNav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Open navigation');
    menuButton?.focus();
  }
});
