# HU-R6.67: Vertical slice narrativo — Capítulo 1, Eir y las runas (dev)

**Proyecto:** Vandrheim (Roblox MVP)
**Épica:** Campaña / Lore / Valgard
**Prioridad:** Alta — primer contenido narrativo del mundo
**Estado:** Implementada (confirmación PO 2026-11-29)
**Tipo:** Contenido narrativo + quests + NPCs (dev)
**Fase GDD:** Campaña / Valgard / Codex
**Depende de:** QUEST-01/02 (framework y onboarding), TUTORIAL-02 (prólogo), R6.53 (Valgard/POIs), R6.58 (títulos, opcional), R6.59 (Codex implementado), R6.66 (tips de carga, opcional), HU-ESTETICA-56 (arte final opcional de Eir/Brasa/runas; placeholders permitidos), `LORE.md` y `QUEST_CAMPAIGN.md` (aprobados 2026-11-28), `NotificationFrame`
**No modifica:** combate, economía, clases, generación de dungeon, quests existentes ni mapas. No crea sistemas nuevos de diálogo, inventario o crafting.

---

### Narrativa (INVEST)

**Como** jugador que terminó la primera incursión,
**quiero** que el mundo empiece a contar su historia y que otros NPCs me den objetivos,
**para** entender que la Helada no es solo una dungeon y que Valgard tiene sus propias tensiones.

**Como** equipo,
**quiero** un vertical slice acotado de la campaña de mundo,
**para** validar tono, NPCs, handoffs, marcadores y recompensas antes de escribir los cinco capítulos completos.

---

### Descripción / Contexto

La onboarding actual termina en el Guía. La campaña aprobada (`QUEST_CAMPAIGN.md`) propone que el mundo también tenga misiones principales. Este vertical slice implementa el primer eslabón:

* **Eir, Guardiana de la Brasa**, en Valgard.
* El **fragmento rúnico** que suelta `miniboss_frost_troll`, el Trol de escarcha del piso 1.
* La quest principal de mundo **`main_01_primer_eco`**.
* Tres **runas inspeccionables** en Valgard.
* Cinco entradas de lore en el Codex implementado (R6.59): la Brasa, Eir y las tres runas.
* El handoff **Guía → Eir → Guía/Brenna/Halvar → Eir**.

**Criterio de hecho global:** después de `intro_helada`, el Guía deriva a Eir; Eir entrega una quest de mundo con pasos claros, marcadores y recompensa; el jugador inspecciona tres runas y desbloquea dos entradas de lore; todo persiste, se puede rejugar/reconectar sin duplicar recompensas y no rompe la onboarding existente.

---

### 1. Eir, Guardiana de la Brasa

* **Ubicación:** junto a la Brasa Menor, en la plaza de Valgard; visible desde el spawn y cerca del Guía.
* **Modelo:** placeholder permitido; usar un NPC existente de Valgard con nombre `Eir`, color/túnica distinta y un báculo o brasero pequeño. El arte final queda para una HU de estética.
* **Prompt:** `Hablar` (`ProximityPrompt`), icono de quest `!`/`?` según estado; sin diálogo ramificado.
* **Handoff:** el Guía, al cerrar `intro_helada`, dice una línea que apunta a Eir. Eir tiene `!` cuando el jugador es elegible.
* **Diálogo:** 2–4 líneas por interacción, usando el panel de quest existente o `NotificationFrame`; no crear un sistema de diálogo nuevo. Si el jugador ya completó la quest, Eir da una línea de cierre y no repite la recompensa.
* **Requisito:** el jugador debe tener `intro_helada` completada. Sin eso, Eir solo da una línea de contexto (“Primero terminá lo que el Guía te pidió”).

**Textos base (editables en config):**

| Momento | Texto |
|---|---|
| Saludo inicial | `La Brasa te recuerda, Forastero. Eso ya es más de lo que puedo decir de la mayoría.` |
| Entrega del fragmento | `Esto no es una piedra. Es un recuerdo que la Helada escupió.` |
| Al inspeccionar la Brasa | `Está más fría de lo que debería. Algo está tirando de ella desde abajo.` |
| Cierre | `La Grieta sigue abierta. Descansá; pronto sabremos qué hay en el piso 2.` |

---

### 2. Fragmento rúnico

