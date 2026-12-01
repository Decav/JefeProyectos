# HU-R6.66: Pantalla de carga global con fondos, barra, tips y omitir (dev)

**Proyecto:** Vandrheim (Roblox MVP)
**Épica:** UI / Onboarding / Polish
**Prioridad:** Media-Alta — primera impresión y transiciones entre places
**Estado:** Implementada (reporte PO 2026-11-27; QA/verificación pendiente)
**Tipo:** Pantalla de carga y transiciones (dev, client-side)
**Fase GDD:** UI / Mundo / Publicación
**Depende de:** HU-ESTETICA-55 (`HU/estetica/HU-ESTETICA-55-Pantallas-Carga.md`; 6 fondos), `DungeonConfig`/`PrologueConfig` (place IDs y teleport data), `UITheme`, `NotificationService`, `PrologueClient` (retirar su panel de carga local), `ReplicatedFirst`, `TeleportService`, `ContentProvider`
**No modifica:** gameplay, combate, economía, teleport data, place IDs, stats, loot, IA ni reglas de negocio.

> **Vigente 2026-12-01:** el tip `tip_world_04` debe apuntar al Tabernero de Valgard según `HU-R6.73`; esta HU conserva el copy original.

---

### Narrativa (INVEST)

**Como** jugador,
**quiero** una pantalla de carga clara y temática mientras entro al mundo, al prólogo, a la Senda o a la Helada,
**para** saber que el juego está cargando, aprender algo útil y no mirar una pantalla negra.

**Como** equipo,
**quiero** una pantalla única, data-driven y reutilizable para todos los destinos,
**para** mantener consistencia visual sin duplicar UI por cada teleport.

---

### Descripción / Contexto

Hoy no existe una pantalla de carga global. El prólogo tiene un panel local y un `TeleportGui` mínimo, pero los viajes al Hub, a la Helada, a la Senda y los regresos no comparten una presentación común. La primera impresión y las transiciones entre places quedan en manos del cargador de Roblox.

Esta HU crea una **pantalla de carga global** con:

* una imagen de fondo temática según el destino,
* el logotipo de Vandrheim arriba al centro,
* una barra de carga,
* un consejo aleatorio útil (juego, lore o cosas por hacer),
* un botón **Omitir** abajo a la derecha, habilitado solo cuando es seguro ocultar la pantalla.

Los fondos los produce el diseñador en HU-ESTETICA-55: 3 para el mundo y 1 para cada zona instanciada (prólogo, Senda y Helada).

**Criterio de hecho global:** al entrar o volver a cualquier place, el jugador ve una pantalla de carga con el fondo correcto, logo, barra y tip; la barra no llega al 100% antes de que el destino esté listo; Omitir oculta la pantalla solo cuando el personaje ya puede jugar; no hay pantallas duplicadas con el prólogo ni bloqueos por fallos de teleport.

---

### Contextos de carga

| Contexto | Place / condición | Fondo | Tip pool |
|---|---|---|---|
| `world` | Hub (`DungeonConfig.hubPlaceId`), join inicial o regreso | Aleatorio entre los 3 fondos de mundo | Mundo, inventario, lore, cosas por hacer |
| `prologue` | `DungeonConfig.prologuePlaceId` | `Loading_Prologue_Caida` | Movimiento, combate básico, lore del prólogo |
| `senda` | Place de dungeon con `TeleportData.mode == "endless"` o `flow == "senda"` | `Loading_Senda_Jotunn` | Senda, oleadas, cash-out, orbes |
| `helada` | Place de dungeon en modo campaña (`campaign`) | `Loading_Helada_Dungeon` | Dungeon, pisos, jefe, cofre |
| `fallback` | Place desconocido o teleport sin datos | `Loading_World_01_Valgard` | Mundo general |

**Reglas:**

* El contexto se decide en el cliente con `game.PlaceId` y `Player:GetJoinData().TeleportData`; no requiere un remote nuevo.
* Si Senda y Helada comparten place, `TeleportData.mode`/`flow` desambigua; sin dato, usar `helada`.
* En `world`, rotar entre los 3 fondos sin repetir el mismo dos veces seguidas en la misma sesión.
* El fondo de `fallback` debe existir siempre para no dejar la pantalla vacía.

