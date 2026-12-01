# HU-R6.68: Torre del Cuerno Roto — torre abierta de 5 pisos, Skall y guardias brutos (dev)

**Proyecto:** Vandrheim (Roblox MVP)
**Épica:** Mundo / Actividades / Facción Colmillo
**Prioridad:** Media-Alta — contenido repeatable de mundo y cierre del Colmillo
**Estado:** Lista para RC — dependencias satisfechas: R6.61 y R6.67 implementadas (2026-11-29); EST-54 admite placeholders.
**Tipo:** Contenido de mundo abierto + quests secundarias + jefe (dev)
**Fase GDD:** Mundo / Valgard / Actividades
**Depende de:** HU-R6.61 **ampliación Colmillo** (enemigos nuevos; bloqueante), HU-ESTETICA-54 (modelos del Colmillo; placeholders permitidos), HU-R6.67 (Eir y base narrativa), HU-R6.56 (red de piedras rúnicas — cuarto destino), HU-R6.59 (Codex), HU-R6.58 (títulos), HU-ESTETICA-53 (props), `WorldEventService`, `EnemyService`, `EnemyConfig`, `NotificationFrame`
**No modifica:** combate base, clases, economía general, dungeon instanciada, stats de equipo, loot de la Helada ni mapas existentes.

> **Vigente 2026-12-01:** el cofre final de Skall y el cofre del piso 4 pueden entregar los sets de `HU-R6.74` (Trofeo del Cuerno Roto) y `HU-R6.75` (Reliquias de los Nueve) con 60% de probabilidad, sin morado garantizado ni smart loot. **Todos los pisos 1–5, cofres, puertas, enemigos y Skall resetean a diario**; la torre pasa a actividad diaria.

**Bloqueo:** ninguno: R6.61 y R6.67 están implementadas y los templates/enemigos del Colmillo están disponibles. El arte final de EST-54 puede llegar después con placeholders.

---

### Narrativa (INVEST)

**Como** jugador,
**quiero** subir una torre visible en el mundo, con pisos, cofres, enemigos del Colmillo y un jefe de guerra,
**para** tener una actividad cooperativa de mundo que cierre la historia del Colmillo y me dé un desafío distinto a la Helada.

**Como** equipo,
**quiero** una torre de mundo abierto que reutilice la facción y las mecánicas de R6.61,
**para** agregar contenido repeatable sin crear una dungeon instanciada ni una IA nueva.

---

### Descripción / Contexto

El Colmillo de Escarcha construyó una torre sobre una astilla de la Décima Raíz, en el **Paso del Cuerno**. Robaron reliquias de los nueve reinos para llamar al Jotunn y obligarlo a responder por qué los dejó fuera. En la cima espera **Skall, el Cuerno Roto**, con dos brutos de guardia.

La torre es **mundo abierto, no instanciada**. Se puede entrar caminando, otros jugadores pueden ayudar y los cofres se reparten por contribution. Tiene una **cadena secundaria narrativa** (`side_tower_*`) para conocerla y una **actividad diaria** posterior. No es campaña principal ni misión diaria.

**Criterio de hecho global:** el jugador puede entrar a la torre, subir cinco pisos, destruir el tambor de guerra, abrir cofres por piso, enfrentar a Skall con dos brutos y recibir recompensas acotadas; la cadena secundaria guía la primera subida; después, la torre queda como actividad diaria con reset; no hay softlocks, leech ni duplicación de recompensas.

---

### 1. Ubicación y acceso

