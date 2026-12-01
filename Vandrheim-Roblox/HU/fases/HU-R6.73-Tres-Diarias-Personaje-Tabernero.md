# HU-R6.73: Tres misiones diarias por personaje y giver Tabernero

**Proyecto:** Vandrheim (Roblox MVP)
**Épica:** Mundo / Retención / Sistema de misiones
**Prioridad:** Alta — más contenido diario y un giver único para las diarias
**Estado:** Creada — lista para RC
**Tipo:** Cambio de sistema de diarias + giver (dev)
**Fase GDD:** Mundo / Retención (post-R6.50/R6.53)
**Depende de:** HU-R6.50 (sistema base de diarias, implementado), HU-R6.53 (Tabernero de `MeadTavern`), HU-R6.71 (variantes nuevas del pool; opcional para el despliegue), HU-QUEST-01/02 (framework de quests y NPC giver), `QuestService`, `DataService`, `UIService`, `NotificationService`
**Componentes observados:** `activeChar.dailyQuest`, `QuestService`, panel/tracker de misiones, `MeadTavern`, `ambient_tavernkeeper`, `ExpeditionGuidePost`, `NotificationFrame`
**No modifica:** contenido, objetivos ni recompensas de las variantes existentes; combate; economía; onboarding; quests principales; la dungeon.

---

### Narrativa (INVEST)

**Como** jugador,
**quiero** hacer **3 misiones diarias distintas por personaje** y recibirlas del **Tabernero de Valgard**,
**para** tener más contenido diario y una razón clara para pasar por la taberna.

**Como** equipo,
**quiero** ampliar el sistema de diarias existente sin rehacer el contenido de R6.50,
**para** aumentar la retención con un cambio acotado de capacidad, giver, estado y UI.

---

### Descripción / Contexto

`R6.50` quedó implementada con **una misión diaria activa**, **2 reclamos por personaje/día** y el **Guía de la Helada** como giver. El PO pide dos cambios:

1. **3 misiones diarias distintas por personaje/día**, con 3 reclamos (antes 2).
2. **El giver pasa a ser el Tabernero de Valgard**, en `MeadTavern`; el Guía conserva onboarding y quests principales.

Esta HU es el **delta** sobre R6.50: no reimplementa las variantes, los objetivos ni las recompensas. El contenido nuevo del Colmillo/fuegos fatuos vive en `HU-R6.71` y se suma al pool.

**Criterio de hecho global:** el Tabernero ofrece 3 misiones diarias distintas por personaje, el jugador puede completar y reclamar las 3 (una activa a la vez), el Guía deja de ofrecer la diaria, y el estado migra desde el formato de 1 misión/2 reclamos sin perder progreso del día.

---

### Especificaciones Técnicas / Contratos

#### 1. Giver: Tabernero de Valgard

* El **Tabernero de Valgard** (`QuestGiver_Tavernkeeper`) en `MeadTavern` es el único giver de las diarias.
* `QuestConfig` de las diarias: `giverNpcId = "tavernkeeper_valgard"`; el NPC lleva `QuestNpcId = "tavernkeeper_valgard"` y `QuestGiver = true`.
* Se reutiliza el tabernero existente de R6.53 (`ambient_tavernkeeper`), con `ProximityPrompt` y el diálogo/panel de quests existente. No crear un NPC nuevo por defecto.
* Si la microescena de taberna de R6.53 necesita un actor ambiental, se evalúa una segunda instancia del mismo modelo **solo con aprobación del PO**; no duplicar al tabernero sin aprobación.
* El **Guía de la Helada** (`ExpeditionGuidePost`) conserva prólogo, onboarding y quests principales; deja de ofrecer la diaria y de mostrar el marcador `!`/`?` de diaria.
* Marcador de diaria (`!` disponible, `?` completada) sobre el Tabernero. Si el jugador no conoce la taberna, el tracker/marcador de zona apunta a `MeadTavern`.
* Sin tablón ni NPC diario adicional.

#### 2. Tres misiones diarias por personaje

* El Tabernero ofrece **3 misiones distintas por personaje y día**, elegidas del pool elegible de R6.50 + R6.71.
* La selección es determinista por `characterId + dateKey`; no se repite la misma variante dentro de las 3.
* Se respetan los gates de R6.71: variantes de Colmillo desde nivel 5+, objetivo de brutos desde nivel 12+.
* Si el pool elegible tuviera menos de 3 variantes (no debería ocurrir), se completa con las disponibles sin duplicar; si aun así faltan, se ofrecen las que haya.
* Solo **una misión activa a la vez**; las otras 2 quedan disponibles en el panel.
* El jugador elige cuál de las 3 tomar primero. Puede abandonar la activa y tomar otra sin consumir reclamo.
* Cada misión tiene su propio progreso, estado y recompensa; no se comparten contadores entre misiones.
* **3 reclamos por personaje por día UTC**, uno por misión; no se puede reclamar dos veces la misma misión.
* Al reclamar las 3, el Tabernero muestra “Vuelve mañana” hasta el reset.
* Reset a las **00:00 UTC**: 3 misiones nuevas, progreso 0 y 3 reclamos disponibles.
* No se acumulan misiones, progreso ni recompensas entre días.

