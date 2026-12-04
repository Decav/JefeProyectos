# HU-R6.74: Trofeo del Cuerno Roto — set épico de armadura (pecho, pantalón, guantes)

**Proyecto:** Vandrheim (Roblox MVP)
**Épica:** Items / Torre del Cuerno Roto / Recompensa diaria
**Prioridad:** Alta — recompensa principal de Skall y motivo de retorno diario
**Estado:** Lista para RC — iconos y body skin IDs registrados
**Tipo:** Set épico + loot de jefe (dev)
**Fase GDD:** Items / Endgame / Torre
**Depende de:** HU-R6.68 (torre, Skall y cofre final), `InventoryService`, `ItemConfig`, `LootService`, `DataService`, `SET_BONUSES`, `NotificationService`
**Componentes observados:** `Workspace` de la torre, Skall, cofre final, `ItemConfig`, `InventoryService`, `LootService`, `SET_BONUSES`, tooltips de ítems
**No modifica:** otros sets, combate, economía general, recompensas de los pisos 1–3 (el cofre del piso 4 se define en `HU-R6.75`), títulos/Codex ni la cadena secundaria; el reset diario de la torre está en `HU-R6.68`.

---

### Narrativa (INVEST)

**Como** jugador que derrota a Skall,
**quiero** un set épico de armadura que represente su trofeo,
**para** tener una recompensa diaria clara y una razón para volver a la torre.

**Como** equipo,
**quiero** un set universal de 3 piezas, BoP y con rolls, que no dependa de la clase,
**para** que las 3 clases puedan usarlo sin duplicar templates ni romper el loot existente.

---

### Descripción / Contexto

Skall, el Cuerno Roto, es el jefe de la Torre del Cuerno Roto. El PO quiere que su cofre final entregue un **set épico de armadura** con identidad propia:

- **3 piezas:** pecho, pantalón y guantes.
- **Universal:** las 3 clases pueden equiparlo; no hay variantes por clase.
- **Stats fijos en tipo**, con valores rolados.
- **BoP:** vinculado al recogerlo; no tradeable, no vendible, no subastable.
- **Cofre final diario:** 1 por personaje/día.
- **Loot random:** 60% de probabilidad de una pieza del set; 40% loot normal; sin morado garantizado y sin smart loot.

**Criterio de hecho global:** el cofre final de Skall puede entregar, con 60% de probabilidad, una de las 3 piezas del Trofeo del Cuerno Roto; las piezas son épicas, universales, BoP y con stats fijos en tipo y valores rolados; el set otorga bonos de 2 y 3 piezas; no hay filtro por clase ni garantía de pieza no poseída.

---

### Especificaciones Técnicas / Contratos

#### 1. Piezas y stats

Todas las piezas son **épicas**, levelReq **12**, `setId = "tower_horn"` y **BoP**.

| Template | Nombre | Stats base (tipo fijo, `base ± roll`) | Afijo mayor | Afijo menor |
|---|---|---|---|---|
| `tower_horn_chest` | Pecho del Cuerno Roto | MaxHP 40 ±5 · DEF 10 ±2 | **ATK 10 ±2 o MATK 10 ±2** (random) | CRIT 5% ±2% |
| `tower_horn_legs` | Pantalón del Cuerno Roto | MaxHP 30 ±4 · MDEF 8 ±2 | **ATK 10 ±2 o MATK 10 ±2** (random) | MaxMP 10 ±3 |
| `tower_horn_gloves` | Guantes del Cuerno Roto | MaxHP 20 ±3 · DEF 6 ±1 | **ATK 10 ±2 o MATK 10 ±2** (random) | CRIT 5% ±2% |

**Iconos registrados (EST-57):**

| Template | iconId |
|---|---|
| `tower_horn_chest` | `rbxassetid://85430968642698` |
| `tower_horn_gloves` | `rbxassetid://116775661928490` |
| `tower_horn_legs` | `rbxassetid://83979970244191` |

**Visual R15 (EST-57):**

* `tower_horn_chest` aplica la camisa R15 `rbxassetid://119959578259450` (`tower_horn_classic_shirt_r15_v4`) cuando está equipado.
* `tower_horn_legs` aplica el pantalón R15 `rbxassetid://120164500692142` (`tower_horn_classic_pants_r15_v4`) cuando está equipado.
* `tower_horn_gloves` no tiene malla/textura propia: las mangas de la camisa representan los guantes. Si el PO quiere un visual de guantes independiente, requiere una pieza de arte adicional; documentarlo en el RC.
* Aplicar/restaurar el body skin desde `EquipmentVisualService` al equipar/desequipar; no aplicar la textura R6 del Frostfang Warlord sobre R15.
* Probar con las 3 clases y un rig R15 real (UV 585×559, máscara alfa, costuras).

Reglas:

* **Stats base:** el tipo es fijo; solo rola el valor (`base + math.random(-roll, roll)`).
* **Afijo mayor:** el tipo es **random entre ATK y MATK**; el valor rola dentro de 10 ±2. El que toca, toca.
* **Afijo menor:** tipo fijo por pieza (CRIT o MaxMP); solo rola el valor.
* No hay stats por clase ni variantes ATK/MATK de la armadura.
* CRIT en fracción (0.05 = 5%), alineado con R6.22.

