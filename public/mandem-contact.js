(() => {
  if (window.location.pathname.startsWith('/admin')) return;

  const addFooter = () => {
    if (document.getElementById('mandem-contact-footer')) return;

    const root = document.getElementById('root');
    if (!root) return;

    const footer = document.createElement('footer');
    footer.id = 'mandem-contact-footer';

    footer.innerHTML = `
      <div class="ms-wrap">
        <div class="ms-top">
          <div class="ms-brand">
            <strong>MANDEM STORE</strong>
            <span>STYLE • QUALITY • MORE</span>
          </div>
          <div class="ms-intro">
            <h3>LET'S CONNECT</h3>
            <p>Have a question or want to place an order? Contact us.</p>
          </div>
        </div>

        <div class="ms-socials">
          <a class="ms-social ms-whatsapp" href="https://wa.me/50931221734" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
            <span class="ms-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0C5.6 0 .3 5.3.3 11.8c0 2.1.6 4.1 1.6 5.9L.2 24l6.5-1.7a11.8 11.8 0 0 0 5.4 1.3h.1c6.5 0 11.8-5.3 11.8-11.8 0-3.1-1.2-6-3.5-8.3ZM12.1 21.6c-1.7 0-3.4-.5-4.8-1.3l-.3-.2-3.9 1 1-3.8-.2-.4a9.7 9.7 0 1 1 8.2 4.7Zm5.3-7.3c-.3-.2-1.7-.9-2-.9-.3-.1-.5-.2-.7.2-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.2-1.2-.4-2.3-1.4-.9-.8-1.5-1.7-1.7-2-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6-.1-.2-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.6s1.2 3 1.3 3.2c.2.2 2.3 3.5 5.6 4.9.8.4 1.4.6 1.9.7.8.3 1.5.2 2 .1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4Z"/></svg>
            </span>
            <span><strong>WhatsApp</strong><small>+509 3122 1734</small></span>
          </a>

          <a class="ms-social ms-email" href="mailto:mandemstore.ht@gmail.com" aria-label="Email">
            <span class="ms-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z"/></svg>
            </span>
            <span><strong>Email</strong><small>mandemstore.ht@gmail.com</small></span>
          </a>

          <a class="ms-social ms-instagram" href="https://www.instagram.com/mandemstoreht/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <span class="ms-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.5-3a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z"/></svg>
            </span>
            <span><strong>Instagram</strong><small>@mandemstoreht</small></span>
          </a>

          <a class="ms-social ms-facebook" href="https://www.facebook.com/profile.php?id=61596841334694" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <span class="ms-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z"/></svg>
            </span>
            <span><strong>Facebook</strong><small>Mandem StoreHt</small></span>
          </a>
        </div>

        <div class="ms-bottom">
          <span>© ${new Date().getFullYear()} MANDEM STORE</span>
          <span>STYLE • QUALITY • MORE</span>
        </div>
      </div>
    `;

    root.insertAdjacentElement('afterend', footer);
  };

  const style = document.createElement('style');
  style.textContent = `
    #mandem-contact-footer {
      box-sizing: border-box;
      width: 100%;
      margin-top: 55px;
      padding: 48px 24px 20px;
      background: #111;
      color: #fff;
      font-family: Arial, sans-serif;
    }
    #mandem-contact-footer * { box-sizing: border-box; }
    #mandem-contact-footer .ms-wrap {
      max-width: 1150px;
      margin: auto;
    }
    #mandem-contact-footer .ms-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 25px;
      margin-bottom: 30px;
    }
    #mandem-contact-footer .ms-brand strong {
      display: block;
      font-size: 25px;
      letter-spacing: 2px;
    }
    #mandem-contact-footer .ms-brand span {
      display: block;
      margin-top: 9px;
      color: #aaa;
      font-size: 11px;
      letter-spacing: 2px;
    }
    #mandem-contact-footer .ms-intro h3 {
      margin: 0 0 8px;
      font-size: 16px;
      letter-spacing: 1.5px;
    }
    #mandem-contact-footer .ms-intro p {
      margin: 0;
      color: #aaa;
      font-size: 13px;
      line-height: 1.6;
    }
    #mandem-contact-footer .ms-socials {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 13px;
    }
    #mandem-contact-footer .ms-social {
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 0;
      padding: 16px 13px;
      border: 1px solid #383838;
      border-radius: 12px;
      color: #fff;
      text-decoration: none;
      background: #1b1b1b;
      transition: transform .2s ease, border-color .2s ease, background .2s ease;
    }
    #mandem-contact-footer .ms-social:hover {
      transform: translateY(-4px);
      background: #252525;
      border-color: #777;
    }
    #mandem-contact-footer .ms-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      flex: 0 0 42px;
      width: 42px;
      height: 42px;
      border-radius: 50%;
      background: #292929;
    }
    #mandem-contact-footer .ms-icon svg {
      width: 21px;
      height: 21px;
      fill: currentColor;
    }
    #mandem-contact-footer .ms-whatsapp .ms-icon { color: #25D366; }
    #mandem-contact-footer .ms-email .ms-icon { color: #f0f0f0; }
    #mandem-contact-footer .ms-instagram .ms-icon { color: #E879A9; }
    #mandem-contact-footer .ms-facebook .ms-icon { color: #6BA8FF; }
    #mandem-contact-footer .ms-social strong {
      display: block;
      margin-bottom: 5px;
      font-size: 13px;
    }
    #mandem-contact-footer .ms-social small {
      display: block;
      color: #aaa;
      font-size: 11px;
      line-height: 1.4;
      overflow-wrap: anywhere;
    }
    #mandem-contact-footer .ms-bottom {
      display: flex;
      justify-content: space-between;
      gap: 15px;
      margin-top: 30px;
      padding-top: 18px;
      border-top: 1px solid #383838;
      color: #999;
      font-size: 11px;
      letter-spacing: .5px;
    }
    @media (max-width: 850px) {
      #mandem-contact-footer .ms-socials {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
    @media (max-width: 520px) {
      #mandem-contact-footer { padding: 35px 18px 18px; }
      #mandem-contact-footer .ms-top {
        flex-direction: column;
        gap: 22px;
      }
      #mandem-contact-footer .ms-socials {
        grid-template-columns: 1fr;
      }
      #mandem-contact-footer .ms-bottom {
        flex-direction: column;
      }
    }
  `;
  document.head.appendChild(style);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addFooter);
  } else {
    addFooter();
  }
})();
