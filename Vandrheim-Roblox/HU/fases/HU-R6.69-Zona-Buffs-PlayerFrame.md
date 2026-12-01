# HU-R6.69: Zona de buffs del jugador bajo el PlayerFrame

**Proyecto:** Vandrheim (Roblox MVP)
**Épica:** Interfaz / HUD / Legibilidad
**Prioridad:** Media-Alta — visibilidad de estados temporales en combate
**Estado:** Creada — lista para RC
**Tipo:** UI de HUD (dev)
**Fase GDD:** Interfaz / HUD (post-R6.65)
**Depende de:** HU-R6.65 (Fe ardiente y su chip), HU-ITEMS-02 (buffs de consumibles), HU-R6.20 (escalado UI), HU-R6.11 (orden UI), HU-R6.26 (party frame), `UITheme`, `GlobalUIConfig`, `UILayoutDefaults`, sistema de buffs existente (`BuffSystem`/`BuffService` o equivalente)
**Componentes observados:** `HUD.PlayerFrame`, `HUD` (orden y `UIScale`), skillbar, barra de consumibles, `PartyFrame`, `NotificationFrame`, `DeathPanel`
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

Hoy los estados temporales se muestran de forma dispersa: el chip de **Fe ardiente** de R6.65 vive junto al `PlayerFrame`, y los buffs de las pociones de ITEMS-02 (+10% ATK/DEF/MaxHP por 60 s) no tienen una zona dedicada. El PO pide una **zona de buffs del jugador debajo del player frame**.

Esta HU es exclusivamente de **presentación**: no cambia la duración, el valor ni las reglas de ningún buff. Su objetivo es que el jugador vea, de un vistazo, todos los estados temporales activos con icono, tiempo y stacks, y que el HUD deje de acumular chips aislados.

**Criterio de hecho global:** existe una barra de buffs debajo del `PlayerFrame` que muestra todos los buffs y debuffs temporales activos con icono, tiempo restante y stacks; se actualiza sin parpadeos, se oculta cuando está vacía, no tapa la skillbar ni el party frame, funciona en PC y móvil, y el chip de Fe ardiente de R6.65 queda integrado en ella sin duplicarse.

---

### Especificaciones Técnicas / Contratos

#### 1. Contrato de datos (servidor → cliente)

El servidor expone la lista de estados activos del personaje. El cliente solo renderiza; no crea, extiende ni modifica buffs.

```lua
ActiveBuff = {
    id = "potion_buff_atk",          -- identificador estable
    name = "Poción de furia",
    icon = "rbxassetid://...",       -- icono existente del ítem, skill o stat
    kind = "buff",                   -- "buff" | "debuff"
    stacks = 1,                      -- default 1; se muestra como xN si es > 1
    expiresAt = 1234.5,              -- reloj del servidor
    duration = 60,                   -- duración total, para el anillo
    source = "Consumible",           -- "Consumible", "Fe ardiente", "Evento", etc.
}
```

* Al entrar, reaparecer o cambiar de personaje, el servidor envía la **lista completa**.
* Al aplicar, refrescar o vencer un buff, envía el **delta** correspondiente.
* El cliente calcula el tiempo restante con el offset de reloj del servidor; nunca decide la duración.
* Si el sistema de buffs actual no expone una lista, se agrega una API de solo lectura (`getActiveBuffs`) sin cambiar la lógica de gameplay.
* Los buffs temporales no se persisten entre sesiones salvo que el sistema actual ya lo haga; esta HU no agrega persistencia.

#### 2. Layout y anclaje

* `BuffBar` es un frame hijo de `HUD`, anclado al **borde inferior izquierdo del `PlayerFrame`**.
* `AnchorPoint = (0, 0)`; `Position` relativa al bottom del `PlayerFrame` con una separación equivalente a **4 px a 1080p**, expresada en `Scale` (sin `Offset` rígido).
* Ancho igual al del `PlayerFrame`; alto automático (`AutomaticSize`) según los iconos.
* `UIListLayout` horizontal con padding uniforme; los iconos se alinean a la izquierda.
* Icono cuadrado: lado equivalente al **3.2% del ancho del `PlayerFrame`**, con `UISizeConstraint` de **24–40 px** y `UIAspectRatioConstraint` 1:1.
* Máximo **8 iconos visibles en PC** y **6 en móvil**; el resto se resume en un chip `+N` con tooltip de los buffs ocultos.
* Si no hay buffs, `BuffBar.Visible = false` y **no reserva espacio** (sin hueco fantasma).
* `ZIndex` por encima del fondo del HUD y por debajo de tooltips, modales y `DeathPanel`; hereda con `applyZIndexTree` cuando corresponda.
* El `BuffBar` se mueve y escala como parte del `PlayerFrame`: respeta el orden de R6.11 y el `UIScale` de R6.20. No es un elemento arrastrable independiente.

#### 3. Estados visuales del icono