#### 2. Bonos de set

`SET_BONUSES["tower_horn"]`:

| Piezas | Bono |
|---:|---|
| 2 | **+8% MaxHP** |
| 3 | **Eco del Cuerno:** al matar un enemigo o caer below 40% HP, libera una onda de 20 studs que ralentiza a los enemigos 40% por 3 s y otorga a los aliados un escudo de 10% MaxHP. Cooldown 45 s. |

* El bono se evalúa con las 3 piezas equipadas; se recalcula al equipar/desequipar/respawn/cambio de personaje.
* El 3 piezas es server-authoritative; el cliente solo reproduce VFX/SFX.
* No se acumula con otro set de armadura del mismo `setId`; una pieza cuenta una vez.
* El escudo no se acumula con otro escudo del mismo efecto; se refresca.

#### 3. Drop del cofre final

* **Reset:** el cofre final de Skall se puede reclamar **1 vez por personaje por día** (00:00 UTC). Skall, puertas y enemigos de la torre resetean a diario para permitir la subida.
* **Probabilidad:** 60% pieza del set; 40% loot normal (azul/oro/consumible). Sin morado garantizado.
* **Selección:** random entre las 3 piezas; **duplicados posibles**. No hay smart loot ni garantía de pieza no poseída.
* **Duplicados:** sirven para mejorar los rolls; el jugador puede conservar varias copias y equipar la mejor.
* **Contribution:** solo recibe el cofre quien participó y cumple el umbral de R6.68; sin contribution no hay tirada.
* **BoP:** la pieza se vincula al recogerla; no se puede tradear, vender ni subastar.
* **Cofres de piso 1–4:** resetean a diario (R6.68); su loot normal no cambia por esta HU. El cofre del piso 4 se define en `HU-R6.75`.

#### 4. Implementación de afijos fijos

El sistema actual (`rollAffixes`) elige tipo y valor al azar del pool épico. Para este set se agrega una regla por template:

```lua
setAffixRule = {
    major = { pool = { "ATK", "MATK" }, base = 10, roll = 2 }, -- random de tipo, valor rolado
    minor = { stat = "CRIT", base = 0.05, roll = 0.02 },       -- tipo fijo, valor rolado
    -- el pantalón usa minor = { stat = "MaxMP", base = 10, roll = 3 }
}
```

* Si `template.setAffixRule` existe, `rollAffixes` lo usa en lugar de `RARITY_AFFIX_RULES`.
* `major.pool` selecciona un tipo al azar; `major.base/roll` rola el valor.
* `minor.stat` es fijo; `minor.base/roll` rola el valor.
* Los stats base siguen usando `template.stats` con `{ base, roll }`.
* El ítem guarda los valores rolados en la instancia; no se re-rolean al equipar ni al reiniciar.
* El tooltip muestra el set, las piezas equipadas, los bonos y el rango del roll.

#### 5. UI y feedback

* El cofre muestra el ítem con su nombre, rareza épica, set y si está vinculado (BoP).
* Tooltip: `Trofeo del Cuerno Roto 0/3`, bonos 2/3, stats con valores rolados y rango.
* Aviso de loot con `NotificationService`; sin UI nueva.
* Si el jugador ya tiene las 3 piezas, el cofre puede dar duplicados; el tooltip lo explica.
* PC/móvil; textos cortos y legibles.

#### 6. Anti-abuso y persistencia

* Un claim por personaje/día; idempotente por `characterId + dateKey + chestId`.
* Sin re-roll por rejoin, cambio de servidor o doble clic.
* El servidor decide la tirada y el ítem; el cliente no.
* BoP: la instancia se marca `bound = true`; no tradeable, no vendible, no subastable.
* Si la mochila está llena, el cofre no se pierde: queda pendiente para reclamar ese día.
* El estado del cofre es de servidor; no hay grants offline.
* No se puede farmear el mismo cofre cambiando de servidor dentro del mismo día.

---

### Criterios de Aceptación (Gherkin)

#### Escenario 1: Tirada del cofre final

* **GIVEN** un jugador con contribution que abre el cofre final del día
* **WHEN** el servidor resuelve la tirada
* **THEN** hay 60% de probabilidad de una pieza del Trofeo del Cuerno Roto
* **AND** hay 40% de probabilidad de loot normal
* **AND** no se garantiza morado

#### Escenario 2: Pieza random y duplicados

* **GIVEN** una tirada exitosa del set
* **WHEN** se elige la pieza
* **THEN** sale random entre pecho, pantalón y guantes
* **AND** puede repetirse una pieza ya poseída
* **AND** no hay smart loot

#### Escenario 3: Stats fijos y rolls

* **GIVEN** una pieza del set generada
* **WHEN** se muestran sus stats
* **THEN** los tipos son los de la tabla (base fijos + mayor + menor)
* **AND** solo los valores están dentro de sus rangos de roll
* **AND** el afijo mayor es ATK o MATK, nunca DEF/MaxHP