#### 3. Estado, migración y persistencia

* Nuevo estado por personaje:

```lua
dailyQuest = {
    dateKey = "YYYY-MM-DD",
    missions = { -- 3 elementos
        { variant, objectiveId, status, progress, claimedAt },
        { variant, objectiveId, status, progress, claimedAt },
        { variant, objectiveId, status, progress, claimedAt },
    },
    activeIndex = 1, -- 1..3 o nil si no hay activa
    claims = 0,      -- 0..3
    acceptedAt,
    completedAt,
}
```

* Migración desde el formato anterior de R6.50 (`{ dateKey, variant, status, progress, claims }`):
  * si `dateKey` es el día actual, conservar la misión existente como una de las 3 y completar las otras 2;
  * conservar el progreso de la misión migrada;
  * si `claims` era 2, el tercer reclamo queda disponible;
  * si `dateKey` es anterior, resetear a 3 misiones nuevas.
* Persistencia en el perfil de cuenta; sobrevive rejoin y cambio de personaje.
* Server-authoritative; sin avance ni selección desde el cliente.
* Idempotencia por `characterId + dateKey + missionIndex`; no duplicar reclamos por rejoin o doble clic.

#### 4. UI, tracker y feedback

* Panel del Tabernero: lista de **3 misiones** con variante, objetivo, progreso, recompensa, estado (disponible/activa/completada/reclamada) y reclamos restantes (`3/3`).
* El jugador puede seleccionar una misión disponible para activarla; la activa se marca visualmente.
* Tracker: muestra solo la misión activa; si no hay activa, muestra la disponible o un aviso para hablar con el Tabernero.
* Marcador `!` si hay misiones disponibles; `?` si hay misiones completadas sin reclamar; si coexisten, prioridad `?`.
* Notificaciones de R6.31: misión aceptada, completada, reclamada, mochila llena, sin reclamos, cambio de misión.
* PC/móvil; botones táctiles ≥44 px; textos cortos; sin tapar la onboarding ni otros paneles.

#### 5. Anti-abuso y analítica

* Validar en servidor: personaje activo, fecha UTC, misión disponible, estado, progreso, claim, mochila y recompensa.
* No se puede reclamar una misión dos veces ni saltar el contador con rejoin.
* No se puede tener más de una misión activa; el cambio de misión no consume reclamo.
* Eventos: `daily_offered_3`, `daily_mission_selected`, `daily_accepted`, `daily_progress`, `daily_completed`, `daily_claimed`, `daily_claim_blocked_full`, `daily_reset`, `daily_migrated`.
* Medir uso de las 3 misiones, abandono y tiempo a completar.

---

### Criterios de Aceptación (Gherkin)

#### Escenario 1: Tres misiones ofrecidas

* **GIVEN** un personaje con onboarding completada
* **WHEN** habla con el Tabernero
* **THEN** ve **3 misiones diarias distintas** con su objetivo y recompensa
* **AND** no hay tablón ni NPC diario adicional

#### Escenario 2: Una activa a la vez

* **GIVEN** las 3 misiones disponibles
* **WHEN** el jugador activa una
* **THEN** solo esa queda activa y las otras 2 siguen disponibles
* **AND** puede abandonarla y activar otra sin consumir reclamo

#### Escenario 3: Tres reclamos

* **GIVEN** una misión completada
* **WHEN** el jugador la reclama
* **THEN** recibe su recompensa y el reclamo baja de 3 a 2
* **AND** puede completar y reclamar las otras 2
* **AND** al reclamar la tercera, el Tabernero muestra “Vuelve mañana”

#### Escenario 4: Giver correcto

* **GIVEN** el jugador en Valgard
* **WHEN** busca la diaria
* **THEN** el marcador `!`/`?` está sobre el Tabernero en `MeadTavern`
* **AND** el Guía ya no muestra marcador de diaria
* **AND** el Guía sigue ofreciendo onboarding/quests principales

#### Escenario 5: Migración desde R6.50

* **GIVEN** un personaje con una diaria de R6.50 del día actual
* **WHEN** entra después del cambio
* **THEN** conserva esa misión y su progreso como una de las 3
* **AND** recibe 2 misiones nuevas y el tercer reclamo disponible
* **AND** no se duplican reclamos ya usados

