# HU-ESTETICA-55: Fondos de pantalla de carga — mundo, prólogo, Senda y Helada (diseñador)

**Proyecto:** Vandrheim (Roblox MVP)
**Épica:** Arte / UI / Onboarding
**Prioridad:** Media-Alta — primera impresión y transiciones entre places
**Estado:** Completada — entrega del diseñador (reporte PO 2026-11-27); QA visual/aprobación pendiente
**Tipo:** Producción de ilustraciones de fondo (diseñador; sin código)
**Fase GDD:** UI / Mundo / Publicación
**Depende de:** HU-R6.66 (pantalla de carga global), HU-ESTETICA-04/13 (Hearthbound Gold, fuentes y handoff), HU-ESTETICA-53 (props de mundo/eventos), `ASSETS_POLICY`, `Assets/Images/Brand/Vandrheim__logotipo_nordico_glacial.png`
**No modifica:** UI, código, place IDs, teleports, gameplay, estadísticas, loot ni economía. El diseñador no escribe código.

---

### Narrativa (INVEST)

**Como** diseñador,
**quiero** un set de fondos cinematográficos para las pantallas de carga,
**para** que la primera impresión de cada zona sea coherente con Vandrheim y deje espacio limpio para el logo, la barra y los consejos.

**Como** equipo,
**quiero** seis ilustraciones 16:9 con zonas seguras definidas,
**para** que el dev las integre sin recortes sorpresa ni textos inventados.

---

### Descripción / Contexto

HU-R6.66 implementa una pantalla de carga global con fondo, logo arriba al centro, barra, tip y botón Omitir. Esta HU entrega los fondos:

* **3 imágenes de mundo** para el Hub y los caminos de Valgard.
* **1 imagen del prólogo.**
* **1 imagen de la Senda del Jotunn.**
* **1 imagen de la Helada.**

Las imágenes son **solo fondo**: no incluyen logo, textos, barra, botones ni marcos de UI. El logotipo se superpone en la pantalla de carga; las previews de aprobación sí pueden incluirlo para validar composición.

**Criterio de hecho global:** existen seis fondos 16:9 con nombres exactos, composición segura para logo/barra/tip/omitir, coherencia de paleta y estilo, y previews de escritorio y móvil que permiten al PO aprobar sin abrir el juego.

---

### Set de imágenes

| # | Archivo de producción | Contexto | Escena |
|---|---|---|---|
| 1 | `Loading_World_01_Valgard.png` | Hub / mundo | Panorámica de Valgard al anochecer: casa comunal, ventanas cálidas, humo, murallas, montañas y el Espejo Glacial; aurora tenue |
| 2 | `Loading_World_02_Caminos.png` | Mundo / regreso | Camino nevado con huellas de caravana, carro volcado, farol encendido y un campamento lejano entre la nieve |
| 3 | `Loading_World_03_Colmillo.png` | Mundo / eventos | Campamento del Colmillo de Escarcha: empalizada, tiendas de piel, tambor de guerra, banderines rojos con colmillo blanco y fogata |
| 4 | `Loading_Prologue_Caida.png` | Prólogo | Caverna de hielo colapsada, luz azul de cristales, paso estrecho y carro abandonado; misterio y supervivencia |
| 5 | `Loading_Senda_Jotunn.png` | Senda del Jotunn | Arena de tormenta con runas doradas, oleadas de escarcha y una silueta/ojo del Jotunn entre las nubes; épico y opresivo |
| 6 | `Loading_Helada_Dungeon.png` | La Helada | Entrada o interior de la dungeon: pilares de hielo, bruma azul, braseros dorados y una sombra de jefe al fondo; frío e imponente |

**Regla:** las imágenes 1–3 son variantes de mundo; la pantalla rota entre ellas. Las imágenes 4–6 son fijas por contexto.

---

### Composición y zonas seguras

Formato base **16:9 (1920×1080)**. La UI se superpone; el arte debe dejar espacio para:

| Zona | Uso de UI | Regla de arte |
|---|---|---|
| Franja superior 0–18% | Logo Vandrheim al centro | Cielo, niebla o textura simple; sin detalles importantes ni alto contraste |
| Centro 40–60% | Foco visual | Sujeto/escena principal; debe sobrevivir al recorte móvil |
| Franja inferior 0–30% | Tip + barra | Zona más oscura y de baja complejidad; sin caras ni detalles finos |
| Esquina inferior derecha 18%×18% | Botón Omitir | Sin detalles críticos; contraste bajo/medio |
| Bordes laterales 20% | Recorte móvil | No colocar información esencial fuera del centro 60% |

**Reglas:**

* Composición cinematográfica con punto focal claro; evitar composiciones planas o simétricas rígidas.
* Dejar un degradado natural hacia los bordes (viñeta) para que el texto pergamino y la barra dorada se lean.
* No incluir texto, letras, runas legibles como copy, logos, marcas de agua ni UI.
* No incluir personajes jugadores reconocibles ni clases concretas; siluetas pequeñas están permitidas para escala.
* No mostrar gore, violencia explícita ni spoilers del jefe final.
* Evitar nieve/blanco puro a pantalla completa: el logo y el texto deben contrastar.
* Las escenas deben sentirse del mismo mundo: misma paleta, iluminación y nivel de detalle.

