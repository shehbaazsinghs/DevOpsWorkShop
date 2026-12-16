import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BarChart3, Bitcoin, Check,
  ChevronDown, CircleDollarSign, Globe2, LockKeyhole, Menu, MoveUpRight,
  ShieldCheck, Sparkles, Wallet, X,
} from 'lucide-react';
import './styles.css';

const A = '/assets/images/';

function Button({ children, href = '#markets', variant = 'primary', ...props }) {
  return <a className={`button button-${variant}`} href={href} {...props}>{children}<ArrowRight size={16} /></a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const nav = [['Markets', '#markets'], ['About', '#about'], ['Learn', '#learn'], ['Contact', '#contact']];
  return <header className="header"><div className="container nav-wrap">
    <a className="brand" href="#home" aria-label="Coinly home"><span className="brand-mark"><CircleDollarSign size={25} /></span><span>coinly<span className="brand-dot">.</span></span></a>
    <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    <nav className={open ? 'nav-links nav-open' : 'nav-links'}>{nav.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}</nav>
    <a className="nav-cta" href="#contact">Get started <MoveUpRight size={15} /></a>
  </div></header>;
}

function Hero() {
  return <section className="hero" id="home"><div className="hero-glow" /><div className="container hero-grid">
    <div className="hero-copy"><div className="eyebrow"><span className="live-dot" /> A clearer view of crypto</div>
      <h1>Make your next move <span>count.</span></h1>
      <p className="hero-sub">Explore the digital asset landscape with a smarter starting point. Discover the market, learn the basics, and build confidence at your own pace.</p>
      <div className="hero-actions"><Button>Explore the market</Button><a className="text-link" href="#about"><span className="play">▶</span> Discover Coinly</a></div>
      <div className="hero-proof"><div className="proof-avatars"><span>J</span><span>M</span><span>A</span><span>+</span></div><div><strong>A community that keeps learning</strong><small>Clear insights for curious investors</small></div></div>
    </div>
    <div className="hero-visual"><div className="visual-grid" />
      <div className="orbit orbit-one" /><div className="orbit orbit-two" />
      <div className="coin coin-bitcoin"><Bitcoin size={37} /></div><div className="coin coin-eth">◆</div><div className="coin coin-sol">≋</div>
      <div className="market-card"><div className="market-card-top"><span className="coin-icon btc-icon"><Bitcoin size={15} /></span><div><strong>Bitcoin</strong><small>BTC / USD</small></div><span className="market-change"><ArrowUpRight size={14} /> 2.84%</span></div>
        <div className="market-price">$67,438<span>.20</span></div><div className="market-note">Illustrative market snapshot</div>
        <svg className="chart" viewBox="0 0 420 124" role="img" aria-label="Illustrative upward market trend"><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#69e3bd" stopOpacity=".23"/><stop offset="1" stopColor="#69e3bd" stopOpacity="0"/></linearGradient></defs><path d="M0 100 C22 94 27 83 48 88 S78 101 95 78 S128 79 143 67 S162 73 181 61 S207 69 222 51 S253 62 274 44 S299 55 319 35 S345 43 361 25 S394 34 420 7 V124 H0Z" fill="url(#chartFill)"/><path d="M0 100 C22 94 27 83 48 88 S78 101 95 78 S128 79 143 67 S162 73 181 61 S207 69 222 51 S253 62 274 44 S299 55 319 35 S345 43 361 25 S394 34 420 7" fill="none" stroke="#69e3bd" strokeWidth="2.5" strokeLinecap="round"/></svg>
        <div className="chart-labels"><span>9:00</span><span>12:00</span><span>15:00</span><span>18:00</span><span>21:00</span></div>
      </div><div className="floating-tag tag-top"><span className="tag-icon">↗</span><span><strong>Market insights</strong><small>All in one place</small></span></div><div className="floating-tag tag-bottom"><span className="tag-icon purple">✦</span><span><strong>Learn as you go</strong><small>Made for every level</small></span></div>
    </div>
  </div><div className="container trust-strip"><span>BUILT FOR THE CURIOUS</span><i /><span>Digital assets</span><i /><span>Market education</span><i /><span>Security awareness</span><i /><span>Long-term thinking</span></div></section>;
}

