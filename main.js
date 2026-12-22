// 1. Selección de elementos del carrusel
const track = document.querySelector('.carousel-track');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');

// Función para actualizar cuál es la imagen del medio (is-active)
function updateActiveSlide() {
  const slides = track.querySelectorAll('.carousel-slide');
  slides.forEach((slide, index) => {
    slide.classList.toggle('is-active', index === 1);
  });
}

// Botón siguiente: mueve el primer elemento al final
nextBtn.addEventListener('click', () => {
  track.appendChild(track.firstElementChild);
  updateActiveSlide();
});

// Botón anterior: mueve el último elemento al principio
prevBtn.addEventListener('click', () => {
  track.prepend(track.lastElementChild);
  updateActiveSlide();
});

// 2. Resaltar tarjeta NOVEDAD al hacer clic
const novedadCards = document.querySelectorAll('.novedad-card');

novedadCards.forEach((card) => {
  card.addEventListener('click', () => {
    // Primero quitamos el borde amarillo de todas
    novedadCards.forEach((c) => c.classList.remove('is-highlighted'));
    // Luego se lo ponemos solo a la que clickeaste
    card.classList.add('is-highlighted');
  });
});

// 3. Carrusel de la sección NOSOTROS (controlado por índice)
const aboutSlides = document.querySelectorAll('.about-slide');
const aboutPrevBtn = document.querySelector('.showcase-btn.prev');
const aboutNextBtn = document.querySelector('.showcase-btn.next');

let aboutIndex = 0;

function renderAboutSlide(index) {
  aboutSlides.forEach((slide, i) => {
    slide.classList.toggle('is-active', i === index);
  });
}

aboutNextBtn.addEventListener('click', () => {
  // El operador % (módulo) hace que al llegar al final vuelva a 0
  aboutIndex = (aboutIndex + 1) % aboutSlides.length;
  renderAboutSlide(aboutIndex);
});

aboutPrevBtn.addEventListener('click', () => {
  // Sumamos aboutSlides.length antes del % para evitar números negativos
  aboutIndex = (aboutIndex - 1 + aboutSlides.length) % aboutSlides.length;
  renderAboutSlide(aboutIndex);
});

// 4. Botones CONSULTAR de productos destacados
const consultButtons = document.querySelectorAll('.btn-consult');

consultButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const card = button.closest('.product-card');
    const productName = card?.dataset.product || 'este producto';
    alert(`Consulta iniciada para: ${productName}`);
  });
});

// 5. Preparación para cargar reseñas reales (ej. desde tu backend o widget)
const reviewsGrid = document.getElementById('reviewsGrid');

function renderReviews(reviews) {
  if (!reviewsGrid || !Array.isArray(reviews) || reviews.length === 0) return;

  reviewsGrid.innerHTML = reviews
    .slice(0, 4)
    .map((item, index) => {
      const initial = (item.author || 'A').trim().charAt(0).toUpperCase();
      return `
        <article class="review-card ${index === 0 ? 'is-highlighted' : ''}">
          <span class="quote-mark" aria-hidden="true">”</span>
          <div class="avatar">${initial}</div>
          <h3 class="reviewer-name">${item.author || 'Cliente'}</h3>
          <p class="reviewer-source">${item.source || 'Google'}</p>
          <p class="review-text">“${item.text || ''}”</p>
        </article>
      `;
    })
    .join('');
}

// Ejemplo de conexión futura (descomentar cuando tengas tu endpoint JSON):
// async function loadGoogleReviews() {
//   try {
//     const res = await fetch('/api/megalux-reviews');
//     if (!res.ok) throw new Error('Error al obtener reseñas');
//     const data = await res.json();
//     renderReviews(data.reviews);
//   } catch (err) {
//     console.warn('Se mantienen las reseñas base:', err);
//   }
// }
// loadGoogleReviews();

// 6. Detectar categoría seleccionada
const categoryCards = document.querySelectorAll('.category-card');

categoryCards.forEach((card) => {
  card.addEventListener('click', (event) => {
    event.preventDefault();
    const category = card.dataset.category;
    console.log('Categoría elegida:', category);
  });
});

// 7. Validación básica del formulario de contacto
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();

  const nombre = contactForm.nombre.value.trim();
  const email = contactForm.email.value.trim();
  const mensaje = contactForm.mensaje.value.trim();

  if (!nombre || !email || !mensaje) {
    formStatus.textContent = 'Completá nombre, correo y mensaje para enviar.';
    return;
  }

  formStatus.textContent = `¡Gracias, ${nombre}! Tu consulta quedó lista para enviarse.`;
  contactForm.reset();
});

// 8. Buscador del header
const searchForm = document.querySelector('.search-box');
const searchInput = searchForm?.querySelector('input');

searchForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const query = searchInput.value.trim();
  if (!query) return;
  console.log('Buscando en Megalux:', query);
});

document.fonts.ready.then(() => {
  console.log('Fuentes cargadas:', [...document.fonts].map((f) => f.family));
});