* **Buff:** borde cálido dorado/verde; **debuff:** borde rojo. No depender solo del color: el tooltip y el signo del tiempo deben distinguirlos.
* **Tiempo:** anillo radial de progreso o contador numérico; se vuelve rojo cuando quedan **menos de 5 s**.
* **Stacks:** badge `xN` en la esquina inferior derecha, solo si `stacks > 1`.
* **Tooltip / long-press:** nombre, efecto resumido, fuente y tiempo restante. En móvil, long-press; en PC, hover.
* **Icono faltante:** usar un fallback por stat (`Icon_Stat_ATK`, `Icon_Stat_DEF`, `Icon_Stat_MaxHP`, etc.) o el icono del ítem/skill de origen; nunca un cuadro vacío.
* **Refresco:** reinicia el anillo y el contador sin parpadeo ni icono duplicado.
* **Expiración:** desvanecimiento breve y salida del layout sin dejar hueco.

#### 4. Orden y comportamiento

* Primero **debuffs**, luego **buffs**.
* Dentro de cada grupo, orden por **vencimiento ascendente** (el que expira antes, primero); desempate estable por `id`.
* El chip `+N` muestra el conteo de los que no caben; su tooltip lista los ocultos.
* Al morir, reaparecer, cambiar de personaje, salir de la dungeon o teletransportarse, el servidor limpia los estados según las reglas actuales y la barra se oculta sin errores.
* Al rejoin, se reconstruye solo lo que el sistema de buffs conserve; no se inventan buffs perdidos.
* **Fe ardiente (R6.65):** se elimina el chip independiente y se renderiza en esta barra con sus cargas `1/3`–`3/3`, su contador de 15 s y su tooltip de conversión de MATK. No debe aparecer dos veces.
* Los buffs de consumibles usan su icono de ítem existente (`Icon_Item_potion_buff_atk/def/hp`).

#### 5. Rendimiento y UI

* Un único actualizador a **4 Hz** para los contadores; prohibido `RenderStepped` por icono.
* Pool de iconos reutilizables; sin crear/destruir frames por cada aplicación.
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

#### Escenario 9: Regresión

* **GIVEN** la barra implementada
* **WHEN** se juega combate, dungeon, Senda, vendors y party
* **THEN** los buffs siguen funcionando igual y no hay errores rojos
* **AND** no se altera ningún valor de gameplay

---

### Comportamiento Visual / UI-UX

* La barra debe leerse como una extensión natural del `PlayerFrame`, no como un panel nuevo.
* Los iconos deben ser reconocibles a 24 px; el tiempo, legible sin tapar el icono.
* El chip `+N` debe explicar qué buffs quedaron ocultos.
* El estado vacío no debe dejar un rectángulo ni un espacio muerto.
* En móvil, priorizar los buffs con menos tiempo restante y los debuffs.
* Sin animaciones llamativas: un pulso breve al aplicar/renovar es suficiente.

---

### Alcance

#### Incluye

* `BuffBar` debajo del `PlayerFrame` con iconos, tiempo, stacks y tooltips.
* Contrato de lectura de buffs activos y actualización por deltas.
* Integración de Fe ardiente (R6.65) y de los buffs de consumibles (ITEMS-02).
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
* [ ] Iconos con tiempo, stacks, tooltip y distinción buff/debuff.
* [ ] Máximo 8 PC / 6 móvil con chip `+N`.
* [ ] Fe ardiente integrada sin duplicar el chip de R6.65.
* [ ] Buffs de consumibles visibles y refrescables sin stack.
* [ ] Limpieza correcta en muerte, respawn, cambio de PJ y teleport.
* [ ] Rejoin reconstruye solo lo persistido; sin iconos fantasma.
* [ ] Sin solapes en 1920×1080, 1366×768 y móvil horizontal.
* [ ] Respeta R6.11 (orden) y R6.20 (escala).
* [ ] Actualización a 4 Hz, sin `RenderStepped` por icono.
* [ ] QA PC/móvil y regresión de combate/dungeon/Senda/party.
* [ ] El dev prepara el RC desde esta HU antes de programar (DEV_PROMPT).

---

### Decisiones por defecto

| Tema | Default |
|---|---|
| Ubicación | Debajo del `PlayerFrame`, alineada a la izquierda |
| Máximo visible | 8 PC / 6 móvil; resto en `+N` |
| Tamaño de icono | 3.2% del ancho del `PlayerFrame`; 24–40 px |
| Orden | Debuffs primero; luego por vencimiento ascendente |
| Tiempo | Anillo radial o numérico; rojo con <5 s |
| Stacks | Badge `xN` solo si >1 |
| Fe ardiente | Integrada en la barra; sin chip duplicado |
| Buffs de consumibles | Icono del ítem; refresco sin stack |
| Persistencia | La del sistema actual; no se agrega |
| Actualización | 4 Hz |
| Mobile | Long-press para tooltip; 6 iconos máximo |
| ZIndex | Sobre el fondo del HUD; debajo de tooltips/modales |

---

### Estimación (orientativa)

1–2 sesiones del dev: contrato de lectura, barra/layout, iconos/tiempos, integración de Fe ardiente, overflow, QA PC/móvil y documentación.

---

### Historial

| Fecha | Cambio |
|---|---|
| 2026-11-30 | Creación de HU-R6.69 por pedido del PO: zona de buffs del jugador debajo del player frame, con iconos, tiempo, stacks, tooltips, overflow y migración del chip de Fe ardiente. |
