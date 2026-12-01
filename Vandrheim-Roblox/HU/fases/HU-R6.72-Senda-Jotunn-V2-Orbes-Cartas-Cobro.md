# HU-R6.72: Senda del Jotunn v2 — orbes compartidos, carta de vida extra, cobro sin salir y cartas al 16%

**Proyecto:** Vandrheim (Roblox MVP)
**Épica:** Endgame / Retención / Balance
**Prioridad:** Alta — la Senda ya existe, pero el sustain, las cartas y el cash-out no acompañan el escalado
**Estado:** Creada — lista para RC
**Tipo:** Mejoras de modo existente + balance (dev)
**Fase GDD:** Endgame / Retención
**Depende de:** HU-R6.57 (Senda del Jotunn), HU-R6.62 (orbes, recompensas y respawn), HU-R6.28 (revives y `DeathPanel`), `EnemyService`, `ProgressionService`, `DataService`, `UIService`, `ItemConfig`, sistema de cartas de mejora existente
**Componentes observados:** arena de Senda del Jotunn, oleadas, orbes, cartas cada 5 oleadas, panel de cash-out cada 10, `revivesLeft`, `DeathPanel`, recompensas, escalado enemigo
**No modifica:** campaña de 5 pisos, enemigos/jefes, clases, stats base, economía base, leaderboard ni el escalado de enemigos (solo se tocan las cartas).

---

### Narrativa (INVEST)

**Como** jugador de endgame,
**quiero** que los orbes beneficien a toda mi party, tener una carta de vida extra, cobrar sin salir de la run y que las cartas de mejora suban el doble,
**para** que la Senda del Jotunn se sienta cooperativa, recompensante y con una progresión que no quede aplastada por el escalado enemigo.

**Como** equipo,
**quiero** ajustar el modo existente sin rehacerlo,
**para** mejorar la retención y el balance de la run sin tocar la campaña, los enemigos ni el resto de la economía.

---

### Descripción / Contexto

R6.57 implementó la Senda del Jotunn y R6.62 ajustó orbes, XP, recompensas y respawn. El PO reporta cuatro problemas nuevos:

1. **Orbes:** hoy el primero que toma el orbe recibe la curación. El PO quiere que el orbe beneficie a **toda la party**, sin generar un orbe por jugador.
2. **Vidas:** falta una carta de mejora que otorgue **1 vida extra**; las cartas salen cada 5 oleadas.
3. **Cash-out:** cada 10 oleadas solo se puede cobrar retirándose. El PO quiere **cobrar y continuar** la run sin salir.
4. **Cartas:** el escalado enemigo supera ampliamente al jugador; las cartas dan **8%** y no alcanzan. El PO pide **el doble: 16%**.

Esta HU reemplaza los puntos correspondientes de R6.62 y R6.57, sin cambiar la estructura de oleadas, enemigos ni jefes.

**Criterio de hecho global:** un orbe tomado por cualquier miembro cura a todos los vivos de la party una sola vez; la carta “Vida extra” otorga +1 revive personal (máx. +3 por run); el cash-out de cada 10 oleadas permite cobrar y continuar sin salir; y las cartas de mejora porcentual pasan de 8% a 16% (el doble), con el mismo stacking y sin tocar el escalado enemigo.

---

### Especificaciones Técnicas / Contratos

#### 1. Orbes compartidos con toda la party

* Un solo orbe por spawn; **no** se genera un orbe por jugador.
* Al tomarlo, el servidor aplica el efecto a **todos los miembros vivos de la party en la run**, incluido quien lo tomó.
* Efecto default: **20% del MaxHP** (vida) o **20% del MaxMP** (maná), configurable.
* Si un miembro está lleno, no recibe overflow; si está muerto, no recibe nada; si está fuera de la arena o desincronizado, se omite sin error.
* Una sola aplicación por orbe: si dos jugadores tocan el mismo orbe en el mismo frame, el servidor hace un claim atómico y aplica el efecto una vez.
* El orbe se consume y desaparece para todos; no queda un orbe “personal” rezagado.
* VFX/SFX existentes en cada miembro afectado; sin audio nuevo.
* En solo, el efecto es para el jugador (mismo 20%).
* El servidor valida picker, party y estado; el cliente no cura ni decide el efecto.
* Se reemplaza la regla de R6.62 “el primero que lo toma recibe la curación” por “todos los vivos de la party reciben”.

