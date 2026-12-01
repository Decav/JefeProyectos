# HU-R6.71: Diarias del Colmillo y fuegos fatuos

**Proyecto:** Vandrheim (Roblox MVP)
**Épica:** Mundo / Retención / Facción Colmillo
**Prioridad:** Media-Alta — contenido diario temprano y uso de la facción del Colmillo
**Estado:** Creada — lista para RC
**Tipo:** Tres variantes nuevas de la diaria del Tabernero + ítem de recolección (dev)
**Fase GDD:** Mundo / Retención (post-R6.50/R6.61)
**Depende de:** HU-R6.50 (sistema base de diarias), HU-R6.73 (3 misiones/día y giver Tabernero), HU-R6.61 (Colmillo rebalanceado a ~7–15), HU-R6.53 (POIs/props y tabernero), HU-R6.55 (Mina Helada), HU-R6.68 (torre 12–16; opcional para kills), `QuestService`, `EnemyService`, `InventoryService`, `ItemConfig`, `ProximityPrompt`, `NotificationService`, HU-ESTETICA-53 (props de plantas; placeholders permitidos)
**Componentes observados:** Tabernero de Valgard en `MeadTavern` (`QuestGiver_Tavernkeeper`), Guía de la Helada (`ExpeditionGuidePost`) para onboarding, `activeChar.dailyQuest`, campamentos/caravana del Colmillo, caminos de Valgard, `POI_CuevaHelada`, `ItemConfig`, `InventoryService`, tracker de misiones
**No modifica:** combate, stats, loot tables del Colmillo, economía base, otras variantes de la diaria, dungeon ni facciones existentes.

---

### Narrativa (INVEST)

**Como** jugador,
**quiero** que el Tabernero de Valgard me ofrezca una diaria de caza del Colmillo, de jauría o de recolección de fuegos fatuos,
**para** tener motivos diarios distintos desde niveles tempranos, sin esperar al endgame.

**Como** equipo,
**quiero** tres variantes nuevas dentro del pool existente de R6.50, con recompensas acotadas y server-authoritative,
**para** ampliar la retención sin crear un sistema de misiones paralelo ni inflar la economía.

---

### Descripción / Contexto

R6.50 dejó una sola misión activa y un máximo de 2 reclamos por día, con reset a las 00:00 UTC; **R6.73** amplía el sistema a **3 misiones diarias distintas por personaje** (una activa a la vez) y mueve el giver al **Tabernero de Valgard**. El Colmillo de Escarcha (R6.61) se rebalanceó a un rango aproximado de **7–15** (la torre quedó en **12–16**), por lo que ya no es contenido endgame. La diaria actual no usa esa facción, y el PO quiere además una diaria de recolección con un ítem nuevo que dropeen plantas del mundo.

Esta HU agrega **tres variantes nuevas al pool existente**:

1. **`frostfang_hunt`** — caza del Colmillo: matar **5 arponeros + 5 merodeadores**, o **3 brutos** según el objetivo del día.
2. **`frostfang_howl`** — la jauría: matar **8 sabuesos + 3 chamanes del Colmillo**.
3. **`wisp_gather`** — fuegos fatuos: recolectar **6 Frascos de fuego fatuo** (`quest_green_wisp`) de plantas del mundo.

R6.73 define **3 misiones diarias distintas por personaje**, con una sola activa a la vez y 3 reclamos; las tres variantes nuevas entran al mismo pool y se pueden tomar en cualquier orden. El jugador no tiene 3 misiones activas simultáneas.

**Criterio de hecho global:** el Tabernero de Valgard puede ofrecer `frostfang_hunt`, `frostfang_howl` y `wisp_gather` dentro del pool diario; las dos de Colmillo están disponibles desde **nivel 5+** (el objetivo de brutos desde nivel 12+), progresan solo con la misión activa, respetan el sistema de **3 misiones/recompensas por día de R6.73** y reset UTC, entregan recompensas por banda existentes, y el ítem de fuego fatuo se elimina al reclamar, abandonar o resetear sin acumularse.

---

### Especificaciones Técnicas / Contratos

#### 1. Integración con el pool de R6.50

