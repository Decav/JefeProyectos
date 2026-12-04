# HU-R6.75: Reliquias de los Nueve — set épico de joyería (collar + anillo ATK/MATK)

**Proyecto:** Vandrheim (Roblox MVP)
**Épica:** Items / Torre del Cuerno Roto / Recompensa diaria
**Prioridad:** Alta — segunda recompensa de la torre y joyería épica tradeable
**Estado:** Lista para RC — iconos IDs registrados
**Tipo:** Set épico de joyería + loot de cofre (dev)
**Fase GDD:** Items / Endgame / Torre
**Depende de:** HU-R6.68 (torre y cofre del piso 4), HU-R6.74 (precedente de set y `setAffixRule`), `InventoryService`, `ItemConfig`, `LootService`, `DataService`, `SET_BONUSES`, `NotificationService`
**Componentes observados:** cofre del piso 4 (Sala de los Trofeos), `ItemConfig`, `InventoryService`, `LootService`, `SET_BONUSES`, tooltips de ítems
**No modifica:** otros sets, combate, economía general, recompensas de los demás pisos (el reset diario de la torre está en `HU-R6.68`), títulos/Codex ni la cadena secundaria.

---

### Narrativa (INVEST)

**Como** jugador que limpia la Sala de los Trofeos,
**quiero** un set épico de joyería hecho de las reliquias que Skall robó,
**para** completar el trofeo de la torre y tener una pieza de joyería valiosa y tradeable.

**Como** equipo,
**quiero** un collar y dos variantes de anillo (ATK/MATK), sin filtro por clase y tradeables,
**para** que el loot sea random como el resto del juego y el mercado absorba las variantes que no usa cada personaje.

---

### Descripción / Contexto

La Torre del Cuerno Roto tiene una **Sala de los Trofeos** en el piso 4. El PO quiere que su cofre entregue un **set épico de joyería** con identidad propia:

- **Collar + anillo** (2 piezas equipadas como máximo).
- **Dos variantes de anillo:** `ATK` (Filo) y `MATK` (Rúnico). Solo se equipa una.
- **Universal:** no hay filtro por clase; el anillo que salga es suerte.
- **Stats fijos en tipo**, con valores rolados.
- **Tradeable:** la joyería se puede tradear, vender y subastar; no es BoP.
- **Cofre diario:** 1 por personaje/día.
- **Loot random:** 60% de probabilidad de una pieza del set; 40% loot normal; sin morado garantizado y sin smart loot.

**Criterio de hecho global:** el cofre del piso 4 puede entregar, con 60% de probabilidad, una de las 3 piezas de Reliquias de los Nueve; las piezas son épicas, universales, con stats fijos en tipo y valores rolados; el set otorga su bono de 2 piezas; no hay filtro por clase, garantía de morado ni smart loot; la joyería es tradeable.

---

### Especificaciones Técnicas / Contratos

#### 1. Piezas y stats

Todas las piezas son **épicas**, levelReq **12**, `setId = "relic_nine"` y **tradeables**.

| Template | Nombre | Stats base (tipo fijo, `base ± roll`) | Afijo mayor | Afijo menor |
|---|---|---|---|---|
| `relic_nine_collar` | Gargantilla de los Nueve | MaxHP 25 ±4 · DEF 4 ±1 · MDEF 3 ±1 | MaxHP 30 ±8 | CRIT 5% ±2% |
| `relic_nine_ring_atk` | Anillo del Filo Nueve | ATK 8 ±2 · MaxHP 15 ±3 | DEF 8 ±2 | CRIT 5% ±2% |
| `relic_nine_ring_matk` | Anillo del Sello Nueve | MATK 8 ±2 · MaxHP 15 ±3 | DEF 8 ±2 | CRIT 5% ±2% |

**Iconos registrados (EST-57):**

| Template | iconId |
|---|---|
| `relic_nine_collar` | `rbxassetid://106736343991425` |
| `relic_nine_ring_atk` | `rbxassetid://125645384466323` |
| `relic_nine_ring_matk` | `rbxassetid://108047019730486` |

Reglas:

* **Stats base:** tipo fijo; solo rola el valor (`base + math.random(-roll, roll)`).
* **Afijo mayor:** tipo fijo (MaxHP en el collar, DEF en los anillos); solo rola el valor.
* **Afijo menor:** CRIT fijo; solo rola el valor.
* El collar tiene **3 base + mayor + menor = 5 stats**.
* Los anillos tienen **2 base + mayor + menor = 4 stats**.
* CRIT en fracción (0.05 = 5%), alineado con R6.22.
* No hay variantes por clase: el Paladín/Cazador usará el anillo de ATK si lo consigue; el Clérigo, el de MATK. El que no sirve se tradea.

