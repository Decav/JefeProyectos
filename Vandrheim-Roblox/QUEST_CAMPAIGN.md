# Vandrheim — Campaña principal y misiones de lore (v0.3)

**Proyecto:** Vandrheim (Roblox MVP)
**Estado:** Aprobado por el PO (2026-11-28); contenido v0.3
**Relacionado:** `LORE.md` (canon), `QUEST_SYSTEM.md` (framework), `GDD_ROBLOX_MVP.md` (reglas), HUs de misiones/Codex/logros.
**Depende de:** QUEST-01 (framework), R6.53 (POIs/Valgard), R6.61 (Colmillo/campamentos), EST-54 (modelos del Colmillo), R6.58 (logros/títulos), R6.59 (Codex), R6.66 (tips de carga).
**Alcance:** diseño de contenido narrativo: capítulos, pasos, NPCs, recompensas, flags y ganchos. No define código, UI ni balance final.

---

## 1. Principios

1. **Una misión activa:** el jugador siempre sabe cuál es el siguiente paso; el resto queda pendiente en el Cuaderno.
2. **La campaña alterna mundo y Helada:** cada capítulo tiene una **misión principal en el mundo** y una **incursión en la Helada**. El mundo no es solo el hub; es donde se investiga, se decide y se defiende.
3. **La campaña no reemplaza la dungeon:** la Helada sigue siendo la actividad principal; el mundo le da contexto y consecuencias.
4. **Solo se agregan misiones cuando hay contenido:** no crear quests de relleno.
5. **Recompensas honestas:** la historia da XP/oro/ítems existentes, títulos y Codex; no da poder exclusivo.
6. **Solo y party:** toda la campaña debe poder completarse solo; la party acelera, no bloquea.
7. **Sin sistemas nuevos:** usar QUEST-01, marcadores, Cuaderno, Codex, logros y diálogos simples.
8. **Lore sin paredes de texto:** 2–4 líneas por diálogo; el detalle vive en el Codex y en objetos inspeccionables.
9. **El jugador es Forastero:** la campaña lo trata como portador de memoria, no como elegido profetizado.
10. **El mundo usa lo que existe:** Valgard, caminos, POIs, Santuario, Mina, Paso del Cuerno y campamentos; no crear mapas nuevos para la primera pasada.

---

## 2. Mapa de campaña

### 2.1 Categorías de misiones

| Categoría | Prefijo | Repeatable | Rol |
|---|---|---|---|
| Campaña principal | `main_` | No | Obligatoria; alterna mundo y Helada |
| Secundaria narrativa | `side_` | No | Opcional; una vez; lore, NPCs, torre |
| Diaria / semanal | `daily_` / `weekly_` | Sí | Rotación; no avanza la campaña |
| Actividad de torre | - | Diaria | Repetible después de la cadena `side_tower_*` |

**Regla:** una secundaria narrativa no es una diaria. Se completa una vez, cuenta una historia y no se repite. La torre tiene una **cadena secundaria** para conocerla y una **actividad diaria** posterior; no son la misma cosa.

| Etapa | Quest ID | Tipo | Nivel | Giver | Lugar |
|---|---|---:|---:|---|---|
| Prólogo | `prologo_caida_vandrheim` | Cuenta | — | NPC de la caverna | Place del prólogo |
| Cap. 1 — Helada | `intro_helada` | Dungeon | 1–4 | Guía de la Helada | Valgard + Helada piso 1 |
| Cap. 1 — Mundo | `main_01_primer_eco` | Mundo | 4 | Eir, Guardiana de la Brasa | Valgard |
| Cap. 2 — Mundo | `main_02a_sello_valgard` | Mundo | 5–6 | Eir | Valgard / puerta antigua |
| Cap. 2 — Helada | `main_02b_sello_valgard` | Dungeon | 7 | Eir | Helada piso 2 |
| Cap. 3 — Mundo | `main_03a_voz_ventisca` | Mundo | 8–9 | Eir / Vigía | Santuario / Espejo Glacial |
| Cap. 3 — Helada | `main_03b_voz_ventisca` | Dungeon | 10 | Eir | Helada piso 3 |
| Cap. 4 — Mundo | `main_04a_ruta_cuerno` | Mundo | 11–12 | Halvar / Yrsa | Paso del Cuerno / caminos |
| Cap. 4 — Helada | `main_04b_corona_escarcha` | Dungeon | 13 | Eir | Helada piso 4 |
| Cap. 5 — Mundo | `main_05a_ultima_brasa` | Mundo | 14–15 | Eir / Halvar | Valgard |
| Cap. 5 — Helada | `main_05b_guardian_quebrado` | Dungeon | 16 | Eir | Helada piso 5 |
| Torre — secundaria | `side_tower_01_rumor` → `side_tower_04_cima_cuerno` | Secundaria | 12+ | Halvar / Rurik / Yrsa | Paso del Cuerno |
| Senda | `side_ecos_senda` | Secundaria | 10+ | Vigía de la Senda | Senda |
| Colmillo | `side_hermanos_escarcha` | Secundaria | 12+ | Yrsa | Campamentos |
| Valgard | `side_runas_valgard` | Secundaria | 5+ | Eir | Valgard/zonas |
| Caravana | `side_ultima_caravana` | Secundaria | 8+ | Halvar | Río Escarchado |
| Mina | `side_hielo_guarda` | Secundaria | 6+ | Tove, la Minera | Mina Helada |
| Herrería | `side_herrera_hoja_quebrada` | Secundaria | 6+ | Brenna, la Herrera | Valgard/Mina |
| Mercader | `side_mercader_cargamento` | Secundaria | 7+ | Orm, el Mercader Errante | Valgard/caminos |
| Archivo | `side_archivista_paginas` | Secundaria | 5+ | Sighard, el Archivista | Valgard/POIs |