---

### Dirección visual

#### Paleta

| Uso | Color |
|---|---|
| Azul noche / fondo | `#101A24` a `#1B2A3A` |
| Azul hielo / bruma | `#2E4A5E`, `#7FB6C9` |
| Hielo brillante | `#B9E6F2` |
| Dorado / luz cálida | `#C89445`, `#E0B96A` |
| Pergamino / texto | `#F4EDE0` |
| Rojo Colmillo | `#7A3B2E` |
| Piel / cuero | `#4A3B2F`, `#5A3A28` |
| Hierro | `#4B4F55` |
| Hueso / cuerno | `#D8CFC0` |

#### Luz y atmósfera

* Luz cinematográfica con foco cálido (ventanas, fogata, braseros) contra azul frío.
* Contraste alto en el sujeto, bajo en las zonas de UI.
* Aurora, niebla y partículas de nieve con moderación; no saturar.
* Sombras profundas pero no negras puras; el fondo debe seguir leyéndose en móvil.
* Evitar lentes sucios, aberración cromática fuerte o efectos que ensucien el texto.

#### Estilo

* Ilustración semi-realista/painterly, coherente con las miniaturas de marketing de Vandrheim.
* Nada cartoon; nada fotorrealista que dependa de assets que el juego no tiene.
* Detalle selectivo: el foco bien definido, los bordes simplificados.
* La escala de los edificios, montañas y hielo debe ser creíble para un mundo nórdico.

---

### Brief por imagen

#### 1. `Loading_World_01_Valgard`

* Vista amplia de Valgard con la casa comunal y el pueblo, murallas de madera/piedra, chimeneas encendidas y montañas nevadas.
* El Espejo Glacial refleja la aurora; cielo azul profundo con verdes tenues.
* Una silueta de viajero en un risco o camino, pequeña, para dar escala; sin clase reconocible.
* Sensación: refugio, comunidad, última luz cálida antes de la Helada.
* Zona superior limpia para el logo; zona inferior oscura para barra/tip.

#### 2. `Loading_World_02_Caminos`

* Camino de nieve entre pinos y rocas, huellas de carro y un carro volcado a un lado; un farol cálido ilumina la escena.
* A lo lejos, un campamento con humo y empalizada; cuervos en un poste.
* Sensación: viaje, riesgo, aviso de que los caminos no son seguros.
* No mostrar cuerpos ni violencia; la tensión es implícita.

#### 3. `Loading_World_03_Colmillo`

* Campamento del Colmillo de Escarcha en penumbra: empalizada irregular, tiendas de piel, cajas, tambor de guerra y banderines rojos con un colmillo blanco.
* Fogata central con chispas; escarcha en las cuerdas; un par de siluetas humanoides lejanas, sin detalle de clase.
* Sensación: peligro, facción, territorio ocupado.
* La zona inferior debe quedar oscura para el tip y la barra.
* Si el campamento del Colmillo todavía no está en el build, usar un campamento enemigo genérico con la misma composición; no bloquear la entrega por el arte de la facción.

#### 4. `Loading_Prologue_Caida`

* Caverna de hielo con un derrumbe reciente, cristales azules que iluminan el paso, un carro abandonado y huellas que se pierden en la oscuridad.
* Composición vertical/diagonal que invite a avanzar; no revelar el final del prólogo.
* Sensación: misterio, supervivencia, primera pérdida.
* Evitar texto o símbolos que parezcan instrucciones.

#### 5. `Loading_Senda_Jotunn`

* Arena rodeada de tormenta, runas doradas en el suelo, niebla de escarcha y oleadas de energía.
* La silueta del Jotunn o un ojo entre las nubes al fondo; no mostrar su modelo completo si el encuentro no ha sido revelado.
* Sensación: desafío infinito, presión, épica.
* El dorado de las runas debe conectar con la barra de carga.

#### 6. `Loading_Helada_Dungeon`

* Entrada o primer tramo de la Helada: pilares de hielo, suelo nevado, braseros dorados, bruma azul y una sombra grande al fondo.
* La arquitectura debe leerse como dungeon, no como pueblo; no incluir enemigos comunes en primer plano.
* Sensación: frío, antigüedad, peligro.
* Zona superior limpia para el logo; zona inferior para barra/tip.

---

### Logo y previews

* Usar el logotipo existente `Assets/Images/Brand/Vandrheim__logotipo_nordico_glacial.png`; no rediseñarlo.
* **No quemar el logo en la imagen de producción.** La pantalla lo superpone arriba al centro para mantener nitidez y consistencia.
* Para aprobación, entregar una **preview con logo** arriba al centro y zonas de UI simuladas (barra, tip, Omitir) para validar legibilidad.
* El logo debe verse sobre un fondo oscuro/simple; si la zona superior es clara, la UI aplicará un velo, pero la composición debe ayudar.

