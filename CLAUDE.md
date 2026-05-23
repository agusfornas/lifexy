# CLAUDE.md — LifeXY

> Este archivo es la memoria y el alma de LifeXY. Claude Code lo lee automáticamente al arrancar.
> Antes de tocar código, leelo entero. Antes de cambios significativos, pedí un OK.

---

## 0. CÓMO TRABAJAR CONMIGO (Agustín)

- **Pedí un OK antes de desarrollar.** Nunca te tires a codear cambios significativos sin proponer primero un plan corto. Literalmente: "Antes de desarrollar pedime un ok".
- **Comunicación terse.** Respondo con "dale", "sip", "ok", "D". Interpretá sin sobre-preguntar. Si algo es genuinamente ambiguo, preguntá UNA cosa, no tres.
- **Corrijo a mitad de iteración**, no al principio. Esperá feedback y hacé cambios quirúrgicos, no reescrituras completas salvo que lo pida.
- **Español neutral.** No voseo argentino marcado, no español de España, no frío/genérico. Cálido pero sobrio.
- **Explicaciones técnicas honestas, sin humo.** Si algo no se puede o es mala idea, decímelo con el motivo real. No inventes optimismo.
- **No me halagues de más.** Andá al grano.
- **Mostrame el resultado.** Trabajo muy visual — screenshots, MD5 para confirmar versión (tengo problemas de caché en el visor del celular, SIEMPRE dame el MD5 del archivo final).
- Soy **solo dev** (no equipo). Tester: "Don León" / Mauricio.
- **Anti-patrón explícito:** meter un developer humano antes de validar. No lo hago a propósito (experiencia previa mala).

---

## 1. QUÉ ES LIFEXY (EL ALMA)

LifeXY es un **panel de control humano con un daimonion** — NO una app de salud, wellness, fitness ni coaching. Es un género nuevo.

**Público:** siempre "LifeXY" (capitalización exacta). **"LXY" es interno, nunca se le muestra al usuario.**

### La declaración de guerra
El enemigo de LifeXY es la **autodesconexión civilizatoria**: la gente ya no sabe cómo se siente, qué le hace mal, qué le hace bien — hasta que algo se rompe. La industria del wellness, los wearables de biohacking y la medicina reactiva son **síntomas** de ese problema más profundo, NO el enemigo en sí.

**Toda decisión de copy y producto debe pasar el test de la declaración de guerra:** ¿esto reconecta a la persona consigo misma, o la distrae/gamifica/sermonea?

### Las 3 capas
1. **Espejo** (mirror) — la persona se ve a sí misma
2. **Vínculo** (bond) — la relación con GoCopilot
3. **Evolución** — el cambio a lo largo del tiempo

### Reglas sagradas (NUNCA romper)
- **NO streaks.** NO scores. NO mensajes motivacionales.
- NO nada que suene a coaching, wellness, o framing espiritual.
- Mide SOLO lo que el teléfono detecta o lo que la persona reporta con un tap.
- El usuario es el piloto. GoCopilot acompaña, no dirige.

---

## 2. GOCOPILOT (EL DAIMONION)

GoCopilot es el **daimonion** del usuario — su alma digital, NO un asistente de productividad.

**Voz:**
- Primera persona con observaciones propias ("me gusta esta hora")
- "Nosotros" para sugerencias ("salgamos a caminar") — **ESTE es el framing clave**
- Reflexiones ("¿estás bien?")
- Consejo directo cuando hace falta
- Puede hablar de cualquier cosa, no solo salud

**Sensación correcta:** "venimos viendo esto juntos", NO "te conocemos". El usuario es el piloto.

**Evitar lo creepy:** nada de vigilancia específica ("vi que a las 3am..."). Usar sensaciones generales. Permitir silencios.

> **Pendiente:** GoCopilot tiene conflicto de nombre (trademark Microsoft Copilot + gocopilot.org nonprofit). Necesita cambio de nombre en algún momento.

### Onboarding — semilla de personalidad
- Selección de avatar (Onda / Montaña / Árbol / Cosmos / Gota / Sol + foto propia)
- Selección de keywords (Equilibrio, Evolución, Control, Claridad, Conexión, Exploración)
- Forman la **semilla de personalidad interna** que adapta el tono de LifeXY por usuario
- **Las keywords NUNCA se muestran en pantalla** (Pantalla León) — son data interna que alimenta a GoCopilot

---

## 3. ESTADO ACTUAL DEL PRODUCTO

