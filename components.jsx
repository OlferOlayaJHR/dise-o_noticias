// components.jsx — Louis · Novedades del producto

const { useState, useEffect, useRef, useMemo } = React;

/* ─── tiny icons ─── */
const Icon = {
  search: (p) => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>),
  bell: (p) => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21a2 2 0 0 0 4 0"/></svg>),
  arrow: (p) => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14"/><path d="m13 5 7 7-7 7"/></svg>),
  check: (p) => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>),
  spark: (p) => (<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2 14 8l6 2-6 2-2 6-2-6-6-2 6-2z"/></svg>),
  warn: (p) => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>),
  rss: (p) => (<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M4 11a9 9 0 0 1 9 9h-3a6 6 0 0 0-6-6zm0-7a16 16 0 0 1 16 16h-3A13 13 0 0 0 4 7zm1 13a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/></svg>),
  copy: (p) => (<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>),
  heart: (p) => (<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>),
  share: (p) => (<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>),
  twitter: (p) => (<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M18.244 2H21.5l-7.4 8.46L23 22h-6.83l-5.36-7-6.12 7H1.43l7.92-9.05L1 2h7l4.86 6.43L18.24 2z"/></svg>),
  linkedin: (p) => (<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.86-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.86 3.37-1.86 3.6 0 4.27 2.37 4.27 5.45zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56zM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.99 0 1.78-.77 1.78-1.72V1.72C24 .77 23.22 0 22.23 0z"/></svg>),
  github: (p) => (<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 .3a12 12 0 0 0-3.79 23.4c.6.1.83-.26.83-.58v-2.02c-3.33.73-4.04-1.6-4.04-1.6-.55-1.4-1.34-1.77-1.34-1.77-1.08-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.3 3.5 1 .1-.78.42-1.3.76-1.6-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.3-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.6-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.3c0 .32.22.69.83.58A12 12 0 0 0 12 .3"/></svg>),
};

/* ─── Louis logo ─── */
function LouisLogo({ size = 30 }) {
  return (
    <span className="logo-l" style={{ width: size, height: size, fontSize: size * 0.6 }}>L</span>
  );
}

/* ─── Topbar ─── */
function Topbar() {
  return (
    <div className="topbar">
      <div className="topbar-inner">
        <div className="topbar-left">
          <span><span className="topbar-dot"></span>Todos los sistemas operativos · {STATUS.systemUp}</span>
          <span style={{opacity:0.5}}>·</span>
          <span>Modelo activo: <b style={{opacity:1}}>{STATUS.model}</b></span>
        </div>
        <div className="topbar-right">
          <a href="#">status.louis-legal.com</a>
          <a href="#">Trust Center</a>
          <a href="#">Iniciar sesión</a>
        </div>
      </div>
    </div>
  );
}

/* ─── Header ─── */
function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <a href="#" className="brand">
          <LouisLogo size={32} />
          <span className="brand-wordmark">Louis</span>
          <span className="brand-sub">Novedades</span>
        </a>
        <nav className="nav">
          <a href="#">Producto</a>
          <a href="#" className="active">Novedades</a>
          <a href="#">Documentación</a>
          <a href="#">Casos</a>
          <a href="#">Precios</a>
          <a href="#">Roadmap</a>
        </nav>
        <div className="header-actions">
          <button className="btn btn-ghost">
            <Icon.bell style={{marginRight: 6, verticalAlign:'-2px'}}/> Avisarme
          </button>
          <button className="btn btn-primary">Abrir Louis</button>
        </div>
      </div>
    </header>
  );
}

/* ─── Status strip ─── */
function StatusStrip() {
  return (
    <div className="status-strip">
      <div className="status-inner">
        <span className="status-item">
          <span className="status-up"></span>
          <b>Producción</b> · operativo
        </span>
        <span className="status-item">Última actualización · <b>{FEATURED.date}</b></span>
        <span className="status-item">Versión actual · <b style={{fontFamily:'var(--f-mono)'}}>{FEATURED.version}</b></span>
        <span className="status-item">Región · <b>{STATUS.region}</b></span>
        <a className="status-rss" href="#"><Icon.rss /> RSS · /changelog.xml</a>
      </div>
    </div>
  );
}

