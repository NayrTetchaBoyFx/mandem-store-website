import AdminPage from './AdminPage'
import { useEffect, useState } from 'react'
import {
  Search, ShoppingBag, Menu, X, ArrowRight,
  MessageCircle, ChevronDown, Lock, Plus,
  Pencil, Trash2, Upload, LogOut
} from 'lucide-react'
import { supabase } from './lib/supabase'
import yankeesCap from './assets/yankees-cap.png.png'
import mandemLogo from './assets/mandem-logo.png.png'
import './App.css'

function getProductImages(value: string | null): string[] {
  if (!value) return []
  try {
    const parsed = JSON.parse(value)
    if (Array.isArray(parsed)) {
      return parsed.filter((url): url is string =>
        typeof url === 'string' && url.trim().length > 0
      )
    }
  } catch {
    // Support existing single-image products.
  }
  return [value]
}

type Product = {
  id: string
  name: string
  category: string
  price: number
  image_url: string | null
  description: string
  stock: number
  is_active?: boolean
}

const initialProducts = [
  { name: 'NEW ERA Yankees Cap', category: 'Caps', price: 1500, description: 'Sky-blue adjustable snapback cap.', stock: 12 },
  { name: 'Jordan 4 Military Black', category: 'Sneakers', price: 1000, description: 'Air Jordan 4 Retro Military Black.', stock: 12 },
  { name: 'Jordan 4 Bred', category: 'Sneakers', price: 1000, description: 'Air Jordan 4 Retro Bred.', stock: 12 },
  { name: 'Jordan 4 Military Blue', category: 'Sneakers', price: 1000, description: 'Air Jordan 4 Retro Military Blue.', stock: 12 },
  { name: 'Jordan 4 White Oreo', category: 'Sneakers', price: 1000, description: 'Air Jordan 4 Retro White Oreo.', stock: 12 },
  { name: 'Jordan 1 Chicago', category: 'Sneakers', price: 1000, description: 'Air Jordan 1 Retro Chicago.', stock: 12 },
  { name: 'Jordan 1 Royal', category: 'Sneakers', price: 1000, description: 'Air Jordan 1 Retro Royal.', stock: 12 },
  { name: 'Jordan 1 Bred', category: 'Sneakers', price: 1000, description: 'Air Jordan 1 Retro Bred.', stock: 12 },
  { name: 'Jordan 1 Shadow', category: 'Sneakers', price: 1000, description: 'Air Jordan 1 Retro Shadow.', stock: 12 },
  { name: 'Air Force 1 Triple White', category: 'Sneakers', price: 1000, description: 'Nike Air Force 1 Triple White.', stock: 12 },
  { name: 'Air Force 1 Triple Black', category: 'Sneakers', price: 1000, description: 'Nike Air Force 1 Triple Black.', stock: 12 },
  { name: 'Air Force 1 White/Black', category: 'Sneakers', price: 1000, description: 'Nike Air Force 1 White and Black.', stock: 12 },
  { name: 'Air Force 1 White/Red', category: 'Sneakers', price: 1000, description: 'Nike Air Force 1 White and Red.', stock: 12 },
]

