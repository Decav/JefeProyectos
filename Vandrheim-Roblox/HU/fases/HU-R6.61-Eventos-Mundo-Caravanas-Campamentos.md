# HU-R6.61: Eventos de mundo — caravanas, campamentos y facción Colmillo de Escarcha (dev)

**Proyecto:** Vandrheim (Roblox MVP)
**Épica:** Mundo / Eventos / Retención
**Prioridad:** Media-Alta — actividad repeatable en los caminos y nueva facción enemiga
**Estado:** Implementada — base + ampliación Colmillo de Escarcha (confirmación PO 2026-11-29; QA de campo pendiente de verificación documentada)
**Tipo:** Eventos dinámicos + facción enemiga + campamentos (dev)
**Fase GDD:** Mundo / Hub / Actividades
**Depende de:** R6.49 (mapa), R6.53 (POIs/caminos), R6.55 (Mina Helada), R6.50 (diarias), R6.58 (logros/títulos), R6.59 (Codex), `EnemyService`, `EnemyConfig`, `NotificationService`, `DataService`, `WorldEventService`, HU-ESTETICA-53 (props de caravana/campamento), HU-ESTETICA-54 (modelos y animaciones del Colmillo; `HU/estetica/HU-ESTETICA-54-Modelos-Frostfang.md`; placeholders permitidos)
**No modifica:** stats de clases, loot base de la dungeon, economía general, quests existentes, dungeon instanciada, PvP ni balance de combate fuera de los enemigos nuevos.

---

### Narrativa (INVEST)

**Como** jugador,
**quiero** encontrar caravanas atacadas y campamentos de una facción enemiga con identidad propia mientras recorro Valgard,
**para** que los caminos tengan sorpresa, acción, enemigos nuevos y recompensas sin depender de la dungeon.

**Como** equipo,
**quiero** una facción de eventos que reutilice la IA y el framework existentes,
**para** agregar enemigos nuevos y actividades repeatables sin crear un sistema de combate paralelo.

---

### Descripción / Contexto

La versión original de R6.61 reutilizaba exclusivamente enemigos existentes y excluía enemigos nuevos. La ampliación del PO pide que la actividad tenga una **facción propia** y enemigos nuevos, no solo una variante de los monstruos de la Helada.

Se agrega la facción **Colmillo de Escarcha**: saqueadores humanos exiliados de Valgard que siguen al Jotunn y asaltan caravanas para conseguir suministros y ofrendas. No son bestias de hielo: usan pieles, hierro oxidado, cuernos y armas de escarcha. Esta identidad los separa de las familias de la dungeon y da a los caminos un antagonista reconocible.

La HU mantiene dos actividades:

* **Caravana atacada:** una caravana de Valgard recorre un tramo y es emboscada por oleadas del Colmillo. Los jugadores deben defender el carro.
* **Campamentos del Colmillo:** 3 campamentos públicos con enemigos nuevos, tambor de guerra y cofre de campaña.

**Criterio de hecho global:** la caravana aparece, avanza, es emboscada por oleadas del Colmillo y puede defenderse con recompensa; los campamentos tienen enemigos nuevos, tambor, respawn y cofre; el jefe de guerra aparece en el campamento mayor y como variante rara de caravana; todo es server-authoritative, no rompe la dungeon ni la economía y los enemigos nuevos usan la IA existente más mecánicas de evento acotadas.

---

### Facción: Colmillo de Escarcha

#### Identidad

* **Lore:** exiliados y saqueadores que sobreviven en los caminos helados. Atacan caravanas para obtener comida, hierro y ofrendas para el Jotunn. No son una nación ni una dungeon: son una banda oportunista con campamentos.
* **Paleta:** pieles oscuras, cuero gastado, hierro oxidado, azul escarcha y rojo apagado. Banderines con un colmillo blanco sobre tela oscura.
* **Silueta:** humanoides R15 con capas de piel, hombreras irregulares, cascos con cuernos y armas de hielo/hierro. El bruto y el jefe de guerra son más grandes y llevan armas a dos manos.
* **Voz/feedback:** tambores, cuernos y gruñidos; reutiliza SFX existentes. Sin nuevas líneas de voz.

#### Roster nuevo

> **Rebalanceo PO 2026-11-30:** la tabla siguiente conserva los valores **originales** de la primera implementación (niveles 19–22). El contenido se redujo después a un rango aproximado de **7–15** para que no sea endgame; la torre quedó en **12–16**. Los valores vigentes de nivel, HP, daño, XP y loot se leen de `EnemyConfig` en Studio y no se fijan en esta HU.

