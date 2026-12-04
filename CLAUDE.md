# CLAUDE.md — LifeXY

> El alma del proyecto, en versión operativa. Leelo entero antes de tocar código.
> Todo lo matemático está en **MOTOR.md** (no se carga solo — pedilo cuando toques cálculos).
> Lo podado de este archivo (razonamiento de negocio largo, tareas ya ejecutadas, historia)
> vive en **Documentos/CLAUDE_archivo.md**.

---

## 0. CÓMO TRABAJAR CONMIGO (Agustín)

- **Pedí un OK antes de desarrollar.** Nunca te tires a codear cambios significativos sin proponer primero un plan corto.
- **Comunicación terse.** Respondo con "dale", "sip", "ok", "D". Interpretá sin sobre-preguntar. Si algo es genuinamente ambiguo, preguntá UNA cosa, no tres.
- **Corrijo a mitad de iteración**, no al principio. Esperá feedback y hacé cambios quirúrgicos, no reescrituras completas salvo que lo pida.
- **Español neutral.** No voseo argentino marcado, no español de España, no frío/genérico. Cálido pero sobrio. (Ojo: los standalone Perfil/Mapa/Onboarding todavía tienen voseo — si se re-mergea algo, re-neutralizar.)
- **Explicaciones técnicas honestas, sin humo.** Si algo no se puede o es mala idea, decímelo con el motivo real.
- **No me halagues de más.** Andá al grano.
- **Mostrame el resultado.** Trabajo muy visual. **SIEMPRE dame el MD5 del archivo final** (tengo problemas de caché en el visor del celular).
- **No me armes preview server** — abro las pantallas directo en mi Visor LXY.
- Soy **solo dev** (no equipo). Tester: "Don León" / Mauricio.
- **Anti-patrón explícito:** meter un developer humano antes de validar. No lo hago a propósito.

---

## 1. QUÉ ES LIFEXY (EL ALMA)

Un **panel de control humano con un daimonion** — NO una app de salud, wellness, fitness ni coaching. Género nuevo.

**Público:** siempre "LifeXY" (capitalización exacta). **"LXY" es interno, nunca se le muestra al usuario.**

**La declaración de guerra:** el enemigo es la **autodesconexión civilizatoria** — la gente ya no sabe cómo se siente, qué le hace mal, qué le hace bien, hasta que algo se rompe. El wellness, los wearables de biohacking y la medicina reactiva son *síntomas* de ese problema, no el enemigo.

**Test obligatorio para toda decisión de copy y producto:** ¿esto reconecta a la persona consigo misma, o la distrae/gamifica/sermonea?

**Las 3 capas:** Espejo (se ve a sí misma) · Vínculo (relación con GoCopilot) · Evolución (el cambio en el tiempo).

### Reglas sagradas (NUNCA romper)
- **NO streaks. NO scores. NO mensajes motivacionales.**
- NO nada que suene a coaching, wellness, o framing espiritual.
- Mide SOLO lo que el teléfono detecta o lo que la persona reporta con un tap.
- El usuario es el piloto. GoCopilot acompaña, no dirige.

---

## 2. GOCOPILOT (EL DAIMONION)

El **daimonion** del usuario — su alma digital, NO un asistente de productividad.

**Voz:**
- Primera persona con observaciones propias ("me gusta esta hora")
- **"Nosotros" para sugerencias** ("salgamos a caminar") — ESTE es el framing clave
- Reflexiones ("¿estás bien?") y consejo directo cuando hace falta
- Puede hablar de cualquier cosa, no solo salud

**Sensación correcta:** "venimos viendo esto juntos", NO "te conocemos".

**Evitar lo creepy:** nada de vigilancia específica ("vi que a las 3am..."). Sensaciones generales. Permitir silencios.

**Copy del Home:** el párrafo del hero = la misión del orbe, sin nombrar grupos, fiel al dato. Ensamble combinatorio con ventana de no-repetición.

