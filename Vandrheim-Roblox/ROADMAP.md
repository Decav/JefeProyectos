# Vandrheim — Roadmap de producto

**Proyecto:** Vandrheim (Roblox)
**Dueño:** PM / PO
**Última actualización:** 2026-11-28
**Fuente de alcance:** `GDD_ROBLOX_MVP.md` §3, §14 y §20
**Estado:** beta abierta en curso (reporte PO 2026-11-27)

> Este roadmap ordena el futuro del producto; **no reemplaza el GDD**. Las HUs se crean solo cuando el alcance se aprueba. Las fechas son orientativas y no comprometidas: primero capacidad, después calendario.

---

## 1. Decisiones cerradas

| Tema | Decisión |
|---|---|
| IP / juego | **Vandrheim** |
| Juego base | **La Helada** |
| Lanzamiento | **Beta abierta**, no 1.0 |
| Expansiones | **Gratis**, dentro del mismo experience |
| Primera expansión | **v2 — bioma de fuego/lava** |
| Monetización | Cosmética/conveniencia; sin pay-to-win ni acceso pago a expansiones |
| Contenido base | 5 pisos, 3 clases, 6 especializaciones, 30 habilidades, nivel 20 |
| Modelo de actualizaciones | Expansión con nombre + mini-actualizaciones con contenido acotado |

---

## 2. Estado actual (resumen)

**Base jugable:** R0–R9 con combate, progresión, inventario, dungeon de 5 pisos, jefes, loot, party/matchmaking y UI. R9 en cierre; **R9c diferida** (no bloqueante, decisión PO 2026-11-04).

**Implementado y validado funcionalmente (PO 2026-11-04):** R6.44, R6.45, R6.46, R6.10, R2.2, onboarding, quests, prólogo/TUTORIAL-02, ITEMS-07 e ITEMS-08. R8d confirmado 2026-10-23. R6.48 PoC aprobada; R6.47 con fix reportado y QA de audio pendiente. QA/performance pendiente.

**Implementado (reporte PO 2026-11-06), QA pendiente:** R6.49 (mapa/Hub), R6.50 (diaria), R6.51 (tienda rotativa) y R6.52 (NPCs ambientales). La decisión del mapa queda resuelta: el mapa nuevo es el Hub activo.

**Implementado (reporte PO 2026-11-27/28), QA pendiente:** R6.54, R6.55, R6.56, R6.58, R6.59, R6.62, R6.63, R6.64, R6.65 y R6.66. Del programa Dopamina solo queda R6.60. R6.61 (base + ampliación Colmillo) y R6.67 (vertical slice del Capítulo 1) fueron confirmadas implementadas por el PO el 2026-11-29.

**Pendiente durante la beta:**

* R6.47 — QA de audio de Jotunn (fix reportado; confirmar en build).
* QA de R6.49–R6.52: mapa/Hub, diaria, tienda rotativa y NPCs ambientales.
* QA/verificación de R6.54–R6.66 (incluye R6.61 base y R6.65) y de la economía ya implementada.
* Analítica de beta: funnel, retención, economía y crashes.
* Iteración de onboarding/retención según datos de beta.
* Vertical slice del Capítulo 1 (HU-R6.67): implementado (confirmación PO 2026-11-29); queda el arte final de EST-56. `LORE.md` y `QUEST_CAMPAIGN.md` ya están aprobados.
* Preparar el RC de la Torre del Cuerno Roto (HU-R6.68): desbloqueada y con ubicación fijada por el PO.
* Mejoras de sistemas R6.69–R6.75 (buffs en HUD, runa/respawn de la mina, diarias del Colmillo y fuegos fatuos, Senda v2, 3 misiones diarias con Tabernero y sets épicos de la torre): creadas y listas para RC; priorizar R6.72 (balance de la Senda) y R6.73/R6.71 (retención diaria), con R6.74/R6.75 como recompensa diaria de la torre. **EST-57** cubre los iconos de joyería y el body skin R15 de esos sets.
* Performance móvil y pruebas de carga.
* QA/verificación final de lo implementado.
* Aprobación final del copy beta (`BETA_COPY.md`), thumbnail/icono y links.

