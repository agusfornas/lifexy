# MOTOR.md — LifeXY · Lógica y Fórmulas

> Documento técnico interno. El corazón matemático de LifeXY.
> Consolida: Motor Interno + Anexo 1 (Cards del Home) + Anexo 2 (Fórmulas del Home) + Anexo 3 (Comportamiento del Home).
> v1.1 · Mayo 2026 · Confidencial · Valencia, España.
>
> **Para Code:** leer esto antes de tocar cualquier cálculo de stats, cards, Enlace, orbe, paywall o frases de GoCopilot.

---

## PARTE 1 — MOTOR INTERNO

### 1.1 Principios del Motor (inamovibles)

LifeXY calcula "stats filosóficas" del usuario a partir de datos reales. Cinco principios:

1. **Multi-señal:** ninguna stat se calcula con una sola fuente. Siempre combinaciones ponderadas.
2. **Personal antes que poblacional:** el baseline de comparación es el del propio usuario, no un promedio global.
3. **Temporal:** lo reciente pesa más que lo antiguo. Memoria con decaimiento.
4. **Modular:** la fórmula funciona con datos parciales. Componentes opcionales usan valores neutros si faltan.
5. **Escalable en precisión:** más datos = más precisión. Nunca infinita, pero siempre creciente.

### 1.2 La Fórmula Maestra

```
Stat = (Σ S · P · G) · B · T · W
```

Una stat es la suma de señales multiplicadas por sus pesos y su modulación genética, ajustada por el baseline personal, el tier y la ventana temporal.

| Símbolo | Nombre | Significado | Rango típico |
|---------|--------|-------------|--------------|
| S | Señal | Un dato medido (HRV, pasos, desbloqueos, etc.) | Variable |
| P | Peso | Cuánto aporta esa señal a la stat (definido por ciencia) | 0.0 – 1.0 |
| G | Modulación genética | Factor personal por genoma | 0.5 – 2.0 · 1.0 por defecto |
| B | Baseline personal | Tu normal, aprendido con el tiempo | Por usuario |
| T | Tier | Factor de precisión según suscripción | Free = 0.7 / Plus = 1.0 |
| W | Ventana temporal | Cuánto pesa lo reciente vs lo antiguo | 0.0 – 1.0 por dato |

### 1.3 El factor G (Genético)

Es lo que hace único a LifeXY. Dos personas con la misma vida pueden tener respuestas biológicas distintas al mismo estímulo. La G captura esa diferencia. Ninguna app consumer lo tiene (ni Oura, ni Whoop, ni Apple Health, ni Character.AI).

Comportamiento:
- **Sin genoma cargado:** G = 1 para todas las señales. La fórmula se simplifica y funciona como si G no existiera.
- **Con genoma cargado:** G toma valores reales entre 0.5 y 2.0, modulando cada señal según la biología.
- **Nunca se rompe:** G tiene valor neutro por defecto → robusto a datos faltantes.

**Ejemplo de pizarra — misma vida, distinta genética, stat Estrés** (invertida, ver §1.13). Ambos: HRV 60, RHR 72, día laboral con estresores.

```
Persona A · COMT Met/Met (procesador lento de dopamina)
G_HRV = 1.4 · G_RHR = 1.0 · G_contexto = 1.2
Estrés_A = (60·0.5·1.4 + 72·0.3·1.0 + 80·0.2·1.2) · B·T·W
         = (42 + 21.6 + 19.2) = 82.8 → "Alto" (mucho estrés inferido)

Persona B · COMT Val/Val (procesador rápido)
G_HRV = 0.8 · G_RHR = 1.0 · G_contexto = 0.9
Estrés_B = (60·0.5·0.8 + 72·0.3·1.0 + 80·0.2·0.9) · B·T·W
         = (24 + 21.6 + 14.4) = 60.0 → "Bien" (estrés moderado)
```

Misma vida, mismos datos, resultados distintos. Y los dos son correctos: sus cuerpos procesan el mundo distinto.

### 1.4 Fórmulas Free y Plus

**🆓 Free**
```
Stat = (Σ S · P) · B · T · W
```
- Variables: solo del teléfono. G = 1 (no hay genoma).
- Precisión: 80–85%. Costo: ~$0.01/mes. IA: no activa (lógica local pura).

**💎 Plus**
```
Stat = (Σ S · Pᵘ · Gᵘ) · B · T · W · IA
```
- Variables: teléfono + wearable + genoma + sangre. G activa cuando hay genoma.
- Precisión: 95–98%. Costo: ~$0.25–0.40/mes. IA: Claude Haiku + Opus para insights.
- Diferencia clave: Plus personaliza los pesos (Pᵘ) al usuario con IA, y activa la modulación genética (Gᵘ). Free usa pesos fijos de la literatura científica.

### 1.5 Sistema de Enlace

El Enlace mide cuántas variables de la fórmula están activas para un usuario. Es la profundidad real de la conexión usuario↔LifeXY.

```
Enlace % = (Variables activas / Variables posibles) × 100
```

**Los 6 niveles:**

| Nivel | Nombre | Variables | Enlace % | Requisitos | Tier |
|-------|--------|-----------|----------|------------|------|
| 1 | Nos conocemos | 3–4 | 10–20% | Solo teléfono | Free |
| 2 | Nos reconocemos | 5–6 | 25–35% | + ubicación y clima | Free |
| 3 | Nos enlazamos | 8–10 | 40–50% | + IA activa | Plus |
| 4 | Por dentro | 12–15 | 55–65% | + wearable | Plus |
| 5 | Somos uno | 18–25 | 75–90% | + genoma | Plus |
| 6 | Presencia completa | 25–30 | 95–100% | + análisis de sangre | Plus |

El Enlace es el paywall natural. No se "bloquean" features — el usuario accede a más profundidad al aportar más datos. La fórmula crece con la relación.

### 1.6 Pirámide de precisión de triangulaciones

