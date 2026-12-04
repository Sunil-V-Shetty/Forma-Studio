import React, { useMemo, useState } from 'react';
import './formastudio.css';

const palettes = [
  { name: 'Clementine', colors: ['#e56b4d', '#20221f', '#f4eddf', '#b8c5f4'] },
  { name: 'Blue hour', colors: ['#4563df', '#20221f', '#f4eddf', '#f2b382'] },
  { name: 'Wildflower', colors: ['#9365bd', '#27212d', '#f5eee9', '#e9a0a0'] },
  { name: 'Olive grove', colors: ['#728344', '#20221f', '#f2efe4', '#e7a35f'] },
];

const styles = ['Modern', 'Playful', 'Refined'];
const escapeXml = (value) => value.replace(/[&<>"']/g, (character) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&apos;',
}[character]));
const concepts = [
  { name: 'The orbit', shape: 'orbit' },
  { name: 'The bloom', shape: 'bloom' },
  { name: 'The frame', shape: 'frame' },
];

function Mark({ shape, color, className = '' }) {
  if (shape === 'bloom') {
    return (
      <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5].map((petal) => (
          <ellipse key={petal} cx="32" cy="17" rx="8" ry="13" fill={color} transform={`rotate(${petal * 60} 32 32)`} />
        ))}
        <circle cx="32" cy="32" r="5" fill="#fffaf1" />
      </svg>
    );
  }
  if (shape === 'frame') {
    return (
      <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
        <path d="M32 4 60 32 32 60 4 32 32 4Z" fill="none" stroke={color} strokeWidth="5" />
        <circle cx="32" cy="32" r="9" fill={color} />
      </svg>
    );
  }
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="22" fill="none" stroke={color} strokeWidth="5" />
      <path d="M12 33h40M32 12v40" stroke={color} strokeWidth="5" strokeLinecap="round" />
      <circle cx="32" cy="32" r="6" fill={color} />
    </svg>
  );
}

function Wordmark({ name, shape, palette, style, compact = false }) {
  const cleanName = name.trim() || 'Your brand';
  return (
    <div className={`wordmark-lockup ${compact ? 'is-compact' : ''} type-${style.toLowerCase()}`}>
      <Mark shape={shape} color={palette.colors[0]} className="brand-mark" />
      <div>
        <span className="brand-word">{cleanName}</span>
        {!compact && <span className="brand-descriptor">MADE WITH A LITTLE MORE MEANING</span>}
      </div>
    </div>
  );
}

