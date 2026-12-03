(() => {
  if (location.pathname.startsWith('/admin')) return;

  const addFooter = () => {
    if (document.getElementById('mandem-contact-footer')) return;
    const root = document.getElementById('root');
    if (!root) return;

    const items = [
      {name:'WhatsApp', detail:'Chat with us', url:'https://wa.me/50931221734', color:'#25D366', icon:'◉'},
      {name:'Call Us', detail:'+509 3122 1734', url:'tel:+50931221734', color:'#55B7FF', icon:'☎'},
      {name:'Email', detail:'mandemstore.ht@gmail.com', url:'mailto:mandemstore.ht@gmail.com', color:'#eeeeee', icon:'✉'},
      {name:'Instagram', detail:'@mandemstoreht', url:'https://www.instagram.com/mandemstoreht/', color:'#E879A9', icon:'◎'},
      {name:'Facebook', detail:'Mandem StoreHt', url:'https://www.facebook.com/profile.php?id=61596841334694', color:'#6BA8FF', icon:'f'}
    ];

    const footer = document.createElement('footer');
    footer.id = 'mandem-contact-footer';
    footer.innerHTML = `
      <div class="ms-wrap">
        <div class="ms-heading">
          <div><strong class="ms-logo">MANDEM STORE</strong><p>STYLE • QUALITY • MORE</p></div>
          <div><h3>LET'S CONNECT</h3><span>Contact us for information and orders.</span></div>
        </div>
        <div class="ms-grid">
          ${items.map(item => `
            <a class="ms-card" href="${item.url}" target="${item.url.startsWith('http') ? '_blank' : '_self'}" rel="noopener noreferrer">
              <span class="ms-icon" style="color:${item.color}">${item.icon}</span>
              <span><strong>${item.name}</strong><small>${item.detail}</small></span>
            </a>
          `).join('')}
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
    #mandem-contact-footer{box-sizing:border-box;width:100%;margin-top:50px;padding:45px 22px 20px;background:#111;color:#fff;font-family:Arial,sans-serif}
    #mandem-contact-footer *{box-sizing:border-box}
    #mandem-contact-footer .ms-wrap{max-width:1150px;margin:auto}
    #mandem-contact-footer .ms-heading{display:flex;justify-content:space-between;gap:25px;margin-bottom:28px}
    #mandem-contact-footer .ms-logo{font-size:25px;letter-spacing:2px}
    #mandem-contact-footer .ms-heading p{color:#aaa;font-size:11px;letter-spacing:2px}
    #mandem-contact-footer h3{margin:0 0 8px;font-size:16px;letter-spacing:1px}
    #mandem-contact-footer .ms-heading span{color:#aaa;font-size:13px}
    #mandem-contact-footer .ms-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px}
    #mandem-contact-footer .ms-card{display:flex;align-items:center;gap:10px;min-width:0;padding:15px 10px;border:1px solid #383838;border-radius:12px;background:#1b1b1b;color:white;text-decoration:none;transition:.2s}
    #mandem-contact-footer .ms-card:hover{transform:translateY(-4px);background:#292929;border-color:#777}
    #mandem-contact-footer .ms-icon{display:flex;align-items:center;justify-content:center;flex:0 0 40px;width:40px;height:40px;border-radius:50%;background:#303030;font-size:23px;font-weight:bold}
    #mandem-contact-footer .ms-card strong{display:block;font-size:13px;margin-bottom:5px}
    #mandem-contact-footer .ms-card small{display:block;color:#aaa;font-size:10px;overflow-wrap:anywhere}
    #mandem-contact-footer .ms-bottom{display:flex;justify-content:space-between;gap:12px;margin-top:28px;padding-top:17px;border-top:1px solid #383838;color:#999;font-size:11px}
    @media(max-width:950px){#mandem-contact-footer .ms-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
    @media(max-width:600px){#mandem-contact-footer .ms-heading{flex-direction:column}#mandem-contact-footer .ms-grid{grid-template-columns:1fr}#mandem-contact-footer .ms-bottom{flex-direction:column}}
  `;
  document.head.appendChild(css);
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',addFooter);
  else addFooter();
})();