* **Lugar:** Paso del Cuerno, al norte de Valgard; visible desde los caminos.
* **Zona marcada por el PO:** `Workspace.Torre por aqui y luego borrar` — Part temporal de **8×11×62** en **(16767, 87.5, 16776)**. La torre se centra en ese punto, con su eje largo alineado a Z, y puede ocupar el espacio vacío circundante sin invadir caminos, POIs ni el pueblo. Borrar el marcador al terminar la integración. **Ojo:** el Part está con `Anchored = false`; leer la posición en Edit y borrarlo antes de probar, porque en Play cae por gravedad.
* **Entrada:** caminando, sin instancia; un arco/puerta de la torre con `ProximityPrompt` “Entrar”. La torre no se instancia: la runa lleva a su entrada, no dentro.
* **Nivel recomendado:** **12–16**; 12+ para los primeros pisos y 16 para la cima. No bloquear por nivel; advertir con un cartel y una línea de Rurik.
* **Party:** opcional; la torre es pública y cooperativa. Otros jugadores pueden ayudar sin party.
* **Sin PvP ni friendly fire.**
* **Reset:** diario para enemigos, cofres y jefe; las puertas vuelven a cerrarse.
* **Runa de teletransporte:** `RunicStone_Tower` junto a la entrada, fuera del footprint de la torre y visible desde el camino. Ver 1.1.

### 1.1 Runa de teletransporte del Paso del Cuerno

* Extiende la red de **HU-R6.56** con un cuarto destino: `RunicStone_Tower`, etiqueta “Paso del Cuerno · Torre”.
* **Ubicación:** al lado de la entrada de la torre, fuera de su footprint, visible desde el camino y sin bloquear el prompt de entrada.
* **Descubrimiento:** al acercarse por primera vez; se persiste en `profile.runicStones` con la misma estructura de R6.56.
* **Viaje:** 100 de oro; mismas validaciones de R6.56 (jugador vivo, fuera de combate, fuera de dungeon/run y no en transición), cooldown de 5 s, VFX de runa existente y `Workspace.Sounds.sfx_teleport`.
* **Punto de llegada:** un punto seguro frente a la entrada de la torre, nunca dentro de la torre ni en un piso.
* **Sin sistemas nuevos:** reutiliza diálogo, config, persistencia y anti-abuso de R6.56. Actualizar `DATA_SCHEMA` con el nuevo key.
* Si el jugador ya está dentro de la torre, la runa no lo teletransporta dentro; el destino es la entrada.

---

### 2. Estructura de pisos

| Piso | Nombre | Enemigos | Cofre | Lore |
|---|---|---|---|---|
| 1 | El Patio de los Exiliados | 3 merodeadores + 1 sabueso | 1 cofre pequeño | Por qué el Colmillo ataca caravanas |
| 2 | La Armería de los Nueve | 2 merodeadores + 2 arponeros + 1 bruto | 1 cofre | Reliquias robadas de los nueve reinos |
| 3 | El Tambor de Guerra | 2 merodeadores + 1 chamán + tambor | 1 cofre | El ritual para llamar al Jotunn |
| 4 | La Sala de los Trofeos | 2 brutos + 2 arponeros + 1 chamán | 1 cofre | La historia de Skall y los exiliados |
| 5 | La Cima del Cuerno | Skall + 2 brutos | Cofre final | La verdad de la torre y la Brasa |

**Reglas:**

* Cada piso es un espacio físico de la torre; no hay carga de place ni instancia.
* La puerta al siguiente piso se abre cuando el jugador participa en la limpieza del piso (contribution mínima) o cuando otro jugador lo limpia y el jugador tiene crédito de participación.
* Si el jugador muere, reaparece en la entrada del piso actual; no vuelve al inicio de la torre.
* Los enemigos no siguen fuera de la torre ni al spawn de Valgard.
* Los cofres son por jugador y por ciclo; no se pueden abrir dos veces.
* El piso 5 se reinicia con el reset diario; si el jugador ya mató a Skall hoy, no hay segundo cofre final.

---

### 3. Tambor de Guerra (piso 3)

* Es un prop interactivo (`ProximityPrompt` de hold **2.5 s**) que invoca **2 merodeadores cada 20 s** mientras esté activo.
* Al destruirlo, se detienen las invocaciones y se habilita el cofre del piso.
* El hold se interrumpe si el jugador recibe daño; reutiliza el patrón de minado de R6.55.
* Sin tambor no hay refuerzos; el piso se vuelve más corto.
* El tambor no se puede dañar con skills; solo con el hold (evita AoE trivial).

---

### 4. Skall, el Cuerno Roto