| Tier | Precisión | Ejemplos | Cómo se comunica |
|------|-----------|----------|------------------|
| 1 · Certeza total | 95–100% | Variantes genéticas, hora, día, clima oficial | Como hechos |
| 2 · Alta | 85–95% | HRV medido, sueño real, contactos únicos, ritmo circadiano | Como hechos |
| 3 · Media-alta | 70–85% | Carga ambiental, movilidad, exposición solar, foco digital | Como observaciones |
| 4 · Aproximaciones | 55–70% | Estrés inferido sin wearable, calidad sueño inferida, rutinas | Hipótesis suaves |
| 5 · Inferencias creativas | 40–55% | Ánimo por música, personalidad inferida, hábitos alimentarios | Preguntas al usuario / no se muestran |

**Regla de comunicación según Tier:** Tier 1-2 como hechos, Tier 3 como observaciones, Tier 4-5 como hipótesis suaves o preguntas. Construye confianza en lugar de prometer precisión inflada.

### 1.7 Inventario de triangulaciones (resumen por tier)

**Tier 1 (95–100%):** variantes genéticas (CYP1A2, COMT, PER3…), hora/día/fecha, clima oficial, sunrise/sunset, pasos, GPS, uso del teléfono, notificaciones atendidas vs recibidas.

**Tier 2 (85–95%):** HRV medido, sueño real (REM/profundo/ligero), RHR, alineación circadiana, consistencia horaria, contactos únicos activos, fortaleza de vínculos, iniciativa social, higiene digital nocturna, lugares únicos, radio de desplazamiento, jetlag social, deuda de sueño, exposición solar (con wearable).

**Tier 3 (70–85%):** carga ambiental, movilidad diaria, foco sostenido digital, agitación digital, exposición solar estimada, tiempo afuera, doomscrolling, reactividad a notificaciones, pattern de ejercicio, cronotipo inferido, dependencia digital, enfriamiento de vínculos, contexto grupal (filtrado), rutinario vs espontáneo, planificador vs reactivo, reserva cardiovascular (Plus).

**Tier 4 (55–70%):** estrés inferido sin wearable, calidad sueño estimada, insomnio inferido, ansiedad nocturna, rumiación, procrastinación digital, fatiga cognitiva, saturación informacional, atención fragmentada, engagement con LifeXY, compromiso con protocolos, aislamiento inferido, entorno ruidoso/silencioso.

**Tier 5 (40–55%):** estado anímico musical (Spotify valence), música de consuelo, extroversión/introversión inferida, horarios de comida inferidos, regularidad alimentaria, actividad post-comida, flow state, curiosidad (apps nuevas), productividad percibida, descubrimiento musical, impacto atmosférico en ánimo.

### 1.8 Filtrado por relevancia histórica

Técnica clave que sube la precisión SIN cambiar la fórmula maestra: ponderar cada señal por su recurrencia en la historia del usuario.

**Principio:** los datos que se repiten son señal; los aleatorios son ruido.
- Bluetooth: contar los 3 dispositivos recurrentes (círculo íntimo), no los 30 aleatorios del bondi.
- WiFi: las redes recurrentes son "lugares" (casa, trabajo); las únicas son ruido.
- GPS, contactos, apps: lo recurrente es vida real; lo único es exploración/curiosidad.

La fórmula no cambia, cambia el valor de entrada de cada señal. **Sube la precisión del Free de 80–85% a 88–92% sin costos ni hardware extra.** Se implementa desde el día 1.

### 1.9 Conteo de variables

- **Solo teléfono:** ~175 (100 señales crudas + 75 triangulaciones).
- **Con todo hoy (teléfono + wearable + genoma + sangre):** ~200.
- **Techo futuro (5-10 años):** ~400–500 (metilación, metabolómica, microbioma, voz, facial).
- **Sweet spot Fase 1:** 30–40 variables core que dan el 80% del valor.

Ley de retornos decrecientes: las primeras 20-30 variables dan el 70% del valor. Por eso Fase 1 se enfoca en el sweet spot.

### 1.10 Patentabilidad (resumen)

- **NO patentable:** la fórmula matemática pura, las variables individuales, el concepto de stats personalizadas, los cálculos estadísticos estándar.
- **SÍ podría serlo:** el método específico de combinación (señales + genética + IA), el sistema de Enlace como progresión, el filtrado por relevancia histórica aplicado a wellness, la **modulación genética de señales conductuales** (lo más novedoso), la interfaz/visualización (diseño industrial).
- **Proteger con otros mecanismos:** marca (LifeXY, GoCopilot, Don León), copyright (código, pool de frases, manifesto), secreto comercial (los pesos P, valores G, umbrales de tier — NUNCA publicar), NDAs.
- **Estrategia:** Fase 1-2 sin patentes (caro: USD 15-50K, lento: 2-4 años). Proteger con copyright + marca + secreto comercial + velocidad. Documentar todo con fechas (Git commits = prior art). Evaluar patente en Serie A+.
- **Lo importante:** LifeXY no gana por patentes, gana por ejecutar más rápido, comunidad profunda y voz única. El código es imitable; la experiencia (filosofía, voz, GoCopilot, Don León, cristales) no se copia en 6 meses.

### 1.11 Decisiones cerradas del Motor

- La fórmula maestra con G es definitiva. G = 1 por defecto sin genoma.
- Free arranca con ~10 stats de Tier 1-2. Plus desbloquea tiers completos + IA + G.
- Sweet spot Fase 1: 30-40 variables.
- Filtrado por relevancia histórica desde día 1.
- IP: copyright + marca + secreto comercial, sin patentes tempranas.
- Comunicación por tier (1-2 hechos, 3 observaciones, 4-5 hipótesis).

### 1.12 Por resolver (Motor)

- Definir los pesos P específicos por señal de cada stat (requiere revisión de literatura).
- Definir los valores G específicos por variante genética (farmacogenética aplicada).
- Diseño visual del orbe del Enlace con % visible.
- Validación científica de triangulaciones Tier 2-3 en beta real.

### 1.13 Stats invertidas (polaridad de fenómeno)

Algunas stats miden la **cantidad inferida de un fenómeno donde más es peor** — estrés, deuda de sueño, carga ambiental, ansiedad nocturna, doomscrolling. Estas son **stats invertidas**. La distinción es estructural, no cosmética: si el motor las trata como las directas, la matemática de la card queda al revés (estrés alto subiría el bienestar de Salud mental).