const assets = [
  { name: 'Bitcoin', ticker: 'BTC', price: '$67,438.20', change: '+2.84%', positive: true, icon: '₿', color: 'orange', bars: [22,30,25,42,32,48,37,57,50,68,54,76,69,86,79,100] },
  { name: 'Ethereum', ticker: 'ETH', price: '$3,521.08', change: '+1.62%', positive: true, icon: '◆', color: 'violet', bars: [33,25,38,34,49,41,54,47,63,52,71,65,78,71,88,82] },
  { name: 'Solana', ticker: 'SOL', price: '$182.64', change: '−0.48%', positive: false, icon: '≋', color: 'mint', bars: [75,82,67,72,58,64,49,56,43,48,36,42,29,35,22,28] },
  { name: 'Cardano', ticker: 'ADA', price: '$0.6421', change: '+0.93%', positive: true, icon: '●', color: 'blue', bars: [24,31,28,39,34,49,43,55,48,61,56,74,65,80,74,93] },
];

function Sparkline({ bars, positive }) {
  return <div className="sparkline" aria-hidden="true">{bars.map((h, i) => <span key={i} style={{ height: `${h}%` }} className={i === bars.length - 1 ? 'bar-current' : ''} />)}</div>;
}

function Markets() {
  return <section className="section markets-section" id="markets"><div className="container"><div className="section-heading heading-row"><div><span className="eyebrow">THE MARKET, AT A GLANCE</span><h2>Big names. <span>Clear picture.</span></h2><p>A quick introduction to some of the best-known digital assets.</p></div><a className="text-link market-link" href="#learn">Explore market basics <ArrowRight size={16} /></a></div>
    <div className="market-table"><div className="market-head"><span>ASSET</span><span>PRICE</span><span>24H CHANGE</span><span>LAST 7 DAYS</span><span /></div>{assets.map((asset) => <div className="asset-row" key={asset.ticker}><div className="asset-name"><span className={`asset-icon ${asset.color}`}>{asset.icon}</span><span><strong>{asset.name}</strong><small>{asset.ticker}</small></span></div><strong className="asset-price">{asset.price}</strong><span className={asset.positive ? 'change positive' : 'change negative'}>{asset.positive ? <ArrowUpRight size={15} /> : <ArrowDownRight size={15} />}{asset.change}</span><Sparkline bars={asset.bars} positive={asset.positive} /><button className="row-arrow" aria-label={`Learn about ${asset.name}`}><ArrowRight size={17} /></button></div>)}</div>
    <p className="disclaimer">Prices and charts are illustrative examples for design purposes only. They are not live market data or investment advice.</p>
  </div></section>;
}

const features = [
  { icon: <BarChart3 />, number: '01', title: 'See the bigger picture', copy: 'Get familiar with how digital assets move, what market trends mean, and which signals are worth paying attention to.' },
  { icon: <ShieldCheck />, number: '02', title: 'Learn with confidence', copy: 'Build a stronger foundation with simple explanations of wallets, security, and the technology behind crypto.' },
  { icon: <Wallet />, number: '03', title: 'Start at your own pace', copy: 'No pressure, no jargon overload. Explore the concepts and tools that matter to you, when you are ready.' },
];
function About() {
  return <section className="section about-section" id="about"><div className="container about-grid"><div className="about-art"><div className="art-ring ring-a"/><div className="art-ring ring-b"/><div className="art-globe"><Globe2 size={112} strokeWidth={1.15}/><span className="globe-shine"/></div><span className="art-star star-a">✦</span><span className="art-star star-b">✧</span><span className="art-orbit-label">CURIOSITY → CLARITY</span><div className="art-note"><Sparkles size={15}/><span>Better questions.<br/><strong>Better perspective.</strong></span></div></div>
    <div className="about-copy"><span className="eyebrow">A MORE THOUGHTFUL APPROACH</span><h2>Crypto can feel complex. <span>Getting started shouldn’t.</span></h2><p>Coinly is a welcoming place to explore digital currencies and the ideas shaping a new financial landscape. Start with the fundamentals, take a closer look at the market, and keep learning.</p><a className="text-link" href="#learn">Our approach <ArrowRight size={16}/></a>
      <div className="feature-list">{features.map(f=><div className="feature-item" key={f.number}><div className="feature-icon">{f.icon}</div><div><div className="feature-title"><h3>{f.title}</h3><span>{f.number}</span></div><p>{f.copy}</p></div></div>)}</div>
    </div></div></section>;
}