**Jefe de la cima.** Reutiliza las mecánicas del Jefe de Guerra de R6.61; no se crea una IA nueva.

* **HP/daño:** configurables en `EnemyConfig`/`BossConfig`, alineados a nivel 15–16.
* **Guardias:** 2 brutos del Colmillo; no se regeneran. Si el jugador entra solo, los brutos siguen siendo parte del desafío.
* **Cuerno de Guerra:** al 70% de HP, una vez, invoca 2 merodeadores. Aviso con SFX/telegraph breve.
* **Golpe de Guerra:** cada 9 s, telegraph circular de 1.2 s, radio 9, daño alto; esquivable.
* **Enrage:** al 30% de HP, +20% velocidad y daño (configurable).
* **Sin adds infinitos:** máximo 2 invocados vivos; si ya hay 2, no invoca.
* **Muerte:** deja el cofre final y un diálogo de cierre (2-3 líneas). No se puede repetir hasta el reset diario.

**Textos base:**

| Momento | Texto |
|---|---|
| Entrada | `Valgard nos cerró las puertas. El Jotunn nos olvidó. Pero yo todavía tengo voz.` |
| Al 70% | `¡Que responda el guardián! ¡Que responda por los que quedaron afuera!` |
| Al morir | `No era... el Jotunn... el que nos falló...` |

---

### 5. Cadena secundaria de la torre

No es campaña principal ni diaria. Es una cadena narrativa opcional que enseña la torre y prepara al jugador para el jefe.

| Quest | Nivel | Giver | Objetivo | Recompensa |
|---|---:|---|---|---|
| `side_tower_01_rumor` | 12 | Halvar | Investigar el humo del Paso del Cuerno, encontrar a Rurik y mirar la torre | XP/oro, Codex “La Torre” |
| `side_tower_02_pisos` | 13 | Rurik | Limpiar los pisos 1–2 y recuperar el equipo de Rurik | XP/oro, ítem verde/azul |
| `side_tower_03_tambor` | 14 | Rurik / Yrsa | Limpiar el piso 3, destruir el tambor y leer el ritual | XP/oro, Codex “El Cuerno Roto” |
| `side_tower_04_cima` | 15 | Yrsa / Halvar | Limpiar los pisos 4–5 y enfrentar a Skall | Título “Rompeelada”, ítem azul, Codex “Skall” |

**Flujo de guía:**

1. Halvar detecta el humo y manda a Rurik.
2. Rurik explica los pisos y el tambor; da marcadores y pistas.
3. Yrsa explica la historia de Skall antes del piso 4.
4. En la cima, Skall habla antes del combate; al morir, suelta el cofre y la línea de cierre.
5. Al terminar la cadena, Rurik/Halvar explican la actividad diaria.

**Después de la cadena:** la torre queda como actividad diaria. No hay más quests de torre; el jugador puede repetir por loot diario.

---

### 6. Recompensas

* **Cofres de piso:** oro/XP + 1 ítem verde/azul de pool existente; sin uniques.
* **Cofre final:** 1 ítem azul garantizado de pool existente + oro; sin morados garantizados.
* **Título:** “Rompeelada” al matar a Skall; “El que subió la Torre” si se completa la cadena.
* **Codex:** entradas “La Torre”, “El Cuerno Roto”, “Skall”, “Los exiliados” y “La Brasa” (si no existe).
* **Sin moneda nueva, sin ítems exclusivos de poder, sin pay-to-win.**
* **Contribution:** daño, curación y proximidad; sin contribution no hay cofre.
* **Reset diario:** cofres y jefe; no se puede reclamar dos veces en el mismo día.

---

### 7. Persistencia y anti-abuso

| Campo | Tipo | Uso |
|---|---|---|
| `towerQuestStage` | number | Cadena secundaria |
| `towerFloorCleared` | table | Pisos limpiados con contribution |
| `towerDailyReset` | string | Último reset diario |
| `skallDefeated` | bool | Jefe del día |
| `towerHornChoice` | string/nil | `destroy` / `keep` al final |