**Contrato del valor:**
- `value` (0-100) representa **siempre** la cantidad inferida del fenómeno. Para Estrés, value=78 significa "se infiere mucho estrés".
- El bandera `invert: true` marca que más cantidad = peor wellbeing.
- Las stats directas (Foco, Claridad, Vínculo social activo, etc.) no llevan flag: para ellas, más value = mejor wellbeing.

**Valor efectivo en la matemática:**

```
Stat_efectiva = invert ? (100 − value) : value
Card = Σ(Stat_efectiva · I) / Σ I
```

La stat invertida aporta su **wellbeing efectivo** al promedio del grupo. Ejemplo con Salud mental:

```
Foco     value=92  I=1.2  no invert  → aporta 92·1.2 = 110.4
Estrés   value=78  I=1.3  INVERTIDA  → aporta (100−78)·1.3 = 28.6
Claridad value=88  I=1.0  no invert  → aporta 88·1.0 = 88.0

Salud mental = (110.4 + 28.6 + 88) / (1.2+1.3+1.0) = 227/3.5 ≈ 65 → "Bien"
```

Salud mental baja de Pleno a Bien por el estrés alto. Correcto.

**Criticidad y stat destacada:** la regla de §3.2 ("alguna stat < 30") se evalúa sobre el **valor efectivo**, no el value crudo. Estrés con value=78 tiene efectivo 22 → es crítica, aunque su `value` no esté por debajo de 30.

**Render al usuario (texto vs color):**
- **Texto del pill** = cantidad del fenómeno medido. Estrés con value=78 → "Alto" (mucho estrés). El usuario lee lo que la app infiere de él.
- **Color del pill** = clase del wellbeing efectivo. Estrés "Alto" se pinta con la clase `bajo` (color crítico naranja/rojo). El color refleja el impacto en el bienestar, no la cantidad cruda.

Esto evita el equívoco de mostrar "Estrés Alto" en verde porque la stat va alto.

**Inferencia, no medición.** Una stat invertida típica (estrés, ansiedad, deuda) es **Tier 3-4 de la pirámide §1.6** — se triangula desde HRV, uso del teléfono, patrones de sueño, notificaciones. No se "mide" estrés con un sensor. La voz al usuario debe respetar §2.6: para Tier 3, "vemos signos de" / "tu Salud mental viene con tensión"; para Tier 4, hipótesis suave ("podría haber algo tirando hacia arriba el estrés"), no aserción. El pill "Alto" en sí es válido como abreviatura visual; el copy expandido (overlay de detalle, frases de GoCopilot) sigue el tier.

**Stats invertidas conocidas (Fase 1):**

| Stat | Grupo | Tier típico | Por qué invertida |
|------|-------|-------------|--------------------|
| Estrés (antes "Tensión percibida") | Salud mental | 3-4 | Más estrés = peor wellbeing mental |
| Deuda del cuerpo | Descanso | 2-3 | Más deuda de sueño = peor recuperación |
| Carga ambiental | Entorno | 3 | Más ruido/contaminación/calor = peor entorno |

Otras candidatas para fases futuras: insomnio inferido, ansiedad nocturna, rumiación, doomscrolling, agitación digital, jetlag social.

**Decisión cerrada:** la inversión es propiedad de la stat, no de la card. La card sigue siendo "más alto = mejor" universalmente. Toda nueva stat que represente "cantidad de algo malo" debe nacer con `invert: true`; si nace sin flag, la matemática queda invertida y el render miente al usuario.

---

## PARTE 2 — ANEXO 1 · CARDS DEL HOME

### 2.1 Arquitectura jerárquica (4 niveles)

```
NIVEL 0 · Datos crudos
  Señales del teléfono, wearable, genoma, sangre
  ↓
NIVEL 1 · Stats individuales
  Stat = (Σ S · P · G) · B · T · W
  (Energía vital, Foco, Estrés, etc.)
  ↓
NIVEL 2 · Cards del home (5 grupos)
  Card = Σ(Stat · I) / Σ I
  (Energía, Salud mental, Descanso, Social, Entorno)
  ↓
NIVEL 3 · Estado mostrado
  Estado = f(Card) → "Bien", "Alto", etc.
```

Las 30+ stats internas se reducen a 5 cards manejables, cada una con un estado cualitativo claro.

### 2.2 Los 5 grupos (con pesos internos I)

**Clave canónica ≠ nombre visible.** La clave (`vitalidad`, `mente`, `ritmo`,
`vinculo`, `entorno`) es la identidad estructural: la usan el motor, los
`data-group`, los colores y las fórmulas de este documento, y **no cambia
nunca**. Lo que lee el usuario es otra cosa, y son **dos etiquetas**:

| Clave | Corta (chips, anillos, tags) | En prosa ("tu {x} viene flojo") |
|---|---|---|
| `vitalidad` | Energía | Energía |
| `mente` | Salud mental | Salud mental |
| `ritmo` | Descanso | Descanso |
| `vinculo` | Social | Vida social |
| `entorno` | Entorno | Entorno |

La corta tiene que entrar en el ancho de un chip; la de prosa tiene que poder
meterse en una frase. Para cuatro grupos son la misma palabra; para `vinculo`
no: *"tu Social"* no se dice, *"tu Vida social"* sí. En prosa, multipalabra
lleva mayúscula solo en la primera: *"tu Salud mental"*.

**Género (para concordancia en el copy):** Energía f · Salud mental f ·
Descanso m · Vida social f · Entorno m. Ojo que `vinculo` cambió de masculino
("el Vínculo") a femenino ("la Vida social") — cualquier frase nueva tiene que
concordar con el nombre, no con la clave.

**Colisión a tener presente:** el grupo `vitalidad` ahora se llama *Energía* y
adentro tiene una stat llamada *Energía vital*. Se leen parecido. Si en algún
momento molesta, lo que se renombra es la stat, no el grupo.

Orden visual FIJO: **Energía → Salud mental → Descanso → Social → Entorno**. De adentro hacia afuera (cuerpo → mundo). No cambia nunca.

**🌱 Energía** (`vitalidad`) — lo físico, energía, cuerpo en movimiento
- Energía vital (peso 1.5) · Recuperación (1.0) · Movimiento (0.7)