const milestones = [
  { year: '2009', title: 'A new kind of money', copy: 'Bitcoin introduces a peer-to-peer digital currency, powered by a public blockchain.' },
  { year: '2015', title: 'Programmable blockchains', copy: 'Ethereum expands the idea with a network built to support applications and smart contracts.' },
  { year: '2020', title: 'A wider conversation', copy: 'Digital assets attract new attention as institutions and everyday users explore the space.' },
  { year: 'Today', title: 'Still taking shape', copy: 'The ecosystem continues to evolve, bringing new ideas, opportunities, and questions.' },
];
function Learn() {
  return <section className="section learn-section" id="learn"><div className="container"><div className="section-heading centered"><span className="eyebrow">A QUICK JOURNEY</span><h2>A little context <span>goes a long way.</span></h2><p>Crypto is still young. Here are a few moments that helped shape the landscape.</p></div><div className="timeline">{milestones.map((m,i)=><article className="timeline-item" key={m.year}><span className="timeline-dot">{i===0?<Bitcoin size={17}/>:i===1?'◆':i===2?<Globe2 size={16}/>:<Sparkles size={16}/>}</span><span className="timeline-year">{m.year}</span><h3>{m.title}</h3><p>{m.copy}</p></article>)}</div><p className="timeline-footnote"><LockKeyhole size={14}/> Education first. Always do your own research before making financial decisions.</p></div></section>;
}

const stories = [
  { image: 'blog1.png', category: 'THE BASICS', time: '6 MIN READ', title: 'Bitcoin halving: a simple guide to the event', copy: 'Understand what a halving is, why it happens, and why the crypto community follows it closely.' },
  { image: 'blog2.png', category: 'TECHNOLOGY', time: '8 MIN READ', title: 'How blockchain is changing the way we think', copy: 'A practical introduction to distributed ledgers and the ideas behind this growing technology.' },
  { image: 'blog3.png', category: 'MARKET INSIGHTS', time: '5 MIN READ', title: 'Build a calmer approach to market volatility', copy: 'A few useful principles for staying informed when prices move and headlines get loud.' },
];
function Stories() {
  return <section className="section stories-section"><div className="container"><div className="section-heading heading-row"><div><span className="eyebrow">THE COINLY JOURNAL</span><h2>Learn a little <span>every day.</span></h2><p>Fresh perspectives to help make the complex feel more approachable.</p></div><a className="text-link market-link" href="#contact">Explore the journal <ArrowRight size={16}/></a></div><div className="story-grid">{stories.map((s,i)=><article className="story-card" key={s.image}><a href="#contact" className="story-image"><img src={`${A}${s.image}`} alt=""/><span className="story-index">0{i+1}</span></a><div className="story-meta"><span>{s.category}</span><span>{s.time}</span></div><h3><a href="#contact">{s.title}</a></h3><p>{s.copy}</p><a className="story-read" href="#contact">Read the story <ArrowRight size={15}/></a></article>)}</div></div></section>;
}

function Contact() {
  const [sent, setSent] = useState(false);
  function submit(e) { e.preventDefault(); setSent(true); e.currentTarget.reset(); }
  return <section className="section contact-section" id="contact"><div className="container contact-panel"><div className="contact-copy"><span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span><h2>Stay curious.<br/><span>Stay in the know.</span></h2><p>Get thoughtful crypto explainers and market education in your inbox. No hype, just helpful perspective.</p><div className="contact-points"><span><Check size={15}/> Occasional, useful updates</span><span><Check size={15}/> Unsubscribe whenever you like</span></div></div><form className="subscribe-form" onSubmit={submit}><label htmlFor="email">Your email address</label><div className="input-wrap"><input required type="email" id="email" placeholder="you@example.com"/><button type="submit" aria-label="Subscribe"><ArrowRight size={18}/></button></div>{sent?<p className="form-message"><Check size={15}/> Thanks for your interest. This demo does not send or store email addresses.</p>:<p className="form-hint">By subscribing, you agree to receive Coinly updates.</p>}</form><div className="panel-orb"/></div></section>;
}

function Footer() {
  return <footer className="footer"><div className="container footer-main"><div className="footer-brand"><a className="brand" href="#home"><span className="brand-mark"><CircleDollarSign size={24}/></span><span>coinly<span className="brand-dot">.</span></span></a><p>A clearer starting point for exploring the world of digital assets.</p></div><div className="footer-nav"><div><strong>EXPLORE</strong><a href="#markets">Markets</a><a href="#about">About us</a><a href="#learn">Learn</a></div><div><strong>CONNECT</strong><a href="#contact">Contact</a><a href="#contact">Newsletter</a><a href="#learn">Resources</a></div></div></div><div className="container footer-bottom"><span>© 2026 Coinly. Built for learning.</span><span>Educational content only. Not financial advice.</span><a href="#home">Back to top ↑</a></div></footer>;
}

function App() {
  return <><Header/><main><Hero/><Markets/><About/><Learn/><Stories/><Contact/></main><Footer/></>;
}

createRoot(document.getElementById('root')).render(<App/>);
