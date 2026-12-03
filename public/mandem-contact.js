(() => {
  if (window.location.pathname.startsWith('/admin')) return;

  const addFooter = () => {
    if (document.getElementById('mandem-contact-footer')) return;

    const root = document.getElementById('root');
    if (!root) return;

    const footer = document.createElement('footer');
    footer.id = 'mandem-contact-footer';

    footer.innerHTML = `
      <div class="ms-contact-inner">
        <div class="ms-contact-brand">
          <strong>MANDEM STORE</strong>
          <span>STYLE • QUALITY • MORE</span>
        </div>

        <div class="ms-contact-heading">
          <strong>CONTACT US</strong>
          <span>We're here to help you.</span>
        </div>

        <div class="ms-contact-links">
          <a href="https://wa.me/50931221734" target="_blank" rel="noopener noreferrer">
            WhatsApp: +509 3122 1734
          </a>
          <a href="mailto:mandemstore.ht@gmail.com">
            Email: mandemstore.ht@gmail.com
          </a>
          <a href="https://www.instagram.com/mandemstoreht/" target="_blank" rel="noopener noreferrer">
            Instagram: @mandemstoreht
          </a>
          <a href="https://www.facebook.com/profile.php?id=61596841334694" target="_blank" rel="noopener noreferrer">
            Facebook: Mandem StoreHt
          </a>
        </div>

        <div class="ms-contact-bottom">
          © ${new Date().getFullYear()} MANDEM STORE. All rights reserved.
        </div>
      </div>
    `;

    root.insertAdjacentElement('afterend', footer);
  };

  const style = document.createElement('style');
  style.textContent = `
    #mandem-contact-footer {
      width: 100%;
      box-sizing: border-box;
      margin-top: 50px;
      padding: 42px 22px 20px;
      background: #111;
      color: #fff;
      font-family: Arial, sans-serif;
    }
    #mandem-contact-footer .ms-contact-inner {
      max-width: 1150px;
      margin: auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 25px;
    }
    #mandem-contact-footer .ms-contact-brand strong {
      display: block;
      font-size: 25px;
      letter-spacing: 2px;
    }
    #mandem-contact-footer .ms-contact-brand span,
    #mandem-contact-footer .ms-contact-heading span {
      display: block;
      margin-top: 9px;
      color: #bbb;
      font-size: 12px;
    }
    #mandem-contact-footer .ms-contact-heading strong {
      font-size: 15px;
      letter-spacing: 1px;
    }
    #mandem-contact-footer .ms-contact-links {
      grid-column: 1 / -1;
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 14px;
    }
    #mandem-contact-footer a {
      color: #fff;
      text-decoration: none;
      font-size: 14px;
      overflow-wrap: anywhere;
    }
    #mandem-contact-footer a:hover {
      color: #ff5555;
      text-decoration: underline;
    }
    #mandem-contact-footer .ms-contact-bottom {
      grid-column: 1 / -1;
      border-top: 1px solid #444;
      padding-top: 17px;
      margin-top: 10px;
      color: #aaa;
      font-size: 12px;
    }
    body.mandem-dark #mandem-contact-footer {
      background: #080808;
    }
    @media (max-width: 600px) {
      #mandem-contact-footer .ms-contact-inner {
        grid-template-columns: 1fr;
      }
      #mandem-contact-footer .ms-contact-links {
        grid-template-columns: 1fr;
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
