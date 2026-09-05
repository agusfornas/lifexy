# CLAUDE_archivo.md — lo podado de CLAUDE.md

> Poda hecha el **5 sep 2026**. CLAUDE.md se carga entero en cada sesión de Claude Code;
> todo lo que estaba desactualizado, ya ejecutado o que es razonamiento de fondo (no
> instrucción operativa) se movió acá. **Nada se borró.** Si alguna vez hace falta
> recuperar contexto, está todo abajo, textual.

---

## 1. Modo DÍA — la tarea de eliminación (YA EJECUTADA)

Estaba en CLAUDE.md §4 como tarea pendiente. **Se completó en el commit `cb98589`
("Home.html: eliminar modo día de raíz")**. Verificado el 5 sep 2026: 0 ocurrencias de
`data-theme="day"` en las 5 pantallas de `Pantallas/`.

Texto original:

> ### Modo DÍA — DESACTIVADO (eliminar de raíz)
>
> Probamos muchísimas variantes de modo día (cremoso, vital biológico, Animus, Apple Soft
> Material, cristal granulado). **Ninguna convenció. Se decidió cancelarlo.**
>
> Estado actual: el modo día está **desactivado pero el código sigue durmiente** en el
> archivo. La app fuerza noche siempre (ver el IIFE al final del último `<script>` que hace
> `removeAttribute('data-theme')`). El toggle sol/luna ya fue removido del header.
>
> **TAREA PARA CODE (con OK previo):** Eliminar de raíz todo el sistema de modo día:
> - Todos los selectores CSS `:root[data-theme="day"] ...` (hay ~209 ocurrencias de `data-theme="day"`)
> - El bloque CSS `/* MODO DÍA — Cristal translúcido granulado ... */` completo
> - El bloque CSS de la paleta día (`:root[data-theme="day"]{ ... }`)
> - La variable `--bg-image` puede simplificarse a solo el gradient noche (ya no necesita ser tema-aware)
> - Las variables huérfanas que solo servían al día (`--cells-opacity`, `--cosmos-filter`,
>   `--helix-opacity`, `--stars-opacity` si solo las usa el día, etc. — verificar que noche no
>   las use antes de borrar)
> - localStorage key `lxy_theme_override`
> - Hacerlo VERIFICANDO que la noche no se rompe (es fácil romperla — hay variables compartidas).

### El insight que sí vale conservar

> **Importante filosófico para el futuro:** si algún día se retoma día/noche, el insight
> correcto fue que **Apple no usa Liquid Glass sobre fondo claro** — usa "Soft Material"
> (superficies sólidas con sombras suaves). El cristal necesita material oscuro detrás para
> funcionar. Pero por ahora: SOLO NOCHE.

---

## 2. Cola de construcción — ítems ya completados

De la lista original de 11 ítems en §5:

1. ~~**Eliminar modo día de raíz**~~ → hecho, commit `cb98589`.
2. ~~**Unir las páginas reales en la SPA:** Onboarding → Home → Perfil (con transiciones POV
   que ya existen en Home)~~ → hecho, commit `b83dbcc` ("SPA: ensamblar Onboarding → Home →
   Perfil → Mapa en un archivo"). Matiz: el Onboarding quedó como archivo **aparte** con
   redirect (`lxy_visited !== 'true'` → Onboarding.html), no inlineado. Perfil y Mapa sí
   viven dentro de Home.html.

El resto de la cola sigue vigente y se reescribió actualizada en CLAUDE.md §5.

---

## 3. Negocio — el razonamiento largo

CLAUDE.md conserva la versión corta (precio, modelo, genética). Este es el detalle completo:

### Modelo de fases (Fase 1)
- **Free $0:** Home básico, 1 cristal genético, observaciones limitadas, sin síntesis
- **Premium:** perfil genético completo, GoCopilot (5 preguntas/día free / ilimitado premium),
  inferencias pasivas del teléfono, features sociales, triangulaciones

### Pricing (CONFIRMADO)
- **Lanzamiento: $5.99/mes** con grandfathering: pioneros $5.99 forever → siguiente cohorte
  $6.99 → $7.99 → $9.99.
- Solo mensual (sin anual).
- Estrategia: lanzar barato para ganar adopción temprana (el moat es la profundidad de la
  relación, no la extracción de precio). Hay headroom para subir a medida que crece el Enlace.
- Razonamiento: Co-Star factura ~$27M/año a $7.99 con un horóscopo sin fundamento; LifeXY
  ofrece genética real + biología + filosofía coherente. Comparables: Character.AI $9.99,
  Replika $9.99-19.99, Calm $14.99.

### Monetización técnica
Freemium. Backend GoCopilot via **Anthropic API con prompt caching** (Claude Sonnet 4).
Margen ~95%. Rentable desde mes 3-4.

### Genética
- El archivo genético es un **"turbo" multiplicador**, NO una entrada requerida. La app lee
  todo el HealthKit/Health Connect histórico en onboarding para nunca arrancar vacía.
- Providers prioritarios: 23andMe, AncestryDNA, MyHeritage.
- **Pharmacogenomics gateada** (riesgo regulatorio EU IVDR): Fase 1 free solo señala que
  existe info relevante; data completa detrás de reporte descargable para el médico (premium).
- **Fase 1 NO incluye subida de análisis de sangre** (capacidad futura de GoCopilot).

### Enlace (vínculo usuario↔GoCopilot)
Se sostiene por subida de datos Y por interacción real. Decae con inactividad, se refuerza
con engagement genuino (protocolos/desafíos). Fórmula pendiente de actualizar (Anexo 2).

---

## 4. Stack — el detalle de futuro

CLAUDE.md conserva lo que aplica hoy. Esto es lo que aplica más adelante:

- **Video futuro (brand):** Veo 3, Runway Gen-4, ElevenLabs, CapCut/DaVinci, Artlist.
- **Audio:** Web Audio API (diseño sonoro cósmico/etéreo: frecuencias bajas, quintas justas,
  sub-bass, delay/reverb). Sonidos: `sndAccept`, `sndUndo`, `sndPortal`, `sndTap`.
- **Animaciones existentes:** `enterLeft`, `enterUpLeft`, `enterFade`, `cardFloat`, `fishSwim`,
  `confetti`.
- **Hélice DNA:** Canvas 2D (dots con shadowBlur glow, partículas estilo snake).
- Target: iPhone 16, iOS 26 (Liquid Glass nativo).
- **Para testers:** Capacitor + SwiftUI Material (Liquid Glass real nativo). El CSS web llega a
  ~75% del efecto; el 100% solo con material nativo.

---

## 5. §9 "Principios resumidos" (duplicado de §1 y §4)

Se eliminó por redundante. Textual, por las dudas:

> - El enemigo es la **autodesconexión**, no la industria wellness.
> - "Panel de control humano con daimonion", género nuevo.
> - NO streaks/scores/mensajes motivacionales. Todo defendible contra la declaración de guerra.
> - GoCopilot = "venimos viendo esto juntos", framing "nosotros", el usuario es el piloto.
> - Genética = enhancer, no entrada requerida.
> - La app es **solo modo noche** (Liquid Glass cosmos). El día se canceló.
> - Pedí OK antes de cambios significativos. Cambios quirúrgicos, no reescrituras.
> - Siempre dar MD5 del archivo final (caché del visor).

---

## 6. Detalle de estado del producto (§3 original)

> **~15-20% hacia un MVP usable.** Narrativa fuerte, fundaciones de producto en su lugar, pero
> todavía NO hay un producto interactivo con usuarios reales.
>
> ### Lo que existe (prototipos HTML)
> - **Home.html** — pantalla principal. Funcional, MUY iterado. ESTE es el archivo más maduro.
> - **Onboarding.html** — selección de avatar + keywords
> - **Perfil.html** (Pantalla León) — el espejo del usuario
> - **Orbe.html** — componente del orbe (v15, cerrado)
> - Anexos: Cards_Home, Formulas_Home (Anexo2), Motor_Interno
> - Docs de visión (v2/v3/v4), manifiestos (Founder + Pitch)

Corrección (5 sep 2026): `Orbe.html` e `index.html` ya no existen en `Pantallas/` — el orbe
vive dentro de Home.html. Los anexos (Cards_Home, Formulas_Home, Motor_Interno) están en
`_archivo/motor-anexos/`; su contenido ya se consolidó en MOTOR.md.

### Mapa de archivos original (ERA INCORRECTO)

Este árbol nunca existió con esos nombres — las carpetas reales siempre fueron `Pantallas/`,
`Documentos/` y `_archivo/`. Se corrigió en CLAUDE.md §7.

> ```
> lxy/
> ├── CLAUDE.md
> ├── MOTOR.md
> ├── prototypes/            ← los HTML que funcionan (modo NOCHE)
> │   ├── Home.html / Onboarding.html / Perfil.html / Orbe.html / index.html
> ├── docs/
> │   ├── LifeXY_Manifesto_Founder.md / LifeXY_GoCopilot_Founder.md / Vision_v4.md
> └── _archive/
>     ├── LifeXY_Manifesto_Pitch.md / LifeXY_GoCopilot_Pitch.md / Vision_v3.md ...
> ```

---

## 7. Spec pendiente — Perfil (Pantalla León)

Sale de la cola de CLAUDE.md §4, ítem 4. Está acá para no cargar la spec en cada sesión.

- Avatar Cosmos + nombre arriba
- Anillo orbital 3D con cards (frases que GoCopilot renueva)
- Card de curiosidad genética con paywall — solo si hay archivo genético cargado; la data es siempre factual
- Vitrina de cristales (logros) como colección de recompensas, con SVG real de gema + descripciones de userState
- Reemplazar los grupos body/sleep/mood por los 5 grupos canónicos (vitalidad, mente, ritmo, vínculo, entorno)
- Reemplazar "Triangulación" por "Patrón"
- Las keywords del onboarding NO se muestran acá (son internas)