* Extender `activeChar.dailyQuest.variant` con `frostfang_hunt`, `frostfang_howl` y `wisp_gather`; no crear un sistema de quests paralelo.
* El giver de las tres variantes es el definido en R6.73: `tavernkeeper_valgard` (Tabernero de Valgard); el Guía conserva onboarding/quests principales.
* Se respeta el sistema de **3 misiones distintas por personaje/día** de R6.73; una sola activa a la vez.
* Se respetan los **3 reclamos por personaje/día UTC** de R6.73; abandono con reintento sin consumir reclamo y reset a las 00:00 UTC.
* Sin tablón ni NPC nuevo: el giver es el tabernero de R6.73/R6.53.
* Pool y pesos iniciales (configurables):

| Variante | Peso | Condición |
|---|---:|---|
| `frost_dust` | 20% | Siempre |
| `hunt` | 15% | Siempre |
| `frostfang_hunt` | 25% | Personaje nivel 5+ |
| `frostfang_howl` | 20% | Personaje nivel 5+ |
| `wisp_gather` | 20% | Siempre |

* Si el personaje es nivel <5, el peso de las variantes de Colmillo se redistribuye entre las elegibles; el jugador nunca recibe una diaria de Colmillo antes de nivel 5.
* Si el personaje es nivel 5–11, `frostfang_hunt` siempre usa el objetivo A (5 arponeros + 5 merodeadores); el objetivo B (3 brutos) solo se sortea desde nivel 12+.
* La variante se mantiene aunque el jugador cambie de personaje o rejoin; cada personaje conserva su propio estado.

#### 2. Variante `frostfang_hunt` — caza del Colmillo

* **Objetivo A (default):** derrotar **5 `frostfang_harpooner` + 5 `frostfang_raider`**.
* **Objetivo B (solo nivel 12+):** derrotar **3 `frostfang_brute`**.
* El Tabernero elige A o B de forma determinista por personaje/día (default: 75% A, 25% B; B solo si nivel 12+).
* Los kills cuentan en **campamentos, caravana y torre** (si existe); no se crean spawns nuevos para la diaria.
* Crédito **personal**: el jugador debe participar del kill (daño o contribución válida); los kills de party sin participación no cuentan.
* El tracker marca el **campamento del Colmillo** más cercano (Caza/Guerra) y, si el objetivo es bruto, el **Campamento de Guerra**; no marca cada enemigo.
* **Completabilidad:** los campamentos de Caza y Guerra garantizan 1 arponero cada uno; el objetivo de 5 arponeros puede requerir visitar ambos, la caravana y la torre, o esperar respawns de 4–6 min. No se cambia el respawn de R6.61 por esta HU.
* No cuentan jefes de guerra, chamanes, sabuesos ni enemigos de otras facciones.
* Sin cambios a stats, loot ni XP de los enemigos.

#### 3. Variante `frostfang_howl` — la jauría y el chamán

* **Objetivo:** derrotar **8 `frostfang_hound` + 3 `frostfang_shaman`**.
* Crédito personal, igual que `frostfang_hunt`.
* Los sabuesos se encuentran en el **Campamento de Caza** (2) y en la **oleada 1 de la caravana** (1); también pueden aparecer en la torre si R6.68 los usa en sus pisos. El respawn del campamento es de 4–6 min; para 8 sabuesos puede requerir varias vueltas, la caravana o la torre.
* Los chamanes se encuentran en el **Campamento de Guerra** (1), el **Campamento del Jefe de Guerra** (1) y la **torre** (pisos 3 y 4, 1 cada uno); con 3 chamanes puede requerir respawns o la torre.
* El tracker marca el **Campamento de Caza** para sabuesos y el **Campamento de Guerra/Jefe** o la torre para chamanes; no marca cada enemigo.
* No cuentan otros enemigos del Colmillo.
* Sin cambios a stats, loot ni XP.

#### 4. Variante `wisp_gather` — fuegos fatuos

* **Ítem nuevo:** `quest_green_wisp`, nombre visible **“Frasco de fuego fatuo”**.
  * Icono: `Icon_Item_green_wisp_jar.png` (`Assets/Icons/Items/Materials/Icon_Item_green_wisp_jar.png`, entregado por el PO). El dev lo sube y registra en `ASSETS_POLICY`/`ASSETS_LIST` e `ItemConfig`; no generar arte nuevo.
  * `questItem = true`; `stackable = true`; `maxStack = 99`; sin stats; **no tradeable, no vendible, no subastable**.
  * Aparece en la mochila para ver el progreso; se elimina al reclamar, abandonar o resetear.