**🧠 Salud mental** (`mente`) — estado cognitivo, atención, claridad
- Foco (1.2) · Estrés (1.3, *invertida*) · Claridad mental (1.0)

**🌙 Descanso** (`ritmo`) — sincronía con ciclos naturales, sueño, tiempos
- Ritmo circadiano (1.0) · Calidad de sueño (1.5) · Deuda del cuerpo (1.2, *invertida*)

**👥 Social** (`vinculo`) — conexión con otros, con lo vivo
- Vínculo social activo (1.5) · Diversidad social (0.8) · Iniciativa de contacto (0.7)

**🌍 Entorno** (`entorno`) — el mundo afuera y cómo impacta
- Carga ambiental (1.2, *invertida*) · Exposición solar (1.0) · Resonancia geográfica (0.5)

> *Invertida* = más cantidad del fenómeno = peor wellbeing. Ver §1.13 para la matemática y el contrato de render.
> Las fórmulas de este documento (`Card_Vitalidad`, etc.) siguen nombradas por la clave canónica, no por el nombre visible.

### 2.3 Cálculo de cada card (promedio ponderado)

```
Card = Σ(Stat · I) / Σ I
```

I = importancia de cada stat dentro del grupo. No todas pesan igual.

**Ejemplo · Vitalidad:** Energía vital=30 (peso 1.5), Recuperación=60 (1.0), Movimiento=80 (0.7)
```
Card_Vitalidad = (30×1.5 + 60×1.0 + 80×0.7) / (1.5+1.0+0.7)
               = (45 + 60 + 56) / 3.2 = 161/3.2 = 50.3 → "Bien" (apenas)
```
Aunque el movimiento es alto, la baja energía vital pesa más. La card refleja que hay algo bajo que necesita atención.

### 2.4 Conversión a estado cualitativo

El número 0–100 NUNCA se muestra al usuario. Se traduce a palabras:

| Estado | Rango |
|--------|-------|
| Bajo | 0–30 |
| Suave | 30–50 |
| Bien | 50–70 |
| Alto | 70–85 |
| Pleno | 85–100 |

**Regla: sin números visibles en el home. Solo palabras.** Mantiene la voz humana y evita obsesión con métricas.

### 2.5 La card de GoCopilot

La card más importante. Lo primero que ve el usuario. NO es una stat — es la voz íntima de LifeXY observando. Saludo + observación contextual breve. No requiere acción, no suma puntos. Es presencia, no medición.

**Fórmula de selección:**
```
Card_GC = slots(arg max Σ Match · Peso)
```
Toma del pool seguro la frase con mayor score (suma ponderada de coincidencias con el contexto), y rellena sus slots con datos reales.

**Las dimensiones de contexto y sus pesos:**

| Dimensión | Qué contiene | Peso |
|-----------|--------------|------|
| Comportamiento del usuario | Última apertura, frecuencia hoy, primera vez en horario | 5 |
| Estado crítico de algún grupo | Card en "Bajo" o cambio brusco | 4 |
| Patrón detectado | Comportamiento nuevo o esperado por historia | 4 |
| Cambio brusco de clima | Tormenta acercándose, cambio de temperatura | 3 |
| Día especial | Lunes, viernes, primer día, aniversario | 2 |
| Hora del día | Mañana, tarde, noche, madrugada | 2 |
| Clima estándar | Sol, lluvia, nublado actual | 1 |
| Estado normal de cards | Cards en estado neutral | 1 |

**Ejemplo de selección** (viernes 19:30, llueve en Valencia, volvió tras 3 días, Social en "Bajo", primera vez viernes a esa hora):
```
Frase A: "Buenas tardes."  → hora: 1×2 = 2
Frase B: "Llueve afuera..." → clima+hora: 1+2 = 3
Frase C: "Volviste, {nombre}. Hace {dias} días... Llueve y tu Vida social viene floja."
         → comportamiento+clima+crítico: 5+1+4 = 10 ← ELEGIDA
```
Resultado: "Volviste, Agus. Hace 3 días que no aparecías. Llueve y tu Vida social viene floja."

**Slots dinámicos:** `{nombre}`, `{dias_ausente}`, `{grupo_bajo}`, `{grupo_alto}`, `{ciudad}`, `{clima_observable}`, `{tiempo_proximo}`.

**Variantes anti-repetición:** cada situación clave tiene 3-4 variantes con misma estructura, distinta redacción. Empate de score → elección aleatoria.

**Tamaño del pool (~260 frases):** momento del día (30), clima específico (40), cambio brusco (20), comportamiento del usuario (30), estado de grupos (50), patrones detectados (30), eventos especiales (30), universales/relleno (30).

**Sistema de plantillas (tipo 1/2/3):** el pool no son 260 frases sueltas, son tres capas combinables.
- **Tipo 1 — Frases completas (200):** pre-escritas para situaciones específicas. Calidad máxima, voz cuidada.
- **Tipo 2 — Plantillas con slots (50):** estructuras que se rellenan con piezas atómicas. Ej: `"{saludo_vuelta} {nombre}. {observacion_clima} y {observacion_estado}. {sugerencia_suave}"`.
- **Tipo 3 — Piezas atómicas (200):** 30 saludos, 40 observaciones de clima, 50 observaciones de estado, 40 sugerencias suaves, 40 conectores. Se combinan dentro de las plantillas Tipo 2.

La combinatoria genera miles de variantes únicas con voz coherente porque cada pieza pasó el filtro de afirmación segura (§2.6).

**Frecuencia de actualización de la card de GoCopilot:**

| Evento | Comportamiento |
|--------|----------------|
| Primera apertura del día | Recálculo completo, frase nueva |
| Apertura ≤30 min después | Mantiene la misma, no parpadea |
| Apertura +4h después | Evalúa cambios significativos, frase nueva si hay |
| Cambio brusco de clima | Puede actualizar al volver a abrir |
| Completar protocolo | Recalcula cards afectadas, no toca GoCopilot |
| Desbloquear cristal | GoCopilot puede mencionar el evento |
| Eventos especiales | Prioridad sobre otras frases (aniversarios, primer día) |

