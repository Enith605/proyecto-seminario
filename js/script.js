AOS.init({
  duration: 700,  /* 0.7 segundos por animación */
  once: true,     /* Anima solo al entrar, no al salir */
  offset: 60      /* Se dispara 60px antes de llegar al elemento */
});
window.addEventListener('scroll', function () {

  /* ── 2a. Cambiar estilo del navbar ── */
  const navbar = document.getElementById('navbar');

  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');    /* Agrega fondo oscuro */
  } else {
    navbar.classList.remove('scrolled'); /* Regresa a transparente */
  }

  /* ── 2b. Mostrar / ocultar botón scroll-to-top ── */
  const scrollBtn = document.getElementById('scroll-top');

  if (window.scrollY > 400) {
    scrollBtn.classList.add('visible');    /* Muestra el botón */
  } else {
    scrollBtn.classList.remove('visible'); /* Oculta el botón */
  }

});

const sections = document.querySelectorAll('section[id]');


const navLinks = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver(function (entries) {

  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      navLinks.forEach(function (link) {
        link.classList.remove('active');
      });
      const activeLink = document.querySelector(
        '.nav-link[href="#' + entry.target.id + '"]'
      );

      if (activeLink) {
        activeLink.classList.add('active');
      }
    }
  });

}, { threshold: 0.35 }); /* El 35% de la sección debe ser visible */

/* Registra cada sección en el observer */
sections.forEach(function (section) {
  sectionObserver.observe(section);
});


/* ============================================================
   4. LIGHTBOX — GALERÍA DE IMÁGENES
   El lightbox muestra una imagen ampliada sobre un fondo
   oscuro cuando el usuario hace clic en una foto de la galería.
   
   Funciones:
   - openLB(element, caption): abre el lightbox con el pie de foto
   - closeLB(): cierra el lightbox
   
   También se cierra al:
   - Hacer clic fuera de la imagen (en el fondo oscuro)
   - Presionar la tecla Escape
============================================================ */

/**
 * Abre el lightbox.
 * @param {HTMLElement} el - El elemento de galería que fue cliqueado
 * @param {string} caption - Texto descriptivo de la imagen
 */
function openLB(el, caption){
 const img = el.querySelector("img").src;

 const lb = document.getElementById('lb-overlay');
 const lbImg = document.getElementById('lb-img');

 lbImg.innerHTML = `<img src="${img}" style="max-width:90vw;max-height:80vh;border-radius:8px;">`;

 document.getElementById('lb-caption').textContent = caption;

 lb.classList.add('open');
 document.body.style.overflow='hidden';
}

/**
 * Cierra el lightbox.
 */
function closeLB() {
  const overlay = document.getElementById('lb-overlay');

  /* Oculta el lightbox quitando la clase .open */
  overlay.classList.remove('open');

  /* Restaura el scroll del body */
  document.body.style.overflow = '';
}

/* Cierra el lightbox al hacer clic en el fondo oscuro (fuera de la imagen) */
document.getElementById('lb-overlay').addEventListener('click', function (e) {
  /* Solo cierra si el clic fue directamente en el overlay, no en la imagen */
  if (e.target === this) {
    closeLB();
  }
});

/* Cierra el lightbox al presionar la tecla Escape */
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    closeLB();
  }
});

/**
 * Maneja el envío del formulario de contacto.
 * @param {Event} e - El evento de submit del formulario
 */
function handleForm(e) {
  /* Previene que la página se recargue (comportamiento por defecto) */
  e.preventDefault();

  /* Muestra el mensaje de éxito */
  const successMsg = document.getElementById('form-ok');
  successMsg.style.display = 'block';

  /* Limpia todos los campos del formulario */
  e.target.reset();

  /* Oculta el mensaje de éxito después de 5 segundos */
  setTimeout(function () {
    successMsg.style.display = 'none';
  }, 5000);
}


/* ============================================================
   6. BOTÓN SCROLL-TO-TOP
   El botón aparece cuando el usuario baja 400px (ver sección 2).
   Al hacer clic, sube suavemente al inicio de la página.
   
   scroll-behavior: smooth en el CSS del html también ayuda.
============================================================ */
document.getElementById('scroll-top').addEventListener('click', function () {
  window.scrollTo({
    top: 0,
    behavior: 'smooth' /* Animación suave */
  });
});