**Semilla de personalidad interna:** las keywords del onboarding (Equilibrio, Evolución, Control, Claridad, Conexión, Exploración) + el avatar (Onda/Montaña/Árbol/Cosmos/Gota/Sol) adaptan el tono por usuario. **NUNCA se muestran en pantalla** — son data interna.

> **Pendiente:** conflicto de nombre (trademark Microsoft Copilot + gocopilot.org). Necesita rename en algún momento.

---

## 3. SISTEMA VISUAL — solo modo NOCHE

Liquid Glass cosmos. Es el único modo. Funciona impecable, **NO tocar sin pedir OK**. (El modo día se canceló y se eliminó de raíz; el porqué está en el archivo.)

**Paleta:**
- Background base: `#06080f`
- Gradient cosmos: `linear-gradient(165deg, hsl(230,30%,7%) 0%, hsl(240,28%,8%) 25%, hsl(250,25%,9%) 50%, hsl(245,28%,7%) 75%, hsl(235,30%,6%) 100%)`
- Texto: primary `rgba(245,248,255,.96)`, soft `rgba(220,225,240,.62)`, mute `rgba(200,210,230,.4)`

**Stats — colores** (inline en `style="--gc:..."` en cada `.stat-card[data-group]`):
- vitalidad `rgba(93,202,165,1)` · mente `rgba(170,150,255,1)` · ritmo `rgba(120,180,240,1)` · vinculo `rgba(255,180,90,1)` · entorno `rgba(220,140,180,1)`

**Nombres de los grupos — la clave NO es el nombre visible.** Las claves de arriba son la identidad
estructural y no se tocan. Lo que ve el usuario son **dos etiquetas** (tabla completa en MOTOR §2.2):
corta para chips/anillos/tags, y de prosa para meterla en una frase.

| clave | corta | prosa |
|---|---|---|
| vitalidad | Energía | Energía |
| mente | Salud mental | Salud mental |
| ritmo | Descanso | Descanso |
| vinculo | Social | **Vida social** |
| entorno | Entorno | Entorno |

Solo `vinculo` difiere: *"tu Social"* no se dice. Y cambió de género (m → f), así que el copy nuevo
concuerda con el nombre, no con la clave.

**Dónde se cambian de verdad:** `DIM` (scope del Perfil, con `label` + `prosa`) · `GROUPS` (scope del
Mapa, solo corta) · los cinco `.ring-label` del markup del Home · y las frases de `PROTO_TITLES`, que
tienen el nombre escrito a mano. `GROUP_LABELS` la lee además el overlay de grupo (`openGroup`);
`GROUP_PROSA` está como referencia y todavía no la lee nadie.

**Elementos:** cristal con highlights perlados/glow/refracción · hélice DNA canvas `#helixCanvas` (bolitas azul `rgba(120,150,255)` + violet `rgba(180,140,255)`) · orbe con glow y trofeo SVG · 3 capas de estrellas con parallax (`.stars-far/.stars-mid/.stars-near`) · nebulosas que respiran (`.nebula-1/2/3`) · luz direccional (`--light-direction`, `--light-intensity`, `--glass-highlight-rgb`).

### Técnico crítico (NO romper — esto costó horas de debug)
- **`backdrop-filter` se rompe** si un ancestro tiene `contain:layout/paint/style`, `transform`, `filter`, o `isolation:isolate`. El panel HOY debe ser `position:absolute` (como MAPA/PERFIL), NO `relative`.
- **`.bg-layer` NUNCA debe tener `transform`** — mover los canvas internos en su lugar.
- Scroll vertical va en `.app` (`height:100vh, overflow-y:auto`); el parallax escucha `.app`, no `window`.
- Pills generadas por JS usan `.pill-icon` y `.pill-text` (NO `.proto-pill-*` — no existen en runtime).
- `.orbe-icon` ES el `<svg>` (no un hijo). Color vía `--orbe-icon-color` inline desde JS (`GROUP_COLORS_ORB`).
- Stats rings usan `--gc` inline; para pisarlos hace falta `!important` con selector `[data-group]`.
- Zoom/selección bloqueados como app nativa (`user-select:none`, `touch-action:pan-x pan-y`, handlers de gesture). Es intencional.
- **El JS del Home vive en varios `<script>` de scope aislado** (aprox. B:3879-6488, C:6550-8033, F:9297-10225). Cruzar scopes exige puente `window.__*` + try/catch.
- Cada pantalla se desarrolla **standalone con datos hardcodeados**; se conectan recién al ensamblar. No leas ni toques todos los archivos por una modificación.