| Template | Nombre | Nivel original | HP | Daño | ATK/MATK | DEF/MDEF | Velocidad | Rango | Intervalo | Rol |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| `frostfang_raider` | Merodeador del Colmillo | 20 | 900 | 38 | ATK 40 | 18/10 | 14 | 10 | 1.6 s | Melee básico de oleada |
| `frostfang_harpooner` | Arponero del Colmillo | 20 | 650 | 32 | ATK 35 | 12/12 | 12 | 35 | 2.2 s | Ranged físico, mantiene distancia |
| `frostfang_shaman` | Chamán del Colmillo | 21 | 700 | 40 | MATK 45 | 10/20 | 12 | 30 | 2.4 s | Ranged mágico, prioridad táctica |
| `frostfang_brute` | Bruto del Colmillo | 21 | 2200 | 55 | ATK 60 | 30/15 | 11 | 12 | 2.2 s | Élite melee con golpe de área |
| `frostfang_warlord` | Jefe de Guerra del Colmillo | 22 | 3800 | 70 | ATK 75 | 35/20 | 12 | 12 | 2.0 s | Jefe de evento con cuerno y golpe de área |
| `frostfang_hound` | Sabueso del Colmillo | 19 | 500 | 25 | ATK 28 | 8/6 | 18 | 8 | 1.2 s | Melee rápido; reutiliza el lobo de escarcha con arnés |

**Valores iniciales:** las cifras son el punto de partida de balance; el dev puede ajustarlas ±15% en QA sin cambiar mecánicas ni identidad. **Actualización PO 2026-11-30:** el contenido ya no asume nivel 18+; se rebalanceó a un rango aproximado de **7–15** (torre 12–16). Los campamentos se ubican en caminos peligrosos, no junto al spawn.

#### Comportamiento e IA

* **Merodeador, arponero y chamán:** usan la IA existente `melee`/`ranged` de `EnemyService`. No se crea una IA general nueva.
* **Chamán:** ranged mágico con proyectil de escarcha; no cura ni aplica buffs en esta HU. Su rol es daño mágico a distancia y alta MDEF, no soporte.
* **Sabueso:** melee rápido; reutiliza el modelo del lobo de escarcha con arnés del Colmillo. Sin nueva IA de mascota.
* **Bruto:** melee normal + **Golpe de Guerra** cada 8 s: telegraph circular de 1.2 s, radio 8, 70 de daño. La mecánica la controla `WorldEventService` reutilizando el lenguaje de telegraphs de R6.18.
* **Jefe de Guerra:** melee normal + **Cuerno de Guerra** al 70% de HP (una vez): invoca 2 merodeadores; + **Golpe de Guerra** cada 9 s con radio 9 y 85 de daño. La mecánica la controla `WorldEventService`; no se agrega una IA de jefe nueva.
* **Saboteadores:** ciertos merodeadores reciben la orden de evento de atacar el carro. Al llegar, se detienen y golpean el carro cada 2 s; no persiguen jugadores mientras estén en modo saboteador. Es una orden de `WorldEventService`, no una IA nueva.
* **Sin pathfinding nuevo:** se reutiliza el pathfinding/aggro de `EnemyService`; los enemigos tienen leash al campamento o a la zona de emboscada.

#### Modelos y assets

* Base humanoide R15 compartida para los cinco humanoides; variaciones de casco, hombreras, capa, arma y escala.
* **Placeholders permitidos:** reutilizar `helada_frost_knight`/`helada_frost_archer` con recolores y accesorios de piel/hierro; el bruto puede escalar el knight y el jefe de guerra usar una variante con banderín. El sabueso reutiliza el lobo.
* **Arte final:** HU-ESTETICA-54 (`HU/estetica/HU-ESTETICA-54-Modelos-Frostfang.md`) con modelos, texturas, escalas y presupuestos. No bloquea la lógica; el dev integra placeholders y cambia `modelId` al recibir el arte.
* Sin animaciones nuevas obligatorias: familias `humanoid` melee/ranged y animaciones de miniboss existentes para los golpes de área. El arte final puede sumar animaciones únicas después.

---

### Especificaciones Técnicas / Contratos

#### 1. Caravana atacada