**Regla:** la campaña principal se encadena con `nextQuestId`; las secundarias se ofrecen cuando el jugador cumple el nivel y el flag previo. El jugador puede pausar la campaña y hacer secundarias.

**Regla de mundo:** las misiones `main_0Xa_*` son principales y obligatorias; no son side quests. Se juegan en Valgard, caminos, Santuario, Paso del Cuerno y campamentos. Las `main_0Xb_*` son las incursiones en la Helada.

---

## 3. Campaña principal

### Capítulo 1 — El primer eco

**Helada: `intro_helada` (onboarding existente).** Se conserva tal cual; el fragmento rúnico se agrega como drop garantizado de `miniboss_frost_troll`, se otorga automáticamente al morir y el Guía lo menciona al cerrar la incursión. No se obliga a repetir el piso 1.

**Mundo: `main_01_primer_eco` (nivel 4, Eir, Valgard).**

**Premisa:** Eir examina el fragmento rúnico que el jugador obtuvo del Trol de escarcha. No es una reliquia cualquiera: es una memoria de la Brasa. La Helada no es solo una dungeon; es una herida que está devolviendo recuerdos.

**Pasos:**
1. Hablar con Eir en la Brasa Menor.
2. Mostrarle el fragmento rúnico.
3. Escuchar la primera memoria (diálogo corto + efecto de luz).
4. Hablar con el Guía, el herrero y Halvar sobre el estado de la Brasa.
5. Volver con Eir.

**Revelación:** la Brasa se está apagando; el Jotunn no es el enemigo; alguien o algo está rompiendo los sellos.

**Recompensa:** XP/oro de nivel, 1 ítem verde/azul de pool existente, entrada de Codex “La Brasa de Vandrheim”, desbloqueo del capítulo 2.

---

### Capítulo 2 — El sello de Valgard

**Mundo: `main_02a_sello_valgard` (nivel 5–6, Eir, Valgard / puerta antigua).**

**Premisa:** Eir encontró una inscripción que menciona un “sello gemelo” dentro de Valgard. Si el piso 2 se está abriendo, el sello de la ciudad también puede estar cediendo.

**Pasos:**
1. Hablar con Eir.
2. Ir a la puerta antigua/archivo de Valgard.
3. Hablar con el guardián del archivo.
4. Inspeccionar el sello gemelo.
5. Escuchar la memoria de la Caída (2–3 líneas).
6. Volver con Eir.

**Revelación:** Valgard cerró las puertas y dejó fuera a miles de personas para contener la Helada. El Colmillo nació de esa decisión.

**Recompensa:** XP/oro, Codex “El sello de Valgard”, desbloqueo de la incursión al piso 2.

**Helada: `main_02b_sello_valgard` (nivel 7, Eir, piso 2).**

**Pasos:**
1. Entrar al piso 2 y llegar a la sala del Gólem.
2. Derrotar al Gólem de hielo.
3. Recuperar el **Sello de Valgard** del pedestal.
4. Leer la inscripción.
5. Volver con Eir.