---

### Layout y UX

#### Composición

* **Fondo:** `ImageLabel` a pantalla completa, `ScaleType = Crop`, sin transparencia; cubre todo el viewport.
* **Velo:** degradado oscuro arriba y abajo para legibilidad del logo, tip y barra; el centro queda relativamente limpio.
* **Logo:** arriba al centro, usando el logotipo existente de Vandrheim; ancho ~32% en PC y ~55% en móvil, `ScaleType = Fit`, sin deformar.
* **Título de contexto:** opcional debajo del logo, texto corto: “Valgard”, “El Prólogo”, “La Senda del Jotunn”, “La Helada”. No duplicar el nombre del juego.
* **Tip:** bloque inferior-centro, sobre la barra:
  * kicker pequeño en mayúsculas: `CONSEJO`, `SABÍAS QUE` o `POR HACER`,
  * texto de 1–2 líneas en pergamino, máximo ~140 caracteres,
  * sin iconos decorativos; el texto es el protagonista.
* **Barra:** inferior-centro, ancho ~46% en PC y ~72% en móvil; track oscuro con borde latón; fill dorado/pergamino; altura ~10–14 px relativa. Porcentaje opcional; si se muestra, usar `0–100%` con fuente mono.
* **Omitir:** abajo a la derecha, texto `OMITIR` o `SALTAR`, botón con borde/fondo sutil; mínimo 44×44 px táctil; estados normal, hover, pressed, disabled.
* **Estado de error/aviso:** banda inferior o texto bajo la barra; sin modales nuevos.

#### Reglas de UI

* Usar `UITheme.Colors` y `UITheme.Fonts` (`BuilderSansBold` para título, `BuilderSansMedium/Body` para texto) y los tokens de Hearthbound Gold.
* `ScreenGui` con `IgnoreGuiInset = true`, `ResetOnSpawn = false`, `DisplayOrder` alto (por encima del HUD normal, por debajo de modales críticos).
* `Scale`/`UDim2.fromScale`; `UIAspectRatioConstraint`/`UISizeConstraint` donde corresponda; cero `Offset` rígido.
* En móvil, respetar safe area y notch; el logo no debe quedar debajo de la cámara; el botón Omitir no debe chocar con el joystick.
* El fondo no debe tapar el logo con detalles de alto contraste; el velo garantiza contraste.
* La pantalla debe funcionar en 16:9, 16:10 y móvil horizontal; en vertical, si el juego no lo soporta, usar el mismo layout con fondo `Crop` y logo reducido.

---

### Flujo de carga

1. **Join inicial o llegada a un place:** `LoadingScreenClient` (ReplicatedFirst) crea la pantalla antes que la UI de juego.
2. **Selección de contexto:** detecta place y teleport data, elige fondo y tip.
3. **Presentación:** fondo, logo, barra en 0–5%, tip aleatorio; fade-in corto (0.2 s).
4. **Espera:** barra avanza de forma escalonada hasta ~85% mientras se espera `game:IsLoaded()`, el personaje y la pre-carga de assets críticos. Si `StreamingEnabled` está activo, solicitar el área de spawn con `Workspace:RequestStreamAroundAsync` y esperar un timeout corto; no bloquear indefinidamente. No llega a 100% antes de estar listo.
5. **Listo:** barra completa a 100%, se habilita Omitir y se muestra el estado “Listo” durante ~0.4 s.
6. **Salida:** fade-out de 0.25 s; se destruye la pantalla y se devuelve el input al juego.
7. **Salida del place:** no se muestra una pantalla completa en origen; el teleport usa el cargador de Roblox y, si se usa `SetTeleportGui`, una versión estática mínima con logo y “Viajando…”. La pantalla completa se muestra en el destino.
8. **Fallo de teleport:** el servicio existente devuelve al jugador o muestra el error; la pantalla de carga no debe quedar colgada. Si el destino no llega, ocultar la pantalla y usar `NotificationFrame`.