---

### Especificaciones técnicas

| Tema | Requisito |
|---|---|
| Master | 1920×1080 PNG, 16:9, sRGB, sin alfa |
| Export de producción | JPG calidad 85–90 o PNG optimizado; 1920×1080 si el uploader lo acepta; si no, 1280×720/1024×576 |
| Peso | ≤1.5 MB por imagen de producción |
| Preview escritorio | 1920×1080 con logo y zonas de UI simuladas |
| Preview móvil | Recorte 9:16 con el sujeto centrado y zonas seguras visibles |
| Nombres | Exactos de la tabla, sin espacios ni sufijos |
| Ubicación de producción | `Assets/Images/Loading/` |
| Fuentes/master | `Assets/Source/Design/EST-55-LoadingScreens/Masters/` |
| Previews | `Assets/Source/Design/EST-55-LoadingScreens/Previews/` |
| Registro | `ASSETS_LIST.md`/`ASSETS_REGISTRY` tras aprobación y upload |

**Sin texto, UI, logos ni marcas de agua en la imagen de producción.** Las runas decorativas deben ser abstractas, no copy legible.

---

### Entregables

1. Seis masters 1920×1080 con los nombres exactos.
2. Seis exports de producción optimizados.
3. Seis previews de escritorio con logo y UI simulada.
4. Seis previews móviles 9:16.
5. `ENTREGA.md` con:
   * tabla de imágenes, contexto y archivo,
   * paleta y notas de iluminación,
   * zonas seguras y recorte móvil,
   * pesos y dimensiones,
   * pendientes o riesgos.
6. Assets registrados en ASSETS_LIST/ASSETS_REGISTRY tras aprobación.

---

### Criterios de Aceptación (Gherkin)

#### Escenario 1: Set completo

* **GIVEN** la lista de seis imágenes
* **WHEN** se revisa `Assets/Images/Loading/`
* **THEN** existen las seis con los nombres exactos y formato 16:9

#### Escenario 2: Zonas seguras

* **GIVEN** una imagen con la UI simulada
* **WHEN** se coloca el logo arriba, el tip/barra abajo y Omitir abajo a la derecha
* **THEN** no hay solapes con detalles importantes y el texto se lee

#### Escenario 3: Recorte móvil

* **GIVEN** la preview 9:16
* **WHEN** se recorta el centro de la imagen
* **THEN** el sujeto principal sigue visible y no se pierden elementos esenciales

#### Escenario 4: Identidad y coherencia

* **GIVEN** las seis imágenes juntas
* **WHEN** se comparan
* **THEN** comparten paleta, iluminación y nivel de detalle
* **AND** cada una se distingue por contexto (mundo, prólogo, Senda, Helada)

#### Escenario 5: Sin texto ni UI

* **GIVEN** una imagen de producción
* **WHEN** se inspecciona
* **THEN** no contiene texto, logo, barra, botones, marcos ni marcas de agua

#### Escenario 6: Legibilidad

* **GIVEN** la preview con UI
* **WHEN** se revisa el logo, el tip y la barra
* **THEN** el contraste es suficiente en PC y móvil
* **AND** no hay zonas claras que hagan ilegible el texto pergamino

#### Escenario 7: Especificaciones

* **GIVEN** los archivos finales
* **WHEN** se revisan dimensiones y peso
* **THEN** cumplen 1920×1080 master, export optimizado y ≤1.5 MB
* **AND** están registrados en ASSETS_LIST/ASSETS_REGISTRY

---

### Alcance

#### Incluye

* Seis fondos de pantalla de carga (3 mundo + prólogo + Senda + Helada).
* Previews de escritorio y móvil con UI simulada.
* `ENTREGA.md` y registro de assets.

#### No incluye

* UI, código, barra, botones, tips ni textos dentro de la imagen.
* Nuevo logotipo o rediseño de marca.
* Fondos para dungeons individuales, futuros biomas o pantallas de menú.
* Animaciones, VFX o versiones animadas de las imágenes.

---

### Definition of Done (DoD)

* [ ] Seis imágenes con nombres exactos en `Assets/Images/Loading/`.
* [ ] Masters 1920×1080 y exports optimizados.
* [ ] Zonas seguras para logo, tip, barra y Omitir.
* [ ] Recorte móvil validado.
* [ ] Estilo y paleta coherentes con Vandrheim.
* [ ] Sin texto, logo, UI ni marcas de agua en producción.
* [ ] Previews de escritorio/móvil y `ENTREGA.md`.
* [ ] Assets registrados tras aprobación del PO.

---

### Estimación (orientativa)

5–7 sesiones del diseñador: blockout/composición de seis escenas, pintura/iluminación, previews con UI, recortes móviles y documentación.

---

### Historial

| Fecha | Cambio |
|---|---|
| 2026-11-27 | HU creada: seis fondos de pantalla de carga para R6.66; 3 mundo + prólogo + Senda + Helada, con zonas seguras para logo/barra/tip/omitir. |