**Recompensa:** XP/oro, 1 ítem verde/azul, Codex “El sello de Valgard”, desbloqueo del capítulo 3.

---

### Capítulo 3 — La voz en la ventisca

**Mundo: `main_03a_voz_ventisca` (nivel 8–9, Eir / Vigía, Santuario / Espejo Glacial).**

**Premisa:** el Espectro de Ventisca repite una voz. Eir quiere saber qué dice antes de bajar al piso 3. El Vigía de la Senda aparece por primera vez en el Santuario.

**Pasos:**
1. Hablar con Eir.
2. Ir al Santuario.
3. Hablar con el Vigía.
4. Recoger 2 **Ecos** del mundo: uno en el Santuario, otro en la orilla del Espejo Glacial.
5. Escuchar la voz del Jotunn.
6. Volver con Eir.

**Revelación:** el Jotunn está consciente dentro de la tormenta; no controla su cuerpo; pide que “no despierten a lo que duerme”. El Vigía advierte que escuchar demasiado tiene un costo.

**Recompensa:** XP/oro, Codex “El Jotunn”, desbloqueo de la incursión al piso 3 y de la Senda (si no estaba).

**Helada: `main_03b_voz_ventisca` (nivel 10, Eir, piso 3).**

**Pasos:**
1. Entrar al piso 3.
2. Recoger 3 Ecos de la ventisca.
3. Derrotar al Espectro de Ventisca.
4. Escuchar la voz completa.
5. Volver con Eir / hablar con el Vigía.

**Recompensa:** XP/oro, 1 ítem azul de pool existente, Codex “El Jotunn”, desbloqueo del capítulo 4.

---

### Capítulo 4 — La corona de escarcha

**Mundo: `main_04a_ruta_cuerno` (nivel 11–12, Halvar / Yrsa, Paso del Cuerno / caminos).**

**Premisa:** Halvar detectó que los saqueos del Colmillo no buscan oro, buscan reliquias. La ruta del Cuerno lleva a un campamento de avanzada y a la torre en construcción.

**Pasos:**
1. Hablar con Halvar en el mercado.
2. Ir al Paso del Cuerno.
3. Inspeccionar el carro saqueado.
4. Enfrentar a 2 exploradores del Colmillo (combate de mundo, no dungeon).
5. Encontrar el mensaje de Skall.
6. Hablar con Yrsa (si el jugador la encuentra; si no, dejar el mensaje para más tarde).
7. Volver con Eir y Halvar.

**Revelación:** Skall no quiere destruir Valgard. Quiere usar la corona y el Cuerno Roto para obligar al Jotunn a responder por qué los abandonaron. Eir admite que Valgard nunca contó toda la verdad.

**Recompensa:** XP/oro, Codex “El Colmillo de Escarcha” y “La Torre”, desbloqueo de la incursión al piso 4 y de la cadena de la torre.

**Helada: `main_04b_corona_escarcha` (nivel 13, Eir, piso 4).**

**Pasos:**
1. Entrar al piso 4.
2. Derrotar al Señor de la Escarcha.
3. Recuperar la **Corona de Escarcha**.
4. Encontrar el mensaje de Skall.
5. Volver con Eir y Halvar.

**Recompensa:** XP/oro, 1 ítem azul, Codex “El Colmillo de Escarcha”, desbloqueo del capítulo 5.

---

### Capítulo 5 — El guardián quebrado

**Mundo: `main_05a_ultima_brasa` (nivel 14–15, Eir / Halvar, Valgard).**

**Premisa:** el Colmillo lanza su último intento: una incursión a Valgard para robar la Brasa Menor y forzar el ritual. Si la Brasa cae, la ciudad pierde el calor y el Silencio entra.

**Pasos:**
1. Hablar con Eir en la Brasa Menor.
2. Defender la plaza de Valgard en 3 oleadas del Colmillo (merodeadores, arponeros, un bruto).
3. Proteger a Eir y a la Brasa; si la Brasa llega a 0, la quest falla y se puede reintentar.
4. Hablar con Eir después de la defensa.
5. Recibir la preparación para el piso 5.

**Revelación:** la Brasa no se apaga, pero la Grieta se está abriendo. Eir confirma que el Jotunn está del otro lado y que el jugador es el único que puede llevar las anclas.

**Recompensa:** XP/oro, 1 ítem azul, Codex “La última brasa”, desbloqueo de la incursión final.

**Helada: `main_05b_guardian_quebrado` (nivel 16, Eir, piso 5).**