**Duración mínima:** 1.2 s para evitar parpadeos; **máximo razonable:** 20 s antes de mostrar “Esto está tardando más de lo normal…” sin bloquear Omitir si el juego ya está listo.

---

### Contratos técnicos

#### 1. Servicios y módulos

* `ReplicatedFirst.LoadingScreenClient` — LocalScript que crea y controla la pantalla; debe ejecutarse antes de la UI normal.
* `ReplicatedStorage.Config.LoadingScreenConfig` — contextos, fondos, tiempos, tips, colores y flags.
* `ReplicatedStorage.Config.LoadingTipsConfig` — tips por contexto y requisitos de feature.
* `StarterGui` no debe contener una copia duplicada de la pantalla; la fuente es ReplicatedFirst.
* `LoadingScreen` debe ser un `ScreenGui` con nombres estables: `Background`, `Vignette`, `Logo`, `ContextTitle`, `TipFrame`, `TipKicker`, `TipText`, `ProgressTrack`, `ProgressFill`, `ProgressText`, `SkipButton`, `StatusText`, `Fade`.
* El módulo de UI debe exponer `Show(context)`, `SetProgress(alpha)`, `SetReady()`, `Hide()`, `SetError(message)` y limpiar conexiones/tweens al destruir.

#### 2. Selección de contexto y fondo

```lua
LoadingScreenConfig = {
    minDisplayTime = 1.2,
    readyHoldTime = 0.4,
    maxWaitHint = 20,
    contexts = {
        world = { backgrounds = { "world_01", "world_02", "world_03" }, tipPool = "world" },
        prologue = { background = "prologue_01", tipPool = "prologue" },
        senda = { background = "senda_01", tipPool = "senda" },
        helada = { background = "helada_01", tipPool = "helada" },
        fallback = { background = "world_01", tipPool = "world" },
    },
    backgrounds = {
        world_01 = "rbxassetid://<id>",
        world_02 = "rbxassetid://<id>",
        world_03 = "rbxassetid://<id>",
        prologue_01 = "rbxassetid://<id>",
        senda_01 = "rbxassetid://<id>",
        helada_01 = "rbxassetid://<id>",
    },
}
```

* Los IDs provienen de ASSETS_LIST/ASSETS_REGISTRY tras la entrega de EST-55; no hardcodear rutas locales.
* Si un ID no está listo, usar `fallback` y registrar un warning, sin bloquear la carga.
* La rotación de `world` evita repetir el mismo fondo consecutivo en la sesión.

#### 3. Progreso

* El progreso es **escalonado**, no bytes reales del place:
  * 0–5% al mostrar,
  * 5–35% en el primer `task.wait`/frame,
  * 35–85% durante la espera,
  * 85–100% solo cuando `game:IsLoaded()`, el personaje existe y los assets críticos están precargados.
* Animar con `TweenService` (Quad/Out) y detener el tween al cambiar de estado.
* Nunca mostrar 100% antes de que el jugador pueda moverse; si el destino aún no está listo, mantener 85–90%.
* `ContentProvider:PreloadAsync` solo para assets críticos de la pantalla (fondo, logo, fuentes, iconos del HUD); no precargar todo el place.
* Antes de declarar listo, esperar `LocalPlayer.Character`, `HumanoidRootPart` y, si aplica, `Workspace:RequestStreamAroundAsync` con timeout; no retener la pantalla por assets no críticos.
* Si el destino ya está listo antes del mínimo, esperar `minDisplayTime` y completar.

#### 4. Omitir

* Visible desde el inicio, pero **deshabilitado** hasta que `game:IsLoaded()` y el personaje estén listos.
* Al habilitarse, `SkipButton.Active = true`, color latón/pergamino y cursor/hitbox táctil ≥44×44.
* Click/tap: fade-out de 0.25 s, destruye la pantalla, devuelve input; no cancela ningún teleport ni carga real.
* Si el jugador intenta omitir antes de estar listo, no hacer nada o mostrar un texto breve “Preparando el mundo…” sin modal.
* El botón no debe tapar el tip, la barra ni el HUD de party; en móvil se ubica dentro de safe area.

