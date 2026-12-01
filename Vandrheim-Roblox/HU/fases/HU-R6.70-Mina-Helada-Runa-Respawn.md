# HU-R6.70: Mina Helada — runa de teletransporte y respawn reforzado

**Proyecto:** Vandrheim (Roblox MVP)
**Épica:** Mundo / Navegación / Actividades
**Prioridad:** Media-Alta — acceso cómodo y ritmo de la actividad diaria
**Estado:** Creada — lista para RC
**Tipo:** Extensión de red de teleport + densidad de enemigos (dev)
**Fase GDD:** Mundo / Hub / Actividades
**Depende de:** HU-R6.55 (Mina Helada), HU-R6.56 (red de piedras rúnicas), HU-R6.68 (precedente de extensión `RunicStone_Tower`; no bloqueante), `EnemyConfig`/`EnemyService`, `DataService`, `Schemas.PerfilPersistencia`, `DATA_SCHEMA`
**Componentes observados:** `POI_CuevaHelada`, entrada de la mina, `EnemyConfig`/`EnemyService`, spawns de la mina, `RunicStone_*`, `profile.runicStones`, `Workspace.Sounds.sfx_teleport`
**No modifica:** dungeon instanciada, portal/matchmaking, economía, loot, stats de enemigos, IA, vetas, diaria `mine` ni mapas existentes.

---

### Narrativa (INVEST)

**Como** jugador,
**quiero** una piedra rúnica junto a la Mina Helada y una mina más viva al volver,
**para** llegar rápido a la actividad diaria y no caminar una cueva vacía entre oleadas de enemigos.

**Como** equipo,
**quiero** extender la red de piedras de R6.56 y ajustar solo la densidad de respawn de R6.55,
**para** mejorar el flujo sin crear un sistema de teleport nuevo ni enemigos nuevos.

---

### Descripción / Contexto

La Mina Helada (R6.55) es una actividad pública de la zona helada, pero hoy se llega caminando y su respawn es lento (8–12 spawns, 30–45 s). El PO pide:

1. **Teletransporte a la Mina Helada** desde la red de piedras rúnicas existente.
2. **Aumentar el respawn de enemigos** dentro de la mina para que se sienta activa.

Ambas cosas se resuelven sobre sistemas ya implementados: la red de R6.56 (que en R6.68 sumó `RunicStone_Tower`) y el `EnemyService` de R6.55.

**Criterio de hecho global:** `RunicStone_Mine` funciona como quinto destino de la red de R6.56, con descubrimiento, costo de 100 de oro, cooldown y llegada segura a la entrada; la mina mantiene 14–18 puntos de spawn activos con respawn de 18–25 s y un tope de 20 enemigos vivos, sin cambiar enemigos, loot, stats ni la diaria `mine`.

---

### Especificaciones Técnicas / Contratos

#### 1. `RunicStone_Mine` — quinto destino

* Extiende la red de **HU-R6.56** con un destino nuevo: `RunicStone_Mine`, etiqueta **“Mina Helada”**.
* **Ubicación:** junto a la entrada de la mina, fuera del camino principal, visible al acercarse y sin bloquear el prompt de entrada ni la salida.
* **Descubrimiento:** al acercarse por primera vez; se persiste en `profile.runicStones` con la misma estructura de R6.56.
* **Viaje:** 100 de oro; mismas validaciones de R6.56:
  * jugador vivo,
  * fuera de combate,
  * fuera de dungeon/run y de una transición,
  * destino descubierto,
  * cooldown de 5 s.
* **Punto de llegada:** un punto seguro **frente a la entrada de la mina**, nunca dentro de la cueva, sobre una veta ni en medio de un spawn.
* **VFX/SFX:** los existentes de R6.56 (`Workspace.Sounds.sfx_teleport`); sin audio nuevo.
* **Sin sistemas nuevos:** reutiliza diálogo, configuración, persistencia y anti-abuso de R6.56. Solo se agrega el key del destino.
* Si el jugador ya está dentro de la mina, la piedra no lo teletransporta dentro: el destino es la entrada.
* La piedra no puede usarse para saltar la diaria, entrar a la dungeon ni evadir el combate.