**Pasos:**
1. Entrar al piso 5 y llegar al Jotunn.
2. Derrotar al Jotunn en su forma corrompida (pelea existente de R7.1).
3. Usar las anclas (corona, sello, ecos) para separar al Silencio (interacción guionizada).
4. Escuchar al Jotunn (3–4 líneas).
5. Volver a Valgard y hablar con Eir.

**Revelación:** Vandrheim es el décimo reino; la Brasa sellaba al Silencio; la Grieta no se cierra, solo se estabiliza. Una nueva grieta aparece en el este: calor, fuego, algo que se mueve. Gancho de la expansión.

**Recompensa:** XP/oro, título **“Eco de Vandrheim”**, Codex “La Décima Raíz”, desbloqueo del epílogo de Eir y de la torre/Senda como endgame. No se entrega un unique.

**Epílogo:** Eir confirma que el jugador es un Forastero y que la Brasa lo recuerda. Halvar habla de la nueva grieta. Yrsa aparece en el mercado (si el flag lo permite) y comenta el futuro del Colmillo. 3–4 líneas y un nuevo objetivo: “La torre sigue en pie”.

---

## 4. Reglas de las misiones de mundo

* **Son principales y obligatorias:** no compiten con las secundarias; avanzan la campaña.
* **Usan lugares existentes:** Valgard, Plaza, Brasa Menor, puerta antigua/archivo, Santuario, Espejo Glacial, Paso del Cuerno, caminos y campamentos.
* **Pueden tener combate ligero:** 2–3 enemigos de mundo, no packs de dungeon; no hay jefe de mundo en la campaña principal salvo la defensa de Valgard.
* **No crean mapas nuevos:** la primera pasada reutiliza POIs y props; la torre y el Paso del Cuerno son la única adición de mundo.
* **Marcadores world-space:** hablar, inspeccionar, ir, defender; sin minimapa.
* **Consecuencias ligeras:** flags de diálogo, aparición de NPCs, títulos; no cambian stats ni loot.
* **Rejugables:** la defensa de Valgard se puede reintentar si falla; las demás quedan completadas.

---

## 5. Misiones secundarias

### 5.1 Las piedras que recuerdan

**Quest:** `side_runas_valgard`. **Nivel:** 5+. **Giver:** Eir. **Lugar:** Valgard/caminos.

**Pasos:** hablar con Eir; inspeccionar 5 runas (Plaza, Forja, Espejo Glacial, Avenida de los Antiguos, Río Escarchado); volver y elegir una frase para la Brasa.

**Recompensa:** título **“El que Recuerda”**, 5 entradas de Codex, oro simbólico. Sin combate obligatorio.

---

### 5.2 Hermanos de escarcha

**Quest:** `side_hermanos_escarcha`. **Nivel:** 12+. **Giver:** Yrsa. **Lugar:** campamentos del Colmillo.

**Pasos:** encontrar a Yrsa; recuperar medicinas de un campamento rival; elegir ayudar (`yrsaChoice = helped`) o exponer (`exposed`).

**Recompensa:** si se ayuda, título **“La Exiliada”** + capa cosmética **“Manto de la Exiliada”**; si se expone, título **“Ojo del Cuerno”**. Codex “Yrsa” y “El Colmillo”. Sin poder.

---

### 5.3 Ecos de la Senda

**Quest:** `side_ecos_senda`. **Nivel:** 10+. **Giver:** Vigía de la Senda. **Lugar:** Senda.

**Pasos:** hablar con el Vigía; alcanzar las oleadas 5, 10 y 15 en runs distintas; escuchar los tres ecos; volver.

**Recompensa:** título **“Eco del Guardián”**, 3 entradas de Codex, oro. No cambia leaderboard ni recompensas de la Senda.

---

### 5.4 La última caravana

**Quest:** `side_ultima_caravana`. **Nivel:** 8+. **Giver:** Halvar. **Lugar:** Río Escarchado.

**Pasos:** hablar con Halvar; defender la caravana en el evento R6.61 sin que el carro caiga; hablar con el sobreviviente; volver.

**Recompensa:** oro/XP, 1 ítem verde/azul, Codex “La última caravana”. Si falla, puede reintentar en la siguiente caravana.

---

### 5.5 Lo que el hielo guarda

**Quest:** `side_hielo_guarda`. **Nivel:** 6+. **Giver:** Tove, la Minera. **Lugar:** Mina Helada.