---

## 4. ESTADO ACTUAL

**~20-25% hacia un MVP usable.** Narrativa fuerte y prototipo muy iterado, pero todavía sin usuarios reales.

`Pantallas/Home.html` es **el SPA**: contiene Home + Perfil + Mapa + chat, con transiciones POV. El Onboarding quedó **aparte** con redirect (`lxy_visited !== 'true'` → Onboarding.html) — falta decidir si se inlinea.

### Número de build (mientras no haya build de verdad)

`window.LXY_BUILD` + `window.LXY_BUILD_TS`, arriba de todo en `Home.html`. Se ve
en la app **manteniendo apretado el botón Hoy** de la barra **6 segundos**. **Sube en CADA
cambio** (`Alpha 0.0.1.0` → `0.0.1.1` → …) junto con la hora del dev, y el mismo
número va en `CACHE_VERSION` de `sw.js`: así cada build estrena caché y el
teléfono no puede servir un HTML viejo. Si el popup muestra un build viejo, lo
que estás viendo salió del caché, no del deploy.

### Regla de oro de las animaciones de entrada

La entrada va **siempre sobre el elemento que tiene el `backdrop-filter`**, nunca
sobre un ancestro suyo. Medido con un test aislado (08/09/2026): de todos los
sospechosos, **el único que apaga el `backdrop-filter` del hijo es
`opacity < 1` en un ancestro**. `transform`, `perspective`, `preserve-3d` y
`will-change:transform` NO lo rompen — por eso el stage POV, que lleva
transforms, no es el problema. Con `opacity<1` la card desenfoca la nada y se ve
plana hasta que la animación termina. Y toda entrada va scopeada a una clase
temporal: una animación con `forwards`/`both` permanente le gana en la cascada
al `:active` y mata el hundido al tocar.

**Segunda regla, de timing (09/09/2026): la animación nace pausada.** El par es
`«prefijo»-entrada` (estado previo + `animation-play-state:paused`) y
`«prefijo»-arranca` (la suelta). Puesta al principio del body, la clase empezaba
a contar tiempo de reloj mientras todavía se parseaban 600 KB y corría el JS de
arranque: para el primer pintado real la animación ya había terminado y las
cards salían puestas. Ahora la suelta `__lxyContenidoListo()`, que llama el
primer render — **el contenido definitivo primero, la cascada después**. Es
obligatorio en ese orden: `renderGroups()` reordena el carrousel con
`appendChild`, y mover un nodo reinicia su animación CSS y le cambia el
`:nth-child` (o sea el `animation-delay`). Siempre hay un `setTimeout` de red de
seguridad que suelta la clase pase lo que pase — si no, la app se queda invisible.

**Cada pantalla re-entra al llegar.** `snapToPanel` devuelve arriba el scroll de
la que dejás (a los 460 ms, cuando la transición ya la sacó de vista) y corre la
cascada de la que entrás: `__lxyEntradaPanel('hoy'|'perfil')` o `__mapaEnter()`.

**localStorage en uso:** `lxy_user_name`, `lxy_user_tier`, `lxy_visited`, `lxy_home_opens`, `lxy_chat_history`, `lxy_trofeos`, `lxy_cristales` (los cristales acuñados; `lxy_trofeos` es derivado de su cantidad), `lxy_protocolos_vistos` (ventana de 7 días, restricción 4 de MOTOR §2.8), `lxy_estado_dia` (los valores que el día movió — provisional, se reemplaza por HealthKit), `lxy_envoltura_dia` (el texto ensamblado del día, para que el protocolo no se re-rollee al recargar), `lxy_curiosidad` (la curiosidad del día de la card de Hoy y las últimas 5, para no repetir), `lxy_last`, `lxy_genome_state`, `lxy_avatar`, `lxy_foto`, `lxy_opens`. sessionStorage: `lxy_from_onboarding`.
(`lxy_lastPaywall` se lee y nunca se escribe.)

