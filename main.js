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
        <div class="gallery-video reveal">
          <video
            id="visual-tour-video"
            data-src="video1.mp4"
            aria-label="Recorrido visual de la residencia"
            controls
            muted
            playsinline
            preload="none"
          >
            Tu navegador no puede reproducir este video.
          </video>
        </div>
        <div class="gallery-grid">
          ${property.gallery
            .map(
              (img) => {
                if (img.urls) {
                  return `
                    <figure class="gallery-card gallery-card-pair reveal">
                      ${img.urls
                        .map(
                          (url, index) => `
                            <button
                              class="gallery-image-trigger"
                              type="button"
                              data-full="${url}"
                              data-caption="${img.caption} (${index + 1})"
                              aria-label="Ampliar ${img.caption}, imagen ${index + 1}"
                            >
                              <img src="${url}" alt="${img.caption}, imagen ${index + 1}" loading="lazy" />
                            </button>
                          `
                        )
                        .join("")}
                      <figcaption class="gallery-caption">${img.caption}</figcaption>
                    </figure>
                  `;
                }

                return `
                  <figure class="gallery-card reveal" data-full="${img.url}" data-caption="${img.caption}">
                    <img src="${img.url}" alt="${img.caption}" loading="lazy" />
                    <figcaption class="gallery-caption">${img.caption}</figcaption>
                  </figure>
                `;
              }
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

  // Animación de aparición progresiva (Scroll Reveal) y carga del video
  const revealElements = document.querySelectorAll(".reveal");
  const visualTourVideo = document.getElementById("visual-tour-video");
  const startVisualTourVideo = () => {
    visualTourVideo.src = visualTourVideo.dataset.src;

    if (typeof visualTourVideo.play !== "function") return;

    try {
      const playback = visualTourVideo.play();
      if (playback && typeof playback.catch === "function") {
        playback.catch(() => {
          visualTourVideo.autoplay = false;
          visualTourVideo.controls = true;
        });
      }
    } catch {
      visualTourVideo.controls = true;
    }
  };

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    const videoObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startVisualTourVideo();
            observer.unobserve(visualTourVideo);
          }
        });
      },
      { threshold: 0.25 }
    );
    videoObserver.observe(visualTourVideo);
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
    startVisualTourVideo();
  }

  // Lightbox para ampliar fotografías
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  const openLightbox = (image) => {
    lightboxImg.src = image.dataset.full;
    lightboxImg.alt = image.dataset.caption;
    lightboxCaption.textContent = image.dataset.caption;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  };

  document
    .querySelectorAll(".gallery-card:not(.gallery-card-pair), .gallery-image-trigger")
    .forEach((image) => {
      image.addEventListener("click", () => {
        openLightbox(image);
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