**Pendiente para 1.0:**

* EST-02/03/05 (enemigos, pueblo, arco) y pulido visual restante.
* Localización (decisión ES/EN).
* Métricas, soporte, moderación y política de datos.
* Criterios de salida de beta.

---

## 3. Fases

### 3.1 Beta abierta (ahora)

**Objetivo:** validar el loop completo con jugadores reales, encontrar bloqueantes y medir retención antes de comprometer un 1.0.

**Incluye:**

* Loop completo: crear PJ → hub → 5 pisos → jefe → cofre → recompensa → hub.
* Solo y party de 1–4; PC y móvil.
* 3 clases, 6 specs, 30 habilidades, loot, sets y nivel 20.
* Monetización de conveniencia existente, con copy claro y sin pay-to-win.
* Canales de feedback: `#reportar-bugs` e `#ideas-y-feedback`.

**P0 — bloqueantes de beta:**

| ID | Tema | Estado |
|---|---|---|
| R6.44 | Geometría, reintento de jefes, muerto inerte | Implementado y validado funcionalmente (2026-11-04); QA pendiente |
| R6.45 | Pools del Jotunn, salto y reset de arena en party | Implementado y validado funcionalmente (2026-11-04); QA pendiente |
| R6.46 | Ajustes de skills por clase | Implementado (reporte PO 2026-11-04); QA pendiente |
| R6.47 | Música de Jotunn | Fix reportado; QA de audio pendiente |
| R8d | Balance nivel 20 | Completo (confirmación PO 2026-10-23) |
| R9c | Balance fino | Diferida; no bloqueante (decisión PO 2026-11-04) |
| R6.10 | Menú in-game ESC | Implementado y validado funcionalmente (2026-11-04); QA pendiente |
| R2.2 | Avatar starter + cabeza del jugador | Implementado y validado funcionalmente (2026-11-04); QA pendiente |
| — | Prólogo + onboarding + quests | Implementado y validado funcionalmente (2026-11-04); QA/performance pendiente |
| — | Performance móvil | Pendiente |

**P1 — deseable en beta, no bloqueante:**

* EST-02/03/05 si el diseñador entrega a tiempo.
* QoL de UI, sonidos y feedback.
* **Sistema de misiones (adelanto de R10+):** `QUEST-01` framework + `QUEST-02` onboarding; implementado y validado funcionalmente (2026-11-04). Ver `QUEST_SYSTEM.md` y `HU/quest/`.
* **Mapa/Hub (HU-R6.49):** implementado (reporte PO 2026-11-06); QA pendiente. El mapa nuevo es el Hub activo y la decisión del mapa queda resuelta.
* **Misiones diarias del Tabernero (HU-R6.50 + HU-R6.73):** R6.50 implementada (reporte PO 2026-11-06; QA pendiente); R6.73 define el giver Tabernero y **3 misiones distintas por personaje/día** (antes 2). Polvo de escarcha (9 drops al 80 %) y cacería (6 enemigos normales, bandas por nivel; 12+ azul); abandonar permite reintentar, sin tablón. La racha de inicio de sesión queda como propuesta separada.
* **Tienda rotativa (HU-R6.51):** implementada (reporte PO 2026-11-06); QA pendiente. Mercader Errante con hasta 10 ítems/día por servidor compartido, 1 azul garantizado, azul extra 20 %, morado 3 % (máx. 1); pool morado limitado a joyería y armas del Jotunn; verdes de armadura/joyería, sin blancos; precios 700/1500/3000.
* **NPCs ambientales (HU-R6.52):** implementada (reporte PO 2026-11-06); QA pendiente. 8 aldeanos caminando en Valgard + 3 viajeros en los caminos; rutas server-side, sin interacción, sin target ni loot.
* **Valgard vivo (HU-R6.53 implementada, PO 2026-11-29):** 9 NPCs nuevos + perro, 5 microescenas, props/audio, 6 POIs en caminos y 8 coleccionables de lore con persistencia por personaje; usa placeholders hasta la aprobación de EST-52.
* **Revisión de modelos nuevos (HU-ESTETICA-52 aprobada y entregada):** paquete de 6 NPCs R15 100% body skin, 14 props y 6 POIs en Workspace.TestPlace; niños y perro descartados por PO; fauna pasiva diferida a P1; arte aprobado para integración directa en R6.53.
* **Bonos del tier azul (2/4 piezas) y joyería:** implementados en ITEMS-07/08 (reporte PO 2026-11-04); QA pendiente. Ver `HU-ITEMS-07` y `HU-ITEMS-08`.
* **R6.48 PoC de mapa aprobada (2026-11-04):** el mapa de terreno pueblo + Helada ya es el Hub activo mediante HU-R6.49; el pipeline sirve como base de v2. QA de mapa pendiente.
* Dificultades de dungeon y oleadas (si no retrasan P0).

