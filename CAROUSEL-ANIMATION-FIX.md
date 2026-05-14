# Fix: Animación de salida en `FeaturedCarousel`

## Estado actual del código

**Framework:** React (hooks). **Archivo clave:** `components.jsx`.

El carrusel tiene **un solo `<article>`** en el DOM con `key={version}`. El flujo actual es:

```
go(delta) → setIsLeaving(true)
  → setTimeout(320ms) → setIdx(next) + setVersion(v+1) + setIsLeaving(false)
```

Cuando `version` cambia, React **desmonta** el `<article>` viejo y **monta** uno nuevo. Las animaciones de entrada y salida son **secuenciales**, nunca simultáneas.

---

## 1. Los 5–8 motivos más probables (en orden)

### 🔴 Motivo 1 — `key={version}` desmonta el nodo antes de que salga (causa principal)

**Qué pasa:** Cuando el timeout de 320 ms dispara, `setVersion(v+1)` cambia la `key` del `<article>`. React interpreta eso como un elemento completamente diferente: desmonta el viejo (con su animación a medias o recién terminada) y monta uno nuevo. No hay nodo viejo que se superponga con el nuevo.

**Síntoma:** En React DevTools, el `<article>` se reemplaza por uno nuevo en el mismo tick. No hay dos artículos en el DOM en ningún momento.

**Verificación:** DevTools → Elements → hacer clic en siguiente → observar si el `<article>` se destruye y se crea uno nuevo, o solo cambian sus clases.

---

### 🔴 Motivo 2 — Solo un nodo en el DOM (no hay "handoff" simultáneo)

**Qué pasa:** El diseño actual es secuencial: primero termina la animación de salida, luego monta el nuevo card. Si el timeout dispara antes de que la animación CSS de 320 ms concluya realmente, el viejo desaparece a mitad de su salida.

**Síntoma:** Gap visual entre salida y entrada, o la salida se corta ~10–30 ms antes.

**Verificación:** Añadir listeners `animationend` y loguear cuándo el browser considera terminada la animación vs. cuándo dispara el timeout.

---

### 🟠 Motivo 3 — `setTimeout` y duración CSS no sincronizados

**Qué pasa:** `animation: slideOutToLeft 0.32s` dura 320 ms y el timeout también es 320 ms. Pero `setTimeout(fn, 320)` puede disparar en 325–340 ms con throttling, o en 310 ms con event loop vacío.

**Verificación:**
```js
onAnimationEnd={(e) => console.log('animationEnd', e.animationName, Date.now())}
// Comparar con el timestamp de cuando dispara el setTimeout
```

---

### 🟠 Motivo 4 — `overflow: hidden` en `.featured-carousel` oculta el card saliente

**Qué pasa:** El contenedor tiene `overflow: hidden`. Si el card saliente anima hacia `translateX(-100%)`, se vuelve invisible en cuanto sale del bounding box, aunque técnicamente siga en el DOM.

**Verificación:** Cambiar temporalmente a `overflow: visible`. Si el card aparece animándose fuera del contenedor, este es el culpable visual (aunque no el root cause).

---

### 🟡 Motivo 5 — `direction` no se preserva correctamente para el card saliente

**Qué pasa:** `setDirection` y `setIsLeaving(true)` se batchean en el mismo render. Si hay un re-render intermedio, la dirección podría aplicarse al nodo equivocado.

**Verificación:** Loguear `direction` e `isLeaving` en cada render; deben cambiar juntos.

---

### 🟡 Motivo 6 — Unmount antes de que `animationEnd` dispare

**Verificación:** En DevTools Console justo después de hacer clic:
```js
document.querySelectorAll('.featured.is-leaving')
// Si retorna [], el nodo ya fue desmontado
```

---

### 🟡 Motivo 7 — `animation: forwards` descartado por unmount prematuro

**Qué pasa:** `forwards` mantiene el último keyframe, pero si el nodo se desmonta antes del 100% de la animación, el browser descarta ese estado y el elemento simplemente desaparece.

**Verificación:** Añadir `onAnimationEnd` al article durante la salida. Si nunca se imprime, la animación se interrumpe.

---

### 🟡 Motivo 8 — `isLeaving` se resetea antes de que el DOM procese el unmount