#### 2. Bono de set

`SET_BONUSES["relic_nine"]`:

| Piezas | Bono |
|---:|---|
| 2 | **Botín de los Nueve:** +8% de daño y +10% de daño a enemigos below 40% HP. |

* Se activa con **collar + cualquier anillo** de la misma `setId`; no requiere las dos variantes.
* Se recalcula al equipar/desequipar/respawn/cambio de personaje.
* Server-authoritative; el cliente solo muestra el estado.
* No se acumula con el mismo set por duplicados; una pieza cuenta una vez.

#### 3. Drop del cofre del piso 4

* **Reset:** el cofre del piso 4 (Sala de los Trofeos) se puede reclamar **1 vez por personaje por día** (00:00 UTC). La torre resetea a diario de punta a punta (R6.68), así que se puede subir y reclamar todos los días.
* **Probabilidad:** 60% pieza del set; 40% loot normal (azul/oro/consumible). Sin morado garantizado.
* **Selección:** random entre collar, anillo ATK y anillo MATK; **duplicados posibles**. Sin smart loot ni filtro por clase.
* **Duplicados:** sirven para mejorar rolls o para tradear/vender la variante que no se usa.
* **Contribution:** solo recibe el cofre quien participó y cumple el umbral de R6.68.
* **Tradeable:** la pieza no es BoP; se puede tradear, vender y subastar.
* **Cofres de piso 1–3 y 5:** resetean a diario (R6.68); su loot normal no cambia por esta HU.

#### 4. Implementación de afijos fijos

Se reutiliza `setAffixRule` de R6.74:

```lua
-- Collar
setAffixRule = {
    major = { stat = "MaxHP", base = 30, roll = 8 },
    minor = { stat = "CRIT", base = 0.05, roll = 0.02 },
}

-- Anillos ATK/MATK
setAffixRule = {
    major = { stat = "DEF", base = 8, roll = 2 },
    minor = { stat = "CRIT", base = 0.05, roll = 0.02 },
}
```

* Si `template.setAffixRule` existe, `rollAffixes` lo usa en lugar de `RARITY_AFFIX_RULES`.
* Los stats base usan `template.stats` con `{ base, roll }`.
* Los valores rolados se guardan en la instancia; no se re-rolean al equipar ni al reiniciar.
* El tooltip muestra el set, las piezas equipadas, el bono y el rango del roll.

#### 5. UI y feedback

* El cofre muestra el ítem con su nombre, rareza épica, set y estado tradeable.
* Tooltip: `Reliquias de los Nueve 0/2`, bono 2/2, stats con valores rolados y rango.
* Aviso de loot con `NotificationService`; sin UI nueva.
* Si el jugador ya tiene collar y anillo, el cofre puede dar duplicados; el tooltip lo explica.
* PC/móvil; textos cortos y legibles.

#### 6. Anti-abuso y persistencia

* Un claim por personaje/día; idempotente por `characterId + dateKey + chestId`.
* Sin re-roll por rejoin, cambio de servidor o doble clic.
* El servidor decide la tirada y el ítem; el cliente no.
* Tradeable: la instancia no se marca `bound`; se puede tradear/vender/subastar.
* Si la mochila está llena, el cofre no se pierde: queda pendiente para reclamar ese día.
* El estado del cofre es de servidor; no hay grants offline.
* No se puede farmear el mismo cofre cambiando de servidor dentro del mismo día.
* El set bonus se calcula por piezas equipadas; tradear una pieza no duplica el bono.

---

### Criterios de Aceptación (Gherkin)

#### Escenario 1: Tirada del cofre del piso 4

* **GIVEN** un jugador con contribution que abre el cofre del piso 4 del día
* **WHEN** el servidor resuelve la tirada
* **THEN** hay 60% de probabilidad de una pieza de Reliquias de los Nueve
* **AND** hay 40% de probabilidad de loot normal
* **AND** no se garantiza morado

#### Escenario 2: Pieza random y variantes

* **GIVEN** una tirada exitosa del set
* **WHEN** se elige la pieza
* **THEN** sale random entre collar, anillo ATK y anillo MATK
* **AND** no hay filtro por clase
* **AND** puede repetirse una pieza ya poseída