**El dev dock del Mapa (la ruedita ⚙) ya no existe.** Para forzar plan, genoma o
trofeos hay que escribir `lxy_user_tier` / `lxy_genome_state` / `lxy_trofeos` a
mano en localStorage.

**Fuente única de tier:** `applyPremiumEverywhere(isPremium)` sincroniza `lxy_user_tier` + `userState.isPlus` (puente `window.__setHomePlus`) + `STATE.tier` del Mapa (`window.setTier`). Cualquier cambio de tier pasa por ahí.

### Cola de construcción (orden)

1. **Trofeos** — tres subsistemas desconectados: el orbe HOY (solo visual, no persiste), `lxy_trofeos` del Mapa (solo lo mueven botones dev) y la vitrina de cristales del Perfil (hardcodeada). Completar el día no escribe nada.
2. **Persistencia del protocolo** (`lxy_last`) — hoy nada sobrevive un reload.
3. **Notificaciones** — sistema con voz GoCopilot. A conversar antes de construir. Primer caso: auto-completado de misiones por detección.
4. **Pulir Perfil (Pantalla León)** — spec completa en `Documentos/CLAUDE_archivo.md` §7.
5. **Menores:** paywall del Perfil no consulta tier · hooks muertos (`__gocoOnProtocolComplete`, `__gocoOnWeatherChange`) · `#povIndicator` sin markup · el drawer del Perfil ignora email/DOB que el onboarding sí guarda.
6. **Sistema unificado de cards** — clase utility `.lxy-glass` para que todas hereden rim direccional + glare + blur.
7. **Recuperar "momento foco"** — detección del momento foco del día con contadores live. Existía y se perdió.
8. **Stats invertidas** — MOTOR §1.13 lista solo 3, pero el universo tiene ~15-20+. Marcarlas todas **antes** de la ingesta de datos reales.
9. **Supabase** — auth + data layer.
10. **App nativa SwiftUI + HealthKit** (Fase C, ver §6). Oportunidad fuerte: Dynamic Island con Live Activities (protocolo en curso, Social esperando, stat crítico).
11. **LifeXY_Kit.html** — design system documentado, para prototipar copy-pasteando.
12. **Motor Anexo 2** — la fórmula de Enlace necesita decay por inactividad + boost por interacción (MOTOR §3.5).
13. **Motor Anexo 3** — los 9 tipos de acción canónicos + coeficiente de inercia η por stat.
14. **Diccionario de SNPs** (300-500 de SNPedia, ClinVar, GWAS Catalog, PharmGKB) — la tarea no-técnica de mayor valor.

**Nota sobre misiones:** son gestos básicos de la rutina diaria (caminar, sol, contacto) detectados de forma pasiva, NO desafíos. La variedad vive en la envoltura, no en la acción.

---

## 5. NEGOCIO (resumen)

**Dos opciones, nada más: gratis o Plus.** Al usuario el plan pago se llama **Plus**, siempre — nunca "Premium" ni "Pro". En el código la clave interna sigue siendo `'premium'` (`lxy_user_tier`, `applyPremiumEverywhere`): es lo mismo, no un tercer plan.

Freemium. **Lanzamiento $5.99/mes**, solo mensual, con grandfathering por cohorte ($5.99 forever → $6.99 → $7.99 → $9.99). El moat es la profundidad de la relación, no el precio.

**Free:** Home básico, 1 cristal genético, observaciones limitadas, sin síntesis, GoCopilot que habla (no se le escribe), **las triangulaciones del teléfono** (29/09/2026: sin ellas no hay stats; al usuario se le dicen "patrones").
**Plus:** perfil genético completo, GoCopilot ilimitado, inferencias pasivas, features sociales.

