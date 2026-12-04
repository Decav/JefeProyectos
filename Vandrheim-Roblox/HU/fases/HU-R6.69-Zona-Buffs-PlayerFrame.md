# HU-R6.69: Zona de buffs del jugador bajo el PlayerFrame

**Proyecto:** Vandrheim (Roblox MVP)
**Épica:** Interfaz / HUD / Legibilidad
**Prioridad:** Media-Alta — visibilidad de estados temporales en combate
**Estado:** Ajustada (2026-12-02) — lista para RC
**Tipo:** UI de HUD (dev)
**Fase GDD:** Interfaz / HUD (post-R6.65)
**Depende de:** HU-R6.65 (Fe ardiente y su chip), HU-ITEMS-02 (buffs de consumibles), HU-ITEMS-08 (Toque de la Helada), HU-R3 (escudos), HU-R6.20 (escalado UI), HU-R6.11 (orden UI), HU-R6.26 (party frame), R6.72 (mejoras de la Senda), `UITheme`, `GlobalUIConfig`, `UILayoutDefaults`, `InventoryService`, `PaladinFervorService`, `FrostTouchService`, `SkillService`
**Componentes observados:** `HUD.PlayerFrame`, `HUD` (orden y `UIScale`), `HUD.PaladinFervorChip`, `PlayerFrame.FrostTouchIndicator`, `PlayerFrame.FrostTouchZoneGuide`, skillbar, barra de consumibles, `PartyFrame`, `NotificationFrame`, `DeathPanel`
**No modifica:** duración, potencia ni reglas de los buffs; stats; combate; economía; party frame; target frame; orden de la barra de skills.

---

### Narrativa (INVEST)

**Como** jugador,
**quiero** ver mis buffs y debuffs activos debajo del player frame, con su tiempo restante y sus cargas,
**para** saber qué tengo activo, cuándo se vence y cuándo conviene renovarlo sin abrir paneles.

**Como** equipo,
**quiero** una barra de buffs única y consistente que absorba los chips sueltos,
**para** reducir duplicación y mejorar la legibilidad en PC y móvil sin tocar la lógica de combate.

---

### Descripción / Contexto

Hoy los estados temporales se muestran de forma dispersa: el chip de **Fe ardiente** de R6.65 vive junto al `PlayerFrame`, el **Toque de la Helada** de ITEMS-08 tiene su propio indicador dentro del `PlayerFrame`, y los buffs de las pociones de ITEMS-02 (+10% ATK/DEF/MaxHP por 60 s) no tienen una zona dedicada. El **escudo** (`Shield`/`ShieldMax`/`ShieldExpiresAt`) tampoco se visualiza como estado, y las **mejoras de la Senda** (`runStatBuffs`) no tienen representación alguna. El PO pide una **zona de buffs del jugador debajo del player frame** que absorba todos esos casos.

Esta HU es exclusivamente de **presentación**: no cambia la duración, el valor ni las reglas de ningún buff. Su objetivo es que el jugador vea, de un vistazo, todos los estados activos con su forma correcta de tiempo o cargas, y que el HUD deje de acumular chips aislados.

**Criterio de hecho global:** existe una barra de buffs debajo del `PlayerFrame` que muestra todos los estados activos con icono, tiempo, cargas o valor según corresponda; incluye buffs de consumibles, escudo, Fe ardiente, Toque de la Helada y mejoras de la Senda; se actualiza sin parpadeos, se oculta cuando está vacía, no tapa la skillbar ni el party frame, funciona en PC y móvil, y los chips de Fe ardiente y Toque de la Helada quedan integrados sin duplicarse.

---

### Especificaciones Técnicas / Contratos

#### 1. Contrato de datos (servidor → cliente)

El servidor expone la lista de estados activos del personaje. El cliente solo renderiza; no crea, extiende ni modifica buffs.

```lua
ActiveBuff = {
    id = "potion_buff_atk",          -- identificador estable
    name = "Poción de furia",
    icon = "rbxassetid://...",       -- icono del ítem, skill o stat
    kind = "buff",                   -- "buff" | "debuff"
    source = "Consumible",           -- "Consumible" | "Fe ardiente" | "Toque de la Helada" | "Escudo" | "Senda" | "Evento"
    display = "timer",               -- "timer" | "charges" | "static"
    stacks = 1,                      -- default 1; se muestra como xN si es > 1
    charges = nil,                   -- opcional: cargas actuales
    maxCharges = nil,                -- opcional: cargas máximas
    expiresAt = 1234.5,              -- workspace:GetServerTimeNow(); nil en "charges" y "static"
    duration = 60,                   -- solo "timer": duración total, para el anillo
    value = nil,                     -- solo "timer" con magnitud (escudo): valor actual
    maxValue = nil,                  -- solo "timer" con magnitud (escudo): tope
}
```