**Criterios de salida de beta (para pasar a 1.0):**

* Cero bugs P0 abiertos durante 7 días consecutivos.
* Run completa sin softlocks en solo y party, PC y móvil.
* 6 specs viables a nivel 20; sin spec dominante.
* R6.10 y onboarding completos; controles claros.
* Performance estable en móvil de gama baja; sin caídas críticas.
* Compras idempotentes y sin grants perdidos.
* Sin pérdida de datos; backup/restore probado.
* D1/D7 con baseline de beta y objetivo acordado antes de 1.0.
* Canales de soporte y parches con cadencia definida.

**Checklist de apertura:**

* [ ] R6.44 verificada/QA (implementada y validada funcionalmente).
* [ ] R6.45 verificada/QA (implementada y validada funcionalmente).
* [ ] R6.46 verificada/QA (implementada según PO).
* [ ] R6.47 verificada/QA de audio (fix reportado).
* [ ] R8d completo; R9c diferida; monitoreo de balance en beta.
* [ ] R6.10, prólogo, onboarding y quests verificados (validados funcionalmente).
* [ ] R6.49–R6.52 verificadas/QA (mapa/Hub, diaria, tienda y NPCs ambientales).
* [ ] R2.2 verificada (implementada según PO).
* [ ] Copy de Roblox y Discord en modo beta.
* [ ] Analítica de Roblox activada (funnel, retención, crashes).
* [ ] Moderación y soporte cubiertos.
* [ ] Política de datos y compras publicada.
* [ ] Known issues y plan de rollback.
* [ ] Anuncios de beta programados.

### 3.2 1.0 — lanzamiento estable

**Objetivo:** convertir la beta en el lanzamiento oficial de la Helada.

**Criterios:**

* Todos los criterios de salida de beta cumplidos.
* Contenido base completo y pulido (incluye assets pendientes).
* Balance validado con datos de beta.
* Copy, tienda y experiencia de Roblox listos para release.
* Campaña de lanzamiento y anuncios de 1.0.

**No incluye:** contenido de la expansión de fuego; eso es v2.

### 3.2.1 Programa aprobado — Dopamina y mundo (post-beta/1.0)

**Aprobación PO:** 2026-11-12. No bloquea la beta actual; se implementa por sprints. Regla fija: **maestría de clase solo cosmética, sin daño ni stats**.