function StoreApp() {
  const [products, setProducts] = useState<Product[]>([])
  const [language, setLanguage] = useState<'en' | 'fr'>('en')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [adminOpen, setAdminOpen] = useState(false)
  const [userEmail, setUserEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isAdmin, setIsAdmin] = useState(false)
  const [loginError, setLoginError] = useState('')
  const [loading, setLoading] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [productCategory, setProductCategory] = useState('Sneakers')
  const [price, setPrice] = useState('1000')
  const [stock, setStock] = useState('12')
  const [description, setDescription] = useState('')
  const [photo, setPhoto] = useState<File | null>(null)

  const t = language === 'en'
    ? {
        home: 'Home', shop: 'Shop', about: 'About', contact: 'Contact',
        heroTag: 'STYLE â€¢ QUALITY â€¢ MORE', heroTitle: 'YOUR STYLE,',
        heroTitle2: 'YOUR STATEMENT.',
        heroText: 'Discover accessories that make every moment stylish.',
        explore: 'EXPLORE COLLECTION', collection: 'OUR COLLECTION',
        collectionText: 'Discover something made for your style.',
        all: 'All Products', search: 'Search products...',
        view: 'VIEW DETAILS', order: 'ORDER ON WHATSAPP',
        details: 'PRODUCT DETAILS', price: 'Price', close: 'Close',
        footer: 'Accessories â€¢ Style â€¢ More', newsletter: 'STYLE STARTS HERE.',
        available: 'Available for you', stock: 'In stock',
        noProducts: 'No products found.'
      }
    : {
        home: 'Accueil', shop: 'Boutique', about: 'Ã€ propos', contact: 'Contact',
        heroTag: 'STYLE â€¢ QUALITÃ‰ â€¢ PLUS', heroTitle: 'VOTRE STYLE,',
        heroTitle2: 'VOTRE SIGNATURE.',
        heroText: 'DÃ©couvrez des articles qui rendent chaque moment unique.',
        explore: 'DÃ‰COUVRIR LA COLLECTION', collection: 'NOTRE COLLECTION',
        collectionText: 'DÃ©couvrez des articles faits pour votre style.',
        all: 'Tous les produits', search: 'Rechercher un produit...',
        view: 'VOIR LES DÃ‰TAILS', order: 'COMMANDER SUR WHATSAPP',
        details: 'DÃ‰TAILS DU PRODUIT', price: 'Prix', close: 'Fermer',
        footer: 'Accessoires â€¢ Style â€¢ Plus', newsletter: 'LE STYLE COMMENCE ICI.',
        available: 'Disponible pour vous', stock: 'En stock',
        noProducts: 'Aucun produit trouvÃ©.'
      }

  async function loadProducts() {
    const { data, error } = await supabase
      .from('mandem_store_products')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Product loading error:', error.message)
      return
    }
    setProducts(data || [])
  }

  useEffect(() => {
    loadProducts()
  }, [])

  async function loginAdmin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setLoginError('')

    const { data, error } = await supabase.auth.signInWithPassword({
      email: userEmail,
      password
    })

    if (error || !data.user) {
      setLoginError('Login failed. Check your email and password.')
      setLoading(false)
      return
    }

    const { data: adminRecord, error: adminError } = await supabase
      .from('mandem_store_admins')
      .select('user_id')
      .eq('user_id', data.user.id)
      .maybeSingle()

    if (adminError || !adminRecord) {
      await supabase.auth.signOut()
      setLoginError('This account does not have administrator access.')
      setLoading(false)
      return
    }

    setIsAdmin(true)
    setPassword('')
    setLoginError('')

    const { count } = await supabase
      .from('mandem_store_products')
      .select('*', { count: 'exact', head: true })

    if (count === 0) {
      await supabase.from('mandem_store_products').insert(
        initialProducts.map((p) => ({
          ...p,
          image_url: null,
          is_active: true
        }))
      )
    }

    await loadProducts()
    setLoading(false)
  }

  async function logoutAdmin() {
    await supabase.auth.signOut()
    setIsAdmin(false)
    setAdminOpen(false)
    setEditingId(null)
    await loadProducts()
  }

  function resetForm() {
    setEditingId(null)
    setName('')
    setProductCategory('Sneakers')
    setPrice('1000')
    setStock('12')
    setDescription('')
    setPhoto(null)
  }

  function editProduct(product: Product) {
    setEditingId(product.id)
    setName(product.name)
    setProductCategory(product.category)
    setPrice(String(product.price))
    setStock(String(product.stock))
    setDescription(product.description || '')
    setPhoto(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function saveProduct(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    let imageUrl: string | null = null
    const existing = products.find((p) => p.id === editingId)

    if (photo) {
      const fileName = `${Date.now()}-${photo.name.replace(/[^a-zA-Z0-9.-]/g, '-')}`
      const { error: uploadError } = await supabase.storage
        .from('mandem-products')
        .upload(fileName, photo, { upsert: true })

      if (uploadError) {
        alert('Photo upload failed: ' + uploadError.message)
        setLoading(false)
        return
      }

      const { data: urlData } = supabase.storage
        .from('mandem-products')
        .getPublicUrl(fileName)

      imageUrl = urlData.publicUrl
    }

    const productData = {
      name,
      category: productCategory,
      price: Number(price),
      stock: Number(stock),
      description,
      ...(imageUrl ? { image_url: imageUrl } : {})
    }

    const result = editingId
      ? await supabase.from('mandem_store_products').update(productData).eq('id', editingId)
      : await supabase.from('mandem_store_products').insert({
          ...productData,
          image_url: imageUrl,
          is_active: true
        })

    if (result.error) {
      alert('Could not save product: ' + result.error.message)
    } else {
      alert('Product saved successfully!')
      resetForm()
      await loadProducts()
    }

    setLoading(false)
    void existing
  }

  async function deleteProduct(id: string) {
    if (!window.confirm('Are you sure you want to delete this product?')) return

    const { error } = await supabase
      .from('mandem_store_products')
      .delete()
      .eq('id', id)

    if (error) alert('Delete failed: ' + error.message)
    else await loadProducts()
  }

  const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))]
  const filteredProducts = products.filter((p) =>
    (category === 'All' || p.category === category) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  const orderOnWhatsApp = (product: Product) => {
    const message = `Hello MANDEM STORE! I would like to order: ${product.name}. Price: HTG ${product.price.toLocaleString()}.`
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank')
  }

  return (
    <div className="website">
      <header className="header">
        <a href="#home" className="brand">MANDEM<span>.</span><small>STORE</small></a>
        <nav className={menuOpen ? 'nav active' : 'nav'}>
          <a href="#home" onClick={() => setMenuOpen(false)}>{t.home}</a>
          <a href="#shop" onClick={() => setMenuOpen(false)}>{t.shop}</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>{t.about}</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>{t.contact}</a>
        </nav>
        <div className="header-actions">
          <button className="language-btn" onClick={() => setLanguage(language === 'en' ? 'fr' : 'en')}>
            {language === 'en' ? 'EN' : 'FR'} <ChevronDown size={15} />
          </button>
          <a href="#shop" className="bag-btn"><ShoppingBag size={20} /></a>
          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <span className="eyebrow">{t.heroTag}</span>
          <h1>{t.heroTitle}<br /><span>{t.heroTitle2}</span></h1>
          <p>{t.heroText}</p>
          <a href="#shop" className="primary-btn">{t.explore}<ArrowRight size={18} /></a>
        </div>
        <div className="hero-image logo-visual">
          <img src={mandemLogo} alt="Official MANDEM STORE logo" />
        </div>
      </section>

      <section className="shop-section" id="shop">
        <div className="section-heading">
          <div>
            <span className="eyebrow">{t.available}</span>
            <h2>{t.collection}</h2>
            <p>{t.collectionText}</p>
          </div>
        </div>
        <div className="shop-tools">
          <div className="search-box">
            <Search size={19} />
            <input placeholder={t.search} value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <div className="categories">
            {categories.map((item) => (
              <button key={item} className={category === item ? 'category active' : 'category'} onClick={() => setCategory(item)}>
                {item === 'All' ? t.all : item}
              </button>
            ))}
          </div>
        </div>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                {getProductImages(product.image_url)[0] ? (
                  <img src={getProductImages(product.image_url)[0]} alt={product.name} />
                ) : product.name.includes('Yankees') ? (
                  <img src={yankeesCap} alt={product.name} />
                ) : (
                  <div className="product-placeholder">MANDEM STORE</div>
                )}
                <button className="view-btn" onClick={() => {
                  setSelectedImageIndex(0)
                  setSelectedProduct(product)
                }}>{t.view}</button>
              </div>
              <div className="product-info">
                <span>{product.category}</span>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="product-bottom">
                  <strong>HTG {product.price.toLocaleString()}</strong>
                  <button className="quick-order" onClick={() => orderOnWhatsApp(product)} aria-label="Order on WhatsApp">
                    <MessageCircle size={19} />
                  </button>
                </div>
                <p>{t.stock}: {product.stock}</p>
              </div>
            </article>
          ))}
        </div>
        {filteredProducts.length === 0 && <p className="empty-message">{t.noProducts}</p>}
      </section>

      <section className="about-section" id="about">
        <span className="eyebrow">ABOUT MANDEM</span>
        <h2>{t.newsletter}</h2>
        <p>MANDEM STORE is your destination for accessories, style and everyday essentials.</p>
        <a href="#shop" className="text-link">DISCOVER MORE <ArrowRight size={16} /></a>
      </section>

      <section className="admin-entry">
        <button className="admin-link" onClick={() => setAdminOpen(!adminOpen)}>
          <Lock size={15} /> {adminOpen ? 'Close Admin' : 'Admin Access'}
        </button>
      </section>

      {adminOpen && (
        <section className="admin-panel">
          <div className="admin-heading">
            <div><span className="eyebrow">MANDEM STORE</span><h2>Admin Panel</h2></div>
            {isAdmin && <button className="admin-logout" onClick={logoutAdmin}><LogOut size={16} /> Logout</button>}
          </div>

          {!isAdmin ? (
            <form className="admin-form" onSubmit={loginAdmin}>
              <h3>Administrator Login</h3>
              <input type="email" placeholder="Admin email" value={userEmail} onChange={(e) => setUserEmail(e.target.value)} required />
              <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              {loginError && <p className="admin-error">{loginError}</p>}
              <button className="primary-btn" type="submit" disabled={loading}>{loading ? 'Please wait...' : 'Login'}</button>
            </form>
          ) : (
            <div className="admin-content">
              <form className="admin-form" onSubmit={saveProduct}>
                <h3>{editingId ? 'Edit Product' : 'Add New Product'}</h3>
                <input placeholder="Product name" value={name} onChange={(e) => setName(e.target.value)} required />
                <select value={productCategory} onChange={(e) => setProductCategory(e.target.value)}>
                  <option value="Sneakers">Sneakers</option>
                  <option value="Caps">Caps</option>
                  <option value="Accessories">Accessories</option>
                  <option value="Clothing">Clothing</option>
                  <option value="Other">Other</option>
                </select>
                <input type="number" min="0" placeholder="Price (HTG)" value={price} onChange={(e) => setPrice(e.target.value)} required />
                <input type="number" min="0" placeholder="Stock quantity" value={stock} onChange={(e) => setStock(e.target.value)} required />
                <textarea placeholder="Product description" value={description} onChange={(e) => setDescription(e.target.value)} />
                <label className="upload-label"><Upload size={17} /> Choose product photo
                  <input type="file" accept="image/*" onChange={(e) => setPhoto(e.target.files?.[0] || null)} />
                </label>
                {photo && <p className="admin-note">Selected: {photo.name}</p>}
                <div className="admin-form-actions">
                  <button className="primary-btn" type="submit" disabled={loading}>{loading ? 'Saving...' : editingId ? 'Update Product' : 'Add Product'} <Plus size={17} /></button>
                  {editingId && <button type="button" className="admin-cancel" onClick={resetForm}>Cancel</button>}
                </div>
              </form>

              <div className="admin-list">
                <h3>Products ({products.length})</h3>
                {products.map((p) => (
                  <div className="admin-product-row" key={p.id}>
                    <div><strong>{p.name}</strong><small>{p.category} Â· HTG {p.price.toLocaleString()} Â· Stock: {p.stock}</small></div>
                    <div className="admin-row-actions">
                      <button onClick={() => editProduct(p)} aria-label="Edit"><Pencil size={17} /></button>
                      <button onClick={() => deleteProduct(p.id)} aria-label="Delete"><Trash2 size={17} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      <footer className="footer" id="contact">
        <div>
          <a href="#home" className="brand footer-brand">MANDEM<span>.</span><small>STORE</small></a>
          <p>{t.footer}</p>
        </div>
        <div className="footer-links">
          <a href="#home">{t.home}</a><a href="#shop">{t.shop}</a><a href="#about">{t.about}</a>
        </div>
        <div className="social-links">
          <a href="https://wa.me/" target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={20} /></a>
        </div>
        <div className="copyright">Â© 2026 MANDEM STORE. All rights reserved.</div>
      </footer>

      {selectedProduct && (
        <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
          <div className="product-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProduct(null)}><X /></button>
            {getProductImages(selectedProduct.image_url).length > 0 ? (
              <div style={{ width: '100%', textAlign: 'center', padding: '12px' }}>
                <img
                  src={getProductImages(selectedProduct.image_url)[selectedImageIndex] || getProductImages(selectedProduct.image_url)[0]}
                  alt={selectedProduct.name}
                  style={{ width: '100%', maxHeight: '360px', objectFit: 'contain' }}
                />
                <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap', marginTop: '12px' }}>
                  {getProductImages(selectedProduct.image_url).map((url, index) => (
                    <button
                      type="button"
                      key={index}
                      onClick={() => setSelectedImageIndex(index)}
                      aria-label={`View product photo ${index + 1}`}
                      style={{
                        padding: '3px',
                        border: selectedImageIndex === index ? '2px solid #c00' : '1px solid #ccc',
                        borderRadius: '6px',
                        background: '#fff',
                        cursor: 'pointer'
                      }}
                    >
                      <img src={url} alt={`${selectedProduct.name} view ${index + 1}`} style={{ width: '65px', height: '65px', objectFit: 'contain' }} />
                    </button>
                  ))}
                </div>
              </div>
            ) : selectedProduct.name.includes('Yankees')
              ? <img src={yankeesCap} alt={selectedProduct.name} />
              : <div className="product-placeholder">MANDEM STORE</div>}
            <div className="modal-content">
              <span className="eyebrow">{t.details}</span>
              <h2>{selectedProduct.name}</h2>
              <p>{selectedProduct.description}</p>
              <strong>{t.price}: HTG {selectedProduct.price.toLocaleString()}</strong>
              <p>{t.stock}: {selectedProduct.stock}</p>
              <button className="primary-btn modal-order" onClick={() => orderOnWhatsApp(selectedProduct)}>
                <MessageCircle size={19} /> {t.order}
              </button>
              <button className="close-text" onClick={() => setSelectedProduct(null)}>{t.close}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function App() {
  if (window.location.pathname.replace(/\/+$/, '') === '/admin') return <AdminPage />
  return <StoreApp />
}

export default App