#### 2. Carta “Vida extra”

* Se agrega **“Vida extra”** al pool de cartas que aparece cada **5 oleadas**.
* Efecto: **+1 resurrección** para el jugador que elige la carta (`revivesLeft + 1`), usando el contador de run existente de R6.28.
* Tope: **+3 vidas extra por run** por jugador; al llegar al tope, la carta no se ofrece o se reemplaza por otra del pool (config).
* Es **personal**, no compartida: en party, cada jugador que la elija suma su propia vida extra.
* No otorga revives de Robux, no se acumula entre runs y no cambia el límite base de 3.
* Se consume con el flujo normal de `DeathPanel`/`RequestRespawn`; no crea un sistema de revive nuevo.
* Si toda la party está caída y nadie tiene revives, la run termina; la carta no rescata a la party entera.
* Icono: reutilizar `Icon_UI_death_revive` (existente); sin arte nuevo.
* Texto de carta: “Vida extra — +1 resurrección en esta run (máx. +3)”.
* No aparece en la primera oleada ni antes de la oleada 5; solo en los hitos de cartas.

#### 3. Cash-out con “cobrar y continuar”

* En cada hito de **10 oleadas**, el panel de cash-out ofrece tres opciones:
  1. **Cobrar y continuar:** acredita la recompensa y la run sigue en la arena; la siguiente oleada empieza tras una pausa breve.
  2. **Cobrar y salir:** acredita la recompensa, termina la run y vuelve al Hub.
  3. **Seguir sin cobrar:** no acredita ese hito y continúa; la recompensa de ese hito se pierde (el siguiente hito de +10 tiene la suya).
* **Cobrar no termina la run.** No hay teleport, recarga de arena ni instancia nueva al continuar.
* Las recompensas cobradas quedan aseguradas y **persisten si la party muere después**; se acreditan de forma idempotente (oro/XP/ítems) o se guardan en un stash de run que se entrega al salir/wipe, sin pérdida.
* Cada hito se puede cobrar **una sola vez**; no se puede reclamar dos veces el mismo hito ni volver a cobrarlo tras un rejoin.
* En party, decide el **líder de party**; los demás ven la elección y un temporizador de **20 s**. Si no hay elección al vencer, la run **continúa sin cobrar** (default seguro, no expulsa a nadie). Un miembro que quiera salir puede abandonar; sus recompensas ya cobradas se conservan.
* Si la party se limpia durante la pausa, la run termina con lo ya cobrado.
* Sin moneda nueva, sin ítems exclusivos y sin pay-to-win.

#### 4. Cartas de mejora al 16%

* Todas las cartas de mejora **porcentual** duplican su valor actual:
  * las que hoy dan **8%** pasan a **16%**;
  * si alguna carta da otro porcentaje (por ejemplo 5%), pasa a **10%**;
  * las cartas de valor fijo o utilidad (cooldown, rango, etc.) **no se tocan**.
* Se mantiene la misma regla de stacking, la misma rareza, el mismo pool y la misma cantidad de opciones.
* El texto de la carta debe mostrar el valor nuevo (16%) y el total acumulado.
* **No se cambia el escalado enemigo en esta HU.** Si 16% sigue siendo insuficiente, el siguiente paso es una HU de balance aparte; no se sigue duplicando a ciegas.
* Guardrail: si el sistema ya tiene un tope por stat/run, se conserva; si no lo tiene, el RC debe reportar el máximo alcanzable y el PO decide si hace falta un tope. No introducir un tope nuevo sin aprobación.
* QA de balance: medir DPS/TTK en oleadas 10/20/30 con una build estándar antes y después. Objetivo: un jugador que elige cartas ofensivas queda a **10–15%** del escalado efectivo enemigo, no a 50% por debajo. Registrar los números en el manifiesto.
* Las cartas afectadas se identifican en el RC (ATK, MATK, DEF, MaxHP, MaxMP, CRIT y cualquier otra porcentual del pool actual).

#### 5. UI y feedback

