// app.jsx — Louis · Novedades del producto (changelog landing)

const { useState, useMemo, useEffect, useRef } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "density": "regular",
  "dark": false,
  "showStatus": true,
  "showFeatured": true,
  "heroStyle": "3d"
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [activeCat, setActiveCat] = useState('all');
  const [search, setSearch] = useState('');
  const [likes, setLikes] = useState(() => new Set());
  const [activeMonth, setActiveMonth] = useState(null);
  const [openArticle, setOpenArticle] = useState(null);

  const listRef = useRef(null);

  // Theme attribute
  useEffect(() => {
    document.documentElement.dataset.theme = t.dark ? 'dark' : 'light';
  }, [t.dark]);

  // Counts per category
  const counts = useMemo(() => {
    const c = { all: RELEASES.length };
    for (const cat of CATEGORIES) {
      if (cat.id === 'all') continue;
      c[cat.id] = RELEASES.filter(r => r.type === cat.id).length;
    }
    return c;
  }, []);

  // Filter releases by category + search + month
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return RELEASES.filter(r => {
      if (activeCat !== 'all' && r.type !== activeCat) return false;
      if (activeMonth) {
        const parts = r.date.split(' ');
        const key = `${parts[1]}-${parts[2]}`;
        if (key !== activeMonth) return false;
      }
      if (!q) return true;
      const hay = [
        r.title, r.deck, r.version, r.date, r.author || '',
        ...(r.bullets || [])
      ].join(' ').toLowerCase();
      return hay.includes(q);
    });
  }, [activeCat, search, activeMonth]);

  // Month buckets for the rail
  const months = useMemo(() => {
    const order = [];
    const map = new Map();
    for (const r of RELEASES) {
      // r.date format "06 may 2026" → key "may 2026"
      const parts = r.date.split(' ');
      const key = `${parts[1]}-${parts[2]}`;
      if (!map.has(key)) {
        const label = `${parts[1].charAt(0).toUpperCase()}${parts[1].slice(1)} ${parts[2]}`;
        map.set(key, { key, label, count: 0 });
        order.push(key);
      }
      map.get(key).count += 1;
    }
    return order.map(k => map.get(k));
  }, []);

  const toggleLike = (id) => {
    setLikes(prev => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  };

  const scrollToList = () => {
    if (listRef.current) {
      const top = listRef.current.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <>
      <Topbar />
      <Header />

      {openArticle ? (
        <ArticleView
          release={openArticle}
          allReleases={RELEASES}
          onBack={() => setOpenArticle(null)}
          onOpen={setOpenArticle}
        />
      ) : (
        <>
          {t.showFeatured && <Intro onJump={scrollToList} heroStyle={t.heroStyle} onOpen={setOpenArticle} />}

          <section className="shell section" ref={listRef}>
            <div className="section-head">
              <div>
                <h2 className="section-title">
                  {activeCat === 'all' ? 'Todas las actualizaciones' : CAT_LABEL[activeCat]}
                  <span style={{
                    fontFamily:'var(--f-mono)', fontSize: 14, color:'var(--c-text-sec)',
                    fontWeight: 500, letterSpacing: '0.02em', marginLeft: 4,
                  }}>
                    {filtered.length}
                  </span>
                </h2>
                <p className="section-sub">
                  {search.trim()
                    ? <>Resultados para "<b style={{color:'var(--c-text)'}}>{search}</b>"</>
                    : activeMonth
                      ? <>Filtrando por mes · <b style={{color:'var(--c-text)'}}>{months.find(m => m.key === activeMonth)?.label}</b></>
                      : 'En orden cronológico inverso. Cada entrada incluye autor, alcance e impacto medido.'}
                </p>
              </div>
            </div>

            <div className="timeline">
              <TimelineRail months={months} activeMonth={activeMonth} setActiveMonth={setActiveMonth} />
              <div className={`releases releases--${t.density}`}>
                {filtered.length === 0 ? (
                  <div className="empty-state">
                    Sin resultados con los filtros activos. Prueba con otro mes, otra categoría o quita la búsqueda.
                  </div>
                ) : filtered.map(r => (
                  <Release
                    key={r.version}
                    r={r}
                    liked={likes.has(r.version)}
                    onLike={toggleLike}
                    onOpen={setOpenArticle}
                  />
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* <Roadmap /> */}
      <Footer />

      <button
        onClick={() => window.postMessage({ type: '__activate_edit_mode' }, '*')}
        style={{
          position: 'fixed', bottom: 20, right: 20, zIndex: 9999,
          width: 44, height: 44, borderRadius: '50%',
          background: 'var(--grad-brand)', color: '#fff',
          border: 'none', cursor: 'pointer', fontSize: 20,
          display: 'grid', placeItems: 'center',
          boxShadow: '0 4px 16px rgba(23,45,95,0.35)',
          transition: 'transform 0.15s',
        }}
        title="Abrir panel de opciones"
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
      >⚙</button>

      <TweaksPanel>
        <TweakSection label="Hero" />
        <TweakRadio
          label="Estilo" value={t.heroStyle}
          options={[
            { value: 'carousel', label: 'Carrusel' },
            { value: 'video',    label: 'Vídeo' },
            { value: '3d',       label: '3D' },
          ]}
          onChange={(v) => setTweak('heroStyle', v)}
        />
        <TweakSection label="Vista" />
        <TweakRadio
          label="Densidad" value={t.density}
          options={[
            { value: 'compact', label: 'Compacto' },
            { value: 'regular', label: 'Detallado' },
          ]}
          onChange={(v) => setTweak('density', v)}
        />
        <TweakToggle
          label="Mostrar release destacado" value={t.showFeatured}
          onChange={(v) => setTweak('showFeatured', v)}
        />
        <TweakToggle
          label="Mostrar barra de estado" value={t.showStatus}
          onChange={(v) => setTweak('showStatus', v)}
        />
        <TweakSection label="Apariencia" />
        <TweakToggle
          label="Modo oscuro" value={t.dark}
          onChange={(v) => setTweak('dark', v)}
        />
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