* **Reloj único:** `expiresAt` usa exclusivamente `workspace:GetServerTimeNow()`. Prohibido `os.clock()` en el contrato: hoy los consumibles y el escudo lo usan del lado servidor y el RC debe normalizarlos antes de exponerlos al cliente.
* **`display`:** `"timer"` muestra anillo y contador; `"charges"` muestra badge `N/M` sin anillo; `"static"` no muestra tiempo ni anillo (estados que duran toda la run).
* **Cambio de `display` sin recrear icono:** un mismo `id` puede pasar de `"charges"` a `"timer"` y volver (Toque de la Helada). El pool reutiliza la misma instancia y conserva su posición.
* **`charges` con `timer`:** Fe ardiente muestra su contador de 15 s y además su badge de cargas `1/3`–`3/3`. El Toque de la Helada no muestra badge mientras está activo.
* Al entrar, reaparecer o cambiar de personaje, el servidor envía la **lista completa**.
* Al aplicar, refrescar, vencer o consumir cargas, envía el **delta** correspondiente.
* El cliente calcula el tiempo restante con `workspace:GetServerTimeNow()`; nunca decide la duración.
* Fuentes que se normalizan en una sola API de lectura: `InventoryService` (buffs de consumibles y `runStatBuffs` de la Senda), `PaladinFervorService` (Fe ardiente), `FrostTouchService` (Toque de la Helada) y `SkillService` (escudo).
* Si el sistema actual no expone una lista, se agrega una API de solo lectura (`getActiveBuffs`) sin cambiar la lógica de gameplay.
* Los estados no se persisten entre sesiones salvo que el sistema actual ya lo haga; esta HU no agrega persistencia.

#### 2. Layout y anclaje

* `BuffBar` es un frame **hijo de `PlayerFrame`**, anclado al **borde inferior izquierdo**. Ser hijo del `PlayerFrame` es obligatorio: es la única forma de heredar `UILayoutUserScale` (R6.20) y el arrastre de R6.11 sin quedar desanclado.
* `AnchorPoint = (0, 0)`; `Position = UDim2.new(0, 0, 1, 4)`. El `PlayerFrame` mide **374×135 en Offset**, así que la separación de **4 px** es correcta y el ancho no se expresa como porcentaje de pantalla.
* Ancho `1, 0` (igual al del `PlayerFrame`); alto automático (`AutomaticSize`) según los iconos.
* `UIListLayout` horizontal con padding de 4 px; los iconos se alinean a la izquierda.
* Icono cuadrado de **32 px**, con `UISizeConstraint` de **24–36 px** y `UIAspectRatioConstraint` 1:1. Con `UIScale` 0.8 el ancho útil es 299 px: 8 iconos de 32 px más padding entran (284 px); 40 px no entran.
* Máximo **8 iconos visibles en PC** y **6 en móvil**; el resto se resume en un chip `+N` con tooltip de los estados ocultos.
* El chip `+N` **nunca oculta** debuffs ni estados con menos de 5 s. Si hay overflow, se ocultan primero los `static` y después los `charges`.
* Si no hay estados, `BuffBar.Visible = false` y **no reserva espacio**. Con Toque de la Helada equipado la barra estará visible casi siempre: es el comportamiento esperado, no un fallo.
* `ZIndex` por encima del fondo del HUD y por debajo de tooltips, modales y `DeathPanel`; hereda con `applyZIndexTree` cuando corresponda.
* El `BuffBar` se mueve y escala como parte del `PlayerFrame`. No es un elemento arrastrable independiente.

#### 3. Estados visuales del icono