**Pasos:** hablar con Tove; encontrar la veta marcada; inspeccionar la inscripción; llevar el calco a Eir.

**Recompensa:** Codex “La Décima Raíz”, oro, 1 poción. Sin combate obligatorio.

---

### 5.6 La hoja quebrada

**Quest:** `side_herrera_hoja_quebrada`. **Nivel:** 6+. **Giver:** Brenna, la Herrera. **Lugar:** Valgard/Mina Helada.

**Premisa:** Brenna rompió su martillo de forja y necesita un lingote de acero antiguo que quedó en un alijo de la mina. No puede dejar la forja; pide al jugador que lo recupere.

**Pasos:**
1. Hablar con Brenna en la forja.
2. Ir a la Mina Helada y encontrar el alijo marcado.
3. Recuperar el lingote (objeto, no veta).
4. Volver con Brenna.
5. Opcional: hablar con Tove sobre el alijo.

**Recompensa:** oro, 1 ítem verde/azul de pool existente, Codex “La forja de Valgard”. Sin crafting nuevo.

**Handoff:** Brenna → Tove → Brenna → Eir (comentario de lore).

---

### 5.7 El cargamento perdido

**Quest:** `side_mercader_cargamento`. **Nivel:** 7+. **Giver:** Orm, el Mercader Errante. **Lugar:** Valgard/caminos.

**Premisa:** una caja de suministros cayó del carro de Orm cerca del Río Escarchado. No es oro, pero tiene medicinas y herramientas que necesita para su próxima ruta.

**Pasos:**
1. Hablar con Orm en el mercado.
2. Ir al carro volcado del Río Escarchado.
3. Limpiar 2–3 lobos de escarcha que merodean.
4. Recuperar la caja.
5. Volver con Orm.

**Recompensa:** oro, 2 pociones, Codex “El Mercader Errante”. Sin loot exclusivo.

**Handoff:** Orm → Halvar (si el jugador pregunta por la ruta) → Orm.

---

### 5.8 Las páginas del archivo

**Quest:** `side_archivista_paginas`. **Nivel:** 5+. **Giver:** Sighard, el Archivista. **Lugar:** Valgard/POIs.

**Premisa:** tres páginas del archivo de Valgard se perdieron en los caminos. Sighard no puede salir; Eir quiere recuperarlas antes de que el Silencio las borre.

**Pasos:**
1. Hablar con Sighard en el archivo.
2. Inspeccionar 3 páginas: Santuario, naufragio y piedra rúnica del camino.
3. Volver con Sighard.
4. Hablar con Eir sobre la página más antigua.

**Recompensa:** 3 entradas de Codex, oro simbólico, título menor “Archivista”. Sin combate obligatorio.

**Handoff:** Sighard → Eir → Sighard.

---

## 6. La Torre del Cuerno Roto

### 6.1 Cadena secundaria (no es campaña ni diaria)

La torre tiene una **cadena secundaria narrativa** para que el jugador la conozca, aprenda sus mecánicas y llegue preparado al jefe. Es opcional, se completa una vez y no avanza la campaña principal. No es una misión diaria: la actividad diaria y repetible empieza **después** de terminar la cadena.

**HU de implementación:** `HU/fases/HU-R6.68-Torre-Cuerno-Roto.md`.

| Quest | Nivel | Giver | Objetivo | Recompensa |
|---|---:|---|---|---|
| `side_tower_01_rumor` | 12 | Halvar | Investigar el humo del Paso del Cuerno, encontrar a Rurik y mirar la torre | XP/oro, Codex “La Torre” |
| `side_tower_02_pisos` | 13 | Rurik, el Superviviente | Limpiar los pisos 1–2 y recuperar el equipo de Rurik | XP/oro, ítem verde/azul |
| `side_tower_03_tambor` | 14 | Rurik / Yrsa | Limpiar el piso 3, destruir el tambor y leer el ritual | XP/oro, Codex “El Cuerno Roto” |
| `side_tower_04_cima` | 15 | Yrsa / Halvar | Limpiar los pisos 4–5 y enfrentar a Skall | Título “Rompeelada”, ítem azul, Codex “Skall” |

**Flujo de guía:**