* Orbe compartido: VFX de curación/maná en cada miembro; un aviso breve “Party curada” solo si aporta claridad, sin spam.
* Carta “Vida extra”: icono de revive, texto claro y contador de vidas extra en el HUD de la run si ya existe; sin HUD nuevo permanente.
* Cash-out: tres botones claros, recompensa previsualizada, “Cobrar y continuar” como opción principal, “Cobrar y salir” secundaria y “Seguir sin cobrar” terciaria; botones táctiles ≥44 px.
* Cartas al 16%: el valor debe leerse sin ambigüedad; comparar con el valor anterior solo en el tooltip, no en el texto principal.
* PC/móvil; sin tapar la acción ni los telegraphs.

#### 6. Persistencia, anti-abuso y rendimiento

* Estado de la run en servidor: orbes, vidas extra, hitos cobrados y elección de cash-out; no aceptar decisiones del cliente.
* `revivesLeft` y vidas extra se reinician al iniciar una run; no persisten entre runs.
* Recompensas cobradas: idempotentes por `runId + hito`; no se duplican por rejoin o doble clic.
* Si el jugador se desconecta después de cobrar, la recompensa se conserva (grant inmediato o stash server-side).
* Limpieza de orbes, cartas y UI al terminar/abandonar; sin acumulación entre oleadas.
* QA en solo/party 1–4, PC/móvil y runs largas (40+ oleadas).

---

### Criterios de Aceptación (Gherkin)

#### Escenario 1: Orbe compartido en party

* **GIVEN** una party de 3 con vida/maná parciales
* **WHEN** un miembro toma un orbe de vida
* **THEN** los 3 miembros vivos recuperan 20% de MaxHP
* **AND** aparece un solo orbe, no uno por jugador

#### Escenario 2: Sin overflow ni resurrección

* **GIVEN** un miembro lleno y otro muerto
* **WHEN** se toma un orbe
* **THEN** el lleno no recibe overflow y el muerto no recibe nada
* **AND** los demás vivos sí reciben el efecto

#### Escenario 3: Claim atómico

* **GIVEN** dos jugadores tocan el mismo orbe en el mismo frame
* **WHEN** el servidor procesa el pickup
* **THEN** el efecto se aplica una sola vez
* **AND** el orbe desaparece para todos

#### Escenario 4: Carta de vida extra

* **GIVEN** una run en oleada 5, 10 o 15
* **WHEN** aparece el hito de cartas y el jugador elige “Vida extra”
* **THEN** `revivesLeft` sube en 1
* **AND** el texto indica el tope de +3 por run
* **AND** la carta no se ofrece si ya está en el tope

#### Escenario 5: Vida extra consumida

* **GIVEN** un jugador con una vida extra
* **WHEN** muere y usa Reaparecer
* **THEN** se consume una resurrección como cualquier revive de la run
* **AND** el contador baja correctamente

#### Escenario 6: Cobrar y continuar

* **GIVEN** una run que llega a la oleada 10
* **WHEN** el líder elige “Cobrar y continuar”
* **THEN** la recompensa se acredita y la run sigue en la arena
* **AND** la oleada 11 empieza sin salir ni recargar
* **AND** la recompensa se conserva si la party muere después

#### Escenario 7: Cobrar y salir

* **GIVEN** el panel de cash-out de la oleada 10
* **WHEN** el líder elige “Cobrar y salir”
* **THEN** la recompensa se acredita y la run termina
* **AND** el grupo vuelve al Hub

#### Escenario 8: Seguir sin cobrar

* **GIVEN** el panel de cash-out de la oleada 10
* **WHEN** el líder elige “Seguir sin cobrar” o vence el temporizador
* **THEN** la run continúa sin acreditar ese hito
* **AND** el siguiente hito de +10 sigue disponible

#### Escenario 9: Sin doble cobro

* **GIVEN** un hito ya cobrado
* **WHEN** el jugador intenta cobrarlo de nuevo o se reconecta
* **THEN** no se acredita dos veces
* **AND** el estado del hito se conserva

#### Escenario 10: Cartas al 16%

* **GIVEN** una carta de mejora que hoy da 8%
* **WHEN** se muestra y se elige
* **THEN** el valor es 16% y el texto lo refleja
* **AND** el stacking y la rareza no cambian

#### Escenario 11: Medición de balance

* **GIVEN** una build estándar en oleadas 10/20/30
* **WHEN** se comparan DPS/TTK antes y después del cambio
* **THEN** la brecha contra el escalado enemigo se reduce de forma medible
* **AND** no se modifican los enemigos ni su escalado