#### 5. Tips

* `LoadingTipsConfig` con listas por contexto y `requires` opcional (`world_events`, `senda`, `helada`, `codex`, `achievements`, `tokens`).
* El cliente filtra tips por features activas (config/atributos); si un tip requiere un sistema no disponible, no se muestra.
* Selección aleatoria sin repetir hasta agotar el pool de la sesión; al agotarse, reiniciar el pool.
* Un tip por carga; no rotar durante la misma pantalla.
* Longitud objetivo: 60–140 caracteres; máximo 2 líneas en PC y 3 en móvil.
* Textos en español; estructura preparada para localización futura (keys, no strings hardcodeados en el layout).

#### 6. Integración con prólogo y teleports

* Retirar el panel `Loading` local de `PrologueClient` y su `SetTeleportGui` cuando la pantalla global esté activa, para evitar dos overlays.
* Mantener el flujo de `PrologueClient` (solicitud, oferta, skip de historia) sin cambios; solo cambia la presentación de carga.
* `DungeonService` y `RunicStoneService` no cambian su lógica de teleport; la pantalla se muestra en el destino.
* Si se usa `SetTeleportGui` para el blackout de salida, debe ser una versión estática mínima sin tips ni botón Omitir; no reemplaza la pantalla de destino.
* Runic stones (mismo place) no requieren pantalla completa; usar un fade breve si el viaje es largo, sin tips.

#### 7. Errores y timeout

* Si `game:IsLoaded()` tarda más de `maxWaitHint`, mostrar “Esto está tardando más de lo normal…” y mantener la barra en 90%; no bloquear Omitir si el personaje ya está listo.
* Si el teleport falla antes de llegar, el flujo existente devuelve al jugador; no mostrar una pantalla de destino que nunca cargará.
* Si faltan assets de fondo, usar `fallback` y registrar warning; nunca dejar el fondo negro sin logo/barra.
* Si el jugador muere o cambia de personaje durante la carga, la pantalla debe seguir el flujo normal del juego; no retener input más de lo necesario.

---

### Tips iniciales (copy para implementar)