1. **Halvar** detecta el humo y manda a hablar con **Rurik**, un explorador que sobrevivió al primer intento.
2. **Rurik** explica los pisos, el tambor y los brutos; acompaña al jugador en los pisos 1–2 (como NPC de apoyo o con diálogos/marcadores).
3. En el piso 3, **Rurik/Yrsa** explican el tambor y los refuerzos.
4. En el piso 4, **Yrsa** cuenta la historia de Skall y por qué el Colmillo construyó la torre.
5. En el piso 5, el jugador enfrenta a **Skall** con 2 brutos; al final elige qué hacer con el Cuerno (destruirlo o dejarlo para Eir).

**Después de la cadena:** la torre queda como actividad diaria. El jefe y los cofres grandes se reinician diariamente; los pisos se pueden explorar y ayudar a otros jugadores. La cadena secundaria no se repite.

### 6.2 Estructura de pisos

| Piso | Nombre | Enemigos | Cofre | Lore |
|---|---|---|---|---|
| 1 | El Patio de los Exiliados | Merodeadores, sabuesos | 1 cofre pequeño | Por qué el Colmillo ataca caravanas |
| 2 | La Armería de los Nueve | Arponeros, 1 bruto | 1 cofre | Reliquias robadas de los nueve reinos |
| 3 | El Tambor de Guerra | Chamán, tambor, refuerzos | 1 cofre | El ritual para llamar al Jotunn |
| 4 | La Sala de los Trofeos | Brutos, guardia de Skall | 1 cofre | La historia de Skall y los exiliados |
| 5 | La Cima del Cuerno | Skall + 2 brutos | Cofre final | La verdad de la torre y la Brasa |

**Mecánicas:**

- Torre de mundo abierto, **no instanciada**; otros jugadores pueden ayudar.
- Checkpoints por piso; la muerte devuelve a la entrada del piso.
- El tambor del piso 3 invoca refuerzos hasta que se destruye con hold; reutiliza el patrón de R6.61.
- Skall usa cuerno (invoca 2 merodeadores), golpe de área telegrafiado y 2 brutos de guardia; reutiliza las mecánicas del Jefe de Guerra de R6.61.
- Cofres por jugador con contribution; sin farmeo infinito.
- Reset diario del jefe/cofres grandes; sin moneda nueva.
- Sin PvP ni friendly fire.

### 6.3 Recompensas

- Oro/XP, ítems verdes/azules de pools existentes, 1 azul garantizado en el cofre final.
- Título **“Rompeelada”** y entradas de Codex.
- Sin uniques, sin morados garantizados, sin moneda nueva, sin poder exclusivo.
- La torre complementa la Helada; no la reemplaza.

---

## 7. NPCs y diálogos

| NPC | Rol | Quests | Manda a | Regla de diálogo |
|---|---|---|---|---|
| **Eir, Guardiana de la Brasa** | Hilo principal y lore | Cap. 1–5, runas | Sighard, Tove, Vigía | 2–4 líneas; no expone todo; deriva al Codex |
| **Guía de la Helada** | Onboarding y puente | `intro_helada` | Eir | Práctico; no lore dump; presenta a Eir |
| **Sighard, el Archivista** | Archivo y páginas perdidas | `side_archivista_paginas`, `main_02a` | Eir | Meticuloso, escéptico; habla de fechas y sellos |
| **Brenna, la Herrera** | Forja y equipo | `side_herrera_hoja_quebrada` | Tove | Directa, pragmática; no habla de magia |
| **Orm, el Mercader Errante** | Cargamento y rutas | `side_mercader_cargamento` | Halvar | Oportunista, cordial; no da lore profundo |
| **Tove, la Minera** | Mina e inscripción | `side_hielo_guarda` | Eir, Brenna | Terca, práctica; orgullosa de su mina |
| **Halvar, Maestro de Caravanas** | Caravanas, torre y ruta del Cuerno | `side_ultima_caravana`, `main_04a`, `side_tower_01` | Rurik, Yrsa | Cálido, humor seco; habla de rutas, no de mitología |
| **Rurik, el Superviviente** | Guía de la torre | `side_tower_02`, `side_tower_03` | Yrsa, Halvar | Agotado, agradecido; explica lo que vio, no lo que teme |
| **Yrsa, la Exiliada** | Colmillo gris | `side_hermanos_escarcha`, `main_04a`, `side_tower_04` | Eir, Halvar | Directa, protectora; no pide perdón por su gente |
| **Skall, el Cuerno Roto** | Jefe de la torre | `side_tower_04` | — | Carismático, amargo; 2–3 líneas antes/después |
| **Vigía de la Senda** | Lore de la Senda | `main_03a`, `side_ecos_senda` | Eir | Críptico, amable; no explica todo |
| **El Jotunn** | Guardián trágico | Cap. 3 y 5 | — | 2–4 líneas; voz de tormenta; no sermones |
| **El Silencio** | Amenaza futura | — | — | Susurros; sin diálogo directo |