* **Frecuencia:** cada 20–35 min por servidor (configurable); una sola caravana activa; si no hay jugadores, se reprograma sin spawn.
* **Ruta:** tramo de `Río Escarchado`/`Avenida de los Antiguos`, sin entrar al Santuario, la Mina Helada ni la dungeon.
* **Composición:**
  * 1 carro de caravana con HP propio (BillboardGui de vida),
  * 2 NPCs de caravana (comerciante y guía) no targeteables por jugadores,
  * 2 guardias ambientales no combatientes (decorativos; no reciben friendly fire),
  * 3 oleadas de Colmillo de Escarcha.
* **Oleadas:**
  1. 3 merodeadores + 1 sabueso.
  2. 3 merodeadores + 2 arponeros + 1 chamán.
  3. 1 bruto + 2 merodeadores + 1 chamán; **25%** de probabilidad de que el bruto sea reemplazado por el Jefe de Guerra (config).
* **Carro:** 2500 HP. Cada oleada incluye 1 saboteador que llega al carro y lo golpea (50 de daño cada 2 s) hasta que lo maten o el carro caiga. El saboteador es uno de los merodeadores de la oleada, no un spawn adicional. El carro no ataca.
* **Flujo:**
  1. Aviso 30 s antes con ruta aproximada y nivel recomendado 10+.
  2. La caravana aparece y avanza por waypoints hasta el punto de emboscada.
  3. Se detiene, se anuncian las oleadas y comienza la defensa.
  4. Si el carro sobrevive a las 3 oleadas, llega al destino y se abre el cofre de caravana.
  5. Si el carro llega a 0 HP, el evento falla y se limpia sin recompensa mayor.
* **Duración máxima:** 6 min; si se excede, el evento falla y se limpia.
* **Participación:** daño a enemigos del evento, curación a participantes y proximidad; umbral mínimo configurable (5% del HP total o 10 s dentro de 80 studs). Sin contribution no hay recompensa.
* **Sin PvP ni friendly fire:** los jugadores no pueden dañar NPCs de caravana ni a otros jugadores.

#### 2. Campamentos del Colmillo

* **Cantidad:** 3 campamentos estáticos en caminos/POIs de la zona helada, sin bloquear rutas ni prompts.
* **Composición:**
  * **Campamento de Caza:** 4 merodeadores + 2 sabuesos + 1 arponero (7).
  * **Campamento de Guerra:** 5 merodeadores + 1 bruto + 1 chamán + 1 arponero (8).
  * **Campamento del Jefe de Guerra:** 4 merodeadores + 1 jefe de guerra + 1 chamán + 1 arponero (7).
* **Props:** tiendas, empalizada, cajas, fogata, estandartes, jaulas y **tambor de guerra**; usar EST-53 o placeholders.
* **Tambor de guerra:** `ProximityPrompt` de 2.5 s (hold) para destruirlo; se interrumpe si el jugador recibe daño. Mientras esté activo, el campamento invoca 2 merodeadores cada 20 s (máximo 1 refuerzo activo). Destruirlo detiene las invocaciones y habilita el cofre.
* **Cofre de campaña:** aparece al morir todos los enemigos y destruir el tambor. Es un cofre compartido con contribution por jugador; cada jugador elegible recibe su recompensa una vez por ciclo.
* **Respawn:** 4–6 min para campamentos normales; 10–12 min para el del Jefe de Guerra. Sin jefes fuera de esos campamentos.
* **Leash:** los enemigos no salen del radio del campamento (45 studs) ni persiguen hasta el spawn del Hub.
* **Sin dungeon ni instancia:** zona pública; no se puede reclamar dos veces en el mismo ciclo.

#### 3. Enemigos nuevos: contratos de configuración

* Agregar los seis templates a `EnemyConfig` con `modelId`, `ai`, `animationFamily`, stats, `attackRange`, `attackInterval`, `aggroRange`, `speed`, `xpReward`, `lootTable` y `facingOffset`.
* `lootTable`: `event_frostfang_common` para merodeador/arponero/chamán/sabueso; `event_frostfang_elite` para bruto; `event_frostfang_warlord` para jefe de guerra.
* Los loot tables referencian ítems existentes (verdes/azules, pociones, oro); no crean ítems de poder ni moneda nueva.
* El chamán usa `ai = "ranged"` con `matk` y proyectil de escarcha; no requiere un tipo de IA nuevo.
* El bruto y el jefe de guerra usan `ai = "melee"`; sus habilidades de área/cuerno se ejecutan desde `WorldEventService`, no desde una IA genérica.
* El sabueso reutiliza `modelId` del lobo de escarcha con un arnés visual; si el modelo final no existe, se usa el lobo base.
* Los modelos nuevos se integran por `modelId` cuando EST-54 los entregue; hasta entonces, placeholders permitidos y documentados.