* El jefe del piso 1 es **`miniboss_frost_troll`** (Trol de escarcha).
* Al morir, **además de su loot normal**, suelta garantizado el **Fragmento rúnico** de quest. No reemplaza ni modifica el loot table del trol.
* El fragmento se otorga automáticamente al morir (no requiere pickup) para que no se pierda; se muestra en el feedback/LootPopup existente.
* No ocupa un slot de inventario: se guarda como flag/quest item virtual (`introHeladaFragment = true`). Si el PO prefiere un ítem físico, se puede definir `item_rune_fragment` de 1 slot, pero la recomendación es virtual para no ocupar mochila.
* **Icono:** usar el icono genérico de quest item en LootPopup/tracker; no se requiere un asset propio para el fragmento virtual.
* El Guía lo menciona al cerrar `intro_helada`; Eir lo examina en `main_01`. No se entrega a un NPC hasta esa escena.
* Al completar `main_01`, Eir lo absorbe/archiva; queda `loreFlags.brasa_heard = true` y el fragmento deja de estar pendiente.
* No duplicar si el jugador repite la dungeon: el flag y la recompensa son idempotentes.
* **Migración:** si un jugador ya completó `intro_helada` antes de esta HU, el fragmento se otorga una sola vez al hablar con Eir o al cargar el perfil; flag `main01FragmentGranted`.
* Si el jugador abandona la dungeon antes del trol, no hay fragmento y puede reintentar.
* El fragmento no se puede vender, tradear, perder ni soltar.

---

### 3. Quest `main_01_primer_eco`

**Tipo:** principal de mundo. **Nivel:** 4. **Giver:** Eir. **Lugar:** Valgard.

**Pasos:**

1. Hablar con Eir en la Brasa Menor.
2. Mostrarle el fragmento rúnico.
3. Inspeccionar la Brasa Menor (objeto con prompt).
4. Hablar con el Guía.
5. Hablar con Brenna, la Herrera.
6. Hablar con Halvar, el Maestro de Caravanas.
7. Volver con Eir y completar.

**Reglas:**

* Una sola quest activa; el tracker muestra el paso actual y el marcador apunta al NPC/objeto.
* Los pasos 4–6 se pueden hacer en cualquier orden; el tracker muestra los tres.
* Los NPCs solo dan una línea de contexto; no abren quests propias en este slice.
* Si el jugador ya habló con un NPC antes, el paso se marca al volver a hablar; no hay diálogo ramificado.
* Al completar, Eir entrega la recompensa una sola vez y deja una línea de cierre.
* No crear una quest de Capítulo 2 vacía; el jugador queda libre hasta la próxima entrega.

**Recompensa:**

* XP y oro según la banda `Normal` de `QUEST_SYSTEM` (config).
* 1 ítem verde/azul de pool existente, nivel del jugador.
* Flags: `mainQuestChapter = 1`, `mainQuestStep = done`, `main01Completed = true`, `loreFlags.brasa_heard = true`.
* Desbloquea las cinco entradas de Codex (R6.59 implementado) y guarda los flags de lore para el Cuaderno.

**Marcadores:**

| Objetivo | Marcador |
|---|---|
| Eir | Haz + icono `!`/`?` |
| Brasa Menor | Haz + icono sobre el brasero |
| Guía / Brenna / Halvar | Haz + icono sobre cada NPC |
| Volver a Eir | Haz + `?` |

---

### 4. Runas inspeccionables

Tres runas de lore en Valgard, independientes de la side quest completa `side_runas_valgard`:

| Runa | Lugar | Texto base | Codex ID |
|---|---|---|---|
| `rune_plaza` | Plaza Central | `Los nombres de los nueve reinos están gastados. El décimo nunca estuvo escrito.` | `lore_rune_plaza` |
| `rune_forge` | Forja | `El fuego de la forja imita a la Brasa. Cuando la Brasa tiembla, el hierro también.` | `lore_rune_forge` |
| `rune_mirror` | Espejo Glacial | `El hielo devuelve la voz de quien lo mira. Algunos juran que devuelve otra.` | `lore_rune_mirror` |

**Reglas:**

* `ProximityPrompt` con `Inspeccionar`; sin combate.
* Al inspeccionar, mostrar 1–2 líneas con `NotificationFrame` o el panel de lore existente; no crear una ventana nueva.
* Guardar `loreFlags.rune_plaza`, `.rune_forge`, `.rune_mirror`.
* Desbloquear en Codex `lore_rune_plaza`, `lore_rune_forge` y `lore_rune_mirror` al inspeccionar por primera vez.
* No duplicar el aviso si se vuelve a inspeccionar; se puede releer, pero no vuelve a contar para progreso.
* La side quest completa de 5 runas se implementará después; estas tres se reutilizan.

---

### 5. Lore y Codex

Cinco entradas de lore del slice:

| ID | Título | Contenido |
|---|---|---|
| `lore_brasa_vandrheim` | La Brasa de Vandrheim | La Brasa no es un dios; es un sello que mantiene el calor y la memoria del reino. |
| `lore_eir_guardiana` | Eir, Guardiana de la Brasa | Eir cuida la Brasa Menor y las runas; sabe que el Jotunn está atado, pero no quién rompió la Grieta. |
| `lore_rune_plaza` | Runa de la Plaza | Los nombres de los nueve reinos están gastados; el décimo nunca estuvo escrito. |
| `lore_rune_forge` | Runa de la Forja | El fuego de la forja imita a la Brasa; cuando la Brasa tiembla, el hierro también. |
| `lore_rune_mirror` | Runa del Espejo | El hielo devuelve la voz de quien lo mira; algunos juran que devuelve otra. |

**Integración:**

* `R6.59`/Codex está implementado: agregar los cinco IDs a la lista de lore del Codex y actualizar `profile.codex.lore` desde el servidor al completar la quest/inspeccionar cada runa.
* Usar el servicio/evento de Codex existente; el cliente no desbloquea entradas.
* Si la API falla, guardar el flag y registrar un warning; no bloquear la quest ni crear un sistema de Codex paralelo.
* Las entradas no otorgan poder ni recompensas mecánicas.

---

### 6. Handoffs y NPCs del slice

| NPC | Rol en el slice | Handoff |
|---|---|---|
| **Guía de la Helada** | Cierra onboarding y deriva a Eir | Guía → Eir |
| **Eir** | Quest principal y lore | Eir → Guía/Brenna/Halvar → Eir |
| **Brenna, la Herrera** | Línea de contexto sobre la Brasa/forja | Eir → Brenna → Eir |
| **Halvar, el Maestro de Caravanas** | Línea de contexto sobre los caminos | Eir → Halvar → Eir |

**Reglas:**

* Brenna y Halvar son NPCs placeholder en este slice; pueden usar modelos existentes de Valgard.
* No dan quests propias todavía; solo actualizan el paso de `main_01`.
* Si el jugador habla con ellos antes de Eir, no hay progreso; el tracker sigue en Eir.
* Los marcadores no se acumulan: solo el paso activo.

---

### 7. Persistencia y migración

| Campo | Tipo | Uso |
|---|---|---|
| `introHeladaFragment` | bool | Fragmento obtenido |
| `main01FragmentGranted` | bool | Migración para jugadores que ya completaron `intro_helada` |
| `mainQuestChapter` | number | 1 al completar |
| `mainQuestStep` | string | `eir_talk`, `brasa`, `npcs`, `done` |
| `main01Completed` | bool | Recompensa entregada |
| `loreFlags` | table | `brasa_heard`, `rune_plaza`, `rune_forge`, `rune_mirror` |

**Reglas:**

* Todo por personaje; el prólogo sigue siendo por cuenta.
* Defaults seguros para perfiles viejos; no romper si faltan campos.
* Rejoin, cambio de PJ y salida de dungeon conservan el estado.
* La recompensa es idempotente: dos claims no duplican XP/oro/ítem.

---

### 8. UI y UX

* Usar el tracker, Cuaderno, marcadores y `NotificationFrame` existentes; no crear UI nueva.
* Eir tiene prompt e icono de quest; Brenna/Halvar tienen prompt simple.
* La Brasa Menor y las runas tienen `ProximityPrompt`; el texto aparece en el sistema existente.
* PC y móvil: prompts táctiles ≥44×44, sin tapar el HUD; el tracker se lee en ambos.
* No bloquear el movimiento durante diálogos; el jugador puede cerrar con Escape/tap fuera.
* Textos cortos; el lore profundo va al Codex implementado.

---

### 9. Analítica

Eventos mínimos:

* `quest_offered` / `quest_accepted` para `main_01_primer_eco`.
* `quest_step_completed` por paso (`eir`, `brasa`, `npcs`).
* `quest_claimed`.
* `lore_unlocked` por runa/Eir/Brasa.
* `quest_abandoned`/`quest_stuck` si aplica.

---

### 10. Criterios de Aceptación (Gherkin)

#### Escenario 1: Handoff del Guía

* **GIVEN** un jugador que completa `intro_helada`
* **WHEN** vuelve a hablar con el Guía
* **THEN** el Guía lo deriva a Eir y Eir muestra `!`

#### Escenario 2: Quest de Eir

* **GIVEN** un jugador elegible
* **WHEN** habla con Eir
* **THEN** acepta `main_01_primer_eco`, el tracker muestra el paso y el marcador apunta a la Brasa Menor

#### Escenario 3: Pasos de mundo

* **GIVEN** la quest activa
* **WHEN** inspecciona la Brasa y habla con Guía, Brenna y Halvar
* **THEN** cada paso se marca una sola vez y el tracker vuelve a Eir

#### Escenario 4: Recompensa

* **GIVEN** todos los pasos completos
* **WHEN** habla con Eir
* **THEN** recibe XP/oro/ítem una sola vez, la quest queda completada y Eir da la línea de cierre

#### Escenario 5: Runas