### 7.1 Red de handoffs

Los NPCs se mandan entre sí; no todos viven en la plaza ni todos dan la misma quest.

| Cadena | Handoff | Ejemplo |
|---|---|---|
| Onboarding | Guía → Eir | El Guía cierra `intro_helada` y dice “Eir te espera en la Brasa” |
| Campaña | Eir → Sighard → Eir | Eir pide el sello; Sighard tiene la inscripción |
| Campaña | Eir → Vigía → Eir | El Vigía explica los ecos del piso 3 |
| Torre | Halvar → Rurik → Yrsa → Halvar | Halvar manda al Paso; Rurik guía los pisos; Yrsa cierra la cadena |
| Forja | Brenna → Tove → Brenna | Brenna necesita el lingote; Tove sabe dónde está |
| Mercader | Orm → Halvar → Orm | Orm perdió la caja; Halvar conoce la ruta |
| Colmillo | Yrsa → Eir → Yrsa | Yrsa pide ayuda; Eir decide qué hacer con los exiliados |
| Senda | Vigía → Eir | El Vigía entrega los ecos; Eir los interpreta |

**Regla:** el handoff se resuelve con el marcador del NPC destino y una línea de diálogo; no crear un menú nuevo de “cadena de misiones”. El Cuaderno muestra el paso actual.

**Reglas de escritura:**

- No usar diálogos para explicar mecánicas; el tutorial ya lo hace.
- Cada diálogo debe dejar una pregunta, no cerrar el lore.
- Los NPC no repiten la misma información en cada visita; usar flags.
- El jugador puede interrumpir/cerrar; no bloquear el movimiento.
- Los textos largos van al Codex, no a la pantalla.

---

## 8. Recompensas y economía

| Tipo | Recompensa |
|---|---|
| Campaña principal | XP/oro, 1 ítem verde/azul existente, títulos y Codex; sin uniques |
| Secundarias de lore | Títulos, cosméticos, Codex, oro simbólico; sin poder |
| Torre | Oro/XP, ítems existentes, 1 azul final, título; sin moneda nueva |
| Senda | Sin cambios en recompensas; hitos dan título/Codex |
| Colmillo | Cosmético/título según elección; sin poder |

**Reglas:**

- Nada de `Unique` por misión; los uniques siguen siendo de jefes.
- Los ítems de misión usan el nivel del jugador y el techo de rareza del QUEST_SYSTEM.
- Las recompensas se ajustan en config; este documento no fija números finales.
- Las misiones no venden progreso ni ventajas de pago.

---

## 9. Persistencia y flags

| Campo | Tipo | Uso |
|---|---|---|
| `mainQuestChapter` | number | Capítulo actual de la campaña |
| `mainQuestStep` | number | Paso dentro del capítulo |
| `loreFlags` | table | Runas, ecos, inscripciones, diálogos vistos |
| `yrsaChoice` | string/nil | `helped` / `exposed` / nil |
| `towerQuestStage` | number | Cadena de la torre |
| `towerDailyReset` | string | Fecha/epoch del último reset diario |
| `sendaBestWave` | number | Mejor oleada para hitos de `side_ecos_senda` |
| `campaignCompleted` | bool | Epílogo desbloqueado |

**Reglas:** defaults seguros, migración sin pérdida, sin campos obligatorios para perfiles viejos. La campaña es por personaje; el prólogo sigue siendo por cuenta. La torre diaria es por personaje/cuenta según el sistema de loot; definir en el RC.

---

## 10. Integración con sistemas existentes

- **QUEST_SYSTEM:** una activa, 5 pendientes, tracker, Cuaderno, marcadores, claim atómico.
- **Codex (R6.59):** categorías `Reinos`, `Facciones`, `Personajes`, `Lugares`, `Bestiario`, `Cronología`; las quests desbloquean entradas.
- **Logros/títulos (R6.58):** `Eco de Vandrheim`, `El que Recuerda`, `Rompeelada`, `La Exiliada`, `Ojo del Cuerno`.
- **Carga/tips (R6.66):** tips de lore y “cosas por hacer” con flags.
- **Eventos (R6.61):** caravanas y campamentos; `side_ultima_caravana` y `main_05a` usan el sistema de eventos.
- **Senda (R6.57/62):** `side_ecos_senda` usa oleadas; no cambia recompensas.
- **Mina (R6.55):** `side_hielo_guarda` usa la veta/inscripción.
- **Prólogo (TUTORIAL-02):** cierre del prólogo antes de la campaña; no duplicar la primera incursión.