#### Escenario 6: Reset diario

* **GIVEN** misiones reclamadas o completadas sin reclamar
* **WHEN** cambia el día UTC
* **THEN** hay 3 misiones nuevas, progreso 0 y 3 reclamos
* **AND** no se acumulan recompensas ni progreso

#### Escenario 7: Rejoin y cambio de personaje

* **GIVEN** las 3 misiones en progreso
* **WHEN** el jugador se reconecta o cambia de personaje
* **THEN** las 3 misiones y sus estados se conservan
* **AND** la recompensa se entrega al personaje que la reclama

#### Escenario 8: Mochila llena

* **GIVEN** una misión completada y sin espacio
* **WHEN** el jugador intenta reclamar
* **THEN** no se entrega nada y la misión sigue `completed`
* **AND** el Tabernero mantiene `?` y se muestra “Mochila llena”

#### Escenario 9: Regresión

* **GIVEN** el sistema de 3 misiones activo
* **WHEN** se juegan onboarding, quests principales, mina, Colmillo, Senda, dungeon y economía
* **THEN** todo sigue funcionando
* **AND** no hay errores rojos ni cambios de recompensas

---

### Comportamiento Visual / UI-UX

* El panel del Tabernero debe dejar claro que hay 3 misiones y cuál está activa.
* El marcador de diaria debe ser visible sin tapar el prompt del tabernero.
* El tracker no debe mostrar las 3 a la vez: solo la activa.
* Los estados “disponible”, “activa”, “completada” y “reclamada” deben distinguirse sin depender solo del color.
* En móvil, la lista de 3 misiones debe caber sin scroll innecesario y con botones táctiles ≥44 px.

---

### Alcance

#### Incluye

* Giver Tabernero de Valgard y retiro del marcador de diaria del Guía.
* 3 misiones diarias distintas por personaje/día, una activa a la vez.
* 3 reclamos por personaje/día y reset UTC.
* Estado `dailyQuest.missions[3]` y migración desde R6.50.
* Panel/tracker/marcadores/notificaciones coherentes.
* Analítica y QA PC/móvil, solo/party.

#### No incluye

* Reimplementar el contenido, objetivos o recompensas de R6.50.
* Cambiar las variantes nuevas de R6.71.
* Nuevos ítems, enemigos, moneda o economía.
* Cambios a onboarding, quests principales, dungeon o combate.
* 3 misiones activas simultáneas; se mantiene una activa a la vez.
* Un NPC nuevo o un tablón.

---

### Definition of Done (DoD)

* [ ] Tabernero es el único giver de las 3 diarias; el Guía conserva onboarding/quests principales.
* [ ] 3 misiones distintas por personaje/día; una activa a la vez.
* [ ] 3 reclamos/día; no se puede reclamar dos veces la misma misión.
* [ ] Abandonar/cambiar de misión no consume reclamo.
* [ ] Migración desde R6.50 sin perder progreso del día ni duplicar reclamos.
* [ ] Reset UTC con 3 misiones nuevas.
* [ ] Panel/tracker/marcadores/notificaciones coherentes.
* [ ] Rejoin y cambio de personaje conservan las 3 misiones.
* [ ] QA PC/móvil, solo/party y regresión.
* [ ] El dev prepara el RC desde esta HU antes de programar (DEV_PROMPT).

---

### Decisiones por defecto

| Tema | Default |
|---|---|
| Giver | Tabernero de Valgard (`MeadTavern`) |
| Misiones por día | 3 distintas por personaje |
| Activas a la vez | 1 |
| Reclamos por día | 3 (uno por misión) |
| Selección | Determinista por `characterId + dateKey`; sin repetir variante |
| Gates | Los de R6.71 (Colmillo 5+, brutos 12+) |
| Estado | `dailyQuest.missions[3]`, `activeIndex`, `claims` |
| Migración | Desde 1 misión/2 reclamos; conserva progreso del día |
| Reset | 00:00 UTC |
| Marcador | `!` disponible / `?` completada sobre el Tabernero |
| Guía | Onboarding y quests principales; sin diaria |
| UI | Panel con 3 misiones; tracker solo activa |

---

### Estimación (orientativa)

1–2 sesiones del dev: giver/marcador, estado 3 misiones, migración, panel/tracker, anti-abuso y QA.

---

### Historial

| Fecha | Cambio |
|---|---|
| 2026-12-01 | Creación de HU-R6.73 por pedido del PO: 3 misiones diarias distintas por personaje (antes 2) y giver Tabernero de Valgard. Es un delta sobre R6.50; no reimplementa su contenido. |