**Qué pasa:** En el setTimeout callback, `setIsLeaving(false)` + `setVersion(v+1)` se llaman en el mismo tick. React puede procesar el unmount del nodo viejo y el mount del nuevo en el mismo commit, haciendo que el browser nunca pinte el estado intermedio.

---

## 2. Tabla de verificación rápida

| # | Qué hacer | Síntoma que lo confirma |
|---|-----------|------------------------|
| 1 | DevTools Elements → click siguiente → ¿el `<article>` se destruye/crea? | Nodo destruido = `key` es el culpable |
| 2 | `document.querySelectorAll('.featured.is-leaving')` post-click | `[]` = solo hay un nodo en DOM |
| 3 | `onAnimationEnd` + timestamp vs setTimeout | Log nunca aparece para salida |
| 4 | `overflow: visible` temporal en contenedor | Card aparece animándose fuera |
| 5 | Log `direction` + `isLeaving` en cada render | Se desincronizan |
| 6 | Inspector → busca nodo con `.is-leaving` | Ausente = unmount prematuro |
| 7 | `onAnimationEnd` en article | No dispara en exit |
| 8 | React Profiler → renders al hacer clic | 1 render borra nodo viejo y crea nuevo |

---

## 3. Solución concreta y mínima

### Principio: mantener DOS nodos en el DOM durante el handoff

En lugar de un solo `<article key={version}>`, gestionar explícitamente un `currentCard` y un `leavingCard`.

### Estado mínimo necesario

```jsx
// REEMPLAZA estos estados actuales:
// const [idx, setIdx] = useState(0);
// const [isLeaving, setIsLeaving] = useState(false);
// const [version, setVersion] = useState(0);
// const [direction, setDirection] = useState('forward');
// const nextIdx = useRef(0);

// POR ESTOS:
const [currentIdx, setCurrentIdx] = useState(0);       // card visible activo
const [leavingIdx, setLeavingIdx] = useState(null);    // card que está saliendo
const [direction, setDirection] = useState('forward'); // 'forward' | 'backward'
const isTransitioning = leavingIdx !== null;           // derived state, no useState
```

### Lógica de `go(delta)` revisada

```jsx
const go = (delta) => {
  if (isTransitioning) return; // bloquear clicks durante handoff

  const nextIdx = (currentIdx + delta + n) % n;
  const newDirection = delta > 0 ? 'forward' : 'backward';

  setDirection(newDirection);
  setLeavingIdx(currentIdx);  // el actual pasa a "saliendo"
  setCurrentIdx(nextIdx);     // el nuevo se convierte en "actual"
  // leavingIdx !== null → isTransitioning = true
};
```

### Render: dos nodos en el DOM

```jsx
return (
  <div className="featured-carousel">
    {/* Card SALIENTE: existe en DOM mientras dura la animación */}
    {leavingIdx !== null && (
      <article
        key={`leaving-${leavingIdx}`}
        className={`featured is-leaving ${direction === 'forward' ? 'leave-to-left' : 'leave-to-right'}`}
        onAnimationEnd={handleExitComplete}
        aria-hidden="true"
      >
        <SlideContent slide={CAROUSEL[leavingIdx]} />
      </article>
    )}

    {/* Card ENTRANTE: siempre en DOM */}
    <article
      key={`current-${currentIdx}`}
      className={`featured ${direction === 'forward' ? 'enter-from-right' : 'enter-from-left'}`}
    >
      <SlideContent slide={CAROUSEL[currentIdx]} />
    </article>

    {/* navegación, dots, etc. */}
  </div>
);
```

### Limpieza al terminar la salida (con `animationend`, no `setTimeout`)

```jsx
const handleExitComplete = (e) => {
  // Solo reaccionar a la animación del wrapper article, no de children
  if (e.target !== e.currentTarget) return;
  setLeavingIdx(null); // quita el card saliente del DOM
  // isTransitioning vuelve a false → go() desbloqueado
};
```

> **Por qué `animationend` en vez de `setTimeout`:** el browser sabe exactamente cuándo terminó la animación CSS. No hay drift de ~20 ms ni problemas de throttling.

---

### CSS requerido