| ID | Contexto | Texto | Requiere |
|---|---|---|---|
| `tip_combat_01` | world, prologue | `TAB selecciona al enemigo más cercano; vuelve a pulsarlo para cambiar de objetivo. En móvil, usa el botón Target.` | — |
| `tip_combat_02` | world, prologue | `Puedes moverte mientras lanzas habilidades; no necesitas quedarte quieto para atacar.` | — |
| `tip_combat_03` | world, helada | `Los enemigos a distancia necesitan línea de visión. Usa columnas y esquinas para cortar sus disparos.` | — |
| `tip_combat_04` | world, helada | `Si atacas a un enemigo, te perseguirá. No lo subestimes aunque parezca estar lejos.` | — |
| `tip_inv_01` | world | `Las pociones de recuperación y las de buff tienen cooldowns separados; puedes usar una de cada una.` | — |
| `tip_inv_02` | world | `Puedes fusionar pilas compatibles arrastrando una sobre otra; se completan hasta el máximo.` | — |
| `tip_inv_03` | world | `Antes de vender un ítem, revisa su rareza y sus afijos: dos piezas del mismo nivel pueden valer muy distinto.` | — |
| `tip_inv_04` | world | `El instructor de talentos te permite cambiar de spec y recuperar puntos, pagando oro.` | — |
| `tip_world_01` | world | `Las piedras rúnicas te permiten viajar por el mundo por oro. Descúbrelas caminando para desbloquear destinos.` | — |
| `tip_world_02` | world | `La Mina Helada tiene vetas y una diaria propia. No puedes picar si estás en combate.` | — |
| `tip_world_03` | world | `Las caravanas atacadas y los campamentos aparecen en los caminos. Defiéndelas para llevarte suministros.` | `world_events` |
| `tip_world_04` | world | `Las misiones diarias del Guía cambian cada día. Revisa su pizarra antes de salir al mundo.` | — |
| `tip_world_05` | world | `El tercer slot de personaje se comparte con toda la cuenta; elige bien dónde crear tu aventurero.` | `tokens` |
| `tip_world_06` | world | `Las fichas de token se pueden vender por oro en la subasta. El juego se completa sin gastar Robux.` | `tokens` |
| `tip_lore_01` | world, prologue | `Valgard se levanta junto al Espejo Glacial, el último refugio cálido antes de la Helada.` | — |
| `tip_lore_02` | world, helada | `El Jotunn, Guardián de la Escarcha, duerme en el corazón de la dungeon. Los ecos de su cuerno llegan hasta el pueblo.` | — |
| `tip_lore_03` | world, prologue | `Las piedras rúnicas son anteriores a Valgard. Nadie recuerda quién las grabó, pero siguen respondiendo al oro.` | — |
| `tip_lore_04` | prologue | `El prólogo cuenta la caída de la primera caravana. Lo que encuentres allí explica por qué Valgard resiste.` | — |
| `tip_lore_05` | world | `El Colmillo de Escarcha no es una bestia: son saqueadores que cambiaron el honor por la supervivencia.` | `world_events` |
| `tip_prog_01` | world | `Cada dos niveles ganas un punto de talento. Puedes reinvertirlos con el instructor, pagando oro.` | — |
| `tip_prog_02` | world | `Las skills de talento se revocan al hacer respec; vuelve a aprenderlas antes de entrar a la dungeon.` | — |
| `tip_prog_03` | world | `El Codex guarda enemigos, lugares y lore. Completarlo no te da poder, pero sí contexto.` | `codex` |
| `tip_prog_04` | world | `Los logros y títulos son cosméticos. Elige el que mejor cuente tu historia.` | `achievements` |
| `tip_dungeon_01` | helada | `La Helada tiene cinco pisos. Cada piso tiene un nivel fijo: si no puedes con él, sube nivel o mejora tu equipo.` | — |
| `tip_dungeon_02` | helada | `El cofre del jefe final es la única fuente de equipo épico de la Helada. No lo dejes atrás.` | — |
| `tip_dungeon_03` | helada | `Si abandonas la dungeon, la run termina. Decide bien cuándo retirarte.` | — |
| `tip_senda_01` | senda | `En la Senda del Jotunn, llega tan lejos como puedas y retírate a tiempo: el cash-out es tu decisión.` | — |
| `tip_senda_02` | senda | `La Senda premia con orbes de vida y maná entre oleadas. No los ignores si quieres llegar más lejos.` | — |
| `tip_senda_03` | senda | `Las oleadas se vuelven más duras; a veces conviene salir con la recompensa antes que arriesgar la run.` | — |

**Reglas de contenido:** no prometer sistemas no implementados; los tips con `codex`, `achievements` o `world_events` se ocultan si el feature no está activo. No incluir información de pago que no exista ni cifras de balance que puedan cambiar.

---

### Criterios de Aceptación (Gherkin)

#### Escenario 1: Join inicial al mundo

* **GIVEN** un jugador entra al Hub
* **WHEN** el place termina de cargar
* **THEN** ve la pantalla con un fondo de mundo, logo arriba al centro, barra y un tip
* **AND** la barra no llega al 100% antes de que el personaje pueda moverse

#### Escenario 2: Fondo por contexto

* **GIVEN** un teleport al prólogo, a la Senda o a la Helada
* **WHEN** el jugador llega al destino
* **THEN** se muestra el fondo correspondiente al contexto
* **AND** si Senda y Helada comparten place, el modo del teleport elige el fondo correcto

#### Escenario 3: Rotación de fondos de mundo

* **GIVEN** varios viajes al Hub en una sesión
* **WHEN** se muestra `world`
* **THEN** rota entre los tres fondos sin repetir el mismo dos veces seguidas

#### Escenario 4: Tip aleatorio y sin repetición inmediata