**Reglas:**

* Estado por personaje; reset diario UTC.
* La torre es del servidor; el cliente no abre puertas, cofres ni reclama recompensas.
* Si el servidor se reinicia, los cofres no reclamados se pierden; no hay grants offline.
* Si el jugador entra a mitad de un piso, puede ayudar; sin contribution no recibe cofre.
* Si el jugador ya mató a Skall hoy, puede ayudar pero no recibe otro cofre final.
* No se puede farmear el mismo cofre cambiando de servidor dentro del mismo día.

---

### 8. UI y UX

* Entrada con cartel y `ProximityPrompt`; sin minimapa.
* Marcadores de quest de la cadena `side_tower_*` con el sistema existente.
* Barra de vida de Skall sobre el modelo; sin HUD nuevo.
* Tambor con prompt de hold y barra de progreso existente (patrón R6.55).
* Cofres con prompt y contribution; sin ventana nueva.
* Avisos de “necesitás contribuir” y “cofre ya reclamado” con `NotificationFrame`.
* PC/móvil; textos cortos; sin tapar telegraphs.

---

### 9. Rendimiento

* Máximo 8 enemigos vivos por piso; 2 invocados por Skall; limpiar al cambiar de piso.
* No acumular enemigos/cofres si no hay jugadores; gate por `Workspace.Valgard`.
* Compatible con `StreamingEnabled`; la torre no debe forzar la carga de toda la zona.
* QA con 4 jugadores, solo, móvil y servidor vacío.

---

### 10. Criterios de Aceptación (Gherkin)

#### Escenario 1: Entrada a la torre

* **GIVEN** un jugador en el Paso del Cuerno
* **WHEN** se acerca a la entrada
* **THEN** ve el prompt “Entrar”, el cartel de nivel recomendado y puede entrar caminando

#### Escenario 2: Pisos y cofres

* **GIVEN** el jugador limpia un piso con contribution
* **WHEN** abre el cofre
* **THEN** recibe oro/XP/ítem una sola vez y la puerta al siguiente piso se abre

#### Escenario 3: Tambor

* **GIVEN** el piso 3 con el tambor activo
* **WHEN** el jugador mantiene el hold 2.5 s sin recibir daño
* **THEN** el tambor se destruye, se detienen los refuerzos y se habilita el cofre

#### Escenario 4: Skall

* **GIVEN** el jugador llega al piso 5
* **WHEN** enfrenta a Skall y sus 2 brutos
* **THEN** Skall usa cuerno al 70%, golpe de área telegrafiado y enrage al 30%
* **AND** al morir deja el cofre final y el diálogo de cierre

#### Escenario 5: Cadena secundaria

* **GIVEN** el jugador habla con Halvar
* **WHEN** completa `side_tower_01..04`
* **THEN** recibe las recompensas, el título y las entradas de Codex
* **AND** la torre queda como actividad diaria

#### Escenario 6: Contribution y anti-leech

* **GIVEN** un jugador que no participó
* **WHEN** se abre un cofre
* **THEN** no recibe recompensa
* **AND** no puede reclamar desde fuera de la torre

#### Escenario 7: Reset diario

* **GIVEN** un jugador que ya mató a Skall hoy
* **WHEN** vuelve a subir
* **THEN** puede ayudar, pero no recibe otro cofre final hasta el reset

#### Escenario 8: Rejoin y party

* **GIVEN** la torre en curso
* **WHEN** el jugador se reconecta, cambia de PJ o juega en party
* **THEN** el estado personal se conserva y no se duplican recompensas

#### Escenario 9: Runa del Paso del Cuerno

* **GIVEN** un jugador que descubre `RunicStone_Tower` al acercarse a la torre
* **WHEN** abre su diálogo con 100 de oro, vivo y fuera de combate
* **THEN** puede viajar a cualquier piedra ya descubierta y llega al punto seguro de la entrada de la torre
* **AND** la piedra aparece como cuarto destino en la red de R6.56
* **AND** no puede usarla para entrar dentro de la torre ni a una dungeon activa