#### 4. Recompensas

* **Caravana exitosa:** 80–120 oro, 300–500 XP, 1 ítem verde/azul de pool existente, 2 pociones; cofre compartido con contribution.
* **Caravana con Jefe de Guerra:** +50 oro y 1 ítem azul garantizado de pool existente (sin uniques).
* **Campamento normal:** 50–70 oro, 200–300 XP, 1 ítem verde/azul de pool existente, 1 poción.
* **Campamento del Jefe de Guerra:** 100–140 oro, 400–500 XP, 1 ítem azul garantizado de pool existente, 2 pociones.
* **Sin uniques de jefe, sin morados garantizados, sin ítems exclusivos de poder, sin moneda nueva.**
* Recompensa server-authoritative; no se puede reclamar dos veces por evento/ciclo.
* **Contribution:** daño, curación y proximidad; el soporte cuenta. Sin contribution no hay recompensa; no se puede reclamar desde el Hub.

#### 5. Estado, persistencia y anti-abuso

* Estado del evento en memoria del servidor; no cross-server para la caravana.
* **Tope diario por cuenta:** 3 recompensas de caravana + 3 cofres de campamento por día (UTC), configurables; se guardan en el perfil (`worldEvents.daily`) para evitar farmeo por server hopping. El contador se reinicia con la fecha diaria.
* Un evento activo por tipo; no acumular caravanas ni campamentos.
* Validar daño/cura/participación en servidor; no aceptar contribution del cliente.
* No se puede dañar la caravana siendo jugador; no hay PvP.
* No se puede farmear el mismo campamento sin respawn; cofre por ciclo y tope diario.
* Si el servidor se reinicia, la caravana y los campamentos se cancelan y se regeneran; los cofres no abiertos no generan grants pendientes ni recompensas offline. El jugador debe reclamar durante el ciclo activo.
* No ejecutar eventos en `Dungeon_Helada`; gate por `Workspace.Valgard`.

#### 6. UI y notificaciones

* Aviso de caravana 30 s antes y al inicio usando `NotificationService`; texto con ruta aproximada y nivel recomendado 10+.
* Barra de vida del carro con `BillboardGui` sobre el carro, visible solo durante el evento; sin ventana nueva.
* Barra de vida del Jefe de Guerra sobre el modelo, con el estilo de nameplate/boss existente; sin HUD nuevo.
* Tambor de guerra con `ProximityPrompt` de hold; reutiliza el patrón de minado de R6.55.
* Avisos de éxito/fallo y de contribution insuficiente; sin UI nueva.
* El campamento se descubre caminando; sin minimapa ni iconos permanentes. Señal visual: humo, banderines y cuerno.
* PC/móvil; textos cortos, legibles y sin tapar telegraphs.

#### 7. Integración con otros sistemas

* **Codex (R6.59):** agregar la facción y las seis entradas de enemigos; se desbloquean al ver/matar por primera vez. El Codex no otorga poder.
* **Logros/títulos (R6.58):** `Defensor de la Caravana` (1 defensa exitosa), `Rompe Campamentos` (5 campamentos limpiados) y `Verdugo del Jefe de Guerra` (matar al jefe). Títulos cosméticos.
* **Diaria (R6.50):** hook opcional para una contract diaria “defender una caravana o limpiar un campamento”; no bloquea la HU si R6.50 no está estable.
* **POIs (R6.53):** los campamentos se ubican cerca de POIs de camino, sin reemplazarlos ni tapar prompts.
* **Mina (R6.55) y Senda del Jotunn (R6.62):** sin interferencia; los eventos no se ejecutan en dungeon ni en la arena.
* **Economía:** sin moneda nueva; los ítems de recompensa salen de pools existentes.

#### 8. Rendimiento

* Limitar enemigos vivos por evento: máximo 10 en caravana, 8 por campamento; no acumular NPCs/enemigos si no hay jugadores.
* Cleanup al terminar, fallar o reiniciar; no loops huérfanos ni conexiones sin desconectar.
* Compatible con `StreamingEnabled`; no forzar carga de toda la zona.
* QA en solo/party, PC/móvil y servidor vacío; 4 jugadores con eventos simultáneos no deben degradar el rendimiento.

---

### Criterios de Aceptación (Gherkin)

#### Escenario 1: Caravana con facción nueva