| Orden | HU | Contenido | Estado |
|---:|---|---|---|
| 1 | **R6.54** | Juice visual: level up dorado y loot con partículas; usa SFX existentes | Implementada (PO 2026-11-27); QA pendiente |
| 2 | **R6.55** | Mina Helada pública, enemigos existentes, vetas y diaria `mine` | Implementada (PO 2026-11-27); QA pendiente |
| 3 | **R6.56** | Red de piedras rúnicas, naufragio y viaje por 100 de oro | Implementada (PO 2026-11-27); QA pendiente |
| 4 | **R6.57** | Senda del Jotunn (ex Endless), oleadas infinitas, récord y leaderboard semanal | Implementada como “Senda del Jotunn”; mejoras en R6.62 |
| 5 | **R6.58** | Logros y títulos visibles, solo cosméticos | Implementada (PO 2026-11-27); QA pendiente |
| 6 | **R6.59** | Bestiario/Codex con enemigos, lore y lugares | Implementada (PO 2026-11-28); QA pendiente |
| 7 | **R6.60** | Maestría de clase cosmética, sin poder | Creada — lista para RC |
| 8 | **R6.61** | Caravanas atacadas, campamentos y facción Colmillo de Escarcha | Implementada (confirmación PO 2026-11-29); QA de campo pendiente de verificación |
| 9 | **R6.62** | Senda del Jotunn: orbes, XP automática, recompensas endgame y respawn seguro | Implementada (PO 2026-11-27); QA pendiente |
| 10 | **R6.63** | Cazador a 45 studs, aggro con persecución y rango enemigo máximo 40 | Implementada (PO 2026-11-27); QA pendiente |
| 11 | **R6.64** | Cooldowns separados de pociones de recuperación y buff, más fusión de stacks | Implementada (PO 2026-11-27); QA pendiente |
| 12 | **R6.65** | Paladín Castigo: Fe ardiente, alas de valquiria y conversión ATK→MATK | Implementada (PO 2026-11-27); QA pendiente |
| — | **EST-53** | Revisión de modelos de mina, runas, naufragio, eventos y maestría | Creada — lista para revisión |
| — | **EST-54** | Modelos y animaciones del Colmillo de Escarcha | Creada — lista para diseño |

**Secuencia:** R6.53 (POIs/coleccionables) y R6.54 primero; R6.55/R6.56 en paralelo; R6.57/R6.58 después; R6.59/R6.60 y R6.61 al final. R6.63 y R6.64 pueden ir en paralelo con R6.62. R6.53 es dependencia de R6.55/R6.56/R6.59/R6.61. EST-53 corre en paralelo y no bloquea la lógica.

**Reglas:** sin pay-to-win; leaderboard con recompensas cosméticas; Senda del Jotunn reemplaza la Cámara semanal; el teleport va a la entrada de la dungeon, nunca dentro de una run; los minerales de la mina no se acumulan fuera de la diaria; Puntería/arco del Cazador a 45 studs y enemigos ranged máximo 40; pociones de recuperación y buff con cooldowns separados; fusión de stacks compatibles hasta `maxStack`.

### 3.2.2 Pantallas de carga (aprobado 2026-11-27)

| HU | Contenido | Estado |
|---|---|---|
| **R6.66** | Pantalla de carga global con fondos, logo, barra, tips y Omitir | Implementada (PO 2026-11-27); QA pendiente |
| **EST-55** | Fondos de carga: 3 mundo + prólogo + Senda + Helada | Entregada; QA visual/aprobación pendiente |

### 3.2.3 Lore y campaña (borrador 2026-11-28)

| Documento | Contenido | Estado |
|---|---|---|
| **LORE.md** | Canon del décimo reino, la Brasa, el Silencio, el Jotunn, Valgard y el Colmillo | Aprobado por el PO (2026-11-28) |
| **QUEST_CAMPAIGN.md** | 5 capítulos (mundo + Helada), secundarias narrativas, NPCs/handoffs y Torre del Cuerno Roto | Aprobado por el PO (2026-11-28) |
| **R6.67** | Vertical slice del Capítulo 1: Eir, fragmento rúnico, `main_01_primer_eco`, 3 runas y 5 entradas de lore | Implementada (confirmación PO 2026-11-29) |
| **R6.68** | Torre del Cuerno Roto: 5 pisos abiertos, tambor, Skall + 2 brutos, cadena secundaria, reset diario y runa `RunicStone_Tower` | Lista para RC — ubicación fijada por el PO en el marcador (16767, 87.5, 16776); dependencias R6.61 y R6.67 satisfechas; EST-54 con placeholders |
| **EST-56** | Arte final de Eir, Brasa Menor, tres runas e iconos de Codex | Creada — lista para diseño; no bloquea R6.67 |

**Primer vertical slice:** Capítulo 1 — `intro_helada` + `main_01_primer_eco` + Eir + 3 runas + 5 entradas de Codex, sin sistemas nuevos.