Regla maestra: **GoCopilot no parece chatbot.** No escupe frases constantemente. Aparece una vez con presencia y el usuario sigue su día.

### 2.6 Reglas de afirmación segura

**Principio inviolable:** LifeXY solo afirma lo que puede medir. Para todo lo demás, observa o pregunta. Si una frase no se sustenta con datos concretos, se descarta o reescribe. Protege la confianza, el activo más valioso.

**3 zonas seguras:**
- **🟢 Zona 1 — Comportamiento con LifeXY** (certeza absoluta): cuándo abrió, cuántas veces hoy, desafíos completados, cristales, patrón con la app. Ej: "Volviste, Agus. Hace 4 días que no aparecías."
- **🔵 Zona 2 — Entorno objetivo** (APIs oficiales): hora/día/fecha, clima, sunrise/sunset, calidad del aire, temp/humedad/viento. Ej: "Llueve fuerte en Valencia y va a seguir esta noche."
- **🟠 Zona 3 — Cards calculadas** (defendibles con la fórmula): estado de cada grupo, tendencias, comparación entre grupos, cambios bruscos. Ej: "Tu Vida social viene floja esta semana."

**Filtro de 3 preguntas** — toda frase del pool debe pasarlo para ser aprobada:
1. ¿Qué dato concreto sustenta esta afirmación?
2. ¿Está en una de las 3 zonas seguras?
3. Si alguien preguntara "¿cómo lo sabe LifeXY?", ¿podría responderlo con matemática?

3 sí → aprobada. Algún no → reescribir o descartar.

**Ejemplos:**
- ❌ "Algo en vos viene callado." — no hay forma de saber. Inferencia poética sin sustento.
- ✅ "Volviste, Agus. Hace 3 días que no aparecías." — Zona 1, dato exacto.
- ❌ "Hoy te ves cansado." — no hay cámara, no se mide. Asume estado.
- ✅ "Tu Energía viene baja esta semana." — Zona 3, card calculada.
- ❌ "Estás ansioso por algo." — sin HRV no se puede medir.
- ✅ "Tu HRV viene bajando, suele pasarte cuando estás tenso." — Zona 3, requiere wearable. Solo Plus.

### 2.7 Reglas de visualización en el home

- **Sin números al usuario.** Solo palabras (Bajo · Suave · Bien · Alto · Pleno).
- **Orden fijo.** Energía → Salud mental → Descanso → Social → Entorno. Nunca cambia.
- **Scroll horizontal** de las 5 cards.
- **Indicador sutil** cuando un grupo está crítico (puntito, brillo) — no mueve la card de orden.
- **Tap en card** → expande al Mapa (vista detalle de stats internas).
- **Long press en card** → permite "fijar" qué stat mostrar destacada dentro del grupo (override manual del sistema de §3.2).
- **Card de GoCopilot** arriba de las 5, sin barra ni indicador, tipografía suave.

### 2.8 Conexión con el protocolo del día

El protocolo del día lee las **cards** (no las stats individuales) para decidir qué desafíos proponer.

**Mapeo Estado → Prioridad del grupo:**

| Estado | Prioridad | Significado |
|--------|-----------|-------------|
| Pleno (85–100) | 1 | Sostener suave |
| Alto (70–85) | 3 | Mantener |
| Bien (50–70) | 5 | Estable |
| Suave (30–50) | 8 | Mejorar |
| Bajo (0–30) | 10 | Urgente |

**Fórmula de selección de desafíos:**
```
Score_d = Σ_g (Prioridad_g · Aporte_d,g · Contexto_d)
```
Para cada desafío del pool: para cada grupo `g`, multiplicar la prioridad del grupo × cuánto aporta el desafío a ese grupo × si el contexto (clima, hora) se cumple. El desafío con mayor score se elige primero; se itera hasta llenar los 6 del día respetando las restricciones de abajo.

**Restricciones del protocolo diario:**
1. **Variedad de tipos de acción.** No dos desafíos del mismo tipo en el día.
2. **Balance entre grupos.** Los 6 desafíos cubren al menos 3 grupos distintos.
3. **Contexto válido.** Si el desafío requiere clima/hora específicos, deben cumplirse.
4. **Frescura.** Penalización decreciente por haberlo propuesto en los últimos 7 días. **Es un desempate, no un filtro:** si una stat viene baja y el gesto que la ataca no se completó, el protocolo tiene que volver a pedirlo — un filtro duro prohibiría justamente esa insistencia, que es la razón de ser del protocolo. La penalización llega a 6,3 puntos; un grupo por debajo de 30 aporta 10 al score y vuelve igual. Lo urgente insiste, lo rutinario rota.

**Los 9 tipos canónicos de acción:** TOMAR · MOVER · MIRAR · CAMBIAR · ESCUCHAR · CONTACTAR · RECONOCER · REPOSAR · ELEGIR.

Cada desafío del pool declara qué tipo es y qué grupos toca + cuánto aporta. La matemática hace el match sin reglas hardcodeadas tipo "si Social bajo, sugerir contacto".

### 2.9 Lógica vs IA por tier

| Componente | Free | Plus |
|------------|------|------|
| Cálculo de stats | Lógica local | Lógica local |
| Cálculo de cards | Lógica local | Lógica local |
| Selección de desafíos | Lógica local | Lógica local |
| Estado mostrado | Lógica local | Lógica local |
| Card de GoCopilot | Pool + lógica | Pool + lógica + IA contextual ocasional (~15-20%) |
| Cristales genéticos | — | IA Opus (una vez al cargar genoma) |
| Síntesis semanal | — | IA Haiku (semanal) |
| Insights correlacionales | — | IA cuando aplica |

**Resumen:** el 99% de lo que el usuario ve en el home corre con lógica pura, sin costo. La IA aparece en momentos específicos del Plus que justifican su costo (~$0.10–0.40/usuario/mes).

### 2.10 Comportamiento con datos faltantes

No todos los usuarios tienen wearable, genoma o sangre cargados. El sistema funciona igual.