* **Buff:** borde cálido dorado/verde; **debuff:** borde rojo. No depender solo del color: el tooltip y la forma del tiempo deben distinguirlos.
* **`timer`:** anillo radial de progreso más contador; se vuelve rojo cuando quedan **menos de 5 s**.
* **`charges`:** badge `N/M` sin anillo ni contador.
* **`static`:** marca discreta de estado activo, sin anillo ni contador (mejoras de la Senda).
* **Escudo:** `timer` con anillo y, además, `valor/máximo` (por ejemplo `120/300`) legible sin tapar el icono.
* **Fe ardiente:** `timer` de 15 s con badge de cargas `1/3`–`3/3`.
* **Toque de la Helada:** en reposo `charges` (`0/4`–`3/4`); la cuarta carga consume todas y activa el estado: el mismo icono pasa a `timer` de 8 s sin badge y, al terminar, vuelve a `charges` en `0/4`. Mientras está activo no acumula cargas. La transición no recrea el icono, no reinicia el layout y no cambia su posición.
* **Stacks:** badge `xN` en la esquina inferior derecha, solo si `stacks > 1`. No se usa para cargas.
* **Tooltip / long-press:** nombre, efecto resumido, fuente y tiempo restante o cargas. En móvil, long-press; en PC, hover.
* **Icono faltante:** usar un fallback por stat (`Icon_Stat_ATK`, `Icon_Stat_DEF`, `Icon_Stat_MaxHP`, etc.) o el icono del ítem/skill de origen; nunca un cuadro vacío.
* **Refresco:** reinicia el anillo y el contador sin parpadeo ni icono duplicado.
* **Expiración:** desvanecimiento breve y salida del layout sin dejar hueco.

#### 4. Orden y comportamiento

* Primero **debuffs**, luego **buffs**.
* Dentro de cada grupo: `timer` por **vencimiento ascendente**, después `charges` y al final `static`; desempate estable por `id`.
* Los `static` no compiten por los primeros puestos: con overflow son los primeros en ocultarse.
* El chip `+N` muestra el conteo de los que no caben; su tooltip lista los ocultos.
* Al morir, reaparecer, cambiar de personaje, salir de la dungeon o teletransportarse, el servidor limpia los estados según las reglas actuales y la barra se oculta sin errores.
* Al rejoin, se reconstruye solo lo que el sistema de buffs conserve; no se inventan buffs perdidos.
* **Fe ardiente (R6.65):** se elimina el chip independiente y se renderiza en esta barra con sus cargas `1/3`–`3/3`, su contador de 15 s (que el servidor renueva con cada Golpe sagrado) y su tooltip de conversión de MATK. No debe aparecer dos veces.
* **Toque de la Helada (ITEMS-08):** se retiran `PlayerFrame.FrostTouchIndicator` y su zona `FrostTouchZoneGuide`; el estado vive en esta barra. Si el cliente de layout usa esa zona como handle de arrastre, el RC debe ajustar ese registro antes de eliminarla.
* **Mejoras de la Senda (R6.72):** cada mejora activa de `runStatBuffs` se muestra como `static`, con el icono de su stat y sin contador. Desaparecen al terminar la run; no se persisten.
* Los buffs de consumibles usan su icono de ítem existente (`Icon_Item_potion_buff_atk/def/hp`).

#### 5. Rendimiento y UI

* Un único actualizador a **4 Hz** para los contadores `timer`; prohibido `RenderStepped` por icono.
* `charges` y `static` se actualizan solo por delta del servidor, no por tick.
* Pool de iconos reutilizables; sin crear/destruir frames por cada aplicación ni por cada cambio de `display`.
* Sin re-layout por frame; el texto se actualiza solo cuando cambia el segundo visible.
* `UITheme.Colors`/`UITheme.Fonts`, `UITextSizeConstraint` para el contador y tooltips.
* PC y móvil; el `BuffBar` no tapa skillbar, consumibles, `PartyFrame`, `TargetFrame` ni telegraphs.
* Resoluciones objetivo: **1920×1080**, **1366×768** y móvil horizontal **1280×720 / 896×414**; sin solapes ni desbordes.
* Accesibilidad: icono + texto + tiempo; contraste suficiente; no usar solo color para buff/debuff.

---

### Criterios de Aceptación (Gherkin)

#### Escenario 1: Buff de consumible

* **GIVEN** un jugador sin buffs activos
* **WHEN** usa una poción de furia (+10% ATK, 60 s)
* **THEN** aparece un icono debajo del `PlayerFrame` con el icono de la poción y 60 s
* **AND** el buff se refleja en las stats sin cambios de lógica

#### Escenario 2: Refresco sin stack

* **GIVEN** la poción de furia activa con 40 s restantes
* **WHEN** el jugador vuelve a usarla
* **THEN** el contador vuelve a 60 s
* **AND** no aparece un segundo icono ni se suman stacks

#### Escenario 3: Varios buffs y overflow

* **GIVEN** más buffs activos que el máximo visible
* **WHEN** se renderiza la barra
* **THEN** se muestran los 8 (PC) o 6 (móvil) primeros según el orden definido
* **AND** aparece un chip `+N` con el resto en su tooltip