* **GIVEN** un jugador en Valgard
* **WHEN** inspecciona las tres runas
* **THEN** ve el texto, se guardan los flags, se desbloquean las entradas `lore_rune_*` en el Codex y no se duplica el progreso

#### Escenario 6: Migración

* **GIVEN** un jugador que completó `intro_helada` antes de esta HU
* **WHEN** entra al juego o habla con Eir
* **THEN** recibe el fragmento una sola vez y puede hacer `main_01`

#### Escenario 7: Codex implementado

* **GIVEN** el Codex R6.59 implementado
* **WHEN** se desbloquea una entrada de lore
* **THEN** la entrada aparece en el Codex y se guarda el flag
* **AND** si la API falla, se registra un warning sin bloquear la quest

#### Escenario 8: Rejoin y party

* **GIVEN** la quest en curso
* **WHEN** el jugador se reconecta, cambia de PJ o juega en party
* **THEN** el estado personal se conserva y no se duplican recompensas

#### Escenario 9: Drop del Trol de escarcha

* **GIVEN** un jugador que entra por primera vez a `intro_helada`
* **WHEN** derrota a `miniboss_frost_troll`
* **THEN** recibe el Fragmento rúnico garantizado, sin ocupar inventario
* **AND** el loot normal del trol no cambia
* **AND** si vuelve a matarlo, no obtiene otro fragmento

#### Escenario 10: Móvil y regresión

* **GIVEN** el slice implementado
* **WHEN** se juega en PC y móvil
* **THEN** prompts, tracker, marcadores y textos funcionan sin tapar el HUD ni romper la onboarding/dungeon

---

### 11. Alcance

#### Incluye

* Eir como NPC de Valgard con placeholder.
* Fragmento rúnico del piso 1 y migración para jugadores existentes.
* Quest `main_01_primer_eco` con pasos, marcadores, recompensa y flags.
* Tres runas inspeccionables.
* Cinco entradas de lore integradas al Codex implementado: Brasa, Eir y las tres runas.
* Handoff Guía → Eir → Guía/Brenna/Halvar → Eir.
* QA de rejoin, party, móvil y perfiles viejos.

#### No incluye

* Capítulos 2–5, torre, Yrsa, Senda o side quests completas.
* Nuevo sistema de diálogo, UI de lore, crafting, inventario o economía.
* Modelos finales de Eir, Brenna o Halvar (placeholders permitidos).
* Cambios a combate, clases, dungeon, loot o balance.

---

### 12. Definition of Done (DoD)

* [ ] Eir existe en Valgard, con prompt, icono y textos; el Guía deriva a Eir.
* [ ] `miniboss_frost_troll` suelta el Fragmento rúnico garantizado una vez, sin alterar su loot normal.
* [ ] El fragmento se muestra con el icono genérico de quest en LootPopup/tracker; sin asset propio.
* [ ] El fragmento se otorga una vez y migra a jugadores que ya completaron `intro_helada`.
* [ ] `main_01_primer_eco` se acepta, trackea, completa y reclama sin softlocks.
* [ ] Los pasos de Brasa/Guía/Brenna/Halvar funcionan en cualquier orden y no se duplican.
* [ ] Las tres runas guardan flags, muestran su texto y desbloquean `lore_rune_*` en el Codex.
* [ ] Las cinco entradas de lore se desbloquean en el Codex implementado; si la API falla, warning sin bloquear.
* [ ] Recompensa idempotente; sin XP/oro/ítem duplicado.
* [ ] Rejoin, cambio de PJ y party conservan el estado.
* [ ] PC/móvil sin errores rojos; onboarding/dungeon intactos.
* [ ] El dev prepara el RC desde esta HU antes de programar.

---

### 13. Estimación orientativa

2–3 sesiones del dev: Eir/NPCs placeholder, fragmento/migración, quest y marcadores, runas y cinco entradas de Codex, QA de rejoin/party/móvil.

---

### 14. Historial

| Fecha | Cambio |
|---|---|
| 2026-11-28 | HU creada para el vertical slice del Capítulo 1: Eir, fragmento rúnico, `main_01_primer_eco`, tres runas, dos entradas de lore y handoffs Guía → Eir → NPCs. |
| 2026-11-28 | Ajuste por Codex implementado: las tres runas se registran como entradas `lore_rune_*`; el slice entrega cinco entradas de lore y usa `profile.codex.lore` en lugar de un fallback. |
| 2026-11-29 | **Dependencia R6.53 satisfecha:** el PO confirmó Valgard vivo implementado y el QA validado por PO y jugadores. La HU queda desbloqueada para RC. |
| 2026-11-29 | **Implementada (confirmación PO):** el vertical slice del Capítulo 1 quedó implementado; R6.68 ya no tiene bloqueo narrativo. |