* **GIVEN** un servidor con jugadores en el Hub
* **WHEN** llega el horario del evento
* **THEN** se anuncia la caravana con nivel recomendado
* **AND** aparece el carro y avanzan NPCs de caravana
* **AND** las oleadas usan merodeadores, arponeros, chamán, bruto y sabueso del Colmillo

#### Escenario 2: Defensa y saboteadores

* **GIVEN** la caravana detenida en la emboscada
* **WHEN** comienza una oleada
* **THEN** los enemigos atacan a jugadores y al carro según su rol
* **AND** el saboteador golpea el carro hasta que lo maten
* **AND** los NPCs de caravana no reciben friendly fire ni PvP

#### Escenario 3: Éxito de caravana

* **GIVEN** la caravana sobrevive a las tres oleadas
* **WHEN** termina el evento
* **THEN** el carro llega al destino, se abre el cofre y los participantes elegibles reciben recompensa
* **AND** no se puede reclamar dos veces

#### Escenario 4: Fallo de caravana

* **GIVEN** el carro llega a 0 HP o se agota el tiempo
* **WHEN** termina el evento
* **THEN** no hay recompensa mayor y el evento se limpia sin errores

#### Escenario 5: Jefe de Guerra en caravana

* **GIVEN** una caravana cuya tercera oleada sortea la variante de jefe
* **WHEN** aparece el Jefe de Guerra
* **THEN** usa Cuerno de Guerra al 70% de HP para invocar 2 merodeadores y Golpe de Guerra con telegraph
* **AND** al morir otorga la recompensa adicional configurada

#### Escenario 6: Campamento y tambor

* **GIVEN** un campamento del Colmillo con enemigos y tambor activo
* **WHEN** el jugador intenta limpiarlo
* **THEN** el tambor invoca refuerzos mientras esté activo
* **AND** al destruirlo con hold de 2.5 s se detienen las invocaciones
* **AND** al morir todos los enemigos aparece el cofre de campaña

#### Escenario 7: Campamento del Jefe de Guerra

* **GIVEN** el campamento mayor
* **WHEN** el jugador lo limpia
* **THEN** el Jefe de Guerra usa cuerno y golpe de área
* **AND** el cofre otorga la recompensa azul garantizada de pool existente
* **AND** el campamento respeta su respawn de 10–12 min

#### Escenario 8: Contribution y anti-leech

* **GIVEN** un jugador que no participó o se quedó en el Hub
* **WHEN** termina el evento o se abre el cofre
* **THEN** no recibe recompensa
* **AND** no puede reclamar desde el Hub
* **AND** el soporte que curó a participantes sí cuenta para contribution

#### Escenario 9: Tope diario

* **GIVEN** un jugador que ya reclamó 3 caravanas y 3 cofres de campamento en el día
* **WHEN** intenta reclamar otro
* **THEN** el servidor rechaza la recompensa con aviso
* **AND** el contador se reinicia al cambiar la fecha UTC

#### Escenario 10: Codex y logros

* **GIVEN** un jugador que ve o mata a un enemigo del Colmillo
* **WHEN** se actualiza el Codex
* **THEN** se desbloquea la entrada correspondiente
* **AND** las acciones de defensa/limpieza desbloquean los logros/títulos configurados

#### Escenario 11: Rendimiento y convivencia

* **GIVEN** una caravana o campamento activo
* **WHEN** se juega la dungeon, la Mina Helada, la Senda del Jotunn o quests
* **THEN** no hay interferencia, errores rojos ni NPCs acumulados
* **AND** el rendimiento se mantiene en PC y móvil

#### Escenario 12: Regresión

* **GIVEN** los eventos ampliados
* **WHEN** se juega Hub, Mina, Senda, quests y dungeon
* **THEN** todo sigue funcionando y no hay errores rojos

---

### Comportamiento Visual / UI-UX

* La caravana debe ser visible desde el camino: carro, banderines, humo y silueta de guardias.
* Los campamentos deben leerse como peligro: empalizada, humo, tambor y banderines del Colmillo.
* El Jefe de Guerra debe tener una silueta claramente mayor y un banderín distintivo.
* El anuncio debe ser claro pero no invasivo; sin minimapa ni marcadores permanentes.
* Las alas/VFX de otras HUs no se mezclan con los eventos; el Colmillo usa azul escarcha, hierro y rojo apagado.

---

### Alcance

#### Incluye