**Reglas:** la campaña entrega XP/oro/ítems existentes, títulos y Codex; no entrega uniques ni poder exclusivo. La torre es mundo abierto, cooperativa y **diaria**; no reemplaza la Helada. Las secundarias narrativas (`side_tower_*`, Sighard, Brenna, Orm, Tove, Yrsa, Vigía) no son diarias ni campaña; el Guía no es el único NPC que da misiones.

### 3.2.4 Mejoras de sistemas aprobadas (2026-11-30)

| HU | Contenido | Estado |
|---|---|---|
| **R6.69** | Zona de buffs del jugador debajo del `PlayerFrame`: iconos, tiempo, stacks, tooltips, overflow y migración de Fe ardiente | Creada — lista para RC |
| **R6.70** | `RunicStone_Mine` como quinto destino de R6.56 y respawn reforzado de la Mina Helada (14–18 spawns, 18–25 s, tope 20) | Creada — lista para RC |
| **R6.71** | Tres variantes nuevas de la diaria del Tabernero: `frostfang_hunt` (5 arponeros + 5 merodeadores, o 3 brutos), `frostfang_howl` (8 sabuesos + 3 chamanes) y `wisp_gather` (6 Frascos de fuego fatuo de plantas); Colmillo desde nivel 5+; usa el sistema de R6.73 | Creada — lista para RC |
| **R6.72** | Senda del Jotunn v2: orbes compartidos a toda la party, carta “Vida extra”, cobrar y continuar cada 10 oleadas y cartas de mejora al 16% | Creada — lista para RC |
| **R6.73** | Sistema de **3 misiones diarias por personaje** (antes 2) y giver **Tabernero de Valgard**; migración desde R6.50, panel/tracker de 3 y 3 reclamos | Creada — lista para RC |
| **R6.74** | Set épico **Trofeo del Cuerno Roto** (pecho, pantalón, guantes): universal, BoP, stats fijos con rolls, mayor random ATK/MATK, bonos 2/3 y cofre final diario 60/40 sin smart loot | Creada — lista para RC; iconos/body skin listos |
| **R6.75** | Set épico **Reliquias de los Nueve** (collar + anillo ATK/MATK): universal, tradeable, stats fijos con rolls, bono 2 piezas y cofre del piso 4 diario 60/40 sin smart loot | Creada — lista para RC; iconos listos |
| **EST-57** | Iconos de joyería (collar, anillo ATK/MATK) y body skin R15 (shirt + pants) del Trofeo del Cuerno Roto; revisión de los 3 iconos de armadura ya entregados | Entregada; IDs registrados; QA visual pendiente |

**Reglas:** las diarias son **3 misiones distintas por personaje/día**, ofrecidas por el **Tabernero de Valgard** (R6.73), con una activa a la vez; las variantes de Colmillo están disponibles desde **nivel 5+** (los brutos desde 12+), porque la facción se rebalanceó a ~7–15 y la torre a 12–16; los orbes son un solo objeto con efecto a todos los vivos de la party, no un orbe por jugador; la carta “Vida extra” es personal y suma al contador de R6.28 con tope +3 por run; el cash-out no expulsa a la party al cobrar; las cartas porcentuales duplican su valor (8% → 16%) sin tocar el escalado enemigo; la piedra de la mina reutiliza la red y el anti-abuso de R6.56. **Todos los pisos, cofres y Skall de la torre resetean a diario**; los sets de R6.74/R6.75 son 60% de drop, sin smart loot ni morado garantizado; la armadura es **BoP** y la joyería **tradeable**.

### 3.3 v2.0 — Fuego/Lava (primera expansión gratuita)

**Objetivo:** abrir un bioma nuevo con identidad propia y una razón para volver.

**Hero feature:** bioma de fuego/lava con dungeon, enemigos, jefe y loot propios.

**Incluye (propuesta):**

* Nuevo bioma y ambientación (fuego/lava).
* Dungeon nueva o variante mayor con jefe propio.
* Enemigos, élite y mini-jefes del bioma.
* Loot, sets y cosméticos temáticos.
* Subida de nivel máximo (a definir: 25/30).
* Mini-actualizaciones v2.x con contenido acotado.

**No incluye:** clase nueva, PvP ni mundo abierto; eso va después.

### 3.4 Post-1.0 — backlog priorizado