#### Escenario 12: Regresión

* **GIVEN** la Senda v2 activa
* **WHEN** se juega campaña, party, vendors, leaderboard y diarias
* **THEN** todo sigue funcionando y server-authoritative
* **AND** no hay errores rojos ni duplicados

---

### Comportamiento Visual / UI-UX

* El orbe compartido debe leerse como un evento de grupo: un solo objeto, efecto en todos.
* La carta “Vida extra” debe distinguirse de las cartas de stat y mostrar su tope.
* El cash-out debe dejar claro que “continuar” no pierde la recompensa y que “salir” termina la run.
* Las cartas al 16% deben verse más potentes sin romper la jerarquía visual del panel.
* El temporizador de 20 s del cash-out debe ser visible y no bloquear la lectura de la recompensa.
* En móvil, los tres botones deben caber sin scroll y ser tocables.

---

### Alcance

#### Incluye

* Orbes de vida/maná con efecto a toda la party viva, una sola aplicación.
* Carta “Vida extra” (+1 revive personal, máx. +3) en los hitos de cartas.
* Cash-out con “Cobrar y continuar”, “Cobrar y salir” y “Seguir sin cobrar”.
* Cartas de mejora porcentual al doble (8% → 16%).
* Persistencia idempotente de recompensas cobradas y QA de balance.
* QA solo/party, PC/móvil y runs largas.

#### No incluye

* Cambiar oleadas, enemigos, jefes o escalado enemigo.
* Revives de Robux nuevos, vidas extra permanentes o pay-to-win.
* Moneda, ítems o loot exclusivo nuevos.
* Leaderboard, récords o recompensas semanales.
* Rediseñar la arena o la estructura de la Senda.
* Un tope nuevo de stats sin aprobación del PO.

---

### Definition of Done (DoD)

* [ ] Orbe compartido: todos los vivos de la party reciben 20% HP/MP; sin orbes por jugador.
* [ ] Claim atómico; sin doble aplicación ni overflow.
* [ ] Carta “Vida extra” con +1 revive, tope +3 y consumo normal.
* [ ] Cash-out con cobrar/continuar, cobrar/salir y seguir sin cobrar.
* [ ] Recompensas cobradas persisten tras wipe y no se duplican por rejoin.
* [ ] Cartas porcentuales al 16% (o al doble de su valor actual), mismo stacking.
* [ ] Textos de cartas y panel actualizados; sin cambios al escalado enemigo.
* [ ] Medición DPS/TTK en oleadas 10/20/30 registrada en el manifiesto.
* [ ] QA solo/party 1–4, PC/móvil y runs 40+.
* [ ] Regresión de campaña, party, vendors, leaderboard y diarias.
* [ ] El dev prepara el RC desde esta HU antes de programar (DEV_PROMPT).

---

### Decisiones por defecto

| Tema | Default |
|---|---|
| Orbe | Uno solo; efecto a todos los vivos de la party |
| Curación | 20% MaxHP/MaxMP; sin overflow |
| Carta vida extra | +1 revive personal; máx. +3 por run |
| Hito de cartas | Cada 5 oleadas |
| Cash-out | Cada 10; cobrar+continuar / cobrar+salir / seguir sin cobrar |
| Decisión en party | Líder; timeout 20 s; default continuar sin cobrar |
| Recompensas cobradas | Persisten tras wipe; idempotentes por run+hito |
| Cartas | 8% → 16%; otras porcentuales al doble; fijas sin cambio |
| Escalado enemigo | Sin cambios en esta HU |
| Tope de stats | El existente; si no hay, el RC reporta y el PO decide |
| Persistencia de vidas extra | Solo por run; no entre runs |
| Audio/VFX | Existentes; sin assets nuevos |

---

### Estimación (orientativa)

2–3 sesiones del dev: orbes compartidos, carta de vida extra, cash-out con continuar, ajuste de cartas, persistencia idempotente, QA de balance y documentación.

---

### Historial

| Fecha | Cambio |
|---|---|
| 2026-11-30 | Creación de HU-R6.72 por pedido del PO: orbes compartidos a toda la party, carta “Vida extra”, cash-out con “cobrar y continuar” y cartas de mejora al 16% (el doble de 8%). |