**Reglas para stats no calculables:**
- **En el Mapa:** se muestran con candado y mensaje sutil que invita a desbloquear.
- **En el cálculo del grupo:** cuentan con **peso 0** (no contaminan el promedio).
- **En el protocolo:** los desafíos relacionados pueden aparecer con hook de paywall.

**Ejemplo · Usuario sin wearable:**
```
Vitalidad:
  Energía vital     (sin wearable: calculable)  → peso 1.5
  Recuperación      (requiere wearable)         → peso 0 (deshabilitada)
  Movimiento        (sin wearable: calculable)  → peso 0.7

Card_Vitalidad = (Energía·1.5 + Movimiento·0.7) / (1.5 + 0.7)
```
El grupo sigue funcionando. La precisión baja, el sistema no se rompe.

### 2.11 Hooks de paywall sutil

El paywall no se grita — se susurra.

**Reglas de aparición:**
- **Frecuencia:** 1 cada 8-10 frases de GoCopilot.
- **Solo cuando es genéticamente justificado.** No se mete en frases neutras.
- **Honestidad:** admite la limitación actual, ofrece profundidad real (no magia inventada).
- **Nunca interrumpe.** Es semilla, no llamada agresiva.

**Ejemplos:**
- *"Volviste con menos energía esta semana, Agus. Si tuviéramos tu mapa biológico, sabríamos por qué."* — "menos energía" es matemático (card bajando); lo del mapa biológico es honesto.
- *"Buena hora para vos, Agus. Tu cronotipo indica que ahora empieza tu mejor ventana — pero eso lo sabríamos mejor con tu genética."* — el cronotipo se infiere por uso; promesa de mayor precisión con genoma, no datos inventados.

> **El paywall en LifeXY no compra features — compra profundidad.** El usuario paga por enlazarse más, no por desbloquear cosas.

---

## PARTE 3 — ANEXO 2 · FÓRMULAS DEL HOME

### 3.1 Fórmula · Card paywall

Aparece debajo de las 5 cards de grupos. Muestra una curiosidad/comparación del usuario vs población. Es el momento "wow". En Free: solo el qué + CTA. En Plus: qué + porqué + recomendación.

```
Curiosidad = arg max (Impacto · Frescura · Contexto)
```

| Factor | Rango | Qué evalúa |
|--------|-------|------------|
| Impacto | 1–10 | Qué tan llamativa es la comparación con la población. Más rara = más alto. |
| Frescura | 0 o 1 | 1 si no se mostró en los últimos 14 días, 0 si sí. |
| Contexto | 0.5 o 1 | 1 si encaja con el momento (hora/clima/estado cards), 0.5 si no encaja pero es válida. |

**Pool del usuario:** `Pool_u = Tipo A ∪ Tipo B (si tiene genoma)`
- **Tipo A** (desde Free): cronotipo, ventanas de foco, ritmo de sueño, actividad, patrones de apps. Solo teléfono.
- **Tipo B** (solo con genoma): metabolismo cafeína/alcohol/gluten, sensibilidad lumínica, predisposición a estrés, recuperación muscular, cronotipo genético.

**Estructura del mensaje (3 partes):** el qué (visible siempre), el porqué (paywall en Free), la recomendación (paywall en Free).

**Reglas de voz:** siempre comparar con % de población; sin números técnicos del genoma (no "rs1234567", traducir a humano); tono LifeXY (directo, breve, sin jerga, sin mística); CTA siempre "Descubrí qué significa →".

**Frecuencia:** una curiosidad por día, reset a las 4am hora local, no cambia si abre varias veces.

### 3.2 Fórmula · Stat destacada dentro de cada card

Cada card de grupo tiene 3 stats internas. Una se "destaca" como principal. El problema: si cambia todos los días, frustra. **La estabilidad importa más que la novedad.**

```
Si crítica → muestra crítica. Si no → muestra la fija del grupo.
```

| Prioridad | Condición | Stat que se destaca |
|-----------|-----------|---------------------|
| 1 · Crítico | Alguna stat < 30 (Bajo) | La más baja del grupo |
| 2 · Estable | Ninguna crítica | La stat fija del grupo |

**Stat fija de cada grupo:** Energía → Energía vital · Salud mental → Foco · Descanso → Calidad de sueño · Social → Vínculo social activo · Entorno → Exposición solar.

**Cuándo cambia:** si Recuperación cae a 25, Energía pasa a destacar Recuperación. Cuando vuelve > 30, vuelve a Energía vital. El cambio es temporal y comunicado (el usuario ve por qué cambió). Resultado: estabilidad la mayor parte del tiempo, cambio solo cuando importa.

### 3.3 Fórmula · Estado del orbe del protocolo

El orbe es el componente central del home: muestra los 6 desafíos del día. 4 estados visuales.

```
Estado = f(completados, tiempo)
```

| Estado | Condición | Visual | Mensaje ejemplo |
|--------|-----------|--------|-----------------|
| Inicial | completados = 0 | Orbe entero, brillo suave | "Empezamos. Una caminata corta para arrancar." |
| En progreso | 0 < completados < 6 | Segmentos iluminados (X de 6) | "Vas bien. Una cosa a la vez." |
| Completo | completados = 6 | Orbe totalmente iluminado | "Hoy te cuidaste entero. Eso queda en el cuerpo." |
| Vencido | +24h sin completar | Orbe en gris | "Ayer fue ayer. Hoy arrancamos limpio." |

**Reset diario a las 00:00 hora local.** El protocolo dura 24h exactas, de medianoche a medianoche. Vuelve a Inicial con 6 desafíos nuevos. Los no completados NO se acumulan — se generan nuevos según el estado actual de las cards, y **no haberlos completado es en sí mismo un dato** que alimenta esa nueva selección.

*(Antes esta línea decía "4am". El código siempre usó fecha local — `lxyToday()` — o sea 00:00. Corregido el doc, no el código.)*

**Visualización:** 6 segmentos alrededor de la circunferencia. Cada desafío completado ilumina uno. Sensación visual de avance sin números (coherente con "sin números visibles").

### 3.4 Fórmula · Anti-repetición de frases

El pool de GoCopilot tiene ~260 frases. Sin anti-repetición, el usuario vería la misma frase dos días seguidos.

```
Pool_disp = Pool_total \ Frases_últimos_7_días
```