#### Escenario 10: Móvil y rendimiento

* **GIVEN** la torre con 4 jugadores
* **WHEN** se juega en PC y móvil
* **THEN** no hay errores rojos, caídas críticas ni enemigos acumulados

---

### 11. Alcance

#### Incluye

* Torre física de 5 pisos en el Paso del Cuerno, mundo abierto.
* Ubicación fijada por el PO en el marcador `Workspace.Torre por aqui y luego borrar`; se borra el marcador al integrar.
* `RunicStone_Tower` como cuarto destino de la red de piedras rúnicas de R6.56.
* Enemigos del Colmillo, tambor de guerra, cofres y Skall con 2 brutos.
* Cadena secundaria `side_tower_*` y actividad diaria posterior.
* Recompensas acotadas, contribution, reset diario y Codex/título.
* QA de solo/party, PC/móvil y servidor vacío.

#### No incluye

* Dungeon instanciada, nueva IA, nuevos tipos de enemigo fuera del Colmillo.
* Moneda nueva, ítems exclusivos de poder, uniques o morados garantizados.
* PvP, friendly fire o daño a NPCs aliados.
* Nuevos mapas: la torre se construye en el mundo existente con props de EST-53/EST-54.
* Historias ramificadas o elecciones que cambien el gameplay; solo el flag del Cuerno.

---

### 12. Definition of Done (DoD)

* [ ] Torre visible y accesible caminando en el Paso del Cuerno, centrada en el marcador (16767, 87.5, 16776) y sin invadir caminos, POIs ni el pueblo.
* [ ] Marcador temporal `Workspace.Torre por aqui y luego borrar` eliminado al terminar la integración.
* [ ] `RunicStone_Tower` descubierta, persistida y usable como cuarto destino de R6.56, con llegada segura frente a la entrada.
* [ ] Cinco pisos con enemigos, cofres y puertas que respetan contribution.
* [ ] Tambor de Guerra funcional con hold, refuerzos e interrupción.
* [ ] Skall con cuerno, golpe de área, enrage y 2 brutos; sin IA nueva.
* [ ] Cofre final y títulos/Codex una vez por reset.
* [ ] Cadena `side_tower_01..04` completa con handoffs Halvar → Rurik → Yrsa.
* [ ] Reset diario, anti-leech y persistencia por personaje.
* [ ] PC/móvil, solo/party y 4 jugadores sin errores rojos.
* [ ] El dev prepara el RC desde esta HU antes de programar.

---

### 13. Estimación orientativa

4–6 sesiones del dev: torre y puertas, pisos/enemigos, tambor, Skall, cadena secundaria, cofres/reset y QA.

---

### 14. Historial

| Fecha | Cambio |
|---|---|
| 2026-11-28 | HU creada: Torre del Cuerno Roto de 5 pisos, mundo abierto, con enemigos del Colmillo, tambor, Skall + 2 brutos, cadena secundaria y actividad semanal. |
| 2026-11-29 | **Desbloqueo total:** R6.61 (base + ampliación Colmillo) y R6.67 (vertical slice) confirmadas implementadas por el PO. R6.68 queda lista para RC; solo el arte final de EST-54 puede llegar después con placeholders. |
| 2026-11-29 | **Ubicación y runa definidas por el PO:** la torre se centra en el Part marcador `Workspace.Torre por aqui y luego borrar` (8×11×62 en 16767, 87.5, 16776; eje largo en Z) para aprovechar el espacio vacío del Paso del Cuerno; se agrega `RunicStone_Tower` como cuarto destino de la red de R6.56. |
| 2026-11-30 | **Nivel recomendado ajustado (PO):** la torre queda en **12–16** (12+ primeros pisos, 16 cima), en línea con el rebalanceo del Colmillo a 7–15. Ya no es contenido endgame. |
| 2026-12-01 | **Reset diario:** los pisos 1–5, cofres, puertas, enemigos y Skall pasan de reset semanal a **diario**; la torre deja de ser actividad semanal. Los sets de R6.74/R6.75 se suman a los cofres diarios. |