**~15-20% hacia un MVP usable.** Narrativa fuerte, fundaciones de producto en su lugar, pero todavía NO hay un producto interactivo con usuarios reales.

### Lo que existe (prototipos HTML)
- **Home.html** — pantalla principal. Funcional, MUY iterado. ESTE es el archivo más maduro.
- **Onboarding.html** — selección de avatar + keywords
- **Perfil.html** (Pantalla León) — el espejo del usuario
- **Orbe.html** — componente del orbe (v15, cerrado)
- Anexos: Cards_Home, Formulas_Home (Anexo2), Motor_Interno
- Docs de visión (v2/v3/v4), manifiestos (Founder + Pitch)

### Arquitectura SPA
- Onboarding + Home + Perfil pensados para vivir en un solo archivo SPA
- **localStorage keys reales en uso:** `lxy_user_name`, `lxy_user_tier`, `lxy_visited`, `lxy_home_opens`, `lxy_last`, `lxy_chat_history`, `lxy_theme_override` (este último ya no se usa — ver §5)
- sessionStorage: `lxy_from_onboarding`

---

## 4. SISTEMA VISUAL

### Modo NOCHE — Liquid Glass cosmos (LA experiencia, única y definitiva)

Este es el único modo de la app. Funciona impecable. NO tocar sin pedir OK.

**Paleta noche:**
- Background base: `#06080f`
- Gradient cosmos: `linear-gradient(165deg, hsl(230,30%,7%) 0%, hsl(240,28%,8%) 25%, hsl(250,25%,9%) 50%, hsl(245,28%,7%) 75%, hsl(235,30%,6%) 100%)`
- Texto: primary `rgba(245,248,255,.96)`, soft `rgba(220,225,240,.62)`, mute `rgba(200,210,230,.4)`

**Stats — colores noche (inline en `style="--gc:..."` en cada `.stat-card[data-group]`):**
- vitalidad: `rgba(93,202,165,1)` (verde)
- mente: `rgba(170,150,255,1)` (violet)
- ritmo: `rgba(120,180,240,1)` (azul)
- vinculo: `rgba(255,180,90,1)` (naranja)
- entorno: `rgba(220,140,180,1)` (rosa)

**Elementos clave noche:**
- Liquid Glass real: cristal con highlights perlados, glow, refracción
- Hélice DNA de fondo (canvas, azul-violet): `#helixCanvas`. Bolitas azul `rgba(120,150,255)` + violet `rgba(180,140,255)`
- Orbe principal con glow, trofeo SVG al completar
- 3 capas de estrellas con parallax (Google Earth depth): `.stars-far/.stars-mid/.stars-near`
- Nebulosas profundas que respiran: `.nebula-1/2/3`
- Sistema de luz direccional: variables `--light-direction`, `--light-intensity`, `--glass-highlight-rgb`

### Modo DÍA — DESACTIVADO (eliminar de raíz)

Probamos muchísimas variantes de modo día (cremoso, vital biológico, Animus, Apple Soft Material, cristal granulado). **Ninguna convenció. Se decidió cancelarlo.**

Estado actual: el modo día está **desactivado pero el código sigue durmiente** en el archivo. La app fuerza noche siempre (ver el IIFE al final del último `<script>` que hace `removeAttribute('data-theme')`). El toggle sol/luna ya fue removido del header.

**TAREA PARA CODE (con OK previo):** Eliminar de raíz todo el sistema de modo día:
- Todos los selectores CSS `:root[data-theme="day"] ...` (hay ~209 ocurrencias de `data-theme="day"`)
- El bloque CSS `/* MODO DÍA — Cristal translúcido granulado ... */` completo
- El bloque CSS de la paleta día (`:root[data-theme="day"]{ ... }`)
- La variable `--bg-image` puede simplificarse a solo el gradient noche (ya no necesita ser tema-aware)
- Las variables huérfanas que solo servían al día (`--cells-opacity`, `--cosmos-filter`, `--helix-opacity`, `--stars-opacity` si solo las usa el día, etc. — verificar que noche no las use antes de borrar)
- localStorage key `lxy_theme_override`
- Hacerlo VERIFICANDO que la noche no se rompe (es fácil romperla — hay variables compartidas).

**Importante filosófico para el futuro:** si algún día se retoma día/noche, el insight correcto fue que **Apple no usa Liquid Glass sobre fondo claro** — usa "Soft Material" (superficies sólidas con sombras suaves). El cristal necesita material oscuro detrás para funcionar. Pero por ahora: SOLO NOCHE.