#### Escenario 4: BoP

* **GIVEN** una pieza del set en la mochila
* **WHEN** el jugador intenta tradearla, venderla o subastarla
* **THEN** el sistema lo bloquea
* **AND** la pieza sigue vinculada al personaje

#### Escenario 5: Bonos de set

* **GIVEN** 2 piezas del set equipadas
* **WHEN** se calculan stats
* **THEN** recibe +8% MaxHP
* **AND** con 3 piezas se activa Eco del Cuerno
* **AND** al desequipar se retira el bono

#### Escenario 6: Reset diario

* **GIVEN** un cofre final ya reclamado hoy
* **WHEN** el jugador vuelve a la torre el mismo día
* **THEN** no puede reclamar otra vez
* **AND** al cambiar el día UTC vuelve a estar disponible

#### Escenario 7: Mochila llena

* **GIVEN** el cofre con una pieza lista y la mochila llena
* **WHEN** el jugador intenta reclamar
* **THEN** no se pierde la tirada
* **AND** el cofre queda pendiente para ese día

#### Escenario 8: Regresión

* **GIVEN** el set activo
* **WHEN** se juegan la torre, el Colmillo, la dungeon, la Senda y la economía
* **THEN** todo sigue funcionando
* **AND** no hay errores rojos ni cambios en otros sets

---

### Comportamiento Visual / UI-UX

* El set debe leerse como un trofeo de Skall: hierro, cuero y cuerno, sin armadura de placas genérica.
* La rareza épica debe verse en el color y el tooltip.
* El aviso de BoP debe ser claro al recogerlo.
* El tooltip del set debe mostrar 0/3, 1/3, 2/3 y 3/3 con los bonos activos.
* Sin UI nueva permanente; usar loot/tooltip existentes.

---

### Alcance

#### Incluye

* 3 piezas épicas universales: pecho, pantalón y guantes.
* Stats base fijos con valores rolados; mayor random ATK/MATK; menor fijo con valor rolado.
* Bonos 2/3 piezas.
* Cofre final diario con 60% de set, 40% loot normal, sin smart loot.
* BoP y anti-abuso.
* Iconos registrados y body skin R15 del set (camisa/pantalón); guantes sin malla propia documentados.
* QA PC/móvil, R15 real y regresión.

#### No incluye

* Variantes por clase de la armadura.
* Garantía de morado, smart loot o pieza no poseída.
* Cambios a los cofres de piso 1–3, títulos/Codex o cadena secundaria; el cofre del piso 4 se define en `HU-R6.75` y el reset diario en `HU-R6.68`.
* Otros sets, economía o combate.
* Nuevos assets 3D obligatorios; se usan modelos/placeholders de la torre.

---

### Definition of Done (DoD)

* [ ] 3 templates épicos universales con `setId = "tower_horn"` y levelReq 12.
* [ ] Stats base fijos con `{base, roll}`; mayor random ATK/MATK; menor fijo con roll.
* [ ] `setAffixRule` implementado; sin `rollAffixes` genérico para estas piezas.
* [ ] Bonos 2/3 piezas funcionando y visibles en tooltip.
* [ ] Cofre final diario con 60% de set, 40% loot normal y duplicados posibles.
* [ ] BoP aplicado; trade/venta/subasta bloqueados.
* [ ] Sin doble claim por rejoin/servidor; mochila llena no pierde la tirada.
* [ ] `iconId` de las 3 piezas y body skin R15 aplicado/restaurado al equipar/desequipar.
* [ ] Guantes sin malla propia documentados; si el PO pide visual propio, queda como arte adicional.
* [ ] QA PC/móvil, R15 real y regresión de torre/economía.
* [ ] El dev prepara el RC desde esta HU antes de programar (DEV_PROMPT).

---

### Decisiones por defecto

| Tema | Default |
|---|---|
| Piezas | Pecho, pantalón, guantes |
| Rareza | Épica |
| Clase | Universal; sin filtro por clase |
| LevelReq | 12 |
| Stats base | Tipos fijos; valores `base ± roll` |
| Afijo mayor | Random ATK/MATK; valor 10 ±2 |
| Afijo menor | Tipo fijo por pieza; valor rolado |
| Bonos | 2 piezas +8% MaxHP; 3 piezas Eco del Cuerno |
| Cofre | Final de Skall, 1/personaje/día |
| Drop | 60% set; 40% loot normal; sin morado garantizado |
| Selección | Random entre 3; duplicados posibles; sin smart loot |
| Binding | BoP |
| Reset | Diario 00:00 UTC para pisos 1–5 (R6.68); cofre del piso 4 en R6.75 |

---

### Estimación (orientativa)

2–3 sesiones del dev: templates/stats, `setAffixRule`, bonos 2/3, cofre diario, BoP, tooltip y QA.

---

### Historial

| Fecha | Cambio |
|---|---|
| 2026-12-01 | Creación de HU-R6.74: set épico universal Trofeo del Cuerno Roto (pecho, pantalón, guantes), stats fijos con rolls, mayor random ATK/MATK, bonos 2/3, cofre final diario 60/40, BoP y sin smart loot. |