function FormaStudio() {
  const [brandName, setBrandName] = useState('Sunday Supply');
  const [brandNote, setBrandNote] = useState('Everyday things, made thoughtfully.');
  const [style, setStyle] = useState('Modern');
  const [paletteIndex, setPaletteIndex] = useState(0);
  const [conceptIndex, setConceptIndex] = useState(0);
  const [previewMode, setPreviewMode] = useState('logo');
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const palette = palettes[paletteIndex];
  const concept = concepts[conceptIndex];
  const studioStyle = useMemo(() => ({
    '--brand-accent': palette.colors[0],
    '--brand-ink': palette.colors[1],
    '--brand-paper': palette.colors[2],
    '--brand-detail': palette.colors[3],
  }), [palette]);

  const startCreating = (event) => {
    event.preventDefault();
    document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => document.getElementById('brand-name')?.focus(), 350);
  };

  const downloadLogo = () => {
    const name = brandName.trim() || 'Your brand';
    const safeName = escapeXml(name);
    const shape = concept.shape;
    const color = palette.colors[0];
    const fontFamily = style === 'Modern' ? 'Arial, sans-serif' : 'Georgia, serif';
    const fontStyle = style === 'Playful' ? 'font-style="italic"' : '';
    let mark = '';
    if (shape === 'bloom') {
      mark = `<g fill="${color}">${[0, 1, 2, 3, 4, 5].map((petal) => `<ellipse cx="32" cy="17" rx="8" ry="13" transform="rotate(${petal * 60} 32 32)"/>`).join('')}</g><circle cx="32" cy="32" r="5" fill="#fffaf1"/>`;
    } else if (shape === 'frame') {
      mark = `<path d="M32 4 60 32 32 60 4 32 32 4Z" fill="none" stroke="${color}" stroke-width="5"/><circle cx="32" cy="32" r="9" fill="${color}"/>`;
    } else {
      mark = `<circle cx="32" cy="32" r="22" fill="none" stroke="${color}" stroke-width="5"/><path d="M12 33h40M32 12v40" stroke="${color}" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="32" r="6" fill="${color}"/>`;
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="240" viewBox="0 0 800 240"><rect width="800" height="240" rx="24" fill="${palette.colors[2]}"/><g transform="translate(58 88) scale(1.1)">${mark}</g><text x="145" y="142" fill="${palette.colors[1]}" font-family="${fontFamily}" ${fontStyle} font-size="52" font-weight="700">${safeName}</text></svg>`;
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'your-brand'}-logo.svg`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const copyPalette = async () => {
    try {
      await navigator.clipboard.writeText(palette.colors.join('  '));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      setCopied(false);
    }
  };

  return (
    <div className="site-shell" style={studioStyle}>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="site-logo" href="#top" aria-label="Forma Studio home">
          <span className="logo-symbol"><Mark shape="bloom" color="currentColor" /></span>
          <span>forma<span className="logo-period">.</span></span>
        </a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          <a href="#studio" onClick={() => setMenuOpen(false)}>The studio</a>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
          <a className="nav-cta" href="#studio" onClick={() => setMenuOpen(false)}>Make a brand <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <main id="main">
        <section className="hero section-wrap" id="top">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-rule" /> AN INDEPENDENT IDENTITY STUDIO</p>
            <h1>Good things<br />start with a <em>mark.</em></h1>
            <p className="hero-intro">A thoughtful little studio for shaping the look and feel of your next big thing. Find your name, find your colours, and make it yours.</p>
            <form className="hero-form" onSubmit={startCreating}>
              <label className="sr-only" htmlFor="hero-name">What are you calling your brand?</label>
              <input id="hero-name" value={brandName} onChange={(event) => setBrandName(event.target.value)} placeholder="What are you calling your brand?" />
              <button type="submit" aria-label="Start creating">Let’s begin <span aria-hidden="true">↗</span></button>
            </form>
            <p className="hero-caption">NO DESIGN DEGREE. NO BLANK PAGE. JUST A GOOD PLACE TO START.</p>
          </div>
          <div className="hero-art" aria-label="Sample brand identity mood board">
            <div className="hero-art-top"><span>FIELD NOTES / 001</span><span>IDENTITY IN PROGRESS</span></div>
            <div className="hero-orbit orbit-large" />
            <div className="hero-orbit orbit-small" />
            <div className="hero-sticker"><Mark shape="bloom" color="#f6eee1" /><span>SUNDAY<br />SUPPLY</span></div>
            <div className="hero-paper">
              <div className="paper-topline"><span>OBJECTS FOR SLOW DAYS</span><span>A STUDY IN SIMPLE</span></div>
              <div className="paper-mark"><Mark shape="orbit" color="#e56b4d" /></div>
              <p>Everyday things,<br /><i>made thoughtfully.</i></p>
              <div className="paper-footer"><span>WELL MADE · WELL WORN</span><span>01—03</span></div>
            </div>
            <div className="color-ticket"><span /><span /><span /><span /><b>COLOUR STUDY A</b></div>
            <span className="hero-art-index">A GOOD PLACE TO BEGIN <b>↗</b></span>
          </div>
          <a className="scroll-note" href="#studio"><span className="scroll-note-line" /> TAKE A LOOK AROUND</a>
        </section>

        <section className="intro-band">
          <div className="section-wrap intro-band-inner">
            <span className="section-index">01 / A LITTLE INTRODUCTION</span>
            <p>Not another pile of templates.<br /><strong>A clearer way to find your look.</strong></p>
            <span className="intro-spark" aria-hidden="true">✳</span>
          </div>
        </section>

        <section className="studio-section section-wrap" id="studio">
          <div className="section-heading">
            <div>
              <p className="eyebrow section-kicker">02 / YOUR BRAND, TAKING SHAPE</p>
              <h2>Start with a name.<br /><em>See where it goes.</em></h2>
            </div>
            <p className="section-aside">A few small choices are all it takes to get your first direction on the page. Change anything as you go.</p>
          </div>

          <div className="studio-board">
            <div className="studio-controls">
              <div className="studio-step"><span>01</span><div><h3>Give it a name</h3><p>Every good thing starts somewhere.</p></div></div>
              <label className="field-label" htmlFor="brand-name">BRAND NAME</label>
              <input className="text-input" id="brand-name" maxLength="32" value={brandName} onChange={(event) => setBrandName(event.target.value)} placeholder="e.g. Sunday Supply" />
              <label className="field-label" htmlFor="brand-note">A LITTLE ABOUT IT <span>OPTIONAL</span></label>
              <input className="text-input" id="brand-note" maxLength="54" value={brandNote} onChange={(event) => setBrandNote(event.target.value)} placeholder="What do you make?" />

              <div className="studio-step step-spaced"><span>02</span><div><h3>Choose a feeling</h3><p>Pick the mood that feels most like you.</p></div></div>
              <div className="style-options" role="group" aria-label="Choose a brand style">
                {styles.map((option, index) => (
                  <button key={option} className={`style-option ${style === option ? 'is-selected' : ''}`} type="button" aria-pressed={style === option} onClick={() => setStyle(option)}>
                    <span className={`style-glyph glyph-${index}`} aria-hidden="true">{index === 0 ? '◉' : index === 1 ? '✳' : 'Aa'}</span>{option}
                  </button>
                ))}
              </div>

              <div className="studio-step step-spaced palette-step"><span>03</span><div><h3>Find your colours</h3><p>Start with a palette; fine-tune later.</p></div></div>
              <div className="palette-options" role="group" aria-label="Choose a colour palette">
                {palettes.map((option, index) => (
                  <button key={option.name} type="button" aria-label={`${option.name} colour palette`} aria-pressed={paletteIndex === index} className={`palette-option ${paletteIndex === index ? 'is-selected' : ''}`} onClick={() => setPaletteIndex(index)}>
                    <span className="palette-dots">{option.colors.map((color) => <i key={color} style={{ backgroundColor: color }} />)}</span>
                    <span>{option.name}</span>
                    <span className="palette-check" aria-hidden="true">✓</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="studio-preview">
              <div className="preview-header"><div><span className="preview-live" /> LIVE PREVIEW</div><span>YOUR FIRST DIRECTION / 01</span></div>
              <div className={`preview-stage preview-${previewMode}`}>
                {previewMode === 'logo' ? (
                  <div className="preview-logo-card">
                    <span className="preview-annotation">PRIMARY MARK</span>
                    <Wordmark name={brandName} shape={concept.shape} palette={palette} style={style} />
                    <span className="preview-card-number">01 / 03</span>
                  </div>
                ) : (
                  <div className="business-card-mockup">
                    <div className="business-card-face">
                      <Wordmark name={brandName} shape={concept.shape} palette={palette} style={style} compact />
                      <span>{brandNote || 'Made with intention.'}</span>
                    </div>
                    <div className="business-card-back"><span className="card-back-label">A NOTE FROM</span><b>{brandName.trim() || 'Your brand'}</b><i>Good work deserves<br />a good first impression.</i><span className="card-back-url">HELLO@{(brandName.trim() || 'YOURBRAND').replace(/[^a-z0-9]/gi, '').toLowerCase()}.CO</span></div>
                  </div>
                )}
              </div>
              <div className="preview-switch" role="group" aria-label="Preview type">
                <button type="button" className={previewMode === 'logo' ? 'is-active' : ''} aria-pressed={previewMode === 'logo'} onClick={() => setPreviewMode('logo')}>Logo</button>
                <button type="button" className={previewMode === 'card' ? 'is-active' : ''} aria-pressed={previewMode === 'card'} onClick={() => setPreviewMode('card')}>On a card</button>
              </div>
              <div className="concept-row">
                <div className="concept-list" role="group" aria-label="Choose a logo mark">
                  {concepts.map((option, index) => (
                    <button key={option.shape} type="button" aria-label={`Choose ${option.name}`} aria-pressed={conceptIndex === index} className={`concept-option ${conceptIndex === index ? 'is-selected' : ''}`} onClick={() => setConceptIndex(index)}>
                      <Mark shape={option.shape} color={palette.colors[0]} /><span>{String(index + 1).padStart(2, '0')}</span>
                    </button>
                  ))}
                </div>
                <span className="concept-caption">PICK A MARK TO MAKE IT YOURS</span>
              </div>
              <div className="preview-actions">
                <button className="download-button" type="button" onClick={downloadLogo}>Download logo <span aria-hidden="true">↓</span></button>
                <button className="copy-button" type="button" onClick={copyPalette}>{copied ? 'Colours copied ✓' : 'Copy colour codes'}</button>
              </div>
              <p className="preview-disclaimer">A starting point made in your browser. No account or upload needed.</p>
            </div>
          </div>
          <div className="studio-footnote"><span>✳</span> TRY IT OUT — TYPE YOUR NAME, CHANGE THE MOOD, MAKE IT YOURS.</div>
        </section>

        <section className="possibilities-section">
          <div className="section-wrap possibilities-inner">
            <div className="possibilities-heading">
              <div><p className="eyebrow section-kicker">03 / MORE THAN A LOGO</p><h2>A little more<br /><em>you, everywhere.</em></h2></div>
              <p className="section-aside">Your first mark is just the beginning. Build a look that can find its way onto the things you make and the places people find you.</p>
            </div>
            <div className="possibility-grid">
              <article className="possibility-card card-type">
                <div className="possibility-visual type-visual"><span className="tiny-label">A TYPE PAIRING</span><span className="type-display">Aa</span><span className="type-note">A voice that feels like<br />your own.</span><div className="type-sample"><span>DM SANS</span><span>PLAYFAIR DISPLAY</span></div></div>
                <p className="possibility-number">01 / GOOD WORDS</p><h3>Type with a point of view.</h3><p>Pair a sturdy sans with a little character. Let the words do their thing.</p>
              </article>
              <article className="possibility-card card-colour">
                <div className="possibility-visual colour-visual"><span className="tiny-label">A COLOUR STORY</span><div className="colour-block block-a" /><div className="colour-block block-b" /><div className="colour-block block-c" /><div className="colour-swatch-note">A palette with<br />room to breathe.</div><span className="colour-hex">#F1E8D8&nbsp; / &nbsp;#E56B4D&nbsp; / &nbsp;#29323A</span></div>
                <p className="possibility-number">02 / COLOUR WITH FEELING</p><h3>Colours that get along.</h3><p>One confident colour, two good companions, and a little space to let it shine.</p>
              </article>
              <article className="possibility-card card-space">
              <div className="possibility-visual space-visual"><span className="tiny-label">OUT IN THE WORLD</span><div className="mockup-envelope"><span>SS</span><i /></div><div className="mockup-cup"><div><Mark shape="frame" color="#4563df" /><span>SUNDAY<br />SUPPLY</span></div></div><div className="mockup-tag">GOOD THINGS<br />ARE IN STORE <b>✳</b></div></div>
                <p className="possibility-number">03 / MADE TO GO PLACES</p><h3>Ready for the real world.</h3><p>Picture how your new mark might look on a card, a cup, a storefront, or whatever comes next.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="how-section section-wrap" id="how-it-works">
          <div className="how-top"><p className="eyebrow section-kicker">04 / A SIMPLE WAY IN</p><span className="how-star" aria-hidden="true">✳</span></div>
          <div className="how-heading"><h2>Small steps.<br /><em>Good beginnings.</em></h2><p>No pressure to know it all on day one. Follow your gut and take it one choice at a time.</p></div>
          <div className="steps-list">
            <article className="step-card"><span>01</span><div><h3>Start anywhere</h3><p>Have a name? A feeling? A half-formed idea? Bring what you have.</p></div><b aria-hidden="true">↗</b></article>
            <article className="step-card"><span>02</span><div><h3>Play with a direction</h3><p>Try a few marks, colours and moods until something clicks.</p></div><b aria-hidden="true">↗</b></article>
            <article className="step-card"><span>03</span><div><h3>Take your first mark</h3><p>Download an SVG and keep shaping your identity from there.</p></div><b aria-hidden="true">↗</b></article>
          </div>
        </section>

        <section className="faq-section" id="faq">
          <div className="section-wrap faq-inner">
            <div className="faq-heading"><p className="eyebrow section-kicker">05 / THE LITTLE DETAILS</p><h2>Questions?<br /><em>Of course.</em></h2><p>Here are a few things you might be wondering.</p></div>
            <div className="faq-list">
              <details><summary>Is this a real logo generator? <span>+</span></summary><p>It’s a simple, in-browser starting point. You can edit your name, choose a mood and palette, preview a few marks, then download an SVG. It doesn’t use AI or create custom design files.</p></details>
              <details><summary>Do I need to sign up? <span>+</span></summary><p>No. Your choices stay in this page while you use it. There’s no account, upload, or checkout flow.</p></details>
              <details><summary>What can I download? <span>+</span></summary><p>The logo preview downloads as a scalable SVG file, and you can copy the selected palette’s colour codes. You can open the SVG in a design tool to keep editing it.</p></details>
              <details><summary>Can I change my mind later? <span>+</span></summary><p>Absolutely. Try another style, colour set, or mark at any time. Nothing is locked in.</p></details>
            </div>
          </div>
        </section>

        <section className="closing-section section-wrap">
          <span className="closing-stamp" aria-hidden="true">✳</span>
          <p className="eyebrow">YOUR NEXT GOOD IDEA IS WAITING</p>
          <h2>Let's make it<br /><em>look like you.</em></h2>
          <a className="closing-link" href="#studio">Make your first mark <span aria-hidden="true">↗</span></a>
          <p className="closing-note">NO ACCOUNT. NO PRESSURE. JUST A PLACE TO BEGIN.</p>
        </section>
      </main>

      <footer className="site-footer">
        <a className="site-logo footer-logo" href="#top"><span className="logo-symbol"><Mark shape="bloom" color="currentColor" /></span><span>forma<span className="logo-period">.</span></span></a>
        <p>A small studio for the shape<br />of what's next.</p>
        <a className="back-to-top" href="#top">BACK TO THE TOP ↑</a>
        <span className="footer-year">© {new Date().getFullYear()} FORMA STUDIO</span>
      </footer>
    </div>
  );
}

export default FormaStudio;
