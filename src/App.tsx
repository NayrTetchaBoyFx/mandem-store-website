
import { useState } from 'react'
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  ArrowRight,
  MessageCircle,
  ChevronDown,
} from 'lucide-react'
import yankeesCap from './assets/yankees-cap.png.png'
import './App.css'

type Product = {
  id: number
  name: string
  category: string
  price: number
  image: string
  description: string
  stock: number
}

const products: Product[] = [
  {
    id: 1,
    name: 'NEW ERA Yankees Cap',
    category: 'Caps',
    price: 1500,
    image: yankeesCap,
    description: 'Sky-blue cap with YANKEES lettering on the front and New Era logo on the side. Curved brim.',
    stock: 12
  }
]

const translations = {
  en: {
    home: 'Home',
    shop: 'Shop',
    about: 'About',
    contact: 'Contact',
    heroTag: 'STYLE • QUALITY • MORE',
    heroTitle: 'YOUR STYLE,',
    heroTitle2: 'YOUR STATEMENT.',
    heroText: 'Discover accessories that make every moment stylish.',
    explore: 'EXPLORE COLLECTION',
    collection: 'OUR COLLECTION',
    collectionText: 'Discover something made for your style.',
    all: 'All Products',
    search: 'Search products...',
    view: 'VIEW DETAILS',
    order: 'ORDER ON WHATSAPP',
    details: 'PRODUCT DETAILS',
    price: 'Price',
    close: 'Close',
    footer: 'Accessories • Style • More',
    newsletter: 'STYLE STARTS HERE.',
    available: 'Available for you',
    stock: 'In stock',
    colors: 'Sky blue',
    noProducts: 'No products found.',
    description: 'Sky blue • YANKEES front • Curved brim'
  },
  fr: {
    home: 'Accueil',
    shop: 'Boutique',
    about: 'À propos',
    contact: 'Contact',
    heroTag: 'STYLE • QUALITÉ • PLUS',
    heroTitle: 'VOTRE STYLE,',
    heroTitle2: 'VOTRE SIGNATURE.',
    heroText: 'Découvrez des accessoires qui rendent chaque moment unique.',
    explore: 'DÉCOUVRIR LA COLLECTION',
    collection: 'NOTRE COLLECTION',
    collectionText: 'Découvrez des articles faits pour votre style.',
    all: 'Tous les produits',
    search: 'Rechercher un produit...',
    view: 'VOIR LES DÉTAILS',
    order: 'COMMANDER SUR WHATSAPP',
    details: 'DÉTAILS DU PRODUIT',
    price: 'Prix',
    close: 'Fermer',
    footer: 'Accessoires • Style • Plus',
    newsletter: 'LE STYLE COMMENCE ICI.',
    available: 'Disponible pour vous',
    stock: 'En stock',
    colors: 'Bleu ciel',
    noProducts: 'Aucun produit trouvé.',
    description: 'Bleu ciel • YANKEES devant • Visière courbée'
  }
}