---

## 11. Producción y vertical slice

1. **Aprobar `LORE.md` y este documento.**
2. **Vertical slice:** Capítulo 1 — `intro_helada` + `main_01_primer_eco` + Eir + 3 runas + 5 entradas de Codex. Sin nuevos sistemas. **HU:** `HU/fases/HU-R6.67-Vertical-Slice-Capitulo-1.md`.
3. **Capítulos 2–5:** una entrega por capítulo, con su misión de mundo + su incursión; reutilizar jefes existentes y agregar drops/inscripciones.
4. **Secundarias:** runas, Sighard, Brenna, Orm, Tove, Yrsa y Senda; caravana y mina si el sistema base está estable.
5. **Torre:** cadena secundaria (`side_tower_*`) + pisos + Skall; puede ir después de los capítulos 2–3.
6. **Arte:** Eir, Yrsa, Skall, estandartes, runas, torre, objetos de lore.
7. **QA de lore:** consistencia con `LORE.md`, flags, rejoin, party, PC/móvil.

**No hacer en la primera entrega:** las 5 secundarias completas, la torre completa ni diálogos ramificados. Primero el vertical slice.

---

## 12. QA y Definition of Done

- [ ] Cada quest se puede aceptar, trackear, completar y reclamar sin softlocks.
- [ ] Las misiones de mundo se juegan en Valgard/caminos/Santuario/Paso del Cuerno, no solo en la Helada.
- [ ] Las secundarias narrativas no se mezclan con diarias/semanales ni con la campaña; la cadena de la torre no es una daily.
- [ ] Los pasos tienen marcadores correctos en mundo y Helada.
- [ ] Los drops/inscripciones aparecen una sola vez y no se duplican.
- [ ] Las quests se pueden completar solo y en party; el progreso personal no se mezcla.
- [ ] Rejoin, muerte, salida de dungeon y cambio de PJ conservan el estado correcto.
- [ ] Las recompensas son atómicas y respetan el espacio de mochila.
- [ ] Los flags (`yrsaChoice`, `loreFlags`, `towerQuestStage`) persisten y no rompen perfiles viejos.
- [ ] Codex/logros/tips se desbloquean con las entradas correctas.
- [ ] No hay contradicciones con `LORE.md` ni con el prólogo.
- [ ] PC/móvil sin errores rojos; textos legibles y sin bloquear el movimiento.

---

## 13. Preguntas abiertas para el PO

1. ¿La campaña principal es por personaje (recomendado) o por cuenta?
2. ¿La defensa de Valgard del capítulo 5 es un evento público con otros jugadores o una instancia personal?
3. ¿Yrsa puede unir parte del Colmillo a Valgard en el epílogo, o solo queda como diálogo?
4. ¿Skall sobrevive a la torre? (recomendado: sí, prisionero/exiliado)
5. ¿La cadena secundaria de la torre se puede hacer antes del capítulo 4, o se desbloquea recién con la ruta del Cuerno?
6. ~~¿La torre resetea semanalmente desde el día 1 o queda permanente y el jefe semanal?~~ **Decidido (PO 2026-12-01): reset diario de pisos 1–5, cofres y jefe.**
7. ¿La nueva grieta del final se muestra en el epílogo o se reserva para la expansión?

---

## 14. Historial

| Fecha | Cambio |
|---|---|
| 2026-11-28 | Creación del diseño de campaña v0.1: 5 capítulos, secundarias, torre y reglas de recompensas/flags. |
| 2026-11-28 | v0.2: la campaña alterna **misión principal de mundo + incursión en la Helada**; se agregan las quests `main_0Xa_*` en Valgard, Santuario, Paso del Cuerno y defensa de la ciudad. |
| 2026-11-28 | v0.3: se separan campaña, secundarias narrativas y diarias; la torre pasa a cadena secundaria `side_tower_*` + actividad semanal; se agregan quests de Sighard, Brenna, Orm, Tove y los handoffs entre NPCs. |
| 2026-12-01 | **Reset diario de la torre:** pisos 1–5, cofres y Skall pasan a reset diario; la actividad de torre deja de ser semanal. |