#### 2. Respawn reforzado de la Mina Helada

* **Puntos de spawn:** pasar de **8–12** a **14–18** puntos activos en la cueva (sala principal y cámaras laterales).
* **Tiempo de respawn:** pasar de **30–45 s** a **18–25 s** por punto (configurable; default 20 s).
* **Tope de enemigos vivos:** máximo **20** en toda la mina; si se alcanza, los spawns esperan a que muera uno.
* **Packs:** 2–3 enemigos por punto, no 1 suelto, para que la cueva se lea como una amenaza.
* **Enemigos:** solo los existentes de `EnemyConfig` (lobo de escarcha, ácaro de escarcha, etc.); sin templates, élites, jefes ni IA nueva.
* **Loot y XP:** las tablas existentes de cada enemigo; no se agrega loot, oro ni XP extra.
* **Reglas de spawn seguro:**
  * no spawnear a menos de **15 studs** de la entrada, las vetas o los prompts;
  * no spawnear sobre un jugador ni a menos de **10 studs** de un jugador AFK;
  * no spawnear fuera de la geometría de la cueva ni en el vacío;
  * respetar `StreamingEnabled`.
* **Interacción con la diaria `mine`:** se mantiene el objetivo de **5 vetas + 6 enemigos**; el aumento de respawn no cambia la recompensa ni el conteo.
* **Anti-farm:** el respawn más rápido no otorga loot extra ni permite reclamar la diaria dos veces; el servidor sigue validando kills y contribution.
* **Rendimiento:** limpieza de enemigos al salir de la zona, sin acumulación fuera de la cueva; QA con 4 jugadores y en móvil.

#### 3. Persistencia y datos

* `profile.runicStones` sigue siendo un set/diccionario de piedras descubiertas; se agrega el valor `RunicStone_Mine`.
* Migración con default `{}`; no borrar datos; actualizar `Schemas.PerfilPersistencia`/`DATA_SCHEMA`.
* No se persiste ninguna posición de teletransporte; el destino es un punto fijo y seguro.
* El estado de spawns es de servidor y no se persiste entre reinicios; la mina se repuebla al cargar.

#### 4. UI y feedback

* La piedra usa el diálogo de R6.56: destino, costo, estado “Destino no descubierto” y confirmación.
* El destino “Mina Helada” aparece como quinto nodo de la red; no se crea un menú nuevo.
* Al llegar, un aviso breve de R6.31 confirma el destino; sin pantalla de carga.
* El respawn no necesita UI nueva; los enemigos reaparecen con su VFX existente.
* PC/móvil; prompts táctiles y textos cortos.

---

### Criterios de Aceptación (Gherkin)

#### Escenario 1: Descubrir la piedra de la mina

* **GIVEN** un jugador que se acerca por primera vez a la Mina Helada
* **WHEN** entra en el radio de descubrimiento de `RunicStone_Mine`
* **THEN** la piedra queda descubierta y persistida en `profile.runicStones`
* **AND** aparece como destino en el diálogo de las demás piedras

#### Escenario 2: Viajar a la mina

* **GIVEN** `RunicStone_Mine` descubierta y 100 de oro
* **WHEN** el jugador elige “Mina Helada” desde otra piedra
* **THEN** se descuentan 100 de oro
* **AND** aparece en el punto seguro frente a la entrada
* **AND** no queda dentro de la cueva ni sobre una veta

#### Escenario 3: Bloqueos del viaje

* **GIVEN** un jugador en combate, muerto, en dungeon o con el destino no descubierto
* **WHEN** intenta viajar a la mina
* **THEN** el servidor bloquea la acción y muestra el motivo
* **AND** no se descuenta oro

#### Escenario 4: Ya estoy dentro de la mina

* **GIVEN** un jugador dentro de la Mina Helada
* **WHEN** interactúa con la piedra
* **THEN** el destino sigue siendo la entrada, no el interior
* **AND** no se teletransporta a un piso, veta o spawn

#### Escenario 5: Respawn reforzado

* **GIVEN** la mina con enemigos eliminados
* **WHEN** pasan 18–25 s
* **THEN** los puntos de spawn se repueblan hasta el nuevo rango
* **AND** nunca hay más de 20 enemigos vivos
* **AND** no aparecen sobre jugadores, vetas, prompts ni fuera de la cueva