* **Nodos de planta:** 10–12 “Flores de fuego fatuo” en el mundo:
  * al menos **3 dentro del perímetro seguro de Valgard** (para niveles bajos),
  * el resto en caminos, alrededores de la mina y POIs de R6.53, sin bloquear prompts ni caminos,
  * props de EST-53 o placeholders (planta con VFX verde);
  * `ProximityPrompt` de **hold 1.5 s** (E/tap), cancelable si el jugador recibe daño.
* **Recolección:** con la diaria activa, cada nodo entrega **1 `quest_green_wisp`** (100%) y entra en cooldown **45 s por jugador**; el nodo no desaparece para otros.
* **Tope:** al llegar a **6**, la recolección se detiene; no se entregan más frascos.
* No hay drop si la diaria no está activa, si ya hay 6 o si está completada.
* No hay combate en los nodos; no se puede recolectar en combate, muerto o desde fuera de rango.
* El ítem no se acumula para el día siguiente; se limpia al abandonar/resetear.

#### 5. Recompensas

* Se reutilizan las bandas de R6.50:

| Nivel aplicable | Ítem | Pociones | Oro |
|---|---|---:|---:|
| 1–5 | 1 verde aleatorio | 5 `potion_hp_large` | 30 |
| 6–11 | 1 verde aleatorio | 5 `potion_hp_large` | 45 |
| 12+ | **1 azul aleatorio** | 5 `potion_hp_large` | 60 |

* `frostfang_hunt` usa la banda del **enemigo de mayor nivel del objetivo** (con el rebalanceo actual, los arponeros/merodeadores caen en 6–11 o 12+ según el nivel final; el bruto, en 12+).
* `frostfang_howl` usa la banda del **enemigo de mayor nivel del objetivo** (chamán; con el rebalanceo actual, 6–11 o 12+ según el nivel final).
* `wisp_gather` usa la banda del nivel del personaje.
* Sin morados, uniques ni épicas por la diaria; pool/filtro de clase y nivel existente.
* Claim atómico; si la mochila está llena, la diaria queda `completed`, el Tabernero mantiene `?` y se muestra “Mochila llena” sin perder la recompensa.

#### 6. UI, tracker y notificaciones

* Panel del Tabernero existente: **3 misiones** con variante, objetivo, progreso (`0/10`, `0/3`, `0/8 + 0/3`, `0/6`), recompensa, estado y reclamos restantes (`3/3`) y “Se renueva en X h”.
* El marcador y el panel de 3 misiones son los definidos en R6.73; esta HU solo agrega las variantes al pool.
* Tracker: objetivo activo y progreso; si no es la diaria activa, vive en el panel.
* Marcador de zona: campamento del Colmillo para `frostfang_hunt`/`frostfang_howl`; zona de plantas para `wisp_gather`; no marca cada enemigo ni cada planta.
* Notificaciones de R6.31: aceptada, progreso, completada, reclamada, mochila llena, sin reclamos.
* El ítem `quest_green_wisp` se ve en la mochila con su icono y sin acciones de venta/trade.
* PC/móvil; botones táctiles ≥44 px.

#### 7. Persistencia y anti-abuso

* Extender `dailyQuest` con `variant`, `objectiveId`, `progress` (por tipo de enemigo o frascos) y `dateKey`; migración segura.
* El servidor valida tipo de enemigo, participación, distancia, cooldown de planta, cantidad de frascos, fecha UTC, banda de nivel, clase/nivel del ítem, mochila y claim.
* No se puede reclamar dos veces la misma toma ni saltar el contador con rejoin.
* Los kills de party sin participación no cuentan; el soporte cuenta solo si la participación es válida.
* El ítem de fuego fatuo no se vende, tradea ni se guarda para el próximo día.
* No hay progreso desde el cliente; no se aceptan contadores enviados por el jugador.

#### 8. Analítica

* Eventos: `daily_offered`, `daily_variant_selected`, `daily_accepted`, `daily_progress`, `daily_completed`, `daily_claimed`, `daily_claim_blocked_full`, `daily_reset`, `frostfang_quest_kill`, `wisp_harvested`, `wisp_quest_completed`.
* Medir tiempo a completar, abandono y uso de cada variante.

---

### Criterios de Aceptación (Gherkin)

#### Escenario 1: Tres variantes nuevas en el pool