```css
/* ─── Tiempos coherentes: misma duración para enter y exit ─── */
:root {
  --carousel-duration: 0.35s;
  --carousel-ease: ease;
}

/* Card entrante desde la derecha (navegación forward) */
.featured.enter-from-right {
  animation: slideInFromRight var(--carousel-duration) var(--carousel-ease) both;
}

/* Card entrante desde la izquierda (navegación backward) */
.featured.enter-from-left {
  animation: slideInFromLeft var(--carousel-duration) var(--carousel-ease) both;
}

/* Card saliendo hacia la izquierda (navegación forward) */
.featured.is-leaving.leave-to-left {
  animation: slideOutToLeft var(--carousel-duration) var(--carousel-ease) forwards;
  pointer-events: none;
  /* NO display:none ni visibility:hidden aquí */
}

/* Card saliendo hacia la derecha (navegación backward) */
.featured.is-leaving.leave-to-right {
  animation: slideOutToRight var(--carousel-duration) var(--carousel-ease) forwards;
  pointer-events: none;
}

/* Posicionamiento: ambos cards deben ocupar el mismo espacio */
.featured-carousel {
  position: relative;
  overflow: hidden;
}

.featured {
  position: absolute;  /* CRÍTICO: ambos cards superpuestos */
  inset: 0;
  width: 100%;
}

/* Card activo sobre el saliente */
.featured:not(.is-leaving) {
  z-index: 2;
}
.featured.is-leaving {
  z-index: 1;
}
```

> **Nota crítica:** Si `.featured` actualmente es `position: static` o `relative`, ambos cards se apilarán verticalmente en lugar de superponerse. Debe ser `position: absolute` dentro de un padre `position: relative` con altura explícita.

### Keyframes (verificar nombres en `styles.css`)

```css
@keyframes slideInFromRight {
  from { opacity: 0; transform: translateX(100%); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes slideInFromLeft {
  from { opacity: 0; transform: translateX(-100%); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes slideOutToLeft {
  from { opacity: 1; transform: translateX(0); }
  to   { opacity: 0; transform: translateX(-100%); }
}
@keyframes slideOutToRight {
  from { opacity: 1; transform: translateX(0); }
  to   { opacity: 0; transform: translateX(100%); }
}
```

---

## 4. Reglas React específicas

### Keys estables (no cambiar durante la transición)

```jsx
// ❌ MAL: key={version} cambia en cada transición → unmount inmediato
<article key={version} className="featured ...">

// ✅ BIEN: key basada en el índice del slide
<article key={`leaving-${leavingIdx}`} className="featured is-leaving ...">
<article key={`current-${currentIdx}`} className="featured enter-...">
```

**Regla:** La `key` de un nodo solo debe cambiar cuando quieres que React destruya ese nodo. Para el card saliente, debe permanecer estable durante toda su animación de salida.

### Render condicional correcto

```jsx
// ❌ MAL: render condicional que elimina el nodo durante la animación
{!isLeaving && <article key={version}>...</article>}

// ✅ BIEN: el card saliente existe en DOM hasta que animationEnd lo limpia
{leavingIdx !== null && (
  <article key={`leaving-${leavingIdx}`} onAnimationEnd={handleExitComplete}>
    ...
  </article>
)}
```

### Eliminar `setVersion` y el `setTimeout` de 320 ms

```jsx
// ❌ ELIMINAR estos dos mecanismos:
const [version, setVersion] = useState(0);
setTimeout(() => {
  setIdx(nextIdx.current);
  setVersion(v => v+1);
  setIsLeaving(false);
}, 320);

// ✅ REEMPLAZAR por onAnimationEnd en el card saliente
<article onAnimationEnd={handleExitComplete}>
```

---

## 5. Riesgos y edge cases

### Clicks rápidos / auto-play

```jsx
const go = (delta) => {
  if (isTransitioning) return; // bloquear durante handoff
  // ...
};
```

El `isTransitioning` (derivado de `leavingIdx !== null`) bloquea correctamente cualquier nueva navegación hasta que `animationEnd` limpie el card saliente.

### Interrupción de animación (unmount del componente)

Si el componente se desmonta durante una transición, `onAnimationEnd` nunca dispara. El state se destruye con el componente, así que no hay memory leak. No se necesita cleanup especial.