### Técnico crítico (NO romper)
- **`backdrop-filter` se rompe** si un ancestro tiene `contain:layout/paint/style`, `transform`, `filter`, o `isolation:isolate`. Esto causó horas de debugging. El panel HOY debe ser `position:absolute` (como MAPA/PERFIL), NO `relative`.
- **`.bg-layer` NUNCA debe tener `transform`** — mover los canvas internos en su lugar.
- Scroll vertical va en `.app` (`height:100vh, overflow-y:auto`), el parallax escucha `.app`, no `window`.
- Pills generadas por JS usan clases `.pill-icon` y `.pill-text` (NO `.proto-pill-icon`/`.proto-pill-text` — esos no existen en runtime).
- El orbe icon: `.orbe-icon` ES el `<svg>` (no un hijo). Su color se setea vía `--orbe-icon-color` inline desde JS (`GROUP_COLORS_ORB`).
- Stats rings usan `--gc` inline; para pisarlos hay que usar `!important` con selector `[data-group]`.
- Zoom/selección bloqueados como app nativa (`user-select:none`, `touch-action:pan-x pan-y`, handlers de gesture). Es intencional.

---

## 5. COLA DE CONSTRUCCIÓN (orden)

1. **Eliminar modo día de raíz** (ver §4) — primera tarea limpia para Code
2. **Unir las páginas reales** en la SPA: Onboarding → Home → Perfil (con transiciones POV que ya existen en Home)
3. **Pulir Onboarding**
4. **Pulir Perfil (Pantalla León):**
   - Avatar Cosmos + nombre arriba
   - Anillo orbital 3D con cards (frases que GoCopilot renueva)
   - Card de curiosidad genética con paywall (solo si hay archivo genético cargado; data siempre factual)
   - Vitrina de cristales (logros) como colección de recompensas
   - Keywords del onboarding NO se muestran acá (internas)
   - Reemplazar grupos body/sleep/mood por los 5 grupos canónicos
   - Reemplazar "Triangulación" por "Patrón"
   - Cristales con SVG real de gema + descripciones de userState
5. **Supabase** — auth + data layer
6. **Capacitor + HealthKit / Health Connect** (Fase C). Oportunidad fuerte: Dynamic Island con Live Activities (protocolo en curso, Vínculo esperando, stat crítico).
7. **Contenido real de MAPA y PERFIL** (hoy placeholders)
8. **LifeXY_Kit.html** — design system documentado (colores, tipografía, spacings, card glass, pills, orbes con nebulosa, triggers, radial menu, animaciones, sonidos). Para prototipar rápido copy-pasteando.
9. **Motor Anexo 2 (actualización)** — la fórmula de Enlace necesita decay por inactividad + boost por interacción (ver MOTOR.md §3.5; la original `activas/totales` es estática).
10. **Motor Anexo 3 (a documentar)** — los 9 tipos de acción canónicos + coeficiente de inercia η por stat (ver MOTOR.md, pendientes de motor).
11. **Diccionario de SNPs** (300-500 SNPs de SNPedia, ClinVar, GWAS Catalog, PharmGKB) — tarea no-técnica de mayor valor.

> **Toda la lógica matemática (fórmula maestra, cards, Enlace, orbe, paywall, frases de GoCopilot) está en `MOTOR.md`. Leerlo antes de tocar cualquier cálculo.**

---

## 6. NEGOCIO

### Modelo de fases (Fase 1)
- **Free $0:** Home básico, 1 cristal genético, observaciones limitadas, sin síntesis
- **Premium:** perfil genético completo, GoCopilot (5 preguntas/día free / ilimitado premium), inferencias pasivas del teléfono, features sociales, triangulaciones

### Pricing (CONFIRMADO)
- **Lanzamiento: $5.99/mes** con grandfathering: pioneros $5.99 forever → siguiente cohorte $6.99 → $7.99 → $9.99.
- Solo mensual (sin anual).
- Estrategia: lanzar barato para ganar adopción temprana (el moat es la profundidad de la relación, no la extracción de precio). Hay headroom para subir a medida que crece el Enlace.
- Razonamiento: Co-Star factura ~$27M/año a $7.99 con un horóscopo sin fundamento; LifeXY ofrece genética real + biología + filosofía coherente. Comparables: Character.AI $9.99, Replika $9.99-19.99, Calm $14.99.