#### Escenario 4: Fe ardiente integrada

* **GIVEN** un Paladín con Fe ardiente activa
* **WHEN** se muestra la barra
* **THEN** el estado aparece una sola vez, con `3/3` y 15 s
* **AND** el chip independiente de R6.65 ya no existe
* **AND** el tooltip conserva la conversión de MATK y la regla de renovación

#### Escenario 5: Muerte y limpieza

* **GIVEN** buffs activos
* **WHEN** el jugador muere, reaparece o cambia de personaje
* **THEN** la barra se limpia y se oculta si queda vacía
* **AND** no quedan iconos huérfanos ni errores en consola

#### Escenario 6: Rejoin

* **GIVEN** un jugador que se reconecta
* **WHEN** vuelve al juego
* **THEN** la barra muestra solo los buffs que el sistema conserve
* **AND** los tiempos restantes son coherentes con el servidor

#### Escenario 7: Móvil y solapes

* **GIVEN** la barra con el máximo de iconos en móvil
* **WHEN** se juega en horizontal
* **THEN** no tapa skillbar, consumibles, party frame ni target frame
* **AND** los iconos son legibles y tocables (long-press para tooltip)

#### Escenario 8: Orden y escala de UI

* **GIVEN** el jugador reordena el HUD (R6.11) o cambia la escala (R6.20)
* **WHEN** mueve o escala el `PlayerFrame`
* **THEN** la barra se mueve y escala con él
* **AND** no queda desanclada ni superpuesta

#### Escenario 9: Escudo con duración y valor

* **GIVEN** un jugador sin escudo activo
* **WHEN** recibe un escudo de 300 puntos con 8 s
* **THEN** aparece un icono `timer` con anillo, `300/300` y 8 s
* **AND** al absorber daño el valor baja sin reiniciar el contador
* **AND** al vencer desaparece sin dejar hueco

#### Escenario 10: Toque de la Helada en dos fases

* **GIVEN** un jugador con joyería Helada y 3/4 cargas
* **WHEN** el estado no está activo
* **THEN** el icono muestra `3/4` sin anillo ni contador
* **WHEN** acumula la cuarta carga
* **THEN** las cargas vuelven a 0 y el mismo icono pasa a `timer` de 8 s sin badge
* **AND** mientras está activo no acumula cargas
* **AND** al terminar vuelve a `charges` en `0/4`
* **AND** el icono no se recrea, no se duplica ni cambia de posición

#### Escenario 11: Mejoras de la Senda

* **GIVEN** una run de la Senda con tres mejoras activas
* **WHEN** se muestra la barra
* **THEN** cada mejora aparece como `static`, con el icono de su stat y sin anillo ni contador
* **AND** se mantienen mientras dure la run según las reglas actuales
* **AND** desaparecen al salir de la Senda

#### Escenario 12: Regresión

* **GIVEN** la barra implementada
* **WHEN** se juega combate, dungeon, Senda, vendors y party
* **THEN** los buffs siguen funcionando igual y no hay errores rojos
* **AND** no se altera ningún valor de gameplay

---

### Comportamiento Visual / UI-UX

* La barra debe leerse como una extensión natural del `PlayerFrame`, no como un panel nuevo.
* Los iconos deben ser reconocibles a 32 px (mínimo 24 px); el tiempo y el valor, legibles sin tapar el icono.
* El chip `+N` debe explicar qué buffs quedaron ocultos.
* El estado vacío no debe dejar un rectángulo ni un espacio muerto.
* En móvil, priorizar los buffs con menos tiempo restante y los debuffs.
* Sin animaciones llamativas: un pulso breve al aplicar/renovar es suficiente.

---

### Alcance

#### Incluye

* `BuffBar` debajo del `PlayerFrame` con iconos, tiempo, cargas, valores y tooltips.
* Contrato de lectura de estados activos y actualización por deltas.
* Integración de Fe ardiente (R6.65), Toque de la Helada (ITEMS-08), escudo (SkillService) y mejoras de la Senda (R6.72).
* Integración de los buffs de consumibles (ITEMS-02).
* Modos `timer`, `charges` y `static`, incluida la transición de Toque de la Helada sin recrear el icono.
* Overflow `+N`, estados vacío/muerte/rejoin y reglas de orden.
* Layout Scale, `UIAspectRatioConstraint`, `UISizeConstraint`, `UIScale`, `ZIndex`.
* QA PC/móvil, reordenamiento y escalado.

#### No incluye

