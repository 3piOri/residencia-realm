document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("property-view");
  const floatingWa = document.getElementById("floating-wa");
  const navbar = document.getElementById("navbar");
  const yearSpan = document.getElementById("year");

  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // Selecciona la propiedad destacada (preparado para escalar con parámetros URL ?id=...)
  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("id");
  const property =
    PROPERTIES.find((item) => item.id === requestedId) ||
    PROPERTIES.find((item) => item.featured) ||
    PROPERTIES[0];

  if (!property) return;

  // Enlace directo a WhatsApp con mensaje personalizado
  const waMessage = encodeURIComponent(
    `Hola, me interesa recibir más información y agendar una visita para la propiedad: "${property.title}" en ${property.zone}.`
  );
  const waUrl = `https://wa.me/${property.whatsappNumber}?text=${waMessage}`;

  if (floatingWa) {
    floatingWa.href = waUrl;
  }

  // Renderizado de la vista principal
  container.innerHTML = `
    <section class="hero">
      <div class="hero-bg" style="background-image: url('${property.gallery[0].url}')"></div>
      <div class="hero-overlay"></div>
      <div class="container hero-content">
        <div class="reveal">
          <span class="badge">${property.status} &bull; ${property.zone}</span>
          <h1>${property.title}</h1>
          <p class="hero-subtitle">${property.subtitle}</p>
        </div>
        <div class="hero-card reveal">
          <span class="price-label">Valor de Inversión</span>
          <div class="price-value">${property.price}</div>
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary">
            Solicitar Ficha y Cita
          </a>
        </div>
      </div>
    </section>

    <section class="specs-bar">
      <div class="container specs-grid">
        <div class="spec-item reveal">
          <span class="spec-title">Terreno</span>
          <span class="spec-data">${property.specs.land}</span>
        </div>
        <div class="spec-item reveal">
          <span class="spec-title">Construcción</span>
          <span class="spec-data">${property.specs.construction}</span>
        </div>
        <div class="spec-item reveal">
          <span class="spec-title">Distribución</span>
          <span class="spec-data">${property.specs.bedrooms}</span>
        </div>
        <div class="spec-item reveal">
          <span class="spec-title">Baños</span>
          <span class="spec-data">${property.specs.bathrooms}</span>
        </div>
        <div class="spec-item reveal">
          <span class="spec-title">Cochera</span>
          <span class="spec-data">${property.specs.parking}</span>
        </div>
      </div>
    </section>

    <section class="section" id="arquitectura">
      <div class="container arch-grid">
        <div class="arch-text reveal">
          <span class="section-eyebrow">Concepto Residencial</span>
          <h2 class="section-title">Diseño pensado para el clima y estilo de vida de Mérida</h2>
          ${property.description.map((paragraph) => `<p>${paragraph}</p>`).join("")}
        </div>
        <div class="highlights-box reveal">
          <h3>Equipamiento y Acabados</h3>
          <ul class="highlights-list">
            ${property.highlights.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
      </div>
    </section>

    <section class="section gallery-section" id="galeria">
      <div class="container">
        <div class="reveal">
          <span class="section-eyebrow">Recorrido Visual</span>
          <h2 class="section-title">Espacios interiores y exteriores</h2>
        </div>
        <div class="gallery-grid">
          ${property.gallery
            .map(
              (img) => `
            <figure class="gallery-card reveal" data-full="${img.url}" data-caption="${img.caption}">
              <img src="${img.url}" alt="${img.caption}" loading="lazy" />
              <figcaption class="gallery-caption">${img.caption}</figcaption>
            </figure>
          `
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="location-banner" id="ubicacion">
      <div class="container location-grid">
        <div class="reveal">
          <span class="section-eyebrow">Ubicación Privilegiada</span>
          <h2 class="section-title">Real Montejo, Norte de Mérida</h2>
          <p>
            Conectividad inmediata con Periférico Norte, centros comerciales de primer nivel, universidades y hospitales, conservando la tranquilidad de un entorno residencial consolidado.
          </p>
          <div class="location-tags">
            <span>A 5 min de Periférico</span>
            <span>Cerca de Harbor y Galerías</span>
            <span>Zona de Alta Plusvalía</span>
            <span>Entorno Residencial Seguro</span>
          </div>
        </div>
        <div class="cta-card reveal" id="contacto">
          <h3>Agenda un recorrido privado</h3>
          <p>Atención directa por WhatsApp para resolver dudas, enviar ubicación exacta o coordinar una visita presencial.</p>
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary">
            Escribir por WhatsApp
          </a>
        </div>
      </div>
    </section>
  `;

  // Cambio de estilo de barra de navegación al hacer scroll
  window.addEventListener("scroll", () => {
    if (window.scrollY > 60) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // Animación de aparición progresiva (Scroll Reveal)
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  // Lightbox para ampliar fotografías
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  document.querySelectorAll(".gallery-card").forEach((card) => {
    card.addEventListener("click", () => {
      lightboxImg.src = card.dataset.full;
      lightboxImg.alt = card.dataset.caption;
      lightboxCaption.textContent = card.dataset.caption;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  };

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
  });
});