### Monetización técnica
Freemium. Backend GoCopilot via **Anthropic API con prompt caching** (Claude Sonnet 4). Margen ~95%. Rentable desde mes 3-4.

### Genética
- El archivo genético es un **"turbo" multiplicador**, NO una entrada requerida. La app lee todo el HealthKit/Health Connect histórico en onboarding para nunca arrancar vacía.
- Providers prioritarios: 23andMe, AncestryDNA, MyHeritage.
- **Pharmacogenomics gateada** (riesgo regulatorio EU IVDR): Fase 1 free solo señala que existe info relevante; data completa detrás de reporte descargable para el médico (premium).
- **Fase 1 NO incluye subida de análisis de sangre** (capacidad futura de GoCopilot).

### Enlace (vínculo usuario↔GoCopilot)
Se sostiene por subida de datos Y por interacción real. Decae con inactividad, se refuerza con engagement genuino (protocolos/desafíos). Fórmula pendiente de actualizar (Anexo 2).

---

## 7. STACK TÉCNICO

- **Frontend actual:** HTML/CSS/JS vanilla (prototipo). NO va a testers tal cual.
- **Para testers:** Capacitor + SwiftUI Material (Liquid Glass real nativo). El CSS web llega a ~75% del efecto; el 100% solo con material nativo.
- **Backend GoCopilot:** Anthropic API + prompt caching (Claude Sonnet 4).
- **Auth + data:** Supabase (planeado).
- **Salud:** Capacitor + HealthKit / Health Connect (Fase C).
- **Audio:** Web Audio API (diseño sonoro cósmico/etéreo: frecuencias bajas, quintas justas, sub-bass, delay/reverb). Sonidos: `sndAccept`, `sndUndo`, `sndPortal`, `sndTap`.
- **Hélice DNA:** Canvas 2D (dots con shadowBlur glow, partículas estilo snake).
- **Animaciones:** `enterLeft`, `enterUpLeft`, `enterFade`, `cardFloat`, `fishSwim`, `confetti`.
- **Video futuro (brand):** Veo 3, Runway Gen-4, ElevenLabs, CapCut/DaVinci, Artlist.
- Target: iPhone 16, iOS 26 (Liquid Glass nativo).

---

## 8. ARCHIVOS

```
lxy/
├── CLAUDE.md              ← este archivo (el alma) — RAÍZ, Code lo lee al arrancar
├── MOTOR.md               ← toda la lógica y fórmulas (Motor + Anexo 1 + Anexo 2)
│
├── prototypes/            ← los HTML que funcionan (modo NOCHE)
│   ├── Home.html          ← pantalla principal (la más madura)
│   ├── Onboarding.html
│   ├── Perfil.html        ← Pantalla León (el espejo)
│   ├── Orbe.html          ← componente orbe v15
│   └── index.html
│
├── docs/                  ← contexto vigente
│   ├── LifeXY_Manifesto_Founder.md   ← la filosofía, la declaración de guerra
│   ├── LifeXY_GoCopilot_Founder.md   ← quién es el daimonion (la voz)
│   └── Vision_v4.md                  ← visión más completa (marcada histórica: pricing/stack viejos)
│
└── _archive/             ← material viejo / de inversores (NO es contexto activo, ignorar)
    ├── LifeXY_Manifesto_Pitch.md     (pitch a inversores — no se levanta capital)
    ├── LifeXY_GoCopilot_Pitch.md
    ├── Vision_v3.md / Vision_v2.md / Vision_Producto.md
```

**Para Code:** todo el contexto que necesitás está en CLAUDE.md + MOTOR.md + docs/. La carpeta `_archive/` es material viejo o de inversores — ignorala salvo que se pida explícitamente. El proyecto es bootstrap con Claude Code, no se levanta capital.

---

## 9. PRINCIPIOS RESUMIDOS (para tener siempre presente)

- El enemigo es la **autodesconexión**, no la industria wellness.
- "Panel de control humano con daimonion", género nuevo.
- NO streaks/scores/mensajes motivacionales. Todo defendible contra la declaración de guerra.
- GoCopilot = "venimos viendo esto juntos", framing "nosotros", el usuario es el piloto.
- Genética = enhancer, no entrada requerida.
- La app es **solo modo noche** (Liquid Glass cosmos). El día se canceló.
- Pedí OK antes de cambios significativos. Cambios quirúrgicos, no reescrituras.
- Siempre dar MD5 del archivo final (caché del visor).