/* ─── Page intro + featured carousel ─── */
function Intro({ onJump, heroStyle, onOpen }) {
  return (
    <section className="shell intro">
      <div className="intro-eyebrow"><Icon.spark /> IA en Acción · utilidad antes que hype</div>
      <h1 className="intro-title">
        IA en Acción — utilidad antes que hype.
      </h1>
      <p className="intro-deck">
        El hub vivo de herramientas y prácticas con IA que ya estamos usando en Legal, Contable y Económico. Cada entrada se mide por una sola pregunta: ¿qué nos permite hacer hoy que ayer no podíamos?
      </p>
      <div className="intro-actions">
        <button className="btn btn-primary" onClick={onJump}>Ver últimas novedades</button>
        <button className="btn btn-ghost">Suscribirme al changelog</button>
      </div>

      <FeaturedCarousel variant={heroStyle} onOpen={onOpen} />
    </section>
  );
}

/* ─── 3D Carousel ─── */
function Carousel3D({ onOpen }) {
  const n = CAROUSEL.length;
  const ANGLE = 360 / n;
  const RADIUS = 500;

  const [idx, setIdx] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = (delta) => {
    setIdx(i => (i + delta + n) % n);
    setRotation(r => r - delta * ANGLE);
  };

  const goTo = (i) => {
    let delta = i - idx;
    if (delta > n / 2) delta -= n;
    if (delta < -n / 2) delta += n;
    setIdx(i);
    setRotation(r => r - delta * ANGLE);
  };

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => go(1), 6000);
    return () => clearInterval(id);
  }, [paused, idx]);

  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft')  { e.preventDefault(); go(-1); }
  };

  return (
    <div
      className="c3d-wrap"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      tabIndex={0}
      onKeyDown={onKey}
      role="region"
      aria-label="Releases destacados"
    >
      <div className="c3d-scene">
        <div
          className="c3d-stage"
          style={{ transform: `rotateY(${rotation}deg)` }}
        >
          {CAROUSEL.map((s, i) => {
            const isActive = i === idx;
            const diff = ((i - idx) * ANGLE % 360 + 540) % 360 - 180;
            const isBehind = Math.abs(diff) > 100;
            return (
              <div
                key={s.version}
                data-type={s.type}
                data-version={s.version}
                className={`c3d-card${isActive ? ' is-active' : ' is-hidden'}${isBehind ? ' is-behind' : ''}`}
                style={{ transform: `rotateY(${i * ANGLE}deg) translateZ(${RADIUS}px)` }}
                onClick={() => !isActive && goTo(i)}
                aria-hidden={!isActive}
              >
                <article className="featured" data-version={s.version}>
                  <div className="featured-body">
                    <div className="featured-meta">
                      <span className={`chip chip-${s.type}`}>{s.label || CAT_LABEL[s.type]}</span>
                      <span className="featured-date">{s.date}</span>
                    </div>
                    <h2
                      className={`featured-title${onOpen ? ' is-link' : ''}`}
                      onClick={onOpen ? () => onOpen(s) : undefined}
                    >{s.title}</h2>
                    <p className="featured-deck">{s.deck}</p>
                    <ul className="featured-bullets">
                      {s.bullets.map((b, j) => <li key={j}>{b}</li>)}
                    </ul>
                    <div className="featured-author">
                      <span className="featured-avatar">EI</span>
                      <span><b>Equipo de innovación</b></span>
                    </div>
                    {onOpen && (
                      <button className="featured-read-more" onClick={() => onOpen(s)}>
                        Leer artículo
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m13 5 7 7-7 7"/></svg>
                      </button>
                    )}
                  </div>
                  <div className="featured-side">
                    {s.youtubeVideo && s.videoPlacement === 'mock'
                      ? <VideoMetricsSide slide={s} />
                      : s.realVideo || s.youtubeVideo
                        ? <RealVideoSide slide={s} />
                        : <MetricsSide slide={s} />}
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>

      <div className="c3d-controls">
        <button className="c3d-btn" onClick={() => go(-1)} aria-label="Anterior">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div className="c3d-pips" role="tablist">
          {CAROUSEL.map((c, i) => (
            <button
              key={c.version}
              role="tab"
              aria-selected={i === idx}
              className={`c3d-pip${i === idx ? ' is-active' : ''}`}
              onClick={() => goTo(i)}
              title={c.title}
              aria-label={`${i + 1} de ${n}: ${c.title}`}
            />
          ))}
        </div>
        <button className="c3d-btn" onClick={() => go(1)} aria-label="Siguiente">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6"/></svg>
        </button>
      </div>

      <div className="c3d-progress-bar">
        <div
          key={`${idx}-${paused}`}
          className={`c3d-progress-fill${paused ? ' paused' : ''}`}
        />
      </div>
    </div>
  );
}

/* ─── Featured carousel (5 highlights) with mockup OR video variant ─── */
function FeaturedCarousel({ variant = 'carousel', onOpen }) {
  if (variant === '3d') return <Carousel3D onOpen={onOpen} />;

  const [currentIdx, setCurrentIdx] = useState(0);
  const [leavingIdx, setLeavingIdx] = useState(null);
  const [paused, setPaused] = useState(false);
  const [direction, setDirection] = useState('forward');
  const n = CAROUSEL.length;
  const isTransitioning = leavingIdx !== null;

  const go = (delta) => {
    if (isTransitioning) return;
    setDirection(delta > 0 ? 'forward' : 'backward');
    setLeavingIdx(currentIdx);
    setCurrentIdx((currentIdx + delta + n) % n);
  };
  const goTo = (i) => {
    if (isTransitioning || i === currentIdx) return;
    setDirection(i > currentIdx ? 'forward' : 'backward');
    setLeavingIdx(currentIdx);
    setCurrentIdx(i);
  };

  const handleExitComplete = (e) => {
    if (e.target !== e.currentTarget) return;
    setLeavingIdx(null);
  };

  // Auto-advance every 7s; pause on hover or during exit transition
  useEffect(() => {
    if (paused || isTransitioning) return;
    const id = setInterval(() => { go(1); }, 7000);
    return () => clearInterval(id);
  }, [paused, isTransitioning, currentIdx, n]);

  // Keyboard nav when carousel is focused
  const ref = useRef(null);
  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft')  { e.preventDefault(); go(-1); }
  };

  const renderSlide = (s) => (
    <>
      <div className="featured-body">
        <div className="featured-meta">
          <span className={`chip chip-${s.type}`}>{s.label || CAT_LABEL[s.type]}</span>
          <span className="featured-date">{s.date}</span>
        </div>
        <h2
          className={`featured-title${onOpen ? ' is-link' : ''}`}
          onClick={onOpen ? () => onOpen(s) : undefined}
        >{s.title}</h2>
        <p className="featured-deck">{s.deck}</p>
        <ul className="featured-bullets">
          {s.bullets.map((b, i) => <li key={i}>{b}</li>)}
        </ul>
        <div className="featured-author">
          <span className="featured-avatar">EI</span>
          <span><b>Equipo de innovaci\u00f3n</b></span>
        </div>
        {onOpen && (
          <button className="featured-read-more" onClick={() => onOpen(s)}>
            Leer art\u00edculo
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m13 5 7 7-7 7"/></svg>
          </button>
        )}
      </div>

      <div className="featured-side">
        {s.youtubeVideo && s.videoPlacement === 'mock'
          ? <VideoMetricsSide slide={s} />
          : s.realVideo || s.youtubeVideo
            ? <RealVideoSide slide={s} />
          : variant === 'video'
            ? <VideoSide slide={s} />
            : <MetricsSide slide={s} />}
      </div>
    </>
  );
  return (
    <div
      ref={ref}
      className={`featured-carousel variant-${variant}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      tabIndex={0}
      onKeyDown={onKey}
      role="region"
      aria-label="Releases destacados"
    >
      <div className="featured-stage">
        {leavingIdx !== null && (
          <article
            key={`leaving-${leavingIdx}`}
            data-version={CAROUSEL[leavingIdx].version}
            className={`featured is-leaving ${direction === 'forward' ? 'leave-to-left' : 'leave-to-right'}`}
            onAnimationEnd={handleExitComplete}
            aria-hidden="true"
          >
            {renderSlide(CAROUSEL[leavingIdx])}
          </article>
        )}

        <article
          key={`current-${currentIdx}`}
          data-version={CAROUSEL[currentIdx].version}
          className={`featured ${direction === 'forward' ? 'enter-from-right' : 'enter-from-left'}`}
        >
          {renderSlide(CAROUSEL[currentIdx])}

          <button className="carousel-nav prev" onClick={() => go(-1)} aria-label="Anterior">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <button className="carousel-nav next" onClick={() => go(1)} aria-label="Siguiente">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6"/></svg>
          </button>
        </article>
      </div>

      <div className="carousel-footer">
        <div className="carousel-dots" role="tablist">
          {CAROUSEL.map((c, i) => (
            <button
              key={c.version}
              role="tab"
              aria-selected={i === currentIdx}
              className={`carousel-dot ${i === currentIdx ? 'is-active' : ''}`}
              onClick={() => goTo(i)}
              aria-label={`${i + 1} de ${n}: ${c.title}`}
            >
              <span className="dot-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="dot-label">{c.version}</span>
            </button>
          ))}
        </div>
        <div className="carousel-progress" aria-hidden="true">
          <div
            key={currentIdx + (paused ? '-p' : '')}
            className={`carousel-progress-fill ${paused ? 'is-paused' : ''}`}
          />
        </div>
        <div className="carousel-count">
          <span className="carousel-count-num">{String(currentIdx + 1).padStart(2, '0')}</span>
          <span className="carousel-count-sep">/</span>
          <span className="carousel-count-tot">{String(n).padStart(2, '0')}</span>
        </div>
      </div>
    </div>
  );
}

function MetricsSide({ slide }) {
  const mock = slide.mock || {};
  return (
    <>
      <div className="featured-mock" aria-hidden="true">
        <div className="featured-mock-head">
          <span className="mock-dot"></span>
          <span className="mock-dot"></span>
          <span className="mock-dot"></span>
          <div className="mock-line short bright" style={{marginLeft: 12, flex: 1}}></div>
        </div>
        <div className="mock-tile">
          <span className="mock-tile-dot" style={{background:'#4CD380'}}></span>
          <span>{mock.primary || `${slide.version} · ${slide.type === 'feat' || slide.type === 'ai' ? 'En producción' : 'Rolling out'}`}</span>
          <span style={{marginLeft:'auto', opacity:0.7}}>{mock.primaryMeta || slide.date.split(' ').slice(0,2).join(' ')}</span>
        </div>
        <div className="mock-line long"></div>
        <div className="mock-line mid"></div>
        <div className="mock-line short"></div>
        <div className="mock-tile" style={{marginTop: 4}}>
          <span className="mock-tile-dot" style={{background:'#B7B3FF'}}></span>
          <span>{mock.secondary || slide.bullets[0]?.split('.')[0]}</span>
        </div>
        <div className="mock-line mid bright"></div>
        <div className="mock-line short"></div>
      </div>
      <div className="featured-metrics">
        {slide.metrics.map((m, i) => (
          <div className="metric" key={i}>
            <div className="metric-val">{m.value}</div>
            <div className="metric-lbl">{m.label}</div>
          </div>
        ))}
      </div>
    </>
  );
}

function VideoMetricsSide({ slide }) {
  return (
    <>
      <RealVideoSide slide={slide} />
      <div className="featured-metrics featured-metrics--ghost" aria-hidden="true">
        {slide.metrics.map((m, i) => (
          <div className="metric" key={i}>
            <div className="metric-val">{m.value}</div>
            <div className="metric-lbl">{m.label}</div>
          </div>
        ))}
      </div>
    </>
  );
}

function RealVideoSide({ slide }) {
  const youtubeEmbed = getYoutubeEmbedUrl(slide.youtubeVideo);

  return (
    <div className="real-video-side">
      {youtubeEmbed ? (
        <iframe
          src={youtubeEmbed}
          title={slide.youtubeTitle || slide.title}
          className="real-video-el real-video-frame"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <video
          src={slide.realVideo}
          autoPlay
          muted
          loop
          playsInline
          className="real-video-el"
        />
      )}
    </div>
  );
}

function getYoutubeEmbedUrl(url) {
  if (!url) return '';
  const match = String(url).match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&?/]+)/);
  return match ? `https://www.youtube.com/embed/${match[1]}?rel=0&modestbranding=1` : '';
}

function VideoSide({ slide }) {
  const v = slide.video;
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(v.progress || 0);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setProgress(p => p >= 100 ? 0 : p + 0.7);
    }, 220);
    return () => clearInterval(id);
  }, [playing]);

  useEffect(() => { setPlaying(false); setProgress(v.progress || 0); }, [slide.version]);

  const fmt = (pct) => {
    const [m, s] = v.duration.split(':').map(Number);
    const total = m * 60 + s;
    const cur = Math.floor(total * pct / 100);
    const cm = String(Math.floor(cur / 60));
    const cs = String(cur % 60).padStart(2, '0');
    return `${cm}:${cs}`;
  };

  return (
    <>
      <div className="video-mock" onClick={() => setPlaying(p => !p)}>
        <div className="video-bg" aria-hidden="true"></div>

        <div className="video-top">
          <span className="video-rec">
            <span className="video-rec-dot"></span> {playing ? 'EN VIVO' : 'GRABADO'}
          </span>
          <span className="video-cc">CC · ES</span>
          <span className="video-quality">1080p</span>
        </div>

        <div className={`video-center ${playing ? 'is-playing' : ''}`}>
          <button className="video-play" aria-label={playing ? 'Pausar' : 'Reproducir'}>
            {playing
              ? (<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><rect x="7" y="5" width="3.5" height="14" rx="1"/><rect x="13.5" y="5" width="3.5" height="14" rx="1"/></svg>)
              : (<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>)
            }
          </button>
        </div>

        <div className="video-caption">"{v.chapter}"</div>

        <div className="video-bottom" onClick={(e) => e.stopPropagation()}>
          <div className="video-presenter">
            <span className="video-avatar">{slide.initials}</span>
            <div className="video-presenter-meta">
              <b>{v.host}</b>
              {v.coHost && <span> · con {v.coHost}</span>}
            </div>
          </div>
          <div className="video-scrub">
            <div className="video-time">{fmt(progress)}</div>
            <div className="video-track">
              <div className="video-track-fill" style={{ width: `${progress}%` }}>
                <span className="video-thumb" />
              </div>
            </div>
            <div className="video-time">{v.duration}</div>
          </div>
        </div>
      </div>

      <div className="video-chapters">
        <h5>Capítulos</h5>
        <ul>
          {v.chapters.map((c, i) => (
            <li key={i}>
              <span className="video-chap-t">{c.t}</span>
              <span className="video-chap-l">{c.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

/* ─── Filters bar ─── */
function Filters({ active, setActive, counts, search, setSearch }) {
  return (
    <div className="filters-wrap">
      <div className="filters">
        {CATEGORIES.map(c => (
          <button
            key={c.id}
            className={`filter ${active === c.id ? 'active' : ''}`}
            onClick={() => setActive(c.id)}
          >
            {c.label}
            {counts[c.id] != null && <span className="count">{counts[c.id]}</span>}
          </button>
        ))}
        <div className="filters-search">
          <Icon.search />
          <input
            placeholder="Buscar en el changelog…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}

/* ─── Timeline rail (clickable months) ─── */
function TimelineRail({ months, activeMonth, setActiveMonth }) {
  const total = months.reduce((a, m) => a + m.count, 0);
  return (
    <aside className="timeline-rail">
      <h4>Histórico</h4>
      <ul className="rail-months">
        <li>
          <button
            className={`rail-month ${activeMonth === null ? 'is-active' : ''}`}
            onClick={() => setActiveMonth(null)}
            type="button"
          >
            <span>Todos los meses</span>
            <small>{total}</small>
          </button>
        </li>
        {months.map((m) => (
          <li key={m.key}>
            <button
              className={`rail-month ${activeMonth === m.key ? 'is-active' : ''}`}
              onClick={() => setActiveMonth(activeMonth === m.key ? null : m.key)}
              type="button"
            >
              <span>{m.label}</span>
              <small>{m.count}</small>
            </button>
          </li>
        ))}
      </ul>
      {activeMonth && (
        <button
          className="rail-clear"
          onClick={() => setActiveMonth(null)}
          type="button"
        >
          Quitar filtro de mes
        </button>
      )}
    </aside>
  );
}

/* ─── Release card ─── */
function Release({ r, liked, onLike, onOpen }) {
  const tone = TYPE_TONE[r.type];
  const chipClass = `chip chip-${r.type}`;
  return (
    <article className="release" data-type={r.type}>
      <div className="release-dot" aria-hidden="true"></div>
      <div className={`release-card${r.video ? ' release-card--with-video' : ''}`}>
        <div className="release-card-body">
          <div className="release-head">
            <span className={chipClass}>{CAT_LABEL[r.type] || tone}</span>
            <span className="release-date">{r.date}</span>
            {r.badge && <span className="release-badge">{r.badge}</span>}
          </div>
          <h3
            className={`release-title${onOpen ? ' is-link' : ''}`}
            onClick={onOpen ? () => onOpen(r) : undefined}
          >{r.title}</h3>
          <p className="release-deck">{r.deck}</p>
          {r.bullets && (
            <ul className="release-bullets">
              {r.bullets.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
          )}
          <div className="release-foot">
            {r.author && (
              <span className="release-author">
                <span className="author-avatar">{r.author.split(' ').map(w => w[0]).slice(0,2).join('')}</span>
                {r.author}
              </span>
            )}
            <div className="release-foot-actions">
              <button
                className={`foot-btn ${liked ? 'is-on' : ''}`}
                onClick={() => onLike(r.version)}
                aria-label="Me gusta"
              >
                <Icon.heart /> {liked ? '¡Gracias!' : 'Útil'}
              </button>
              <button className="foot-btn" aria-label="Copiar enlace">
                <Icon.copy /> Copiar
              </button>
              <button className="foot-btn" aria-label="Compartir">
                <Icon.share /> Compartir
              </button>
            </div>
          </div>
        </div>
        {r.video && (
          <div className="release-video-side">
            <video
              src={r.video}
              controls
              playsInline
              preload="metadata"
              className="release-video"
            />
          </div>
        )}
      </div>
    </article>
  );
}

/* ─── Roadmap teaser ─── */
function Roadmap() {
  return (
    <section className="shell section">
      <div className="roadmap">
        <div className="roadmap-head">
          <div className="roadmap-eyebrow"><Icon.spark /> Próximamente</div>
          <h2 className="roadmap-title">Lo que estamos cocinando para los próximos meses.</h2>
        </div>
        <div className="roadmap-grid">
          {ROADMAP.map((r, i) => (
            <article className="roadmap-card" key={i}>
              <div className="roadmap-quarter">{r.quarter}</div>
              <h4>{r.title}</h4>
              <p>{r.deck}</p>
              <div className="roadmap-progress">
                <div className="roadmap-progress-fill" style={{ width: `${r.progress}%` }} />
              </div>
              <div className="roadmap-eta">{r.eta} · {r.progress}% completo</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Subscribe to changelog ─── */
function Subscribe() {
  const [email, setEmail] = useState('');
  const [channels, setChannels] = useState({ all: true, feat: true, ai: true, sec: false, fix: false });
  const [error, setError] = useState('');
  const [status, setStatus] = useState('idle');

  const toggle = (k) => setChannels(c => ({ ...c, [k]: !c[k] }));

  const submit = (e) => {
    e.preventDefault();
    setError('');
    const v = email.trim();
    if (!v) { setError('Introduce tu correo electrónico.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
      setError('Ese correo no parece válido. Revísalo.');
      return;
    }
    setStatus('sending');
    setTimeout(() => setStatus('done'), 700);
  };

  if (status === 'done') {
    return (
      <section className="shell">
        <div className="subscribe">
          <div>
            <div className="sub-eyebrow"><Icon.bell /> Suscripción confirmada</div>
            <h2 className="sub-title">Nos vemos en tu bandeja, {email.split('@')[0]}.</h2>
            <p className="sub-deck">
              Te enviaremos un resumen del changelog cada vez que haya un cambio relevante.
              Sin más, sin menos. Cancela cuando quieras desde tu cuenta.
            </p>
            <div className="sub-channels">
              {channels.all  && <span className="sub-channel is-on"><Icon.check /> Todos</span>}
              {channels.feat && <span className="sub-channel is-on"><Icon.check /> Funciones</span>}
              {channels.ai   && <span className="sub-channel is-on"><Icon.check /> IA y modelos</span>}
              {channels.sec  && <span className="sub-channel is-on"><Icon.check /> Seguridad</span>}
              {channels.fix  && <span className="sub-channel is-on"><Icon.check /> Correcciones</span>}
            </div>
          </div>
          <div className="sub-success">
            <div className="sub-success-icon"><Icon.check /></div>
            <div>
              <b style={{display:'block', fontSize: 14}}>Correo de verificación enviado</b>
              <span style={{fontSize: 12.5, color:'var(--c-text-sec)'}}>{email}</span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="shell">
      <div className="subscribe">
        <div>
          <div className="sub-eyebrow"><Icon.bell /> Recibe el changelog</div>
          <h2 className="sub-title">No te pierdas ninguna actualización.</h2>
          <p className="sub-deck">
            Resumen semanal con las novedades importantes y, cuando haya algo crítico (seguridad o
            incidencias), aviso al instante. Elige qué te interesa.
          </p>
          <div className="sub-channels">
            <button className={`sub-channel ${channels.all ? 'is-on' : ''}`} onClick={() => toggle('all')}>
              {channels.all && <Icon.check />} Todos
            </button>
            <button className={`sub-channel ${channels.feat ? 'is-on' : ''}`} onClick={() => toggle('feat')}>
              {channels.feat && <Icon.check />} Funciones
            </button>
            <button className={`sub-channel ${channels.ai ? 'is-on' : ''}`} onClick={() => toggle('ai')}>
              {channels.ai && <Icon.check />} IA y modelos
            </button>
            <button className={`sub-channel ${channels.sec ? 'is-on' : ''}`} onClick={() => toggle('sec')}>
              {channels.sec && <Icon.check />} Seguridad
            </button>
            <button className={`sub-channel ${channels.fix ? 'is-on' : ''}`} onClick={() => toggle('fix')}>
              {channels.fix && <Icon.check />} Correcciones
            </button>
          </div>
        </div>

        <form className="sub-form" onSubmit={submit} noValidate>
          <div className="sub-input-wrap">
            <input
              type="email"
              className={`sub-input ${error ? 'is-error' : ''}`}
              placeholder="tu@despacho.com"
              value={email}
              onChange={(e) => { setEmail(e.target.value); if (error) setError(''); }}
            />
            <button className="sub-submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Enviando…' : 'Suscribirme'}
            </button>
          </div>
          {error && <div className="sub-error"><Icon.warn /> {error}</div>}
          <div className="sub-helper">
            ¿Eres developer? También está disponible vía <a href="#" style={{color:'var(--c-indigo)', fontWeight:500}}>RSS</a> y webhook.
          </div>
        </form>
      </div>
    </section>
  );
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand-block">
            <div style={{display:'flex', alignItems:'center', gap: 10}}>
              <LouisLogo size={36} />
              <div style={{display:'flex', flexDirection:'column', lineHeight: 1.1}}>
                <span style={{fontWeight: 700, fontSize: 18, letterSpacing:'-0.02em'}}>Louis</span>
                <span style={{fontSize: 11, fontWeight: 500, letterSpacing:'0.06em', textTransform:'uppercase', opacity:0.65}}>Legal Tech</span>
              </div>
            </div>
            <p>
              Plataforma de tecnología legal impulsada por inteligencia artificial.
              Donde la inteligencia artificial potencia la inteligencia humana.
            </p>
            <div className="footer-socials">
              <a className="footer-social" href="#" aria-label="Twitter"><Icon.twitter /></a>
              <a className="footer-social" href="#" aria-label="LinkedIn"><Icon.linkedin /></a>
              <a className="footer-social" href="#" aria-label="GitHub"><Icon.github /></a>
              <a className="footer-social" href="#" aria-label="RSS"><Icon.rss /></a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Producto</h4>
            <ul>
              <li><a href="#">Asistente jurídico</a></li>
              <li><a href="#">Louis Reason</a></li>
              <li><a href="#">App móvil</a></li>
              <li><a href="#">Integraciones</a></li>
              <li><a href="#">API</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Recursos</h4>
            <ul>
              <li><a href="#">Documentación</a></li>
              <li><a href="#">Centro de ayuda</a></li>
              <li><a href="#" className="active">Changelog</a></li>
              <li><a href="#">Roadmap público</a></li>
              <li><a href="#">Status</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Empresa</h4>
            <ul>
              <li><a href="#">Sobre Louis</a></li>
              <li><a href="#">Casos de cliente</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Eventos</a></li>
              <li><a href="#">Trabaja con nosotros</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Legal</h4>
            <ul>
              <li><a href="#">Aviso legal</a></li>
              <li><a href="#">Política de privacidad</a></li>
              <li><a href="#">Política de IA</a></li>
              <li><a href="#">Trust Center</a></li>
              <li><a href="#">SOC 2 / GDPR</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bot">
          <span>© 2026 Louis Legal Tech S.L. · Todos los derechos reservados.</span>
          <div className="footer-bot-links">
            <a href="#">Estado del sistema</a>
            <a href="#">Cookies</a>
            <a href="#">Contacto</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─── Article page view ─── */
function ArticleView({ release, allReleases, onBack, onOpen }) {
  const r = release;
  const initials = r.author
    ? r.author.split(' ').map(w => w[0]).slice(0, 2).join('')
    : '?';
  const related = allReleases.filter(x => x.version !== r.version).slice(0, 3);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [r.version]);

  return (
    <>
      {/* Breadcrumb */}
      <div className="article-nav">
        <div className="article-nav-inner">
          <button className="article-back-btn" onClick={onBack}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m19 12H5"/><path d="m12 5-7 7 7 7"/></svg>
            Novedades del producto
          </button>
        </div>
      </div>

      {/* Article header */}
      <div className="article-header">
        <div className="article-header-inner">
          <div className="article-meta-row">
            <span className={`chip chip-${r.type}`}>{CAT_LABEL[r.type]}</span>
            <span className="article-version">{r.version}</span>
            <span className="article-date-meta">{r.date}</span>
          </div>
          <h1 className="article-title">{r.title}</h1>
          <p className="article-lead-deck">{r.deck}</p>
          {r.author && (
            <div className="article-byline">
              <span className="article-byline-avatar">{initials}</span>
              <div className="article-byline-text">
                <strong>{r.author}</strong>
                {r.role && <span> · {r.role}</span>}
                <span className="article-byline-sep"> · {r.date}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Video hero */}
      {(r.articleVideo || r.realVideo) && (
        <div className="article-video-hero">
          <div className="article-video-container">
            <video
              src={r.articleVideo || r.realVideo}
              controls
              playsInline
              preload="metadata"
            />
          </div>
        </div>
      )}

      {/* Article body */}
      <div className="article-body-wrap">
        <div className="article-body">
          {r.articleBody ? (
            <>
              <p className="article-lead-para">{r.articleBody.lead}</p>
              {r.articleBody.body && <p>{r.articleBody.body}</p>}

              {r.articleBody.videoSection && (
                <>
                  <div className="article-section-title">Qué verás en el video</div>
                  <p>{r.articleBody.videoSection}</p>
                </>
              )}

              {r.articleBody.whyItMatters && (
                <div className="article-callout">
                  <span className="article-callout-label">Por qué importa</span>
                  <p>{r.articleBody.whyItMatters}</p>
                </div>
              )}

              {r.articleBody.useCases && r.articleBody.useCases.length > 0 && (
                <>
                  <div className="article-section-title">Úsalo cuando necesites</div>
                  <div className="article-use-tags">
                    {r.articleBody.useCases.map((u, i) => (
                      <span key={i} className="article-use-tag">{u}</span>
                    ))}
                  </div>
                </>
              )}

              {r.articleBody.disclaimer && (
                <div className="article-disclaimer">
                  <div className="article-disclaimer-icon">
                    <Icon.warn />
                  </div>
                  <div className="article-disclaimer-text">
                    <strong>Uso responsable</strong>
                    {r.articleBody.disclaimer}
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              <p className="article-lead-para">{r.deck}</p>
              {r.bullets && r.bullets.length > 0 && (
                <>
                  <div className="article-section-title">Aspectos clave</div>
                  <ul className="article-bullets-list">
                    {r.bullets.map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                </>
              )}
            </>
          )}
        </div>
      </div>

      {/* Related articles */}
      {related.length > 0 && (
        <div className="article-related">
          <div className="article-related-inner">
            <div className="article-related-label">También en novedades</div>
            <div className="article-related-grid">
              {related.map(rel => (
                <button key={rel.version} className="article-related-card" onClick={() => onOpen(rel)}>
                  <div className="article-related-card-meta">
                    <span className={`chip chip-${rel.type}`}>{CAT_LABEL[rel.type]}</span>
                    <span className="article-version">{rel.version}</span>
                  </div>
                  <div className="article-related-card-title">{rel.title}</div>
                  <div className="article-related-card-date">{rel.date}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

Object.assign(window, {
  Icon, LouisLogo, Topbar, Header, StatusStrip, Intro, FeaturedCarousel, Carousel3D, Filters, TimelineRail, Release, ArticleView, Roadmap, Subscribe, Footer,
});