* **GIVEN** un personaje nivel 5+ con onboarding completada
* **WHEN** habla con el Tabernero en un día nuevo
* **THEN** puede recibir `frostfang_hunt`, `frostfang_howl` o `wisp_gather` además de las variantes existentes
* **AND** hay 3 misiones diarias y solo una activa a la vez

#### Escenario 2: Nivel bajo no recibe Colmillo

* **GIVEN** un personaje nivel 3
* **WHEN** el Tabernero selecciona la diaria del día
* **THEN** nunca le ofrece `frostfang_hunt` ni `frostfang_howl`
* **AND** el peso se redistribuye entre las variantes elegibles

#### Escenario 3: Objetivo A del Colmillo

* **GIVEN** `frostfang_hunt` con objetivo A
* **WHEN** el jugador mata 5 arponeros y 5 merodeadores
* **THEN** el progreso llega a 10/10 y la diaria queda completada
* **AND** los kills de chamán, sabueso, jefe o bruto no cuentan para A

#### Escenario 4: Objetivo B del Colmillo

* **GIVEN** `frostfang_hunt` con objetivo B y personaje nivel 12+
* **WHEN** el jugador mata 3 brutos del Colmillo
* **THEN** el progreso llega a 3/3 y la diaria queda completada
* **AND** los demás enemigos del Colmillo no cuentan

#### Escenario 5: La jauría y el chamán

* **GIVEN** `frostfang_howl` activa
* **WHEN** el jugador mata 8 sabuesos y 3 chamanes del Colmillo
* **THEN** el progreso llega a 8/8 y 3/3, y la diaria queda completada
* **AND** los sabuesos o chamanes de party sin participación no cuentan

#### Escenario 6: Sin crédito de party

* **GIVEN** un jugador que no participó del kill
* **WHEN** su party mata un arponero, merodeador, sabueso, chamán o bruto
* **THEN** el progreso personal no avanza
* **AND** el kill sí cuenta para quien participó

#### Escenario 7: Recolección de fuegos fatuos

* **GIVEN** `wisp_gather` activa
* **WHEN** el jugador completa el hold de una flor de fuego fatuo
* **THEN** recibe 1 `quest_green_wisp`
* **AND** la flor entra en cooldown de 45 s solo para ese jugador
* **AND** otro jugador puede recolectar la misma flor

#### Escenario 8: Tope y limpieza

* **GIVEN** 6 frascos recolectados
* **WHEN** el jugador intenta recolectar otra flor
* **THEN** no recibe más frascos
* **AND** al reclamar, abandonar o resetear se eliminan los frascos pendientes

#### Escenario 9: Sin diaria no hay drop

* **GIVEN** un jugador sin `wisp_gather` activa
* **WHEN** interactúa con una flor
* **THEN** no recibe el ítem
* **AND** se muestra un aviso breve para hablar con el Tabernero

#### Escenario 10: Recompensas y bandas

* **GIVEN** una diaria completada
* **WHEN** el jugador reclama
* **THEN** recibe la recompensa de su banda (1 verde/azul + 5 `potion_hp_large` + oro)
* **AND** no recibe morados, uniques ni épicas
* **AND** el claim es atómico y único por toma

#### Escenario 11: Reset, rejoin y cambio de personaje

* **GIVEN** una diaria en progreso o completada
* **WHEN** cambia el día UTC, el jugador se reconecta o cambia de personaje
* **THEN** el estado se conserva o resetea según corresponda
* **AND** no se duplican frascos, kills ni recompensas

#### Escenario 12: Regresión

* **GIVEN** las variantes nuevas activas
* **WHEN** se juegan las diarias existentes, la mina, el Colmillo, la dungeon y la economía
* **THEN** todo sigue funcionando
* **AND** no hay errores rojos ni cambios de stats/loot

---

### Comportamiento Visual / UI-UX

* Las flores de fuego fatuo deben distinguirse de props decorativos: brillo verde tenue y prompt al acercarse, sin saturar el camino.
* El frasco debe verse en la mochila con su icono y sin acciones de venta/trade.
* El tracker debe dejar claro si el objetivo es un enemigo, un campamento o una planta.
* El panel del Tabernero debe explicar el objetivo sin ambigüedad (`5 arponeros + 5 merodeadores`, `3 brutos` o `8 sabuesos + 3 chamanes`).
* Sin minimapa; el marcador apunta a la zona, no a cada enemigo/planta.

---

### Alcance

#### Incluye