* **GIVEN** una sesión con varias cargas
* **WHEN** se eligen tips
* **THEN** el tip pertenece al pool del contexto
* **AND** no se repite hasta agotar el pool
* **AND** los tips con features no disponibles no aparecen

#### Escenario 5: Omitir seguro

* **GIVEN** la pantalla de carga visible
* **WHEN** el jugador pulsa Omitir antes de que el personaje esté listo
* **THEN** el botón está deshabilitado y no oculta la pantalla
* **AND** cuando el destino está listo, Omitir se habilita y oculta la pantalla con fade

#### Escenario 6: Barra honesta

* **GIVEN** una carga lenta
* **WHEN** el destino todavía no está listo
* **THEN** la barra se mantiene por debajo del 100%
* **AND** solo completa cuando el jugador puede jugar

#### Escenario 7: Fallo o falta de assets

* **GIVEN** un fondo sin asset ID o un teleport fallido
* **WHEN** se intenta mostrar la pantalla
* **THEN** se usa el fondo fallback y se registra un warning
* **AND** no queda una pantalla negra ni un bloqueo de input

#### Escenario 8: Prólogo sin doble pantalla

* **GIVEN** el flujo del prólogo
* **WHEN** se muestra la pantalla global
* **THEN** el panel de carga local del prólogo no se superpone
* **AND** el flujo de oferta/skip del prólogo sigue funcionando

#### Escenario 9: PC y móvil

* **GIVEN** la pantalla en PC y móvil horizontal
* **WHEN** se revisan logo, tip, barra y Omitir
* **THEN** no hay solapes con safe area, joystick ni HUD
* **AND** el texto se lee sin desbordar

#### Escenario 10: Regresión

* **GIVEN** todos los flujos de teleport
* **WHEN** se juega Hub, prólogo, Helada, Senda, piedras rúnicas y regresos
* **THEN** no hay errores rojos, pantallas duplicadas ni bloqueos de input

---

### Alcance

#### Incluye

* Pantalla de carga global con fondo, logo, barra, tip y Omitir.
* Selección de contexto por place/teleport data.
* 3 fondos de mundo + 1 prólogo + 1 Senda + 1 Helada (assets de EST-55).
* Tips por contexto con filtrado por features.
* Integración con prólogo y teleports existentes.
* Estados de error/timeout, responsive y performance.
* Analítica opcional de shown/skipped/completed.

#### No incluye

* Cambiar place IDs, teleport data, lógica de servicios o economía.
* Nuevos fondos fuera de EST-55.
* Pantallas de carga para cada dungeon individual o para lugares futuros.
* UI de ajustes, localización completa ni nuevos SFX.
* Precargar el place entero ni bloquear la carga por assets no críticos.

---

### Definition of Done (DoD)

* [ ] `LoadingScreenClient` en ReplicatedFirst crea la pantalla antes que la UI de juego.
* [ ] Contextos `world`, `prologue`, `senda`, `helada` y `fallback` seleccionan fondo y tip correctos.
* [ ] Logo, barra, tip y Omitir cumplen layout y responsive PC/móvil.
* [ ] La barra es escalonada y nunca llega al 100% antes de que el jugador pueda jugar.
* [ ] Omitir se habilita solo cuando es seguro y hace fade-out sin cancelar teleports.
* [ ] Tips sin repetición inmediata y filtrados por features.
* [ ] Prólogo sin doble pantalla; teleports y regresos sin bloqueos.
* [ ] Faltantes de assets usan fallback; sin pantallas negras ni errores rojos.
* [ ] QA de Hub, prólogo, Helada, Senda, piedras rúnicas y regresos en PC/móvil.
* [ ] Assets de EST-55 registrados en ASSETS_LIST/ASSETS_REGISTRY y usados por ID.

---

### Estimación orientativa

2–3 sesiones del dev: módulo de pantalla, contextos, barra/omitir, tips, integración con prólogo/teleports y QA responsive.

---

### Historial

| Fecha | Cambio |
|---|---|
| 2026-11-27 | HU creada: pantalla de carga global con fondos por contexto, logo, barra, tips y Omitir; 3 fondos de mundo + prólogo, Senda y Helada. |