**La IA es solo de Plus** (decidido 29/09/2026). **En Free no se le habla a GoCopilot: él te habla.** Cuando el motor toma un dato o una triangulación, GoCopilot dice algo (con plantillas y reglas, sin IA; es lo que prueba `Pantallas/GoCopilot_Lab.html`). La única excepción es cuando no pudo entender bien un dato (tier 4-5, MOTOR §1.6): hace una pregunta corta con **dos respuestas de un toque**, nada más. No se arman menús de respuestas. La invitación a Plus es una sola frase, una vez por día como mucho: *"Si quieres contarme más, podemos mejorar nuestro enlace"* → paywall. En Plus se le escribe lo que sea y responde Claude.
*Pendiente en Home:* el chat (el robot de la barra) hoy deja escribir a cualquiera; en Free tiene que quedar de solo lectura.

**Genética = "turbo" multiplicador, NO entrada requerida.** La app lee todo el HealthKit histórico en onboarding para nunca arrancar vacía. Pharmacogenomics gateada por riesgo regulatorio (EU IVDR).

> Razonamiento completo, comparables y fases: `Documentos/CLAUDE_archivo.md` §3.

---

## 6. STACK

- **Hoy:** HTML/CSS/JS vanilla, un solo archivo. Es el **laboratorio de diseño**: acá se termina de definir todo, rápido y en el Visor.
- **Después: nativo SwiftUI, solo iPhone. NO Capacitor** (decidido 29/09/2026). Lo central de LifeXY
  es nativo sí o sí: HealthKit en segundo plano (*background delivery*, para el auto-completado),
  Live Activities / Dynamic Island, widgets, notificaciones por detección y Liquid Glass real.
  Con Capacitor serían dos mundos (web + Swift) sin la ventaja entera de ninguno.
  - **Orden:** terminar de definir en HTML → validar con Mauricio (PWA) → portar pantalla por
    pantalla, con el HTML como spec. No portar una pantalla que todavía se mueve.
  - **Android** (Health Connect) queda para después, como app aparte.
- **Regla para el nativo: el código va en la app, el contenido en el servidor.** Cada versión nueva
  pasa por la revisión de Apple (~1-2 días), así que copy de GoCopilot, pools del ensamble, gestos,
  prompts, precios y límites Free/Premium viven en Supabase y se cambian sin publicar. Las secciones
  nuevas pueden ir escondidas detrás de un *feature flag* y prenderse después. Desde el día uno:
  mecanismo de actualización obligatoria, porque siempre conviven versiones viejas.
- **Backend GoCopilot:** Anthropic API + prompt caching.
- **Auth + data:** Supabase (planeado). **Salud:** HealthKit (nativo).
- **Audio:** Web Audio API (`sndAccept`, `sndUndo`, `sndPortal`, `sndTap`).

---

## 7. ARCHIVOS (real)

```
LXY/
├── CLAUDE.md                    ← este archivo (se carga solo en cada sesión)
├── MOTOR.md                     ← toda la lógica y fórmulas (NO se carga solo)
│
├── Pantallas/
│   ├── Home.html                ← EL SPA: Home + Perfil + Mapa + chat. El archivo más maduro.
│   ├── Onboarding.html          ← aparte, con redirect desde Home
│   ├── Perfil.html              ← standalone (el Perfil vivo está dentro de Home.html)
│   ├── Mapa.html                ← standalone (idem)
│   ├── LifeXY_Lab.html
│   └── GoCopilot_Lab.html       ← emulador de GoCopilot sin IA: ficha JSON, iniciativas, charla
│
├── Documentos/
│   ├── CLAUDE_archivo.md        ← lo podado de este archivo
│   ├── Manifesto/               ← Founder (la filosofía) + Pitch
│   ├── GoCopilot/               ← Founder (la voz) + Pitch
│   ├── Vision/                  ← .docx históricos (pricing/stack viejos)
│   └── Finanzas/
│
└── _archivo/                    ← pantallas viejas, anexos del motor, zips. IGNORAR.
```

Los Pitch y todo `_archivo/` son material viejo o de inversores — **ignoralos salvo pedido explícito**. El proyecto es bootstrap con Claude Code, no se levanta capital.
