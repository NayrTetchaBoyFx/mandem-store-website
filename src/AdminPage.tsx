import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'
import './AdminPage.css'

const ADMIN_EMAIL = 'ryandefende01051999@gmail.com'

type Product = {
  id: string | number
  name: string
  category: string
  price: number
  stock: number
  image_url: string | null
  description: string | null
  is_active: boolean
}

function readImageUrls(value: string | null): string[] {
  if (!value) return []
  try {
    const parsed = JSON.parse(value)
    if (Array.isArray(parsed)) {
      return parsed.filter((url): url is string =>
        typeof url === 'string' && url.trim().length > 0
      )
    }
  } catch {
    // Old products contain a single normal image URL.
  }
  return [value]
}

const emptyForm = {
  name: '',
  category: 'Caps',
  price: '1500',
  stock: '12',
  image_url: '',
  image_url_2: '',
  image_url_3: '',
  description: ''
}

export default function AdminPage() {
  const [session, setSession] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [email, setEmail] = useState(ADMIN_EMAIL)
  const [password, setPassword] = useState('')
  const [products, setProducts] = useState<Product[]>([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState<string | number | null>(null)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    let active = true

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return
      const current = data.session
      if (current?.user.email?.toLowerCase() === ADMIN_EMAIL) {
        setSession(current)
      } else if (current) {
        void supabase.auth.signOut()
      }
      setLoading(false)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, current) => {
      if (current?.user.email?.toLowerCase() === ADMIN_EMAIL) {
        setSession(current)
      } else {
        setSession(null)
      }
    })

    return () => {
      active = false
      listener.subscription.unsubscribe()
    }
  }, [])

  async function loadProducts() {
    const { data, error } = await supabase
      .from('mandem_store_products')
      .select('*')
      .order('name')

    if (error) {
      setMessage(error.message)
      return
    }

    setProducts(data || [])
  }

  useEffect(() => {
    if (session) void loadProducts()
  }, [session])

  async function login(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setMessage('')

    if (email.trim().toLowerCase() !== ADMIN_EMAIL) {
      setMessage('This email is not authorized.')
      setBusy(false)
      return
    }

    const { error } = await supabase.auth.signInWithPassword({
      email: ADMIN_EMAIL,
      password
    })

    if (error) setMessage(error.message)
    setBusy(false)
  }

  function editProduct(p: Product) {
    const images = readImageUrls(p.image_url)
    setEditingId(p.id)
    setForm({
      name: p.name,
      category: p.category,
      price: String(p.price),
      stock: String(p.stock),
      image_url: images[0] || '',
      image_url_2: images[1] || '',
      image_url_3: images[2] || '',
      description: p.description || ''
    })
    setImageFile(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function saveProduct(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setMessage('')

    try {
      let imageUrl = form.image_url.trim()

      if (imageFile) {
        const extension = imageFile.name.split('.').pop() || 'jpg'
        const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${extension}`

        const { error: uploadError } = await supabase.storage
          .from('mandem-products')
          .upload(fileName, imageFile, { upsert: true })

        if (uploadError) throw uploadError

        imageUrl = supabase.storage
          .from('mandem-products')
          .getPublicUrl(fileName).data.publicUrl
      }

      const imageUrls = [
        imageUrl,
        form.image_url_2.trim(),
        form.image_url_3.trim()
      ].filter(Boolean)

      const productData = {
        name: form.name.trim(),
        category: form.category,
        price: Number(form.price),
        stock: Number(form.stock),
        image_url: imageUrls.length ? JSON.stringify(imageUrls) : null,
        description: form.description.trim(),
        is_active: true
      }

      if (!productData.name || !Number.isFinite(productData.price) ||
          !Number.isFinite(productData.stock)) {
        throw new Error('Please complete the product information.')
      }

      const result = editingId
        ? await supabase.from('mandem_store_products')
            .update(productData).eq('id', editingId)
        : await supabase.from('mandem_store_products').insert(productData)

      if (result.error) throw result.error

      setForm(emptyForm)
      setEditingId(null)
      setImageFile(null)
      setMessage('Product saved successfully.')
      await loadProducts()
    } catch (error: any) {
      setMessage(error.message || 'Could not save product.')
    }

    setBusy(false)
  }

  async function removeProduct(id: string | number) {
    if (!window.confirm('Retire this product from the public store?')) return

    setBusy(true)
    const { error } = await supabase
      .from('mandem_store_products')
      .update({ is_active: false })
      .eq('id', id)

    setMessage(error ? error.message : 'Product removed from the store.')
    await loadProducts()
    setBusy(false)
  }

  async function changePassword(e: React.FormEvent) {
    e.preventDefault()
    setMessage('')

    if (newPassword.length < 8) {
      setMessage('Use at least 8 characters for the new password.')
      return
    }

    if (newPassword !== confirmPassword) {
      setMessage('The passwords do not match.')
      return
    }

    setBusy(true)
    const { error } = await supabase.auth.updateUser({ password: newPassword })
    setMessage(error ? error.message : 'Password changed successfully.')
    setNewPassword('')
    setConfirmPassword('')
    setBusy(false)
  }

  async function logout() {
    await supabase.auth.signOut()
    setSession(null)
  }

  if (loading) return <main className="admin-page">Loading...</main>

  if (!session) {
    return (
      <main className="admin-page">
        <form className="admin-login" onSubmit={login}>
          <h1>MANDEM STORE</h1>
          <p>Private Administration</p>
          <label>Email</label>
          <input value={email} onChange={e => setEmail(e.target.value)} type="email" required />
          <label>Password</label>
          <input value={password} onChange={e => setPassword(e.target.value)} type="password" required />
          {message && <p className="admin-message">{message}</p>}
          <button disabled={busy}>{busy ? 'Please wait...' : 'SIGN IN'}</button>
          <a href="/">Back to Store</a>
        </form>
      </main>
    )
  }

  return (
    <main className="admin-page">
      <header className="admin-header">
        <div>
          <h1>MANDEM STORE ADMIN</h1>
          <p>{ADMIN_EMAIL}</p>
        </div>
        <button type="button" className="admin-secondary" onClick={logout}>LOG OUT</button>
      </header>

      {message && <p className="admin-message">{message}</p>}

      <section className="admin-panel">
        <h2>{editingId ? 'Edit Product' : 'Add New Product'}</h2>
        <form className="admin-form" onSubmit={saveProduct}>
          <label>Product name</label>
          <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />

          <label>Category</label>
          <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
            <option>Caps</option>
            <option>Sneakers</option>
            <option>Accessories</option>
            <option>Other</option>
          </select>

          <div className="admin-two">
            <div>
              <label>Price (HTG)</label>
              <input type="number" min="0" required value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
            </div>
            <div>
              <label>Quantity in stock</label>
              <input type="number" min="0" required value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} />
            </div>
          </div>

          <label>Product photo</label>
          <input type="file" accept="image/*" onChange={e => setImageFile(e.target.files?.[0] || null)} />
          <label>Or paste an image URL</label>
          <input value={form.image_url} onChange={e => setForm({ ...form, image_url: e.target.value })} placeholder="https://... Front view" />

          <label>Second photo URL (Back view)</label>
          <input value={form.image_url_2} onChange={e => setForm({ ...form, image_url_2: e.target.value })} placeholder="https://..." />

          <label>Third photo URL (Side view)</label>
          <input value={form.image_url_3} onChange={e => setForm({ ...form, image_url_3: e.target.value })} placeholder="https://..." />

          <label>Description</label>
          <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />

          <button disabled={busy}>{busy ? 'Saving...' : editingId ? 'SAVE CHANGES' : 'ADD PRODUCT'}</button>
          {editingId && (
            <button type="button" className="admin-secondary" onClick={() => {
              setEditingId(null)
              setForm(emptyForm)
              setImageFile(null)
            }}>CANCEL EDIT</button>
          )}
        </form>
      </section>

      <section className="admin-panel">
        <h2>Products ({products.filter(p => p.is_active).length})</h2>
        <div className="admin-products">
          {products.filter(p => p.is_active).map(p => (
            <article className="admin-product" key={p.id}>
              {p.image_url && <img src={p.image_url} alt={p.name} />}
              <div className="admin-product-info">
                <strong>{p.name}</strong>
                <span>{p.category} · HTG {Number(p.price).toLocaleString()}</span>
                <span>Stock: {p.stock}</span>
                <div className="admin-actions">
                  <button type="button" onClick={() => editProduct(p)}>EDIT</button>
                  <button type="button" className="admin-danger" onClick={() => removeProduct(p.id)}>REMOVE</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="admin-panel">
        <h2>Change Password</h2>
        <form className="admin-form" onSubmit={changePassword}>
          <label>New password</label>
          <input type="password" minLength={8} value={newPassword} onChange={e => setNewPassword(e.target.value)} required />
          <label>Confirm new password</label>
          <input type="password" minLength={8} value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required />
          <button disabled={busy}>CHANGE PASSWORD</button>
        </form>
      </section>
    </main>
  )
}