### `prefers-reduced-motion`

```css
@media (prefers-reduced-motion: reduce) {
  .featured,
  .featured.is-leaving {
    animation-duration: 0.01ms !important;
    /* 0.01ms en vez de "none" para que animationEnd siga disparando */
  }
}
```

> Usar `0.01ms` garantiza que `onAnimationEnd` siga disparando y `leavingIdx` se limpie. Con `animation: none`, el evento nunca dispara y el card saliente quedaría permanentemente en el DOM.

**Alternativa más robusta para reduced motion:**

```jsx
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

useEffect(() => {
  if (leavingIdx !== null && prefersReduced) {
    setLeavingIdx(null); // limpiar inmediatamente sin esperar animación
  }
}, [leavingIdx, prefersReduced]);
```

### Rendimiento

Con `position: absolute` y dos nodos en el DOM durante ~350 ms, el impacto es mínimo. Las animaciones usan `transform` y `opacity` (compositor thread, sin reflow). No se necesita `will-change` para animaciones de esta duración.

---

## 6. Checklist de validación

- [ ] **1. Dos nodos en DOM durante handoff** — En DevTools Elements, al hacer clic, aparecen simultáneamente dos `<article>`: uno con `.is-leaving` y otro sin él.
- [ ] **2. Exit animation completa** — El card saliente anima de `translateX(0)` a `translateX(-100%)` hasta el final sin cortarse. Verificar en DevTools → Animations tab.
- [ ] **3. Enter animation completa** — El card entrante anima de `translateX(100%)` a `translateX(0)` hasta el final.
- [ ] **4. Tiempos iguales** — Ambas animaciones (entrada y salida) tienen exactamente la misma duración (`--carousel-duration`).
- [ ] **5. `animationEnd` limpia el card saliente** — Después de ~350 ms, el `<article>` con `.is-leaving` desaparece del DOM. Verificar: `document.querySelectorAll('.is-leaving')` → `[]`.
- [ ] **6. No hay salto/flash** — No hay frame en el que el contenido viejo y el nuevo se solapen de forma abrupta. Grabar con DevTools Performance y revisar frame a frame.
- [ ] **7. Navegación backward funciona** — Click en "anterior": el card saliente sale hacia la derecha y el entrante entra desde la izquierda.
- [ ] **8. Auto-play respeta `isTransitioning`** — El timer de 7 s no dispara una segunda transición mientras la primera está en curso.
- [ ] **9. Clicks rápidos no rompen el estado** — Hacer 5 clicks rápidos seguidos. El carrusel completa UNA transición y luego procesa la siguiente, sin artefactos ni `leavingIdx` atascado.
- [ ] **10. `key` del card entrante estable** — El `<article>` activo (`current-{idx}`) mantiene su key desde que aparece hasta que se inicia la siguiente transición.
- [ ] **11. `prefers-reduced-motion` no rompe el cleanup** — Emular en DevTools → Rendering → "prefers-reduced-motion: reduce". Click en siguiente: el card saliente desaparece casi inmediatamente y el estado queda limpio.
- [ ] **12. No hay `setTimeout` de 320 ms** — Buscar en `components.jsx` cualquier `setTimeout` relacionado con la transición. Debe estar eliminado.

---

## Resumen de cambios mínimos

| Archivo | Cambio |
|---------|--------|
| `components.jsx` | Reemplazar `[idx, isLeaving, version, direction, nextIdx]` por `[currentIdx, leavingIdx, direction]` |
| `components.jsx` | Eliminar `setTimeout`. Render con dos `<article>` |
| `components.jsx` | Añadir `handleExitComplete` con `onAnimationEnd`. Añadir `aria-hidden="true"` al card saliente |
| `styles.css` | Añadir `position: absolute; inset: 0;` a `.featured` |
| `styles.css` | Verificar que `.featured-carousel` tenga `position: relative` y altura explícita |
| `styles.css` | Renombrar clases si es necesario: `leave-to-left`, `leave-to-right`, `enter-from-right`, `enter-from-left` |
| `styles.css` | Añadir `@media (prefers-reduced-motion: reduce)` con `animation-duration: 0.01ms` |