Cada frase mostrada se guarda con timestamp. Al elegir nueva, se filtran las usadas en 7 días. Sobre el resultante se aplica `arg max(Match · Peso)`.

**Degradación si el pool queda vacío:** (1) relajar a últimos 3 días → (2) relajar a últimas 24h → (3) permitir repetir, priorizando las menos recientes.

**Plus de inteligencia:** si hay empate de score, elige la menos recientemente usada.

**Memoria del usuario:** tabla local `frases_mostradas: [{id, timestamp}, ...]`, truncada a las últimas 30.

**Resultado:** con 260 frases y filtro de 7 días, repetición real < 2% en uso normal.

### 3.5 Fórmula · Enlace dinámico (Base + Bonus − Decay)

**Reemplaza la fórmula estática de §1.5.** El Enlace ya no es `activas/totales`. Es una métrica viva: sube cuando el usuario carga datos o interactúa; el bonus baja por ausencia, pero la base estructural nunca decae.

**Las tres fuerzas:**
```
Enlace = max(Base, Base + Bonus − Decay)
```

**Fuerza 1 · Base estructural** — no baja por desuso. Tope teórico ~80% del Enlace cuando todo está cargado.

| Evento estructural | Aporte |
|--------------------|--------|
| Activar permisos básicos del teléfono | +15% |
| Cargar archivo genético | +30% |
| Conectar wearable (Apple Watch, Oura, etc.) | +20% |
| Conectar integración (Spotify, Calendar, etc.) | +5% c/u |

> **Sangre y documentos médicos:** fuera de Fase 1. Cuando se incorporen, suman base estructural con la misma lógica.

**Fuerza 2 · Bonus de interacción** — se gana usando, aporta los últimos ~15-20% del Enlace.

| Acción | Aporte |
|--------|--------|
| Completar 1 desafío del protocolo | +0.3% |
| Completar protocolo del día (6/6) | +1% extra |
| Conversar con GoCopilot | +0.2% por sesión |
| Abrir app y mirar cards | +0.1% por día activo |
| Racha 7 días activos consecutivos | +2% extra |
| Racha 30 días activos consecutivos | +5% extra |

> El bonus tiene tope. Un usuario sin datos cargados pero muy activo no pasa de ~20% solo por interacción. El Enlace profundo requiere ambas cosas: datos del cuerpo + presencia diaria.

**Fuerza 3 · Decay por inactividad** — afecta solo al bonus, nunca a la base.

| Período sin abrir la app | Pérdida diaria |
|--------------------------|----------------|
| Día 1-3 | 0% (gracia) |
| Día 4-7 | −0.3%/día |
| Día 8-14 | −0.5%/día |
| Día 15-30 | −0.8%/día |
| +30 días | −1%/día (hasta el piso) |

**Piso:** el Enlace nunca cae bajo la Base estructural. Lo que decae es solo el bonus acumulado.

**Los 6 niveles narrativos** (el usuario ve solo el nombre, nunca el %):

| Nivel | Nombre | Rango % |
|-------|--------|---------|
| 1 | Nos conocemos | 10–25% |
| 2 | Nos reconocemos | 25–40% |
| 3 | Nos enlazamos | 40–55% |
| 4 | Por dentro | 55–70% |
| 5 | Somos uno | 70–90% |
| 6 | Presencia completa | 90–100% |

**Mensajes según movimiento del Enlace:**
- **Sube de nivel** → mensaje breve con presencia. Ej. N3: *"Algo se afianzó entre nosotros. Ya te leo distinto."* · N5: *"Llegamos a un lugar nuevo. Acá vivo más adentro tuyo."*
- **Baja dentro del nivel** → silencio. No se acusa cada décima.
- **Baja de nivel** → mensaje honesto, no castigador. Ej. N5→N4: *"Algo se aflojó. Hace días que no nos vemos."* · N3→N2: *"Te sentí lejos estos días. El vínculo está, pero pide presencia."*

**Reglas:**
- Base estructural nunca baja.
- Bonus puede bajar a cero por ausencia prolongada.
- Enlace total nunca cae bajo Base (piso).
- El nivel se muestra en la **Pantalla León** (perfil), NO en el home.
- Subidas y bajadas de nivel se notifican una vez.
- Transiciones son por umbral, no lineales.

**Por qué esta fórmula es defendible:**
- **Cero invento.** Base se calcula sobre eventos registrados (timestamp de permisos, fecha del genoma, conexión del wearable). Bonus sobre logs reales de uso. Decay sobre días sin actividad detectada. Todo contable.
- **Es relación, no logro.** Diferencia a LifeXY de las apps de hábitos que castigan con "perdiste tu racha". Acá no hay castigo — hay observación honesta del estado del vínculo. El Enlace bajando no es falla del usuario, es información sobre el momento que atraviesa.

> El Enlace sigue siendo la métrica clave de retención y upsell. El paywall se construye alrededor de profundizar el Enlace, no de desbloquear features.

---

## PARTE 4 — ANEXO 3 · COMPORTAMIENTO DEL HOME

> Decisiones de render y temporalidad sobre el Home. No son matemática del motor en sentido estricto, pero son contratos del Home con el usuario que estabilizan la experiencia y permiten implementarla de forma consistente.

### 4.1 Tracking de tendencia (snapshot diario + chevrones)

El Home no muestra solo el estado actual de cada grupo y stat — también muestra **dirección reciente**. Esto reconecta a la persona con el cambio, no solo con el punto.

**Principio:** comparar contra una línea base de "hoy" persistida. Nada de comparar contra promedios poblacionales ni horizontes arbitrarios.

```
Delta(stat) = value_actual − value_baseline
Delta(grupo) = valor_actual_grupo − valor_baseline_grupo
```

**El snapshot:**
- Se guarda en `localStorage` con timestamp (key: `lxy_stats_snapshot_v1`).
- Contiene `value` por stat y por grupo en el momento de la línea base.
- TTL = 24h. Pasado eso, el siguiente render lo refresca al estado actual.
- Resultado: la dirección refleja **"lo que cambió hoy"** vs ayer; no acumula a lo largo de la semana ni se actualiza en cada cambio.

