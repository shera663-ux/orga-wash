import { useState } from 'react'
import { Menu, Search, ShoppingCart, ChevronDown, ArrowRight, FlaskConical, Package, Sparkles, ShieldCheck, Truck, X } from 'lucide-react'

const categories = [
  { name: 'Laundry Chemicals', detail: 'Detergents, boosters & wash solutions', icon: FlaskConical },
  { name: 'Dry-Cleaning Supplies', detail: 'Professional cleaning essentials', icon: Sparkles },
  { name: 'Fabric Care', detail: 'Finishing, softening & stain care', icon: ShieldCheck },
  { name: 'Packaging Materials', detail: 'Garment covers, bags & accessories', icon: Package },
]

const products = [
  { name: 'Commercial Laundry Detergent', type: 'Laundry Chemicals', size: 'Available in multiple pack sizes', tag: 'B2B & retail' },
  { name: 'Fabric Softener Concentrate', type: 'Fabric Care', size: 'Bulk and standard packs', tag: 'Popular category' },
  { name: 'Garment Cover Bags', type: 'Packaging Materials', size: 'Multiple sizes and quantities', tag: 'Bulk orders' },
]

function BrandMark() {
  return <a className="brand" href="#" aria-label="ORGA WASH home">
    <span className="brand-icon"><FlaskConical size={27} strokeWidth={2.2}/><i /></span>
    <span className="brand-words"><strong><b>ORGA</b> <em>WASH</em></strong><small>PROFESSIONAL SUPPLY SOLUTIONS</small></span>
  </a>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')
  const filtered = products.filter(p => `${p.name} ${p.type}`.toLowerCase().includes(query.toLowerCase()))

  return <div className="site-shell">
    <div className="top-strip">Professional supplies for laundries, dry cleaners & businesses across India</div>
    <header className="header">
      <BrandMark />
      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        <a className="active" href="#home" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#categories" onClick={() => setMenuOpen(false)}>Categories</a>
        <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        <a href="#business" onClick={() => setMenuOpen(false)}>For Businesses</a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
      </nav>
      <div className="header-actions">
        <button className="icon-button" aria-label="Shopping cart"><ShoppingCart size={19}/><span>0</span></button>
        <a className="header-cta" href="#contact">Get a Quote <ArrowRight size={16}/></a>
      </div>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span/> PROFESSIONAL LAUNDRY & DRY-CLEANING SUPPLIES</div>
          <h1>Everything your laundry business needs.<br/><span>All in one place.</span></h1>
          <p>Explore professional cleaning chemicals, fabric-care essentials and garment packaging supplies for businesses and homes across India.</p>
          <div className="hero-buttons"><a className="button primary" href="#categories">Explore Products <ArrowRight size={17}/></a><a className="button secondary" href="#business">Business Enquiry</a></div>
          <div className="trust-row"><span><ShieldCheck size={17}/> Quality-focused range</span><span><Truck size={17}/> India-wide enquiries</span></div>
        </div>
        <div className="hero-art" aria-label="Laundry supplies illustration">
          <div className="orb orb-one"/><div className="orb orb-two"/>
          <div className="bottle bottle-blue"><div className="cap"/><div className="bottle-label"><span>ORGA</span><b>WASH</b><small>LAUNDRY CARE</small></div></div>
          <div className="bottle bottle-green"><div className="cap"/><div className="bottle-label"><span>FABRIC</span><b>CARE</b><small>PROFESSIONAL</small></div></div>
          <div className="towel towel-one"/><div className="towel towel-two"/><div className="bubble bubble-one"/><div className="bubble bubble-two"/>
          <div className="art-caption">CLEANING <i/> CARE <i/> PACKAGING</div>
        </div>
      </section>

      <section className="benefits">
        <div><ShieldCheck/><span><b>Professional range</b><small>For everyday operations</small></span></div>
        <div><FlaskConical/><span><b>Product information</b><small>Clear details & specifications</small></span></div>
        <div><Package/><span><b>Bulk enquiries</b><small>Support for business buyers</small></span></div>
        <div><Truck/><span><b>Made for India</b><small>Serving customers across India</small></span></div>
      </section>

      <section className="section categories" id="categories">
        <div className="section-heading"><div><div className="eyebrow">SHOP BY DEPARTMENT</div><h2>Supplies for every <span>wash cycle.</span></h2></div><a href="#contact">Need help choosing? <ArrowRight size={16}/></a></div>
        <div className="category-grid">{categories.map(({name, detail, icon: Icon}, i) => <a className="category-card" href="#contact" key={name}>
          <div className={`category-icon icon-${i}`}><Icon size={27}/></div><h3>{name}</h3><p>{detail}</p><span className="card-arrow"><ArrowRight size={17}/></span>
        </a>)}</div>
      </section>

      <section className="business-band" id="business">
        <div><div className="eyebrow light">FOR COMMERCIAL BUYERS</div><h2>Buying for a business?</h2><p>Tell us what your laundry, dry-cleaning or hospitality operation needs. Ask about bulk quantities and product recommendations.</p></div>
        <a className="button white-button" href="#contact">Request a Business Quote <ArrowRight size={17}/></a>
      </section>

      <section className="section products" id="about">
        <div className="section-heading"><div><div className="eyebrow">EXPLORE OUR RANGE</div><h2>Popular product <span>categories.</span></h2></div>
          <label className="search-box"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search sample catalogue"/></label>
        </div>
        <div className="product-grid">{filtered.map(p => <article className="product-card" key={p.name}>
          <div className="product-visual"><div className="sample-pack"><span>ORGA</span><b>WASH</b><small>{p.type.toUpperCase()}</small></div><span className="product-tag">{p.tag}</span></div>
          <div className="product-info"><small>{p.type}</small><h3>{p.name}</h3><p>{p.size}</p><a href="#contact">Enquire for details <ArrowRight size={15}/></a></div>
        </article>)}
        {filtered.length === 0 && <p className="empty-state">No sample items match that search.</p>}</div>
        <p className="catalogue-note">Product names and pack visuals shown here are placeholders. We'll replace them with your actual catalogue, specifications and approved product photographs.</p>
      </section>

      <section className="contact-section" id="contact"><div><div className="eyebrow">LET'S WORK TOGETHER</div><h2>Need the right supplies<br/><span>for your business?</span></h2><p>Share your requirements and our team can help you find the right products.</p></div>
        <form className="contact-card" onSubmit={e => {e.preventDefault(); alert('This is a design preview. We will connect the enquiry form after backend setup.')}}>
          <h3>Send an enquiry</h3><input required placeholder="Your name"/><input required type="tel" placeholder="Mobile number"/><input type="email" placeholder="Email address"/><textarea placeholder="What products are you looking for?"/><button className="button primary" type="submit">Submit enquiry <ArrowRight size={16}/></button><small>Demo form — submission is not connected yet.</small>
        </form>
      </section>
    </main>
    <footer><BrandMark/><p>Professional laundry, dry-cleaning and packaging supplies.</p><span>© {new Date().getFullYear()} ORGA WASH. Brand and product details subject to final approval.</span></footer>
  </div>
}