> Orden propuesto, sujeto a capacidad y a datos de beta. No son HUs comprometidas.

| Prioridad | Tema | Qué implica | Depende de |
|---|---|---|---|
| P2 | **v2.0 Fuego/Lava** | Bioma, dungeon, jefe, loot, nivel máximo | 1.0 estable |
| P2 | **Profesiones** | Sistema horizontal de recolección/crafting o equivalente; no reemplaza combate | Economía e inventario estables |
| P2 | **Dificultades de dungeon** | Modos normal/heroico o escalado configurable | Balance R8d + datos de beta |
| P2 | **Oleadas PvE infinitas** | Implementada como Senda del Jotunn (R6.57); mejoras en R6.62 | Beta estable |
| P2 | **Clase nueva: Templario** | Clase + specs + skills + talentos + assets | 1.0 y pipeline de clases |
| P2 | **Subidas de nivel** | Nuevo cap y contenido por expansión | Cada expansión |
| P3 | **PvP** | Modo, mapas, balance aparte, anti-abuse | Balance PvE y clase nueva |
| P3 | **Clase nueva: Cambiaformas** | Clase + specs + skills + talentos + assets | Templario y capacidad |
| P3 | **Semi-mundo abierto** | Nuevos biomas, enemigos/bosses de mundo, misiones | 1.0 + v2 |
| P3 | **Personalización de PJ** | Más opciones cosméticas sin romper el equipo | Sistema de avatar estable |
| P3 | **Cosméticos y efectos** | Skins, auras, títulos, VFX/SFX | Monetización estable |
| P3 | **Localización** | ES/EN u otros idiomas | Copy y UI estables |

**Notas de secuencia:**

* **Profesiones** es un sistema; no debe competir con la expansión de fuego por capacidad.
* **PvP** requiere balance separado y no debe lanzarse antes de estabilizar PvE.
* **Semi-mundo abierto** es el ítem más grande del backlog; no se compromete hasta después de v2.
* Las **clases nuevas** (Templario, Cambiaformas) están en GDD §3 como post-MVP; cada una necesita su propia épica.

---

## 4. Reglas de priorización

1. **P0 primero:** nada de contenido nuevo mientras haya bloqueantes de beta.
2. **Beta = validar, no prometer:** el feedback y las métricas mandan sobre el roadmap.
3. **Una hero feature por actualización:** evita expansiones infladas.
4. **Sin fechas sin capacidad:** primero alcance y dependencias, después calendario.
5. **Gratis no significa sin costo:** cada expansión debe justificar su producción con retención/monetización cosmética.
6. **No romper el loop base:** loot, XP, economía, party y guardado son no negociables.

---

## 5. Gobernanza del roadmap

* Una idea entra como **propuesta** (problema, propuesta, impacto, dependencias).
* El PO decide si pasa a **backlog priorizado** o se descarta.
* Solo cuando se aprueba el alcance se crea la **HU** (y su RC, si aplica).
* Al cerrar cada fase se actualiza este roadmap y el historial del GDD.
* Los cambios de alcance se registran; no se sobrescribe el pasado.

---

## 6. Enlaces

* GDD: `GDD_ROBLOX_MVP.md` (§3 clases post-MVP, §14 fases, §16 métricas, §20 próximo paso).
* HUs: `HU/fases/`, `HU/estetica/`, `HU/items/`, `HU/assets/`, `HU/publicacion/`, `HU/tutorial/`.
* Anuncios de beta: `bots/DCVStudioOrganizer/HU/HU-BOT-01-Anuncios-Lanzamiento.md`.
* Beta y copy: `BETA_COPY.md` (a crear) y `HU-BOT-01` Anexo A (a actualizar a beta).

---

## 7. Historial