* Cambiar duración, potencia, stacking o reglas de buffs.
* Buffs nuevos, pociones nuevas, set bonuses permanentes ni pasivas.
* Rediseñar el `PlayerFrame`, la skillbar o el `PartyFrame`.
* Persistencia nueva de buffs temporales.
* Un sistema de debuffs de enemigos sobre el jugador más allá de lo que ya exista.

---

### Definition of Done (DoD)

* [ ] `BuffBar` visible debajo del `PlayerFrame`, oculta cuando está vacía.
* [ ] Iconos con tiempo, cargas, valores, tooltip y distinción buff/debuff.
* [ ] Modos `timer`, `charges` y `static` funcionando, con transición de Toque de la Helada sin recrear icono.
* [ ] Escudo visible con anillo, valor `actual/máximo` y expiración.
* [ ] Fe ardiente integrada sin duplicar el chip de R6.65.
* [ ] Toque de la Helada integrado sin duplicar `FrostTouchIndicator` ni `FrostTouchZoneGuide`.
* [ ] Mejoras de la Senda visibles como `static` durante la run.
* [ ] `expiresAt` normalizado a `workspace:GetServerTimeNow()` en todas las fuentes.
* [ ] Máximo 8 PC / 6 móvil con chip `+N` que nunca oculta debuffs ni estados con menos de 5 s.
* [ ] Buffs de consumibles visibles y refrescables sin stack.
* [ ] Limpieza correcta en muerte, respawn, cambio de PJ y teleport.
* [ ] Rejoin reconstruye solo lo persistido; sin iconos fantasma.
* [ ] Sin solapes en 1920×1080, 1366×768 y móvil horizontal.
* [ ] Respeta R6.11 (orden) y R6.20 (escala).
* [ ] Actualización a 4 Hz solo para `timer`, sin `RenderStepped` por icono.
* [ ] QA PC/móvil y regresión de combate/dungeon/Senda/party.
* [ ] El dev prepara el RC desde esta HU antes de programar (DEV_PROMPT).

---

### Decisiones por defecto

| Tema | Default |
|---|---|
| Ubicación | Debajo del `PlayerFrame`, alineada a la izquierda; hija del `PlayerFrame` |
| Máximo visible | 8 PC / 6 móvil; resto en `+N`, que nunca oculta debuffs ni <5 s |
| Tamaño de icono | 32 px fijos; `UISizeConstraint` 24–36 px |
| Orden | Debuffs primero; dentro de cada grupo `timer` por vencimiento, luego `charges`, luego `static` |
| Tiempo | Anillo radial más contador; rojo con <5 s |
| Cargas | Badge `N/M`; no se muestra como `xN` |
| Escudo | `timer` con anillo, valor `actual/máximo` y expiración |
| Fe ardiente | Integrada; `timer` 15 s más badge `1/3`–`3/3`; sin chip duplicado |
| Toque de la Helada | Integrado; `charges` en reposo (`0/4`–`3/4`), la cuarta carga activa `timer` 8 s y vuelve a `0/4`; sin indicador duplicado |
| Mejoras de la Senda | `static`, sin anillo ni contador; viven lo que dure la run |
| Buffs de consumibles | Icono del ítem; refresco sin stack |
| Persistencia | La del sistema actual; no se agrega |
| Actualización | 4 Hz solo para `timer`; `charges`/`static` por delta |
| Mobile | Long-press para tooltip; 6 iconos máximo |
| ZIndex | Sobre el fondo del HUD; debajo de tooltips/modales |

---

### Estimación (orientativa)

2–3 sesiones del dev: API de lectura normalizada (consumibles, escudo, Fe ardiente, Toque de la Helada, Senda), barra/layout, iconos y modos de tiempo, migración de los dos chips, overflow, QA PC/móvil y documentación.

---

### Historial

| Fecha | Cambio |
|---|---|
| 2026-11-30 | Creación de HU-R6.69 por pedido del PO: zona de buffs del jugador debajo del player frame, con iconos, tiempo, stacks, tooltips, overflow y migración del chip de Fe ardiente. |
| 2026-12-02 | Ajuste por decisión del PO: se agregan escudo, Toque de la Helada y mejoras de la Senda. El contrato pasa a tres modos (`timer`, `charges`, `static`) con transición de cargas a cuenta atrás en el Toque de la Helada. Se corrige el anclaje (hijo de `PlayerFrame`), el tamaño de icono (32 px, 24–36) y el reloj (`workspace:GetServerTimeNow()` en lugar de `os.clock()`). |