* Facción **Colmillo de Escarcha** con seis templates nuevos y modelos/placeholders.
* Caravana con tres oleadas, carro con HP, saboteadores y variante de Jefe de Guerra.
* Tres campamentos con composiciones distintas, tambor de guerra, cofre y respawn.
* Recompensas acotadas, contribution server-authoritative y tope diario.
* Anuncios, barras de vida, prompt de tambor y cleanup.
* Integración con Codex, logros/títulos y hook opcional de diaria.
* QA de solo/party, PC/móvil y servidor vacío.

#### No incluye

* IA general nueva, pathfinding nuevo o sistema de facciones/reputación.
* Dungeon, jefe de dungeon, PvP, friendly fire o daño a NPCs de caravana.
* Ítems exclusivos de poder, moneda nueva, uniques o morados garantizados.
* Minimapa, iconos permanentes o ventanas nuevas.
* SFX nuevos; se reutilizan los existentes.
* Modelos finales de la facción: se integran con EST-54; los placeholders no bloquean la lógica.

---

### Definition of Done (DoD)

* [ ] Seis templates nuevos en `EnemyConfig` con stats, modelos/placeholders, loot y comportamiento documentado.
* [ ] Caravana con tres oleadas, carro de 2500 HP, saboteadores, éxito/fallo y variante de Jefe de Guerra.
* [ ] Tres campamentos con composiciones distintas, tambor de guerra, cofre, respawn y leash.
* [ ] El Jefe de Guerra usa cuerno y golpe de área; el bruto usa golpe de área; el chamán es ranged mágico.
* [ ] Contribution server-authoritative; sin leech; tope diario de 3 caravanas + 3 cofres por cuenta.
* [ ] `worldEvents.daily` creado con default seguro y reset UTC; sin migración destructiva del perfil.
* [ ] Recompensas de pools existentes; sin ítems exclusivos de poder ni moneda nueva.
* [ ] Anuncios, barras de vida, prompt de tambor y cleanup funcionando en PC/móvil.
* [ ] Codex y logros/títulos integrados; hook de diaria evaluado.
* [ ] Sin errores rojos; rendimiento estable en solo/party y servidor vacío.
* [ ] El dev prepara el RC desde esta HU antes de programar (DEV_PROMPT).

---

### Decisiones por defecto

| Tema | Default |
|---|---|
| Facción | Colmillo de Escarcha; seis templates |
| Caravana | Cada 20–35 min; 3 oleadas; carro 2500 HP; 6 min máximo |
| Campamentos | 3; 7–8 enemigos; respawn 4–6 min; jefe 10–12 min |
| Tambor | Hold 2.5 s; refuerzos cada 20 s; obligatorio para el cofre |
| Jefe de Guerra | 25% en la tercera oleada de caravana; fijo en su campamento |
| Recompensas | Oro/XP + ítems verdes/azules existentes; azul garantizado en jefe |
| Tope diario | 3 caravanas + 3 cofres por cuenta (UTC) |
| PvP | No |
| Friendly fire | No |
| UI | Notificaciones, BillboardGui de vida y prompt; sin minimapa |
| Modelos | Placeholders hasta EST-54; arte final no bloquea lógica |

---

### Estimación (orientativa)

6–9 sesiones del dev: seis templates y placeholders, caravana con carro/saboteadores/oleadas, tres campamentos, tambor, jefe de guerra, recompensas/anti-abuso, Codex/logros y QA. La integración de modelos finales de EST-54 puede ir en paralelo.

---

### Historial

| Fecha | Cambio |
|---|---|
| 2026-11-12 | Creación de HU-R6.61: eventos de caravana atacada y campamentos enemigos con enemigos existentes, recompensas acotadas, contribution server-authoritative y sin PvP ni friendly fire. |
| 2026-11-25 | Ampliación PO: se agrega la facción **Colmillo de Escarcha** con seis enemigos nuevos, carro con HP y saboteadores, tambor de guerra, Jefe de Guerra con cuerno/golpe de área, tope diario, Codex y logros. Se reemplaza la restricción de "sin enemigos nuevos" por templates nuevos sobre la IA existente. |
| 2026-11-29 | **Implementada (confirmación PO):** base de caravanas/campamentos y ampliación Colmillo de Escarcha completas. QA de campo pendiente de verificación documentada. Desbloquea R6.68. |
| 2026-11-30 | **Rebalanceo de niveles (PO):** el Colmillo se redujo a un rango aproximado de **7–15** y la torre a **12–16** para que no sea contenido endgame. La tabla de roster se conserva como referencia original; los valores vigentes de nivel/HP/daño/XP/loot están en `EnemyConfig`. |