| Fecha | Cambio |
|---|---|
| 2026-10-27 | Creación del roadmap: decisión de beta abierta, ruta beta → 1.0 → v2 Fuego/Lava, backlog post-1.0 con profesiones, clases, niveles, biomas, PvP, mundo abierto y sistemas de retención. |
| 2026-10-27 | Se anotan dos propuestas: quest diaria + racha (retención) y afinidad de clase del tier azul (`HU-ITEMS-07`). |
| 2026-11-04 | **Validación funcional del PO:** tutorial, quests y prólogo funcionan; R9c se difiere por balance suficiente; R6.48 PoC de mapa aprobada; único bug abierto R6.47 (música de Jotunn). |
| 2026-11-04 | **HUs R6.49/R6.50/R6.51 creadas:** integración del mapa como Hub activo con zonas/banners; ácaros + misiones diarias del Guía (polvo de escarcha/cacería, 2 recompensas/día por personaje; abandonar permite reintentar); Mercader Errante con tienda rotativa diaria compartida por servidor. |
| 2026-11-05 | **HU-R6.52 creada:** NPCs ambientales caminando (8 aldeanos en Valgard + 3 viajeros en caminos), server-side, sin interacción, sin target ni loot; rutas con waypoints, pausas y recuperación, sin aparecer en dungeon. |
| 2026-11-06 | **R6.49–R6.52 implementadas (reporte PO 2026-11-06):** mapa/Hub integrado, diaria, tienda rotativa y NPCs ambientales; decisión de mapa resuelta. QA de las cuatro pendiente; R6.47 con fix reportado y QA de audio pendiente. |
| 2026-11-06 | **HU-R6.53 y HU-ESTETICA-52 creadas:** Valgard vivo (NPCs con rutinas, microescenas, props/audio, POIs y coleccionables) y compuerta de revisión de modelos nuevos para integrar arte final. |
| 2026-11-12 | **Programa Dopamina y mundo aprobado:** HUs R6.54–R6.61 + EST-53 creadas. Incluye juice, mina/diaria, piedras rúnicas, Endless semanal, logros/títulos, Codex, maestría cosmética y eventos de caravana/campamento. Maestría sin stats por decisión PO. |
| 2026-11-12 | **Senda del Jotunn implementada (ex Endless) y ajustes creados:** R6.62 (orbes, XP automática, recompensas endgame y respawn seguro), R6.63 (Puntería 45, aggro/chase y ranged enemigo máximo 40) y R6.64 (cooldowns separados de pociones + fusión de stacks). |
| 2026-11-06 | **HU-ESTETICA-52 aprobada y entregada:** staging completo en Studio (6 NPCs R15, 14 props, 6 POIs); niños y perro descartados por PO; fauna diferida a P1; arte listo para HU-R6.53. |
| 2026-11-29 | **R6.53 implementada y QA validado por el PO y jugadores:** Valgard vivo cerrado; bugs reportados corregidos. R6.67 desbloqueada para RC. |
| 2026-11-30 | **HUs R6.69–R6.72 creadas por pedido del PO:** zona de buffs bajo el `PlayerFrame`; `RunicStone_Mine` + respawn reforzado de la Mina; diarias del Colmillo y fuegos fatuos; Senda v2 con orbes compartidos, carta de vida extra, cobro sin salir y cartas al 16%. |
| 2026-12-01 | **HU-R6.73 creada:** sistema de **3 misiones diarias por personaje** (antes 2) y giver **Tabernero de Valgard**; migración desde R6.50, panel/tracker de 3 y 3 reclamos. |
| 2026-12-01 | **Ajuste PO (duración):** las cantidades x2.5 se aplican solo a las nuevas diarias del Colmillo (R6.71: `frostfang_hunt` 5+5 o 3 brutos; `frostfang_howl` 8 sabuesos + 3 chamanes). La cacería de la Helada queda en 6. Recompensas sin cambios. |
| 2026-12-01 | **HU-R6.74/R6.75 creadas:** sets épicos de la torre; **Trofeo del Cuerno Roto** (armadura BoP) y **Reliquias de los Nueve** (joyería tradeable); **todos los pisos y cofres de la torre pasan a reset diario**, 60% set, sin smart loot ni morado garantizado. |
| 2026-12-01 | **HU-ESTETICA-57 creada:** iconos de joyería de Reliquias de los Nueve y body skin R15 del Trofeo del Cuerno Roto; el Warlord es R6, así que se repinta sobre plantilla R15. Incluye revisión/renombre de los 3 iconos de armadura ya entregados. |