* Tres variantes nuevas en el pool de R6.50: `frostfang_hunt`, `frostfang_howl` y `wisp_gather`.
* Objetivo A/B del Colmillo, jauría, crédito personal y marcador de campamento.
* 10–12 nodos de flor de fuego fatuo, prompt, cooldown y VFX.
* Ítem `quest_green_wisp` con icono del PO y limpieza al cerrar la diaria.
* Recompensas por banda, claim atómico, persistencia, analítica y QA.

#### No incluye

* Tres misiones activas simultáneas; se mantiene una activa a la vez y 3 reclamos/día (R6.73).
* Enemigos, spawns, stats o loot nuevos del Colmillo.
* Cambios a la caravana, campamentos o torre.
* Ítems de poder, morados, uniques, moneda nueva o crafting.
* Un NPC nuevo, tablón o sistema de misiones paralelo.
* Arte nuevo de plantas; se usan props/placeholders.

---

### Definition of Done (DoD)

* [ ] `frostfang_hunt`, `frostfang_howl` y `wisp_gather` integradas al pool con pesos y gates.
* [ ] Objetivo A (5 arponeros + 5 merodeadores), B (3 brutos) y jauría (8 sabuesos + 3 chamanes) funcionando.
* [ ] Crédito personal; party sin participación no avanza.
* [ ] 10–12 flores con prompt, cooldown 45 s y VFX; 3+ en Valgard.
* [ ] `quest_green_wisp` con icono, no vendible/tradeable y limpieza al cerrar.
* [ ] Recompensas por banda, sin morados/uniques; claim atómico.
* [ ] Panel/tracker/marcador/notificaciones coherentes.
* [ ] Reset UTC, rejoin y cambio de personaje sin duplicados.
* [ ] QA PC/móvil, solo/party y regresión.
* [ ] `ASSETS_POLICY`/`ASSETS_LIST`/`ItemConfig`/`DATA_SCHEMA` actualizados.
* [ ] El dev prepara el RC desde esta HU antes de programar (DEV_PROMPT).

---

### Decisiones por defecto

| Tema | Default |
|---|---|
| Diarias simultáneas | No; 3 misiones por día, una activa a la vez (R6.73) |
| Reclamos por día | 3 por personaje (R6.73) |
| Variantes nuevas | `frostfang_hunt`, `frostfang_howl`, `wisp_gather` |
| Colmillo A | 5 arponeros + 5 merodeadores |
| Colmillo B | 3 brutos; solo nivel 12+ |
| Jauría | 8 sabuesos + 3 chamanes |
| Gate de Colmillo | Nivel 5+ (A y jauría); brutos nivel 12+ |
| Crédito | Personal; party sin participación no cuenta |
| Frascos | 6 `quest_green_wisp` |
| Nodos | 10–12 flores; 45 s por jugador; 3+ en Valgard |
| Drop | 100% con la diaria activa; se detiene a los 6 |
| Recompensas | Bandas de R6.50 según nivel del objetivo/personaje |
| Claim | 3 por personaje/día; atómico; mochila llena bloquea |
| Reset | 00:00 UTC |
| Ítem | Quest-only; no vendible/tradeable/subastable |

---

### Estimación (orientativa)

2–3 sesiones del dev: pool/variantes, objetivos y crédito, nodos/ítem/cooldown, recompensas, UI/tracker y QA.

---

### Historial

| Fecha | Cambio |
|---|---|
| 2026-11-30 | Creación de HU-R6.71 por pedido del PO: diarias del Colmillo y fuegos fatuos. |
| 2026-11-30 | **Ajuste PO:** el Colmillo se rebalanceó a ~7–15 (torre 12–16), así que el gate baja de 18+ a **5+** (bruto 8+). Se agrega la tercera variante `frostfang_howl` (3 sabuesos) y se reajustan los pesos y las bandas de recompensa al nivel real del objetivo. |
| 2026-12-01 | **Sistema de diarias:** el giver Tabernero y las **3 misiones/día** se definen en **HU-R6.73**; esta HU usa ese giver y ese panel, y solo agrega las tres variantes nuevas al pool. |
| 2026-12-01 | **Ajuste PO (duración y variedad):** las diarias de kill suben x2.5 con redondeo hacia arriba: `frostfang_hunt` A pasa a **5 arponeros + 5 merodeadores**, B a **3 brutos** (gate 12+), y `frostfang_howl` a **8 sabuesos + 3 chamanes**. Las recompensas no cambian. |