**Niveles de cambio (umbrales en valor 0-100):**

| Magnitud |Δ| | Nivel | Chevrón |
|--------------|-------|---------|
| < 2 | estable (sin cambio relevante) | — |
| 2–7 | suave | ↑ o ↓ |
| ≥ 8 | fuerte | ↑↑ o ↓↓ |

**Render:**
- Chevrón a nivel **grupo** al lado del label en el carrusel del Home. Verde para `↑`, rosa para `↓`, oculto en `flat`.
- Chevrón a nivel **stat** dentro del modo mutado de la card (cuando una stat se muestra grande con su pill).
- Para stats invertidas (§1.13), el Δ se calcula sobre `value` directo (cantidad del fenómeno), no sobre el efectivo. Es decir, si el estrés sube, sale `↑↑` — la dirección comunica el movimiento real de la métrica, el color del pill ya resuelve la polaridad.

**Tier de comunicación:** el chevrón es **Tier 2-3** (alta confianza, observación). El usuario lee un movimiento real entre dos snapshots, no una predicción. No usar lenguaje de causalidad ("subiste porque..."), sí dirección ("Salud mental vino hoy un poco más alta").

**Primera apertura del día:** no hay snapshot previo → no se muestran chevrones. La línea base se establece silenciosamente. Esto es intencional: la primera apertura no debe disparar movimiento inventado.

### 4.2 Mutación de card (rotación de stats críticas)

Cuando una card tiene problemas internos, el grupo en abstracto ("Social") oculta lo importante. La mutación de card es la solución: la card alterna entre su estado normal (ring + nombre del grupo) y un modo **diagnóstico** (nombre de la stat puntual + pill de estado con color del wellbeing efectivo).

**Cuándo muta una card:**

```
Lista_a_rotar = (stats con efectivo < 30) ordenadas asc por efectivo
              ∪ {featured} si Lista vacía y |Δ(featured)| ≥ 1 nivel
```

- Si hay **stats críticas**: rota por todas, de la peor a la menos peor.
- Si **no hay críticas** pero la featured tiene tendencia notable: muestra solo la featured en una pasada.
- Si **ni críticas ni tendencia**: la card no muta nunca. Queda en estado normal silenciosa.

**Cadencia por card (tipo "errores de tablero de auto"):**

| Fase | Duración | Visual |
|------|----------|--------|
| Pausa normal | 10 s | Ring + ícono + label del grupo. Eventual chevrón de grupo. |
| Mutación, stat 1 | 3 s | Ring/ícono/label del grupo ocultos. Nombre stat grande + pill estado. |
| Mutación, stat 2 | 3 s | Fade entre stat 1 y stat 2 (~280 ms). |
| ... | 3 s | Una por una. |
| Pausa normal | 10 s | Vuelve y loop. |

**Transiciones:**
- **Entrada a mutado:** fade simultáneo de ring/ícono/label (opacity → 0) y vista mutada (opacity → 1). ~500 ms.
- **Salto entre stats dentro del modo mutado:** el contenedor mutado entra en estado `swapping` → fade out de nombre+pill → swap de texto/clase → fade in. ~280 ms cada lado.
- **Salida a normal:** mismo fade que la entrada, en sentido inverso.

**Tier de comunicación del pill:** **Tier 2-3** para la mayoría (HRV-derived, sueño, social). **Tier 4** para stats inferidas sin wearable. El pill como abreviatura visual ("Alto") es aceptable en cualquier tier; el copy expandido (overlay de detalle, frases de GoCopilot) escala el lenguaje según §2.6 (hecho / observación / hipótesis suave).

**Coherencia con §3.2 (Stat destacada):** la primera stat de la lista de rotación coincide con `featured` cuando hay críticas. Mutar = exponer visualmente la `featured` que el motor ya eligió. No son sistemas paralelos.

**Defensa contra alarmismo:** la cadencia larga en normal (10 s) + fade suaves + color del pill sin destellos garantizan que el modo mutado se sienta como **observación calma**, no como notificación urgente. El destello rojo de criticidad de la card (`.critical`) sigue actuando, pero queda subordinado a la rotación.

**Reglas:**
- Una sola card puede tener N stats rotando; cada card lleva su propio loop.
- El loop nunca se detiene; cuando la lista se vacía (porque los valores se recuperan), la card simplemente deja de mutar sin transición especial.
- La mutación es independiente del crítical destello del CSS (sigue funcionando — ambas señales pueden coexistir).

---

## ESTADO DEL MOTOR

Con el Motor Interno + Anexo 1 + Anexo 2 + Anexo 3, el motor del Home está **completo para Fase 1**.

| Fórmula | Estado |
|---------|--------|
| Fórmula maestra (Stat) | ✅ Cerrada |
| Enlace base | ✅ Cerrada |
| Card de grupo (promedio ponderado) | ✅ Cerrada |
| Card de GoCopilot (selección) | ✅ Cerrada |
| Selección de desafío del protocolo | ✅ Cerrada |
| Card paywall | ✅ Cerrada |
| Stat destacada | ✅ Cerrada |
| Estado del orbe | ✅ Cerrada |
| Anti-repetición de frases | ✅ Cerrada |
| Enlace dinámico (Base + Bonus − Decay) | ✅ Cerrada |
| Stats invertidas (polaridad) | ✅ Cerrada |
| Tracking de tendencia (snapshot diario + chevrones) | ✅ Cerrada |
| Mutación de card (rotación de críticas) | ✅ Cerrada |

### Pendientes de motor (futuro)
- **Coeficiente de inercia η por stat** (cuán rápido reacciona cada stat a cambios en sus señales).
- **Pesos P específicos por señal** (revisión de literatura biomédica para cada componente de cada stat).
- **Valores G específicos por variante genética** (farmacogenética aplicada — para cada SNP relevante, qué señales modula y en qué factor).
- **Diccionario de SNPs** (300-500 variantes de SNPedia, ClinVar, GWAS Catalog, PharmGKB).
- **Modulación G_u personalizada en Plus** (cómo cada G se ajusta al usuario individual con IA).
- **Score de desbloqueo de cristales** (cuándo y cómo se desbloquea cada cristal de la vitrina).