#### Escenario 6: La diaria sigue igual

* **GIVEN** la diaria `mine` activa
* **WHEN** el jugador mata enemigos y pica vetas
* **THEN** el progreso sigue siendo 5 vetas + 6 enemigos
* **AND** la recompensa y el límite de 2 por día no cambian

#### Escenario 7: Regresión de la red y la mina

* **GIVEN** la piedra y el respawn implementados
* **WHEN** se usan los destinos existentes (Valgard, dungeon, naufragio, torre) y se juega la mina
* **THEN** todos los destinos siguen funcionando
* **AND** la mina no rompe la dungeon, el Hub ni la economía
* **AND** no hay errores rojos

---

### Comportamiento Visual / UI-UX

* La piedra debe verse como parte de la red existente, no como un portal nuevo.
* La entrada de la mina debe seguir siendo legible; la piedra no tapa el prompt ni el cartel.
* El punto de llegada debe ser amplio y seguro, con la entrada a la vista.
* La cueva más poblada no debe verse saturada: los packs se distribuyen en sala y cámaras.
* Sin minimapa ni iconos permanentes; el descubrimiento es caminando.

---

### Alcance

#### Incluye

* `RunicStone_Mine` como quinto destino de R6.56.
* Descubrimiento, persistencia, costo, cooldown y llegada segura.
* 14–18 spawns, respawn 18–25 s y tope de 20 enemigos vivos.
* Reglas de spawn seguro y rendimiento.
* QA PC/móvil y regresión de la red/mina.

#### No incluye

* Enemigos, jefes, élites o IA nuevos.
* Cambios a la diaria `mine`, sus recompensas o sus vetas.
* Dungeon instanciada, portal o matchmaking nuevos.
* Loot, oro o XP extra.
* Un menú de teleport nuevo o un minimapa.

---

### Definition of Done (DoD)

* [ ] `RunicStone_Mine` descubierta, persistida y usable como quinto destino.
* [ ] Viaje por 100 de oro con validaciones y cooldown de R6.56.
* [ ] Llegada segura frente a la entrada, nunca dentro de la mina.
* [ ] 14–18 spawns activos, respawn 18–25 s y tope de 20 vivos.
* [ ] Sin spawns sobre jugadores, vetas, prompts ni fuera de la cueva.
* [ ] Diaria `mine` intacta (5 vetas + 6 enemigos, 3 misiones/recompensas por día).
* [ ] Sin loot/oro/XP extra; sin enemigos nuevos.
* [ ] QA PC/móvil con 4 jugadores y regresión de la red.
* [ ] `DATA_SCHEMA`/`Schemas.PerfilPersistencia` actualizados con el nuevo key.
* [ ] El dev prepara el RC desde esta HU antes de programar (DEV_PROMPT).

---

### Decisiones por defecto

| Tema | Default |
|---|---|
| Piedra | `RunicStone_Mine`, quinto destino de R6.56 |
| Ubicación | Junta a la entrada de la mina, fuera del camino |
| Descubrimiento | Al acercarse por primera vez; persistente |
| Costo | 100 de oro |
| Cooldown | 5 s |
| Llegada | Punto seguro frente a la entrada |
| Spawns | 14–18 puntos; packs de 2–3 |
| Respawn | 18–25 s (default 20 s) |
| Tope vivo | 20 enemigos |
| Enemigos | Solo existentes; sin jefes/élites/IA nueva |
| Loot | Tablas existentes; sin extras |
| Diaria | Sin cambios (5 vetas + 6 enemigos) |
| Persistencia | `profile.runicStones`; sin posiciones |

---

### Estimación (orientativa)

1–2 sesiones del dev: piedra/destino/persistencia, ajuste de spawns/respawn, reglas de spawn seguro, QA y documentación.

---

### Historial

| Fecha | Cambio |
|---|---|
| 2026-11-30 | Creación de HU-R6.70 por pedido del PO: `RunicStone_Mine` como quinto destino de la red de R6.56 y respawn reforzado de la Mina Helada (14–18 spawns, 18–25 s, tope 20). |