#### Escenario 3: Stats fijos y rolls

* **GIVEN** una pieza del set generada
* **WHEN** se muestran sus stats
* **THEN** los tipos son los de la tabla
* **AND** solo los valores están dentro de sus rangos de roll
* **AND** el mayor y el menor son los fijos definidos, no un pool aleatorio

#### Escenario 4: Bono de 2 piezas

* **GIVEN** el collar y un anillo del set equipados
* **WHEN** se calculan stats
* **THEN** recibe +8% daño y +10% daño a enemigos below 40% HP
* **AND** al desequipar una pieza se retira el bono

#### Escenario 5: Tradeable

* **GIVEN** una pieza de joyería en la mochila
* **WHEN** el jugador la tradea, vende o subasta
* **THEN** la operación se permite
* **AND** la pieza no queda vinculada al personaje

#### Escenario 6: Reset diario

* **GIVEN** un cofre del piso 4 ya reclamado hoy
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

* La joyería debe leerse como reliquias de los nueve reinos: metales oscuros, gemas y grabados, distinta de la joyería Helada.
* La rareza épica debe verse en el color y el tooltip.
* El estado tradeable debe ser claro en el tooltip.
* El tooltip del set debe mostrar 0/2, 1/2 y 2/2 con el bono activo.
* Sin UI nueva permanente; usar loot/tooltip existentes.

---

### Alcance

#### Incluye

* 3 piezas épicas universales: collar, anillo ATK y anillo MATK.
* Stats base fijos con valores rolados; mayor/menor fijos con valores rolados.
* Bono de 2 piezas.
* Cofre del piso 4 diario con 60% de set, 40% loot normal, sin smart loot.
* Tradeable y anti-abuso.
* `iconId` registrados de collar y anillos.
* QA PC/móvil y regresión.

#### No incluye

* Filtro por clase o variantes por clase.
* Garantía de morado, smart loot o pieza no poseída.
* Cambios a los demás cofres, títulos/Codex o cadena secundaria; el reset diario está en `HU-R6.68`.
* Otros sets, economía o combate.
* Nuevos assets 3D obligatorios; se usan iconos de joyería existentes o placeholders.

---

### Definition of Done (DoD)

* [ ] 3 templates épicos universales con `setId = "relic_nine"` y levelReq 12.
* [ ] Stats base fijos con `{base, roll}`; mayor/menor fijos con roll.
* [ ] `setAffixRule` reutilizado; sin `rollAffixes` genérico para estas piezas.
* [ ] Bono 2 piezas funcionando y visible en tooltip.
* [ ] Cofre del piso 4 diario con 60% de set, 40% loot normal y duplicados posibles.
* [ ] Joyería tradeable; trade/venta/subasta permitidos.
* [ ] `iconId` de collar, anillo ATK y anillo MATK aplicados en loot/tooltip.
* [ ] Sin doble claim por rejoin/servidor; mochila llena no pierde la tirada.
* [ ] QA PC/móvil y regresión de torre/economía.
* [ ] El dev prepara el RC desde esta HU antes de programar (DEV_PROMPT).

---

### Decisiones por defecto

| Tema | Default |
|---|---|
| Piezas | Collar + anillo ATK + anillo MATK |
| Rareza | Épica |
| Clase | Universal; sin filtro por clase |
| LevelReq | 12 |
| Stats base | Tipos fijos; valores `base ± roll` |
| Afijo mayor | Fijo: MaxHP en collar, DEF en anillos; valor rolado |
| Afijo menor | Fijo: CRIT; valor rolado |
| Bono | 2 piezas: +8% daño y +10% below 40% HP |
| Cofre | Piso 4, 1/personaje/día |
| Drop | 60% set; 40% loot normal; sin morado garantizado |
| Selección | Random entre collar/ATK/MATK; duplicados posibles; sin smart loot |
| Binding | Tradeable (no BoP) |
| Reset | Diario 00:00 UTC para pisos 1–5 (R6.68) |

---

### Estimación (orientativa)

2 sesiones del dev: templates/stats, `setAffixRule`, bono 2 piezas, cofre diario, tradeable, tooltip y QA.

---

### Historial

| Fecha | Cambio |
|---|---|
| 2026-12-01 | Creación de HU-R6.75: set épico universal Reliquias de los Nueve (collar + anillo ATK/MATK), stats fijos con rolls, bono de 2 piezas, cofre del piso 4 diario 60/40, tradeable y sin smart loot. |
