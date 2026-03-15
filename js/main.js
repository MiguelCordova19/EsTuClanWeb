/* ================================================================
   EsTuClan - main.js
   Script compartido: header dinámico, footer, menú móvil, cookies banner
   ================================================================ */

"use strict";

// ---------------------------------------------------------------
// 1. HEADER & FOOTER INJECTION
//    Se inyectan en cada página usando data-component
// ---------------------------------------------------------------
const NAV_LINKS = [
    { href: "/index.html", label: "Inicio" },
    { href: "/tools/", label: "Herramientas" },
    { href: "/tests/", label: "Tests" },
    { href: "/games/", label: "Juegos" },
    { href: "/about.html", label: "Nosotros" },
    { href: "/contact.html", label: "Contacto", cta: true }
];

function buildHeader() {
    const placeholder = document.getElementById("header-placeholder");
    if (!placeholder) return;

    // Calcular path relativo al root
    const depth = (window.location.pathname.match(/\//g) || []).length - 1;
    const root = depth > 0 ? "../".repeat(depth) : "./";

    const linksHTML = NAV_LINKS.map(l => {
        const href = root + l.href.replace(/^\//, "");
        const isCta = l.cta ? "nav-cta" : "";
        const isActive = window.location.pathname.includes(l.href.replace(/^\//, "").replace(/\/$/, "")) && l.href !== "/index.html" ? "active" : "";
        return `<a href="${href}" class="nav-link ${isCta} ${isActive}">${l.label}</a>`;
    }).join("");

    placeholder.outerHTML = `
  <header id="site-header">
    <div class="container header-inner">
      <a href="${root}index.html" class="logo">
        <div class="logo-icon">🎓</div>
        <span class="logo-text">Es<span>Tu</span>Clan</span>
      </a>
      <nav id="nav-menu" role="navigation" aria-label="Menú principal">
        ${linksHTML}
      </nav>
      <button class="hamburger" id="hamburger-btn" aria-label="Abrir menú" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </div>
  </header>`;

    // Hamburger logic
    const hamburger = document.getElementById("hamburger-btn");
    const navMenu = document.getElementById("nav-menu");
    if (hamburger && navMenu) {
        hamburger.addEventListener("click", () => {
            const open = navMenu.classList.toggle("open");
            hamburger.classList.toggle("open", open);
            hamburger.setAttribute("aria-expanded", open);
        });
    }
}

function buildFooter() {
    const placeholder = document.getElementById("footer-placeholder");
    if (!placeholder) return;

    const depth = (window.location.pathname.match(/\//g) || []).length - 1;
    const root = depth > 0 ? "../".repeat(depth) : "./";
    const year = new Date().getFullYear();

    placeholder.outerHTML = `
  <footer id="site-footer">
    <div class="container">
      <div class="footer-grid">
        <!-- Branding -->
        <div class="footer-brand">
          <a href="${root}index.html" class="logo">
            <div class="logo-icon">🎓</div>
            <span class="logo-text" style="color:#fff">Es<span>Tu</span>Clan</span>
          </a>
          <p>Tu portal de herramientas, tests y recursos educativos gratuitos. Aprende, practica y crece.</p>
        </div>
        <!-- Herramientas -->
        <div>
          <h4 class="footer-heading">Herramientas</h4>
          <ul class="footer-links">
            <li><a href="${root}tools/calculadora-promedio.html">Calculadora de Promedio</a></li>
            <li><a href="${root}tools/contador-palabras.html">Contador de Palabras</a></li>
            <li><a href="${root}tools/generador-contrasenas.html">Generador de Contraseñas</a></li>
            <li><a href="${root}tools/generador-qr.html">Generador de QR</a></li>
            <li><a href="${root}tools/calculadora-edad.html">Calculadora de Edad</a></li>
            <li><a href="${root}tools/conversor-unidades.html">Conversor de Unidades</a></li>
          </ul>
        </div>
        <!-- Tests & Juegos -->
        <div>
          <h4 class="footer-heading">Tests &amp; Juegos</h4>
          <ul class="footer-links">
            <li><a href="${root}tests/test-inteligencia.html">Test de Inteligencia</a></li>
            <li><a href="${root}tests/test-personalidad.html">Test de Personalidad</a></li>
            <li><a href="${root}tests/test-carrera.html">Test de Carrera</a></li>
            <li><a href="${root}games/memoria.html">Juego de Memoria</a></li>
            <li><a href="${root}games/trivia.html">Trivia Educativa</a></li>
          </ul>
        </div>
        <!-- Legal -->
        <div>
          <h4 class="footer-heading">Legal</h4>
          <ul class="footer-links">
            <li><a href="${root}about.html">Sobre Nosotros</a></li>
            <li><a href="${root}contact.html">Contacto</a></li>
            <li><a href="${root}privacy-policy.html">Política de Privacidad</a></li>
            <li><a href="${root}terms-of-service.html">Términos de Servicio</a></li>
            <li><a href="${root}cookies.html">Política de Cookies</a></li>
          </ul>
        </div>
      </div>
      <!-- Bottom bar -->
      <div class="footer-bottom">
        <p>© ${year} EsTuClan.com — Todos los derechos reservados.</p>
        <div style="display:flex;gap:16px;">
          <a href="${root}privacy-policy.html">Privacidad</a>
          <a href="${root}terms-of-service.html">Términos</a>
          <a href="${root}cookies.html">Cookies</a>
        </div>
      </div>
    </div>
  </footer>`;
}

// ---------------------------------------------------------------
// 2. COOKIES BANNER
// ---------------------------------------------------------------
function initCookieBanner() {
    if (localStorage.getItem("ec_cookies_ok")) return;

    const depth = (window.location.pathname.match(/\//g) || []).length - 1;
    const root = depth > 0 ? "../".repeat(depth) : "./";

    const banner = document.createElement("div");
    banner.id = "cookie-banner";
    banner.style.cssText = `
    position:fixed;bottom:0;left:0;right:0;z-index:9999;
    background:#0F172A;color:#CBD5E1;
    padding:18px 24px;display:flex;align-items:center;
    justify-content:space-between;flex-wrap:wrap;gap:16px;
    box-shadow:0 -4px 20px rgba(0,0,0,.4);`;
    banner.innerHTML = `
    <p style="margin:0;font-size:.9rem;flex:1;">
      🍪 Usamos cookies para mejorar tu experiencia. Al continuar navegando, aceptas nuestra
      <a href="${root}cookies.html" style="color:#818CF8;text-decoration:underline;">Política de Cookies</a>.
    </p>
    <div style="display:flex;gap:10px;">
      <button id="cookie-accept" style="background:#4F46E5;color:#fff;border:none;padding:10px 22px;border-radius:8px;cursor:pointer;font-weight:600;font-size:.9rem;">Aceptar</button>
      <button id="cookie-reject" style="background:transparent;color:#94A3B8;border:1px solid #334155;padding:10px 22px;border-radius:8px;cursor:pointer;font-size:.9rem;">Rechazar</button>
    </div>`;
    document.body.appendChild(banner);

    document.getElementById("cookie-accept").addEventListener("click", () => {
        localStorage.setItem("ec_cookies_ok", "1");
        banner.remove();
    });
    document.getElementById("cookie-reject").addEventListener("click", () => {
        banner.remove();
    });
}

// ---------------------------------------------------------------
// 3. INTERSECTION OBSERVER (animaciones al scroll)
// ---------------------------------------------------------------
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.style.animationDelay = e.target.dataset.delay || "0s";
                e.target.classList.add("animate-in");
                observer.unobserve(e.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll(".card, .stat-value, .section-header").forEach((el, i) => {
        el.dataset.delay = (i * 0.07) + "s";
        observer.observe(el);
    });
}

// ---------------------------------------------------------------
// 4. ACTIVE NAV LINK HIGHLIGHT
// ---------------------------------------------------------------
function highlightActiveNav() {
    const path = window.location.pathname;
    document.querySelectorAll(".nav-link").forEach(link => {
        const href = link.getAttribute("href") || "";
        // Remove previous active
        link.classList.remove("active");
        // Mark active based on pathname match
        if (href.includes("index.html") && (path === "/" || path.endsWith("index.html"))) {
            link.classList.add("active");
        } else if (!href.includes("index.html") && href !== "#" && path.includes(href.replace(/\.\.\//g, "").replace(/^\.\//, ""))) {
            link.classList.add("active");
        }
    });
}

// ---------------------------------------------------------------
// 5. GOOGLE ADSENSE LOADER
// ---------------------------------------------------------------
function loadAdSense() {
    // Evitar cargar el script múltiples veces
    if (document.querySelector('script[src*="adsbygoogle"]')) return;

    const s = document.createElement("script");
    s.async = true;
    s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5358059518116564";
    s.crossOrigin = "anonymous";

    // Manejo de error en caso de bloqueador de anuncios
    s.onerror = () => console.warn("AdSense no pudo cargarse (posible bloqueador de anuncios).");

    document.head.appendChild(s);
}

// ---------------------------------------------------------------
// 6. INIT
// ---------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
    buildHeader();
    buildFooter();
    initCookieBanner();
    initScrollAnimations();
    highlightActiveNav();
    loadAdSense(); // ← Carga AdSense en todas las páginas
});
