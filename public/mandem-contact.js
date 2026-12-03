(() => {
  if (location.pathname.startsWith('/admin')) return;

  const addFooter = () => {
    if (document.getElementById('mandem-contact-footer')) return;
    const root = document.getElementById('root');
    if (!root) return;

    const footer = document.createElement('footer');
    footer.id = 'mandem-contact-footer';

    footer.innerHTML = `
      <div class="ms-wrap">
        <div class="ms-heading">
          <div>
            <strong class="ms-logo">MANDEM STORE</strong>
            <p class="ms-tagline">STYLE • QUALITY • MORE</p>
          </div>
          <div>
            <h3>LET'S CONNECT</h3>
            <p class="ms-description">Contact us for information and orders.</p>
          </div>
        </div>

        <div class="ms-grid">
          <a class="ms-card" href="https://wa.me/50931221734" target="_blank" rel="noopener noreferrer">
            <span class="ms-icon whatsapp">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.52 3.48A11.8 11.8 0 0 0 12.1 0C5.6 0 .3 5.3.3 11.8c0 2.08.55 4.12 1.6 5.91L.2 24l6.45-1.69a11.8 11.8 0 0 0 5.45 1.34h.01c6.5 0 11.8-5.3 11.8-11.8 0-3.15-1.23-6.12-3.39-8.37ZM12.1 21.6a9.8 9.8 0 0 1-4.99-1.36l-.36-.21-3.83 1 1.02-3.73-.24-.38a9.8 9.8 0 1 1 8.4 4.68Zm5.38-7.34c-.29-.15-1.73-.85-2-.95-.27-.1-.46-.15-.65.15-.2.29-.75.95-.92 1.14-.17.2-.34.22-.63.07-.29-.15-1.22-.45-2.33-1.44-.86-.77-1.44-1.72-1.61-2.01-.17-.3-.02-.46.13-.61.13-.13.29-.34.44-.51.15-.17.2-.29.3-.49.1-.2.05-.37-.03-.52-.07-.15-.65-1.57-.9-2.15-.24-.57-.48-.49-.65-.5h-.56c-.2 0-.52.07-.79.37-.27.3-1.03 1.01-1.03 2.45 0 1.44 1.05 2.83 1.2 3.03.15.2 2.06 3.14 4.99 4.4.7.3 1.24.49 1.66.62.7.22 1.33.19 1.83.12.56-.08 1.73-.71 1.98-1.39.25-.69.25-1.28.17-1.4-.07-.13-.27-.2-.56-.35Z"/>
              </svg>
            </span>
            <span><strong>WhatsApp</strong><small>Chat with us</small></span>
          </a>

          <a class="ms-card" href="tel:+50931221734">
            <span class="ms-icon phone">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.56 3.57.56.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.56 3.57.11.35.03.74-.24 1.02l-2.2 2.2Z"/>
              </svg>
            </span>
            <span><strong>Call Us</strong><small>+509 3122 1734</small></span>
          </a>

          <a class="ms-card" href="mailto:mandemstore.ht@gmail.com">
            <span class="ms-icon gmail">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M3 6.5 5 8v11H3a2 2 0 0 1-2-2V8.5Z"/>
                <path fill="#34A853" d="M19 8v11h2a2 2 0 0 0 2-2V8.5L21 6.5Z"/>
                <path fill="#EA4335" d="M1 8.5 3 6.5l9 6.8 9-6.8 2 2-11 8Z"/>
                <path fill="#C5221F" d="M1 8.5V6a2 2 0 0 1 3.2-1.6L12 10l7.8-5.6A2 2 0 0 1 23 6v2.5l-2 1.5-9-6.5-9 6.5Z"/>
                <path fill="#FBBC04" d="M19 8v11h2a2 2 0 0 0 2-2V8.5l-2-2Z"/>
              </svg>
            </span>
            <span><strong>Email</strong><small>mandemstore.ht@gmail.com</small></span>
          </a>

          <a class="ms-card" href="https://www.instagram.com/mandemstoreht/" target="_blank" rel="noopener noreferrer">
            <span class="ms-icon instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.5-3a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z"/>
              </svg>
            </span>
            <span><strong>Instagram</strong><small>@mandemstoreht</small></span>
          </a>

          <a class="ms-card" href="https://www.facebook.com/profile.php?id=61596841334694" target="_blank" rel="noopener noreferrer">
            <span class="ms-icon facebook">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z"/>
              </svg>
            </span>
            <span><strong>Facebook</strong><small>Mandem StoreHt</small></span>
          </a>
        </div>

        <div class="ms-bottom">
          <span>© ${new Date().getFullYear()} MANDEM STORE. All rights reserved.</span>
          <span>STYLE • QUALITY • MORE</span>
        </div>
      </div>
    `;

    root.insertAdjacentElement('afterend', footer);
  };

  const css = document.createElement('style');
  css.textContent = `
    #mandem-contact-footer{width:100%;box-sizing:border-box;margin-top:50px;padding:45px 22px 20px;background:#111;color:#fff;font-family:Arial,sans-serif}
    #mandem-contact-footer *{box-sizing:border-box}
    #mandem-contact-footer .ms-wrap{max-width:1150px;margin:auto}
    #mandem-contact-footer .ms-heading{display:flex;justify-content:space-between;align-items:flex-start;gap:25px;margin-bottom:30px}
    #mandem-contact-footer .ms-logo{display:block;font-size:25px;letter-spacing:2px}
    #mandem-contact-footer .ms-tagline{color:#aaa;font-size:11px;letter-spacing:2px;margin-top:9px}
    #mandem-contact-footer h3{margin:0 0 8px;font-size:16px;letter-spacing:1px}
    #mandem-contact-footer .ms-description{margin:0;color:#aaa;font-size:13px}
    #mandem-contact-footer .ms-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px}
    #mandem-contact-footer .ms-card{display:flex;align-items:center;gap:11px;min-width:0;padding:16px 12px;border:1px solid #383838;border-radius:13px;background:#1b1b1b;color:#fff;text-decoration:none;transition:transform .2s,border-color .2s,background .2s}
    #mandem-contact-footer .ms-card:hover{transform:translateY(-4px);background:#292929;border-color:#777}
    #mandem-contact-footer .ms-icon{display:flex;align-items:center;justify-content:center;flex:0 0 42px;width:42px;height:42px;border-radius:50%;background:#303030}
    #mandem-contact-footer .ms-icon svg{display:block;width:22px;height:22px;fill:currentColor}
    #mandem-contact-footer .whatsapp{color:#25D366}
    #mandem-contact-footer .phone{color:#55B7FF}
    #mandem-contact-footer .gmail{color:#fff}
    #mandem-contact-footer .instagram{color:#E879A9}
    #mandem-contact-footer .facebook{color:#6BA8FF}
    #mandem-contact-footer .ms-card strong{display:block;font-size:13px;margin-bottom:5px}
    #mandem-contact-footer .ms-card small{display:block;color:#aaa;font-size:10px;line-height:1.4;overflow-wrap:anywhere}
    #mandem-contact-footer .ms-bottom{display:flex;justify-content:space-between;gap:12px;margin-top:30px;padding-top:18px;border-top:1px solid #383838;color:#999;font-size:11px}
    @media(max-width:950px){#mandem-contact-footer .ms-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
    @media(max-width:600px){#mandem-contact-footer{padding:35px 18px 18px}#mandem-contact-footer .ms-heading{flex-direction:column;gap:20px}#mandem-contact-footer .ms-grid{grid-template-columns:1fr}#mandem-contact-footer .ms-bottom{flex-direction:column}}
  `;

  document.head.appendChild(css);
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',addFooter);
  else addFooter();
})();