function App() {
  const [language, setLanguage] = useState<'en' | 'fr'>('en')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)

  const t = translations[language]

  const categories = ['All', 'Caps']

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === 'All' || product.category === category

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase())

    return matchesCategory && matchesSearch
  })

  const orderOnWhatsApp = (product: Product) => {
    const message = `Hello MANDEM STORE! I would like to order: ${product.name}. Price: HTG ${product.price.toLocaleString()}.`
    window.open(
      `https://wa.me/?text=${encodeURIComponent(message)}`,
      '_blank'
    )
  }

  return (
    <div className="website">

      {/* HEADER */}
      <header className="header">
        <a href="#home" className="brand">
          MANDEM<span>.</span>
          <small>STORE</small>
        </a>

        <nav className={menuOpen ? 'nav active' : 'nav'}>
          <a href="#home" onClick={() => setMenuOpen(false)}>{t.home}</a>
          <a href="#shop" onClick={() => setMenuOpen(false)}>{t.shop}</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>{t.about}</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>{t.contact}</a>
        </nav>

        <div className="header-actions">
          <button
            className="language-btn"
            onClick={() => setLanguage(language === 'en' ? 'fr' : 'en')}
          >
            {language === 'en' ? 'EN' : 'FR'}
            <ChevronDown size={15} />
          </button>

          <a href="#shop" className="bag-btn">
            <ShoppingBag size={20} />
          </a>

          <button
            className="menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="eyebrow">{t.heroTag}</span>

          <h1>
            {t.heroTitle}
            <br />
            <span>{t.heroTitle2}</span>
          </h1>

          <p>{t.heroText}</p>

          <a href="#shop" className="primary-btn">
            {t.explore}
            <ArrowRight size={18} />
          </a>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1200"
            alt="MANDEM fashion collection"
          />
          <div className="hero-label">
            <span>MANDEM STORE</span>
            <strong>NEW COLLECTION</strong>
          </div>
        </div>
      </section>

      {/* COLLECTION */}
      <section className="shop-section" id="shop">
        <div className="section-heading">
          <div>
            <span className="eyebrow">{t.available}</span>
            <h2>{t.collection}</h2>
            <p>{t.collectionText}</p>
          </div>
        </div>

        {/* SEARCH */}
        <div className="shop-tools">
          <div className="search-box">
            <Search size={19} />
            <input
              type="text"
              placeholder={t.search}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="categories">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? 'category active' : 'category'}
                onClick={() => setCategory(item)}
              >
                {item === 'All' ? t.all : item}
              </button>
            ))}
          </div>
        </div>

        {/* PRODUCTS */}
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <button
                  className="view-btn"
                  onClick={() => setSelectedProduct(product)}
                >
                  {t.view}
                </button>
              </div>

              <div className="product-info">
                <span>{product.category}</span>
                <h3>{product.name}</h3>
                <p>{t.description}</p>

                <div className="product-bottom">
                  <strong>
                    HTG {product.price.toLocaleString()}
                  </strong>

                  <button
                    className="quick-order"
                    onClick={() => orderOnWhatsApp(product)}
                    aria-label="Order on WhatsApp"
                  >
                    <MessageCircle size={19} />
                  </button>
                </div>

                <p>{t.stock}: {product.stock} | {t.colors}</p>
              </div>
            </article>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="empty-message">{t.noProducts}</p>
        )}
      </section>

      {/* ABOUT */}
      <section className="about-section" id="about">
        <span className="eyebrow">ABOUT MANDEM</span>
        <h2>{t.newsletter}</h2>
        <p>
          MANDEM STORE is your destination for accessories,
          style and everyday essentials.
        </p>
        <a href="#shop" className="text-link">
          DISCOVER MORE <ArrowRight size={16} />
        </a>
      </section>

      {/* FOOTER */}
      <footer className="footer" id="contact">
        <div>
          <a href="#home" className="brand footer-brand">
            MANDEM<span>.</span>
            <small>STORE</small>
          </a>
          <p>{t.footer}</p>
        </div>

        <div className="footer-links">
          <a href="#home">{t.home}</a>
          <a href="#shop">{t.shop}</a>
          <a href="#about">{t.about}</a>
        </div>

        <div className="social-links">
          <a
            href="https://wa.me/"
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
          >
            <MessageCircle size={20} />
          </a>
        </div>

        <div className="copyright">
          © 2026 MANDEM STORE. All rights reserved.
        </div>
      </footer>

      {/* PRODUCT DETAILS MODAL */}
      {selectedProduct && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="product-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedProduct(null)}
            >
              <X />
            </button>

            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
            />

            <div className="modal-content">
              <span className="eyebrow">{t.details}</span>
              <h2>{selectedProduct.name}</h2>
              <p>{t.description}</p>

              <strong>
                {t.price}: HTG {selectedProduct.price.toLocaleString()}
              </strong>

              <p>{t.stock}: {selectedProduct.stock}</p>

              <button
                className="primary-btn modal-order"
                onClick={() => orderOnWhatsApp(selectedProduct)}
              >
                <MessageCircle size={19} />
                {t.order}
              </button>

              <button
                className="close-text"
                onClick={() => setSelectedProduct(null)}
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}

export default App
