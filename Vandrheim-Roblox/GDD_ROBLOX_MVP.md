# Vandrheim — GDD MVP (Roblox Studio)

> Documento vivo. **Fuente de verdad** para desarrollo en Roblox Studio.
> Última actualización: 2026-12-01
> Decisiones del cuestionario de arquitectura/diseño **integradas y cerradas**.

---

## 1. Visión

RPG/MMO-like en **3ª persona** dentro de Roblox: se prioriza que **se sienta como un MMORPG tradicional** (tab-target, specs, talentos, gear, roles), no como un tycoon o simulator típico de la plataforma.

**Loop:**
pueblo hub → portal → mazmorra (instancia propia) → pisos → boss + cofre → pueblo (vender, equipar, talentos) → repetir.

**Principio de alcance:** vertical slice divertido primero; se permiten **pequeñas mejoras** si suben mucho la experiencia, sin inflar el MVP.

**Progresión:** media (varias horas hasta nivel 20, no un sprint de una sesión).

---

## 2. Plataforma y arquitectura

| Tema | Decisión |
|------|----------|
| Motor | Roblox Studio |
| Lenguaje | Luau (Server + Client) |
| Autoridad | **Server-authoritative** (daño, loot, oro, progresión) |
| Persistencia | DataStoreService (perfil, inventario, talentos, oro, clase) |
| Clientes | PC + móvil (UI escalable) |
| Avatar | **Cuerpo R15 Vandrheim Traveler Starter** por defecto (sin armadura) + **cabeza del jugador** + overrides de equipo/clase (R2.2 — implementado; verificación pendiente) |
| Monetización MVP | Conveniencia + cosmética; **4 fichas canjeables por Dev Products** (tercer slot, mochila +10, subasta +10, renombre) + revive; **sin Game Passes**; gameplay completable sin Robux (F2P vía oro/trade/subasta) |
| Slots de personaje | **2 por UserId** gratis; **3.º** con `token_slot3` (Dev Product o compra con oro); el slot es de cuenta |
| Seguridad | Nunca confiar en el cliente |

### 2.1 Modelo de mundo (cerrado)

| # | Decisión |
|---|----------|
| **1** | **Servidor público** en el pueblo: varios jugadores se ven e interactúan (chat, presencia). Coop de mazmorra **no** es obligatorio en el MVP. |
| **2** | Cada entrada a mazmorra = **instancia independiente** (run propia del jugador o de su party). |
| **3** | Futuro multiplayer: **ambas** (party de amigos + matchmaking), pero **primero solo party de amigos**. |
| **4** | Sistemas diseñados **multiplayer-ready** desde el inicio, aunque el MVP sea run individual. |
| **5** | **Pueblo y Dungeon = Places separados** (teleport entre Place hub y Place dungeon). |
| **6** | Pueblo **persistente** en sesión (comprar/vender/talento → portal). Zonas/áreas extra del mundo = **después**. |
| **7** | **Abandonar dungeon = terminar la run** (no se reanuda en el piso 3). |

#### Diagrama de instancias

```text
Place: Pueblo (servidor público)
├── Jugador A, B, C (se ven / interactúan)
│
└── Al entrar al portal → Teleport a Place: Dungeon
    ├── ReservedServer / instancia Run A → Jugador A (o party de A)
    └── ReservedServer / instancia Run B → Jugador B (o party de B)
```

> Implementación típica: **TeleportService + ReservedServer** por run. El Place de dungeon puede ser uno solo reutilizado por instancia.

---

## 3. Decisiones de juego (tabla maestra)

| Tema | Decisión cerrada |
|------|------------------|
| Prioridad de sensación | MMORPG/RPG tradicional en Roblox |
| Cámara / movimiento | WASD + 3ª persona tipo MMORPG; **correr por defecto**, tecla `U`/botón móvil alterna caminar |
| Velocidades | Correr `20` / caminar `10` studs/s (defaults iniciales, configurables) |
| Pisadas | Sonido por material (`Ice`, `Sand`, `Grass` + fallback); sincronizado con animación; `FootstepSystem` existente |
| Equipamiento visual | Los ítems equipados se reflejan en el avatar R15; pipeline + set inicial del Paladín en `HU-ESTETICA-01` |
| Atacar en movimiento | **Sí** |
| Auto-attack | **Sí** (con target seleccionado) |
| TAB | Enemigo válido **más cercano**; TAB cicla al siguiente |
| Click target | **Opcional** (además de TAB) |
| Skills de suelo (AoE) | Permitidas |
| Clases MVP | Paladín, Cazador, Clérigo |
| Clases post-MVP | Templario, Cambiaformas |
| Specs | 2 árboles por clase; **elegís una spec** (no mezclar skills de ambas) |
| Skills en barra | **4**, totalmente configurables por el jugador |
| Slots de uso de ítems | **2**, asignables desde inventario; teclas `Z` y `X` + botones móviles |
| Talentos / árbol | **3 ramas × ~3 nodos** por spec; prerequisitos directos + gates por puntos (4/8) y nivel (8/16); nodos `Passive` y `Skill` (enseñan habilidades); respec en pueblo con oro |
| Spec / respec | Solo pueblo, **cuesta oro** (no gratis, no permanente sin cambio) |
| Nivel máx. MVP | ~20 |
| Ritmo a lvl 20 | **Medio** (varias horas) |
| Puntos talento | 1 cada 2 niveles → ~10 a lvl 20 |
| Mazmorra MVP | Helada, 5 pisos |
| Layout pisos | Mismo **kit**, layout **generado/variado** |
| Enemigos por run | **Combinación** (plantilla + variación) |
| Dificultad | **Nivel fijo por piso** (no adaptativa al PJ) |
| Abandonar run | Termina la run |
| Packs solo | 1–3 (diseño) |
| Packs grupo (futuro) | 5+ |
| Loot solo vs grupo | Solo = base; grupo = más difícil + mejor loot |
| Loot delivery | **Automático al inventario** |
| UI de recompensa | Ventana/recompensa (no loot físico en el suelo) |
| Cofre | **Solo boss piso 5** |
| Stats de ítems | Base fija + **pequeñas variaciones aleatorias** |
| Ítems únicos | **Sí** (ej. armas/nombres de boss) |
| Bind | **Bind on Equip** |
| Trade entre jugadores | **Sí en el futuro** (no prioritario MVP) |
| Armadura | Cualquier clase puede equipar cualquier armadura |
| Slots | Casco, Pecho, Hombreras, Pantalón, Guantes + Anillo + Collar (+ arma/offhand) |
| Armas | Melee 1H/2H, ranged, varita; escudos |
| Rareza | Blanco, Verde, Azul, Morado |
| Inventario / stacking | `maxStack` configurable por ítem; pociones hasta 20; equipo 1; **20 slots = 20 pilas ocupadas**; uso/venta descuentan 1 unidad; R6.64 permite fusionar pilas compatibles al soltar/comprar/cargar |
| Req. nivel ítem | Sí |
| Creación PJ | **Solo nombre + clase**; cuerpo starter Vandrheim; cabeza del jugador (R2.2 — implementado) |
| Slots de PJ | **2 gratis** por UserId; **3.º** con `token_slot3` (Robux u oro) |
| Sexo / pelo / piel custom | **No** en MVP (lo trae el avatar) |
| Monetización | Conveniencia + cosmética con fichas canjeables; **sin pay-to-win**; juego completable sin Robux (2 PJs bastan) |
| Flexibilidad de alcance | Mantener GDD; **pequeñas mejoras** OK |

---

## 4. Clases y specs

| Clase | Spec A (única activa) | Spec B (única activa) | Rol |
|-------|----------------------|----------------------|-----|
| **Paladín** | Protector | Castigo | Tank / melee mágico |
| **Cazador** | Asalto | Puntería | Melee físico / ranged físico |
| **Clérigo** | Misericordia | Cólera | Heal / ranged mágico |

### Reglas de build (cerradas)

1. El jugador **elige una spec** (vía puntos de talento en un árbol).
2. **No** se usan skills activas de la otra spec a la vez (27-B).
3. Barra de **4 skills** = loadout **100% elegible** desde la **ventana de habilidades (spellbook)**, entre las aprendidas de **su spec** (+ basicas de clase si aplica). Skills de talento se aprenden en el árbol (R5.1).
4. Respec de talentos/spec: **solo en pueblo, con oro**.
5. Afinidad de armas = bonus, no hard-lock total (salvo que el balance lo pida después).

| Spec | Arma preferida |
|------|----------------|
| Protector | 1H + escudo |
| Castigo | 2H / 1H melee mágico |
| Asalto | 1H o 2H melee físico |
| Puntería | Arco / ballesta |
| Misericordia | Varita (+ escudo opcional) |
| Cólera | Varita |

**Catálogo de skills:** `SKILLS_CATALOG.md` (diseño canónico vigente, v2.6). 2 básicas/clase + 4/spec (2 por nivel + 2 por talento) = 30 skills; tipos en contenido: `Instant`, `GroundAoE`, `SelfAoE`, `DoT`, `Heal`, `Shield` y `TargetAoE` (R6.46, Ira divina); el framework soporta además `HealAoE` y `Buff`. Árbol WoW (3 ramas) y spellbook: HU-R5.1. Assets visuales: §17.

### Post-MVP

| Clase | Spec A | Spec B |
|-------|--------|--------|
| Templario | Filo | Runas |
| Cambiaformas | Bestia | Espíritu |

---

## 5. Combate

- Movimiento MMORPG + **auto-attack** con target.
- Correr por defecto; `U`/botón móvil alterna caminar, con animación y velocidad configurables (HU-R6.1).
- Pisadas locales sincronizadas con los apoyos de la animación y el material del suelo (HU-R6.1).
- **TAB**: más cercano válido → siguientes en ciclo.
- **Click** sobre enemigo: opcional.
- Cast / skills **mientras te movés** (salvo skills que por diseño pidan root más adelante).
- Cada skill: **maná + cooldown**. Skills data-driven desde `SKILLS_CATALOG.md` (ver §4).
- Server calcula daño, curas, threat, muerte.
- Muerte en dungeon: respawn en checkpoint del piso o entrada del piso (detalle fino en implementación); **salir del place = fin de run**.

### Escalado mazmorra

- Cada piso tiene **nivel de contenido fijo**.
- Pisos 1–4: élite/mini-boss al final (recomendado).
- Piso 5: boss + **cofre** (única fuente de cofre del MVP).

---

## 6. Progresión

| | |
|--|--|
| Cap | ~20 |
| Ritmo | Medio |
| Talentos | 1 punto cada 2 niveles (~10 puntos) |
| Skills | Desbloqueo: **básicas lvl 1; por spec: 2 por nivel (lvl 1 y 5) + 2 por talento**; 4 slots de barra + **ventana de habilidades** (spellbook) |
| Spec | Una activa; cambio vía respec en pueblo |

### Stats base

MaxHP, MaxMP, ATK, MATK, DEF, MDEF, CRIT.

---

## 7. Ítems y economía

### Generación de stats

- Cada ítem tiene **stats base fijos** de su template.
- Al dropear/craft (si hubiera): **roll menor** dentro de rangos (ej. ATK 8–10, a veces affix chico).
- **Ítems únicos** de boss con nombre propio (ej. “Espada de la Escarcha”) además del loot genérico.

### Stacking y capacidad de inventario

- `ItemConfig` define `stackable` y `maxStack`; no hay un máximo global hardcodeado.
- Default MVP: pociones `stackable=true`, `maxStack=20`; armas y armaduras `maxStack=1`.
- Los **20 slots representan 20 pilas ocupadas**, no 20 unidades. Una pila `x20` ocupa un slot.
- Comprar `qty` completa pilas existentes antes de crear otras; si no hay espacio para todas las unidades, la operación se rechaza completa.
- Usar o vender descuenta **1 unidad por acción**; la entrada se elimina al llegar a cero.
- La UI muestra la cantidad (`xN`) y `quantity` persiste; una entrada antigua sin cantidad se interpreta como `1`.
- Detalle técnico y criterios: `HU/fases/HU-R5.2-Inventario-Stacking.md`; implementación en nuevo `rc011`. No modifica `rc010`.
- **Fusión de pilas (R6.64):** al soltar una pila sobre otra compatible, al agregar ítems y al cargar/compactar, se completan pilas hasta `maxStack`; nunca se pierden ni duplican unidades.

### Bind

- **Bind on Equip**: al equipar queda ligado al personaje.
- Prepara el camino a trade futuro sin free-for-all de RMT fácil.
- Trade jugador-jugador = **post-MVP**, pero el flag de bind debe existir en data desde el día 1.

### Loot flow

```text
Kill mob / abrir cofre boss
  → servidor tira tabla
  → ítems + oro van al inventario
  → UI de recompensa / log (no pickups en el suelo)
```

- Cofre: **solo boss piso 5**.
- En grupo (futuro): reglas de need/greed o personal loot — definir en fase de party; data debe soportar “owner” del drop.

---

## 8. Mundo

### Place: Pueblo

- Servidor público, persistente en la sesión de juego.
- NPCs: consumibles, armas/armaduras, trainer/respec (+ opcional tutorial).
- Portal → teleporta al Place Dungeon (nueva instancia/run).
- Más zonas del “mundo” = expansión posterior.

### Place: Dungeon (Helada MVP)

- 5 pisos, **kit** común, **layouts variados/generados**.
- Enemigos: plantilla por piso + variación entre runs.
- Nivel de piso fijo (no escala al nivel del jugador).
- Salir / desconectar de la run = **run terminada** (progreso de piso no se guarda a medias).
- Progreso de personaje (XP, loot ya entregado, oro) **sí** persiste vía DataStore.

### Post-MVP mazmorras

Volcánica, Viento (mismo Place dungeon con bioma distinto o Places extra).

---

## 9. Creación de personaje

### Slots

| Slot | Acceso |
|------|--------|
| 1 y 2 | **Gratis** (MVP) |
| 3 | Dev Product repetible `token_slot3`; se desbloquea al canjear la ficha |

- **1 cuenta (UserId) → hasta 2 personajes** sin pagar; opcionalmente 3 con `token_slot3` (Robux u oro).
- Cada slot = perfil propio (clase, nombre, nivel, inventario, talentos, oro).
- Pantalla de selección de personaje al join si ya hay slots ocupados.
- Borrar un PJ libera el slot (confirmación fuerte).

### Flujo de creación (por slot vacío)

1. Elegir **clase** (Paladín / Cazador / Clérigo).
2. Elegir **nombre** in-game (display del personaje en Vandrheim).
3. **Apariencia** = cuerpo R15 Vandrheim Traveler Starter + cabeza del jugador (sin editor de pelo/piel propio; R2.2 — implementado; verificación pendiente).

No hay selección de sexo/cuerpo custom en el MVP: el cuerpo lo define Vandrheim y la cabeza viene del avatar del usuario.

---

## 10. Multiplayer roadmap

| Fase | Qué |
|------|-----|
| **MVP** | Pueblo compartido; dungeon **solo** (1 jugador por run); sistemas listos para N jugadores |
| **v1 party** | Invitar **amigos**, reserved server compartido, packs 5+, loot/dificultad de grupo |
| **v1.x** | Matchmaking con desconocidos (mismas reglas de instancia) |
| **Luego** | Trade entre jugadores (respetando Bind on Equip) |

Diseño de bosses y roles asume party **2–4** aunque el MVP se juegue solo.

---

## 11. Monetización

| | |
|--|--|
| Permitido | Cosméticos (skins de arma, auras, títulos visuales, etc.) |
| Permitido (convenience) | **Fichas canjeables:** `token_slot3`, `token_bag`, `token_auction` y `token_rename` (compra con Robux o con oro; HU-ECONOMIA-04) |
| Permitido (convenience, decisión PO 2026-10-19) | **Revive 49 Robux** tras 3 resurrecciones gratis por run (HU-R6.28) |
| Gratis siempre | **2 slots** de personaje + todo el contenido PvE |
| Prohibido en diseño | Pay-to-win / power / loot mejor de pago |
| Principio | **El juego se completa bien con 0 Robux** (2 PJs bastan) |

- El 3.er slot es **convenience** (alt/reroll), no poder.
- El **revive de 49 Robux** (R6.28) es conveniencia acotada: 3 resurrecciones gratis por run garantizan juego completo sin Robux; el pago solo extiende la run actual (sin ventaja persistente ni "pay-to-progress" reabierto).
- DataService debe modelar `characters[1..maxSlots]` con `maxSlots = 2 o 3`; el servidor aplica `maxSlots = 3` al canjear `token_slot3` y fijar `perks.slot3 = true` en la cuenta.
- Las compras Robux de tokens se registran idempotentemente en un buzón de cuenta por `UserId`; el jugador reclama cada ficha en un personaje existente.
- `token_slot3` y el límite de anuncios de `token_auction` son por cuenta; `token_bag` y `token_rename` aplican solo al personaje que canjea la ficha.
- Cosméticos pueden ir después; el flag de slot 3 conviene dejarlo desde R2.
- **Beta abierta (decisión PO 2026-10-27):** se mantiene la monetización de conveniencia existente; no se agrega acceso pago a contenido ni pay-to-win. Las compras deben ser idempotentes y con recibo validado. El progreso de la beta se conserva salvo incidente crítico; si hubiera un wipe, se avisa con antelación y se compensa. El copy de tienda y anuncios debe decir **“Beta abierta”** y aclarar que el contenido, el balance y la economía pueden cambiar.

---

## 12. Arquitectura técnica Roblox

### Places

```text
Experience
├── Place_Hub      (Pueblo — servidores públicos)
└── Place_Dungeon  (Mazmorra — reserved servers por run)
```

### Carpetas sugeridas (por Place o en paquetes compartidos)

```text
ReplicatedStorage/
  Shared/     -- enums, net contracts, utils
  Config/     -- Class, Skill, Talent, Item, DungeonFloor, LootTables
ServerScriptService/
  Services/   -- Data, Combat, Skill, Inventory, Talent, Dungeon, Loot, Vendor, Party
  Data/       -- profile load/save, bind flags
StarterPlayerScripts/
  -- input MMORPG, cámara, targeting (TAB+click), auto-attack client predict opcional
StarterGui/
  -- HUD, skill bar 4, target frame, inventory, reward popup, class create
```

### Servicios core

| Servicio | Rol |
|----------|-----|
| DataService | DataStore: lista de personajes (2–3 slots), activo, clase, nombre, nivel, talentos, inv, oro, bind |
| ClassService | Spec activa, stats |
| CombatService | Auto-attack ticks, daño, threat (server) |
| SkillService | Cast validate, CD, maná, AoE |
| InventoryService | Equip, BoE bind, req nivel, rolls de stats |
| TalentService | Puntos, una spec, respec oro |
| DungeonService | Start run, reserved server, pisos, exit=abandon |
| LootService | Tablas, uniques, auto-grant, reward UI payload |
| VendorService | Compra/venta |
| PartyService | Stub en MVP; invite amigos post-MVP |

### Networking

- Cliente envía **intenciones** (RequestCast, RequestEquip, RequestEnterDungeon…).
- Servidor valida y replica estado.
- Teleport a dungeon con **teleport data** (runId, partyId, floor seed).

### Generación de layout (piso)

- Seed por run → elige salas/conectores del **kit Helada**.
- Spawns de packs según presupuesto del piso (nivel fijo).
- Boss room fija al final del grafo del piso 5 (o de cada piso si hay mini-boss).

---

## 13. Alcance MVP

### Incluye

- Place Hub público + Place Dungeon instanciado  
- Creación: nombre + clase; avatar R15 del jugador  
- **2 slots de PJ gratis**; 3.º desbloqueable con `token_slot3` (Robux u oro)

- 3 clases × 2 specs (una activa) × árbol de talentos de 3 ramas  
- Skills aprendidas por nivel/talento, 4 skills configurables, auto-attack, TAB + click opcional  
- Inventario, **stacking configurable**, BoE, rarezas, rolls menores, uniques de boss  
- Movimiento correr/caminar + pisadas por material (HU-R6.1)  
- 2 slots rápidos genéricos para usar ítems (`Z`/`X`) (HU-R6.2)  
- Loot auto + UI recompensa; cofre solo boss 5  
- Helada 5 pisos, kit + layout variado, nivel fijo por piso  
- NPCs hub (vendor + respec mínimo)  
- DataStore  
- UI usable en PC (móvil básico)  
- Código listo para party de amigos (aunque no shippee coop completo si falta tiempo)

### No incluye (explícito)

- Matchmaking aleatorio  
- Reanudar run a mitad  
- Loot en el suelo  
- Editor de apariencia propio  
- Mezclar skills de las dos specs  
- Trade en vivo  
- Pay-to-progress  
- Templario / Cambiaformas / Volcán / Viento  
- Mundo abierto con muchas zonas  

---

## 14. Plan de desarrollo

| Fase | Estado | Entrega | Criterio hecho |
|------|--------|---------|----------------|
| **R0** | **Completo** (2026-08-12) | 2 Places, carpetas, DataService stub, spawn hub, cámara 3ª MMORPG | Caminás por el pueblo |
| **R1** | **Completo** (2026-08-12) | Targeting TAB+click, auto-attack, 1 dummy, HP server | Matás dummy |
| **R2** | **Completo** (2026-08-12) | Creación nombre+clase, **2 slots**, select PJ, persistencia, stats por clase | Rejoin elige/mantiene PJ; stub slot 3 Robux |
| **R3** | **Completo** (2026-08-12) | Skill framework 4 slots, maná/CD, 1 AoE suelo | Skills data-driven |
| **R3.1** | **Completo** (2026-08-12) | Fix cámara WoW-like (LockCenter+GetMouseDelta, pitch 1:1, crosshair) | Cámara sin teleport de cursor |
| **R3.2** | **Completo** (2026-08-26) | Fix targeting TAB (sin PlayerList) + colisión/distancia de cámara | TAB cicla enemigos y la cámara no atraviesa paredes |
| **R3.3** | **Completo** (2026-08-26) | Indicador visual de target (contorno + flecha) | El target se identifica al instante entre enemigos iguales |
| **R4** | **Completo** (2026-08-12) | Inventario + equip + BoE + rolls + rareza | Equip cambia stats |
| **R5** | **Completo** (2026-08-12) | Vendors + oro + respec | Loop económico mínimo |
| **R5.1** | **Completo** (2026-08-22) | Árbol de talentos WoW + spellbook + skills por nivel/talento | Build con progresión y loadout configurable |
| **R5.2** | **Completo** (2026-08-22) | Stacking configurable: 20 pilas, cantidades visibles, uso/venta unitarios | Inventario agrupa unidades sin duplicar ni perder datos |
| **R6** | **Completo** (2026-08-22) | Teleport dungeon, reserved server, 5 pisos kit+seed, exit=abandon | Run completa solo |
| **R6.1** | **Completo** (2026-08-23) | Correr por defecto, toggle caminar U/botón móvil, animaciones y pisadas sincronizadas por material | Movimiento y audio calzan con cada apoyo |
| **R6.2** | **Completo** (2026-08-26) | 2 slots de uso de ítems Z/X + reset de nivel debug en Studio | Ítems utilizables accesibles sin abrir inventario; QA puede repetir progresión desde nivel 1 |
| **R6.3** | **Completo original** (2026-08-26); catálogo en revisión por R6.39 | Variantes de layout iniciales; Corredor se retira y Caverna/Salón permanecen | Variedad espacial sin una variante incómoda |
| **R6.4** | **Completo** (2026-08-26) | Topología ramificada + puertas selladas | Los pisos se exploran, no se corren en línea recta |
| **R6.5** | **Completo** (2026-08-26) | UI: barra de XP, mochila (B) y equipo (C) separados + stats | El jugador ve su progreso y su build sin ventanas apretadas |
| **R6.6** | **Completo** (2026-08-26) | Animaciones de combate del jugador (auto-attack y skills) | Cada golpe/cast tiene su animación; base para pruebas |
| **R6.7** | **Completo** (framework — según docs del dev: `EnemyAnimationService` + PROJECT_ARCHITECTURE; el contenido de animaciones se produce con Moon Animator por familia/enemigo) | Cada tipo de enemigo se anima según su cuerpo; reemplazo por config |
| **R6.8** | **Completo** (2026-08-26) | VFX básico de combate: proyectiles ranged, hits, números de daño y muerte de enemigos | El combate se siente contundente sin assets externos |
| **R6.9** | **Completo** (2026-08-26) | AoE: zonas de suelo persistentes (daño en el tiempo) + SelfAoE alrededor del jugador | Consagración/Ira divina vs Torbellino se sienten distintas |
| **R6.10** | **Implementado** (reporte PO 2026-10-27; QA/verificación pendiente) | Menú in-game (ESC): volver a selección de PJ funcional + placeholders volumen/gráficos/UI | Probar varias clases sin salir del juego |
| **R6.39** | Completo (confirmación PO 2026-10-23) | Retirar Corredor y rediseñar ambiente, iluminación y decoración; PoC Terrain/híbrido | Dungeon Helada cómoda, ambientada y con identidad por piso |
| **EST-01** | **Completo** (2026-08-26) | Equipamiento visible en avatar + 8 modelos iniciales del Paladín | Equipar cambia también la apariencia del personaje |
| **EST-02** | Pendiente | Modelos 3D de los enemigos de la Helada (7 bases + 5 elites) | Cada piso tiene enemigos y mini-bosses reconocibles |
| **EST-03** | Pendiente | Estructuras del pueblo nórdico: casas, caminos, límites, entradas y decoraciones | El hub se ve como un asentamiento nórdico coherente |
| **EST-04** | Pendiente | Diseño completo de UI (dirección "Hearthbound Gold"): sistema visual + 12 pantallas (incl. móvil) + componentes/assets | La interfaz tiene identidad nórdica cálida y es implementable por el dev |
| **EST-05** | Pendiente | Arco del Cazador: modelo 3D (diseñador) + integración como ítem (dev, pipeline EST-01) | Cazador equipa arco visible y funcional para pruebas |
| **R7** | **Completo** (2026-08-26) | Boss piso 5 + cofre + uniques + reward UI | Loop de botín cierra |
| **R8** | **Completo** (R8a–c 2026-09; R8d confirmado 2026-10-23) | 3 clases jugables (skills/talentos MVP) | Builds distintas |
| **R8a** | **Completo** (2026-09-11) | Paladín completo: 10 skills + árboles finales (Protector/Castigo) + soporte MATKMult + **VFX únicos client-side por skillId** | Paladín jugable de punta a punta con 2 builds |
| **R8b** | **Completo** (2026-09-11) | Cazador completo (Asalto + Puntería) + VFX por skillId | Cazador jugable con builds melee y ranged; iconos finales pendientes de carga/registro |
| **R8c** | **Completo** (2026-09-18) | Clérigo completo (Misericordia + Cólera) + VFX por skillId | Clérigo jugable con builds heal y dps; QA cerrado según reporte |
| **R8d** | **Completo** (confirmación PO 2026-10-23) | Balance de números + assets (iconos 30) + QA a nivel 20 — **HU-R8d cerrada** | Las 6 specs se sienten distintas y el arco a 20 funciona |
| **R9** | En cierre — R9c diferida (decisión PO 2026-11-04) | Party/matchmaking (R9a), audio/polish (R9b) y balance fino (R9c, contingencia post-beta) | Demo estable |
| **R10+** | Backlog propuesto, post-lanzamiento y sin priorizar | Expansión a semi-mundo abierto (nuevos biomas, enemigos y bosses de mundo, misiones); profesiones; progresión ampliada (subir el nivel máximo, nuevas habilidades/talentos e ítems); ampliar creación/personalización de personajes; PvP; modo PvE de oleadas infinitas con recompensas; selección de dificultad en dungeons; efectos y otros cosméticos | Ideas PO; prioridad y dependencias en `ROADMAP.md`; crear HUs solo al aprobar alcance |

> **Beta abierta (decisión PO 2026-10-27):** la Helada se lanza primero como **beta abierta**, no como 1.0. La ruta beta → 1.0 → v2 Fuego/Lava y el backlog post-1.0 viven en `ROADMAP.md`.

> **R6 se ejecuta en 2 HUs:** `HU/fases/HU-R6a-Dungeon-Preparacion.md` (enemigos, pisos, layout por seed, XP/leveling, respawn + arena de prueba) → `HU/fases/HU-R6b-Dungeon-Core.md` (teleport + ReservedServer, run lifecycle, exit). Criterio R6: *run completa solo*.
> **R8 se ejecuta en 4 HUs:** R8a (Paladín) → R8b (Cazador) → R8c (Clérigo) → R8d (balance + assets + QA). Criterio R8: *builds distintas*.

HUs formales: `Vandrheim-Roblox/HU/` organizadas por épica: `fases/` (`HU-R0`, `HU-R1`, …, fases de producción y bugfixes), `estetica/` (`HU-ESTETICA-*`), `items/` (`HU-ITEMS-*`), `assets/` (`HU-ASSETS`, `HU-SFX-*`) y `publicacion/` (`HU-PUBLICAR-*`). Plantilla: `HU-TEMPLATE.md`.
RCs (requerimientos técnicos por HU): plantilla en `RC-TEMPLATE.md`; numeración `rc001`, `rc002`, … (formato comentario Luau).
Prompt de implementación (dev): `DEV_PROMPT.md` — obliga a generar el RC desde la HU antes de codificar.
  
### Defaults cerrados R1 (registro)

| Tema | Default |
|------|---------|
| Rango melee | 12 studs |
| Intervalo auto-attack | ~1.5 s |
| Daño R1 | Plano (ej. 10); sin stats de clase |
| HP dummy / jugador | 100 / 100 |
| Fuera de rango | Deja de atacar (sin chase player) |
| Dummy pega | No en R1 |
| Respawn dummy | ~5 s mismo sitio |  
> **Actualización 2026-11-12:** el comportamiento “fuera de rango sin chase” era un default de R1. R6.19/R6.63 establecen que los enemigos atacados toman aggro y persiguen; el Cazador de Puntería/arco usa 45 studs y los enemigos ranged tienen un máximo de 40. R6.64 separa los cooldowns de pociones de recuperación y buff y permite fusionar stacks compatibles.
  
### Defaults cerrados R2 (registro)

Ver `HU/fases/HU-R2-Creacion-Personaje-Slots.md`. Resumen: 2 slots gratis; 3.º stub Robux; create = nombre + clase; gate sin PJ activo; DataStore por UserId.  
  
**Nota producción:** R0 completo. R1 completo. Siguiente: **R2**.  
  

---

## 15. Riesgos

1. Reserved servers + teleport mal hechos → runs rotas.  
2. Layout procedural sin buenas piezas de kit → pisos vacíos o unfair.  
3. Auto-attack + lag → debe ser server-tick claro.  
4. BoE + futuro trade: definir bien el flag desde día 1.  
5. Spec única + 4 skills flexibles: contenido de skills debe bastar por spec.  
6. Scope creep de party/matchmaking antes de que el solo divierta.

---

## 16. Métricas de éxito MVP

- Entrá al pueblo, creás PJ, completás una Helada y volvés con loot sin tutorial largo.  
- Auto-attack + TAB se sienten de MMO, no de clicker.  
- Al menos 2 specs (entre clases) se sienten distintas.  
- Abandonar run es claro y no corrompe el save.  
- Llegar a ~20 es un arco de varias sesiones, no un día ni un mes.

### Métricas de beta abierta (2026-10-27)

- **D1/D7:** medir baseline en la primera semana y acordar objetivo antes de 1.0.
- **Runs completadas:** porcentaje de runs que llegan al cofre sin softlock, en solo y party.
- **Estabilidad:** crashes/errores por sesión y tiempo de carga en PC y móvil.
- **Progresión:** tiempo real a nivel 20 y abandono por piso.
- **Party/matchmaking:** uso, tiempos de espera y runs completadas en grupo.
- **Bugs:** P0/P1 abiertos por semana y tiempo de resolución.
- **Monetización:** recibos procesados, grants pendientes y reembolsos.
- **Feedback:** volumen y temas de `#ideas-y-feedback` / `#reportar-bugs`.

---

## 17. Assets: animaciones e iconos

> Política completa: `ASSETS_POLICY.md`. Resumen operativo:

- **Placeholders hasta R8/R9:** animaciones default de Roblox + iconos "color + inicial" (sin assets reales). Reemplazables solo cambiando `iconId`/`animationId` en config (nunca código).
- **Fuentes:** Marketplace gratuito (con crédito/licencia) + **desarrollo propio** (Animation Editor, rig R15); compra solo con decisión explícita de producto.
- **Regla de oro:** todo asset con fuente clara y licencia respetada; registro obligatorio (`ASSETS_REGISTRY` en ASSETS_POLICY.md). Prohibido material sin licencia.
- **Estructura:** `ReplicatedStorage/Assets/` (Animations/ Icons/ VFX/ SFX) con naming `Anims_<tipo>_<clase>_<spec>_<skill>` / `Icon_<skill|item>_<id>`.
- **SFX movimiento:** `FootstepSystem` reutiliza sonidos existentes por material; R6.1 sincroniza su reproducción con las animaciones sin enviar un evento por cada pisada.
- **Equipamiento visual:** `HU-ESTETICA-01` crea espada 1H, escudo, espadón 2H, casco, pecho, hombreras, piernas y guantes del Paladín, y los integra al avatar R15 desde `ItemConfig`.
- **Cantidad R8:** límite 1 animación por skillType + variantes por spec solo si sobran sesiones (evitar 1 anim por skill).
- **VFX:** básico sin assets (R6.8, R6.9 completas) + **partículas reales confirmadas** (dev); **VFX únicos por skill en cada HU de clase** (R8a/b/c); SFX en R9.
- **Criterio de aceptación de assets:** incluidos en DoD de R8/R9 con registro y sin licencias pendientes.

---

## 18. Respuestas del cuestionario (registro)

| # | Respuesta | Resolución |
|---|-----------|------------|
| 1 | C | Hub público con presencia/interacción |
| 2 | A | Dungeon en instancia independiente |
| 3 | C (ambas; amigos primero) | Party amigos → luego matchmaking |
| 4 | A | Multiplayer-ready desde el diseño |
| 5 | B | Places separados Hub / Dungeon |
| 6 | A ahora; B después | Pueblo persistente; más zonas luego |
| 7 | B | Salir = fin de run |
| 8 | A | WASD + 3ª MMORPG |
| 9 | A | Atacar en movimiento |
| 10 | A | Auto-attack |
| 11 | A | TAB = más cercano + ciclo |
| 12 | C | Click target opcional |
| 13 | A | Avatar R15 Roblox |
| 14–15 | C | Solo nombre + clase; skin del jugador |
| 16 | C | Base fija + roll menor |
| 17 | A | Ítems únicos de boss |
| 18 | C | Bind on Equip |
| 19 | A | Trade futuro sí |
| 20 | A | Loot auto a inventario |
| 21 | A | Cofre solo boss 5 |
| 22 | B | UI recompensa, no loot físico |
| 23 | B | Kit fijo, layout variado |
| 24 | C | Enemigos plantilla + variación |
| 25 | B | Nivel fijo por piso |
| 26 | A | Respec pueblo + oro |
| 27 | B | Una spec; no mezclar skills |
| 28 | A | 4 skills configurables |
| 29 | A | Prioridad sensación MMORPG |
| 30 | B | Progresión media |
| 31 | A (+ slot 3) | Cosmética + 3.er slot Robux; 2 gratis |
| 32 | A | Completable sin Robux (2 PJs) |
| — | Decisión posterior | **2 slots MVP; 3.º con Robux** |
| 33 | B | Alcance GDD + pequeñas mejoras |

---

## 19. Historial

| Fecha | Cambio |
|-------|--------|
| 2026-08-12 | Creación GDD Roblox |
| 2026-08-12 | Integración completa del cuestionario (33 decisiones) |
| 2026-08-12 | Slots PJ: 2 gratis MVP; 3.º desbloqueable con Robux |
| 2026-08-12 | **R0 completo** — documentado en `HU/fases/HU-R0-Bootstrap-Experience.md` |
| 2026-08-12 | **R1 completo** — documentado en `HU/fases/HU-R1-Combate-Base-Dummy.md` (defaults combate base) |
| 2026-08-12 | Producción pasa a **R2**; HU en `HU/fases/HU-R2-Creacion-Personaje-Slots.md` |
| 2026-08-12 | **R2 completo** — creación/slots/persistencia implementadas |
| 2026-08-12 | Producción pasa a **R3**; HU en `HU/fases/HU-R3-Skill-Framework.md` |
| 2026-08-12 | Catálogo de skills por clase/spec: `SKILLS_CATALOG.md` (42 skills, 6 tipos) |
| 2026-08-12 | Fix cámara detectado en desarrollo: HU-R3.1 (decisión A: LockCenter + GetMouseDelta) |
| 2026-08-12 | **R3 completo** — skill framework implementado (desde `SKILLS_CATALOG.md`) |
| 2026-08-12 | **R3.1 completo** — fix cámara WoW-like implementado |
| 2026-08-12 | Producción pasa a **R4**; HU en `HU/fases/HU-R4-Inventario-Equip.md` |
| 2026-08-12 | **Política de assets** creada: `ASSETS_POLICY.md` + sección §17 en GDD (placeholders hasta R8, gratis + desarrollo propio) |
| 2026-08-12 | **R4 completo** — inventario/equip/BoE/rolls implementados |
| 2026-08-12 | Producción pasa a **R5**; HU en `HU/fases/HU-R5-Vendors-Talentos.md` |
| 2026-08-12 | **Épica de assets** en evaluación: consultar al dev si produce assets; si confirma → HU dedicada |
| 2026-08-12 | Capacidad dev confirmada (modelos/materiales/UI/iluminación sí; animaciones solo librería) → **HU-ASSETS creada** |
| 2026-08-12 | **R5 completo** — vendors/economía/talentos implementados |
| 2026-08-12 | **HU-ASSETS completa** — producción estética (modelos/UI/iluminación + anims de librería) |
| 2026-08-12 | Producción pasa a **R6**; HU en `HU/fases/HU-R6a-Dungeon-Preparacion.md` + `HU/fases/HU-R6b-Dungeon-Core.md` (split en 2; XP/respawn en R6a) |
| 2026-08-12 | **Talentos v2** (árbol WoW + spellbook): SKILLS_CATALOG v2 (30 skills, 2 básicas + 2 nivel + 2 talento) + HU-R5.1 — reemplaza el sistema de talentos de R5 |
| 2026-08-22 | **HU-R5.1 completa** — árbol de talentos v2, skills aprendidas y spellbook implementados según reporte del equipo |
| 2026-08-22 | **HU-R5.2 completa**: stacking configurable (pociones maxStack 20, 20 slots = 20 pilas, uso/venta de 1 unidad); `rc011` implementado, sin modificar `rc010` |
| 2026-08-22 | **HU-R6a + HU-R6b completas** — preparación, XP/respawn, teleport, run de 5 pisos y exit/abandon implementados según reporte del equipo |
| 2026-08-22 | **HU-R7 creada** — boss del piso 5, cofre, uniques y UI de recompensa; depende de reclamar el cofre para completar la run |
| 2026-08-23 | **HU-R6.1 creada** — correr por defecto, toggle caminar con `U`/botón móvil y pisadas sincronizadas por material; se prioriza antes de R7 |
| 2026-08-23 | **HU-R6.1 completa** — movimiento correr/caminar y pisadas por material implementados según reporte del equipo |
| 2026-08-23 | **HU-R6.2 creada** — 2 slots genéricos de uso con `Z`/`X` y reset debug a nivel 1; se prioriza antes de R7 |
| 2026-08-25 | **HU-ESTETICA-01 creada** — equipamiento visual R15 + creación de 8 modelos iniciales del Paladín; se prioriza antes de ampliar el contenido de R8 |
| 2026-08-25 | **HU-R6.5 creada** — barra de XP en HUD, mochila (B) y equipo (C) separados + panel de stats |
| 2026-08-25 | **HU-ESTETICA-02 creada** — modelos de enemigos de la Helada (diseñador, solo modelos); dev enlaza `modelId` en `EnemyConfig` |
| 2026-08-25 | **HU-R6.6 creada** — animaciones de combate del jugador sobre el `AnimationRegistry` existente (auto-attack + casts); habilita fase de pruebas de animación |
| 2026-08-25 | **HU-ESTETICA-03 creada** — estructuras del pueblo nórdico antiguo (diseñador, solo modelos); dev integra conservando NPCs/portal/dummy |
| 2026-08-26 | **Implementadas según reporte del equipo:** R3.2, R3.3, R6.2, R6.3, R6.4, R6.5, R6.6, EST-01 y R7 |
| 2026-08-26 | **Pendientes:** EST-02 (modelos de enemigos de la Helada) y EST-03 (estructuras del pueblo nórdico) |
| 2026-08-26 | **HU-R6.7 creada** — animaciones de enemigos por familia (idle/walk/attack/special); framework data-driven para reemplazar modelos/animaciones por config |
| 2026-08-26 | **HU-R6.8 creada** — VFX básico de combate (proyectiles ranged, hits, números de daño, muerte de enemigos); sin assets externos |
| 2026-08-26 | **HU-R6.9 creada + SKILLS_CATALOG v2.1** — GroundAoE como zona persistente con daño por tick; SelfAoE alrededor del jugador; Torbellino → Self, Consagración/Ira divina → zona |
| 2026-08-26 | **Decisiones R8:** R8 se divide en R8a (Paladín) / R8b (Cazador) / R8c (Clérigo) / R8d (balance + assets + QA); iconos Gemini de fondo negro = finales; balance R8 = números coherentes/funcionando, fino en R9; no se espera a R6.7–6.9 ni EST-02/03 para crear las HUs |
| 2026-08-26 | **SKILLS_CATALOG v2.2 + árboles finales:** 6 specs aprobadas spec por spec (Castigo con Anillo de luz sagrada SelfAoE); HU-R8a creada |
| 2026-08-26 | **HU-R8b y HU-R8c creadas** — Cazador (Asalto + Puntería) y Clérigo (Misericordia + Cólera) con árboles finales y VFX por skill; R8 completo en 4 HUs |
| 2026-08-26 | **HU-R6.10 creada** — menú in-game (ESC) con "volver a selección de personaje" funcional; placeholders de volumen/gráficos/orden de UI |
| 2026-08-26 | **HU-ESTETICA-04 creada** — dirección de UI aprobada "Hearthbound Gold" (desde `Vandrheim-design.pen`); diseñador entrega sistema visual + 11 pantallas + assets; dev implementa después |
| 2026-08-26 | **EST-04 completada (diseño):** 12 pantallas (incl. Mobile HUD), estados de nodos/botones, componentes exportables 9-slice y checklist de assets — verificado en `Vandrheim-design.pen` |
| 2026-08-26 | **HU-ESTETICA-05 creada** — arco del Cazador (modelo diseñador + integración dev con EST-01); `Icon_Item_bow` agregado a ASSETS_LIST |
| 2026-08-26 | **R6.8 + R6.9 completas** (VFX básico y AoE zonas/Self) según reporte; **VFX con partículas confirmado** (dev: ParticleEmitter/Beam/Trail, client-side con autoridad server) → **VFX únicos por skill se integran en cada HU de clase (R8a/b/c)**; SFX/sonido en **R9** |
| 2026-09-11 | **R8a completa** — Paladín: 10 skills, árboles finales Protector/Castigo, MATKMult, SelfAoE, zona persistente y VFX únicos client-side por skillId; QA local OK; familias de VFX sagrados reutilizables para R8c |
| 2026-09-11 | **R8b completa** — Cazador: 10 skills, árboles finales Asalto/Puntería, Torbellino SelfAoE y VFX por skillId; iconos finales pendientes de carga/registro |
| 2026-09-17 | **R8c en QA** — Clérigo: 10 skills, Misericordia/Cólera, árboles finales, MATKMult, Ira divina GroundAoE y VFX por skillId; pendiente QA manual de builds/respec/rejoin; iconos del Clérigo como placeholders reemplazables hasta assets finales |
| 2026-09-18 | **R8c completa** — QA cerrado según reporte (builds/respec/rejoin OK); iconos de skills e ítems completos; quedan pendientes los **modelos e iconos de los 3 uniques del boss final** (frost_edge, frostbow, glacial_wand) y la **HU-R8d** |
| 2026-09-18 | **HU-ESTETICA-18 creada** — modelos e iconos de los 3 uniques del boss final (Filo de la Escarcha, Arco del Vendaval Helado, Vara del Invierno): diseñador produce assets, dev enlaza `visualModelId`/iconos por config — sin tocar loot ni gameplay |
| 2026-09-18 | **HU-ESTETICA-19 creada** — diseño a fondo del HUD de combate (números de daño/cura, indicador de target R3.3, AoE pre/activa R6.9, barra del boss R7, cooldowns, nivel, feedback de golpes) — solo diseñador, sin desarrollo |
| 2026-09-18 | **HU-ESTETICA-20 creada (dev)** — implementación del HUD de combate, referenciando el frame `HU-ESTETICA-19 — Combat HUD` del `.pen`; player frame, target frame, skillbar, consumable bar, micro menú, target arrow, boss bar y level up — sin tocar la lógica |
| 2026-09-18 | **HU-R8d creada** — balance de números + QA a nivel 20 (cierre de R8): metas por piso (TTK/TTD), power budget de ítems, familias de skills, diferenciación de 6 specs, pociones al 25% del máximo (precio 15, decisión PM); solo números en configs, fino final en R9 |
| 2026-09-18 | **HU-ESTETICA-21 creada (dev)** — rediseño de Mochila (B) y Equipo+Stats (C), referenciando los frames `HU-ESTETICA-10/11` del `.pen`; pilas/rarezas/tooltips con acciones y desglose bajo demanda con resaltado slot↔stat — sin tocar la lógica |
| 2026-09-18 | **HU-R6.11 creada** — sistema de orden de UI manual: implementa el botón "Ordenar UI" del menú (placeholder de R6.10) con modo edición y cuadrícula de centro/simetría, frames del HUD configurables con persistencia por personaje (`profile.uiLayout`), y ventanas arrastrables por sesión sin guardar |
| 2026-09-18 | **Implementación cerrada según reporte:** R6.11 (ordenar UI), reskins EST-15/16/17/20/21 y sistema de UI implementados; **pendientes: HU-R8d (balance/QA)** y assets de enemigos (modelos EST-02 + animaciones, animador/diseñador) |
| 2026-09-18 | **HU-R8e creada + SKILLS_CATALOG v2.3** — Flecha venenosa (DoT single-target, sin stacks, reusa ticks de R6.9) para Puntería: **reemplaza "Flecha pesada"** como skill de nivel 1 (árboles intactos, 30 skills total), VFX verde veneno e icono; números bajo bandas de R8d |
| 2026-09-18 | **HU-PUBLICAR-01/02 creadas** — publicación de Vandrheim con la dungeon como place aparte: 01 (PO) crear/publicar `Dungeon_Helada`, accesos (amigos + secure within universe), Place ID y pruebas desde el cliente; 02 (dev) bootstrap del place, portal cross-place con servidor reservado (TeleportAsync + ShouldReserveServer), errores con feedback y validación de entrada |
| 2026-09-18 | **PUBLICAR-01 avanzando** — place **`Dungeon_Helada` publicado** según reporte del PO; **Place ID `125210265978348`** entregado al dev (config de PUBLICAR-02); pendiente: *Secure within universe only* y pruebas desde el cliente |
| 2026-09-22 | **Renumeración R6.x:** nameplates → **R6.12**; AoE pre-cast → **R6.13** (se libera el choque de numeración con R6.11 Ordenar UI) |
| 2026-09-22 | **R9 en HUs:** **R9a Party** (2–4 amigos, dungeon compartida, threat, loot personal — UI en EST-22), **R9b Polish** (SFX por categoría, screen shake sutil, Volumen/Gráficos reales del menú), **R9c Balance fino** (post-playtest, tolerancias ±10–15%, QA final demo estable) + **HU-ESTETICA-22** (diseño de party frames) |
| 2026-09-22 | **EST-22 entregada (diseño)** — frame `HU-ESTETICA-22 — Party Frames and Windows` en el `.pen`; referenciado en HU-R9a para el dev; verificación PM pendiente de MCP de Pencil |
| 2026-09-22 | **PUBLICAR-02 QA OK** — teleport cross-place publicado (pueblo → `Dungeon_Helada` servidor reservado → vuelta) verificado según reporte del PO; flujo de run compartida habilitado para R9a |
| 2026-09-22 | **Bug reportado:** Flecha venenosa desaparece al entrar a la dungeon (place con configs desactualizadas — el perfil viaja por DataStore pero la dungeon no tiene la skill/DoT). **HU-PUBLICAR-03 creada:** sync inicial hub ↔ Dungeon_Helada + regla permanente "Sync places" en el DoD de los RC futuros; Rojo como solución estructural opcional |
| 2026-09-22 | **PUBLICAR-03 cambio de estrategia:** sincronización = **copia completa del place** (publicar el hub como Dungeon_Helada) + flag `placeType` para el arranque — sin sync manual por módulo; checklist solo de verificación |
| 2026-09-22 | **HU-PUBLICAR-04 creada** — unificación de places: `DungeonConfig` con place IDs y `placeType` **derivado de `game.PlaceId`** (sin flag manual), arranque ramificado hub/dungeon, y sincronización por copia completa — el dev deja de editar módulos manualmente en `Dungeon_Helada` |
| 2026-09-22 | **PUBLICAR-04 ajustada (revisión dev):** la dungeon es una **compilación derivada que excluye `Workspace.Hub`** (nada de copia idéntica con el pueblo); UI del hub gateada por contexto; backup + verificación de Place ID antes de sobrescribir; `DungeonConfig` ya tiene los IDs (faltan helpers); docs del place a actualizar |
| 2026-09-22 | **PUBLICAR-04 decisiones PM cerradas:** publicación manual acotada aceptada para MVP (Open Cloud futuro opcional); exclusión solo `Workspace.Hub`; `hubPlaceId = 84186294312317`; backup explícito solo en la 1.ª publicación, releases por historial de versiones |
| 2026-09-22 | **Bugs reportados (PO):** (1) móvil no puede interactuar con NPCs/portales/diálogos (pide tecla E inexistente en touch); (2) móvil: micromenú vertical, player frame y target frame demasiado grandes (tapan la pantalla); (3) dungeon: al vencer un jefe de piso, el jugador spawnea en la entrada y se cae (la dungeon carga después que el jugador); enemigos caen al vacío → piso incompletable; (4) el miniboss troll no se targetea con click (solo TAB) |
| 2026-09-22 | **HU-R6.14 creada (batch 1 de bugs, unifica 4 HUs individuales):** interacción móvil (E/touch), UI móvil compacta, spawn de dungeon (gate de piso listo) y targeting del trol — un solo RC |
| 2026-09-22 | **HU-ESTETICA-26 creada** — pueblo completo de Vandrheim (diseñador): 5 casas sin interior, 3 con interior para los NPCs comerciales, murallas con portón, plaza central y casa comunal cerrada; generación procedural con entrega estática; **absorbe a HU-ESTETICA-03 (obsoleta)** |
| 2026-09-22 | **EST-26 aprobada (pueblo)** según PO; diseñador entregó además los **3 NPCs vendedores** (Armero/Alquimista/Entrenador, prototipos R15 en TestPlace). **HU-ESTETICA-27 creada (dev):** integración del pueblo + NPCs en el hub (casas con prompt, displayNames en VendorConfig, portal/dummy intactos) — pendiente que el diseñador guarde/exporte el place |
| 2026-09-22 | **HU-ESTETICA-28/29 creadas (diseñador, divididas a pedido del PO):** **28** — zona helada completa con la entrada a la mazmorra (portal conservado, árboles helados, camino de transición); **29** — zona de entrenamiento (dummy + nuevos dañables), árboles del pueblo y zona de respawn/inicio (atalaya opcional) |
| 2026-09-22 | **Boss final (R7):** HU-ESTETICA-30 (diseñador) — modelo del Guardián de la Escarcha con **rig articulado para Moon Animator** (extremidades segmentadas + tabla de articulaciones); HU-ESTETICA-31 (dev) — integración, animaciones con Moon Animator y VFX de escarcha; cubre el hueco que EST-02 dejó para R7 |
| 2026-09-22 | **Capacidad de animación confirmada (PO):** **todas las animaciones se crean con Moon Animator** (jugador y casi todos los enemigos ya animados; nada de la toolbox) — **ASSETS_POLICY actualizada** (la regla "solo Library / no crear animaciones" quedó corregida) |
| 2026-09-22 | **R8d (rc051):** excepción aprobada para pociones al 25% (cambio mínimo en `InventoryService`; `healPercent/manaPercent` en config); balance se registra en **SKILLS_CATALOG v2.4** (v2.3 es de R8e/DoT) |
| 2026-09-22 | **HU-ITEMS-02 creada (decisión PO):** pociones variadas del Alquimista — chica (25%)/grande (50%) HP y MP + 3 buffs (ATK/DEF/MaxHP 10% por 60 s, sin stacks, limpieza al morir); el 25% de R8d pasa a ser la chica; precios seed 15/30/30 |
| 2026-09-22 | **SFX con IA generativa (decisión PO) + HU-SFX-01 creada:** listado completo de 48 sonidos (UI, combate, boss, enemigos, ambiente, sistema) con formato/naming especificados; reemplaza la fuente "Roblox Library" de R9b; integración por `SFXConfig` + ASSETS_REGISTRY |
| 2026-09-22 | **Batch de mejoras R6.15–19 creadas:** **R6.15** cámara móvil (joystick + drag sin giros locos) · **R6.16** cura a aliados del party (targeting por party frame, heals self/aliado, Voto protector self-only) · **R6.17** enemigos no flotantes que levitan · **R6.18** mecánicas de mini-jefes (Señor de la Escarcha: golpe de escarcha + invocar caballeros máx 2; Espectro de Ventisca: tifón en cono) · **R6.19** IA de enemigos (melee ataca en rango, ranged con retroceso acotado) |
| 2026-09-22 | **HU-R6.20 creada** — extensión del Ordenar UI: escalado **uniforme por esquina** (0.6×–2.0×, sin romper layout) + **party frame** incorporado (visible/movible/escalable) + persistencia de `scale` por personaje |
| 2026-09-22 | **HU-R6.21 creada + decisiones R6.16 cerradas:** skills ofensivas van al **target seleccionado** (el más cercano solo como fallback); rango de heal a aliado = **25 studs** (config); **Escudo de fe dirigible**; targeting aliado/enemigo **separados** (las ofensivas no se bloquean); deselección por **toggle** |
| 2026-09-22 | **HU-R9a.1 creada (decisión PO):** invitaciones al party para **cualquier jugador del lobby** (no solo amigos) — lista del lobby en la ventana de party, validaciones de R9a intactas, lobby vacío con invitación de Roblox opcional |
| 2026-09-22 | **R6.19 ampliada con LOS:** los ranged no atacan a través de estructuras (raycast filtrado: solo obstáculos estructurales), se reposicionan para ganar visión, proyectiles en vuelo llegan igual y el ataque en carga se interrumpe si pierden visión |
| 2026-09-22 | **R6.19 decisiones PM (rc059):** giro melee **común = 240°/s** (config, override por template); margen ranged **común = 8 studs** sobre `attackRange` (config, override por template); golpe melee **conecta por distancia** (sin arco frontal); ranged **conserva el flujo actual** (daño inmediato + proyectil) con **LOS chequeado justo antes del daño** (sin wind-up por ahora); **R6.7 satisfecha** (framework implementado según docs del dev — GDD local actualizado) |
| 2026-09-22 | **R6.19 corrección PO (proyectil = daño):** los ranged dejan el "daño instantáneo + proyectil decorativo" — el **proyectil viaja y aplica el daño al impactar** (estructuras lo bloquean, moverse lo esquiva; velocidad ~50 studs/s en config); aplica a enemigos ranged; skills ranged del jugador sin cambios (decisión aparte) |
| 2026-09-22 | **R6.19 decisión final PO (reversa):** se conserva el flujo actual (daño instantáneo, no esquivable, sin bloqueo) — el proyectil viaja **rápido (~110 studs/s, config)** para sincronizarse con el daño; LOS (no disparar sin visión) se mantiene |
| 2026-09-22 | **R6.18 decisiones PM (rc061):** cooldowns **fijos** (golpe 9 s · tifón 10 s · invocación 22 s); **cono rango 25 / ángulo 75°**; **rectángulo 8×14**; **caballeros invocados XP 25% sin loot**; animaciones con **Moon Animator** (método estándar — dev debe sincronizar ASSETS_POLICY actualizada en Studio) |
| 2026-09-22 | **Bug crítico reportado (dev + PO):** escala inconsistente del CRIT (clases en fracción 0.05 vs afijos +5 enteros) → todos los ataques salían críticos. **HU-R6.22 creada:** normalizar a fracción 0–1 (conversión en origen), suma consistente + clamp [0,1], sorteo independiente por golpe, UI en %; base por clase conservado (Paladín 5% / Cazador 10% / Clérigo 5% + per level) |
| 2026-09-22 | **HU-ESTETICA-32 creada (dev):** reskin de Selección y Creación de PJ sobre `CharacterSelect`/`CharacterCreate` (R2), referenciando el diseño EST-25 (frames pendientes de nombres/IDs por el MCP de Pencil caído) + iconos de clase EST-24 — sin tocar la lógica |
| 2026-09-22 | **Boss final rediseñado (decisión PO — Dirección C):** el Guardián de la Escarcha pasa a ser una **bestia colosal cuadrúpeda** (oso/mamut de hielo, 3–3.5× el jugador) — EST-30 actualizada (rig cuadrúpedo articulado) y EST-31 (animaciones: zarpazo/mordida/pisotón) |
| 2026-09-22 | **Mini-épica de itemización (plan cerrado con el PO):** tiers blanco/verde/azul/morado Helada por clase; levelReq con progresión por pieza hasta verde (blanco 3/3/3/5/5, verde 8/8/8/10/10, azul 12, morado 16, uniques 14); swap de jefes (set Helada → boss final con %; uniques → Señor de la Escarcha); bonos de set 3 piezas (stat: Paladín DEF+ATK 50/50, Cazador CRIT, Clérigo MATK) y 4 piezas (mejora de habilidad por spec). **HUs creadas: EST-33 (assets), ITEMS-03 (sistema de bonos), ITEMS-04 (contenido/loot), ITEMS-05 (balance/QA)** |
| 2026-09-22 | **ITEMS-03 decisiones cerradas (feedback dev):** contrato `setId` = `<clase>_<tier>` en ITEMS-03 (ITEMS-04 agrega templates después); bonos como defaults configurables (reset 15%/10 s · lifesteal 20% cap 15% MaxHP · DoT 10%/4 s · +1 target sin daño extra · rango +30% · Milagro AOE radio 10 centrado en aliado con fallback R6.16); tooltip X/5; re-evaluación incluye respec y carga inicial |
| 2026-09-22 | **ITEMS-04 decisiones PM (feedback dev):** extensión aprobada del flujo de recompensa del boss final (35% pieza de tu clase / 65% azul u oro) + exclusión de `seedOnly` del pool genérico; tabla de stats seed por clase/slot/tier (blanco concreto, verde ×1.4, azul ×1.9, frost ×2.5; CRIT en fracción) |
| 2026-09-22 | **ITEMS-04 decisiones PM (rc065):** Señor de la Escarcha con **drop automático al morir** (flujo de mini-jefes extendido con `uniqueChance`/`uniquePool`; sin cofre nuevo — el cofre es solo del boss final); fallback del cofre final = **40% pieza azul de tu clase + 25% oro (40–80)** |
| 2026-09-22 | **Armas por tier (plan cerrado PO):** 5 familias (espada 1H, **espadón 2H nuevo**, arco, varita, escudo) con niveles blanco 1 · verde 5 · azul 9 · morado 16 · uniques 14; modelos nuevos solo azul/morado; moradas del cofre del boss final (35% arma o armadura); **único 2H nuevo (Espadón del Guardián de la Escarcha)** → 4 uniques del Señor de la Escarcha. **HUs: EST-34 (modelos/iconos) e ITEMS-06 (templates/loot)** |
| 2026-09-22 | **HU-R6.23 creada** — cámara móvil: zoom con pinza (acercar/alejar) con los mismos límites que PC · **HU-R6.24 creada** — geometría de la dungeon: esfera de hielo de la Caverna Helada reemplazada (sin bloquear entradas ni escalar) y pasillos del Corredor más anchos para party |
| 2026-09-22 | **HU-R6.25 creada** — fix UI: fila de cuenta ilegible en la Selección de PJ (tokens EST-13) · **HU-R6.26 creada** — fix UI party frame: actualización en tiempo real (nivel/HP/MP/spec/estado), spec como "Clase - Spec" y vida de miembros en verde |
| 2026-09-22 | **Nuevo estándar de iconos (decisión PO):** a partir de ahora **todos los iconos se generan con FONDO TRANSPARENTE** (reemplaza al fondo negro de la decisión R8) — ASSETS_LIST y ASSETS_POLICY actualizadas; los iconos existentes con fondo negro no se regeneran salvo pedido |
| 2026-09-22 | **Nueva épica ECONOMÍA (decisión PO):** comercio + subasta para promover el gasto de oro. **ECON-01** — tradeo directo entre jugadores (solo Hub, ítems+oro, confirmación doble, anti-dupe). **ECON-02** — subasta **CROSS-SERVER** (investigación cerrada: **MemoryStoreSortedMap** atómico compartido entre servidores = fuente de verdad + Datastore para buzón/historial + MessagingService solo notificaciones best effort; compra directa/buyout con fee 5 oro y corte 5%; pujas en fase posterior) · **TUTORIAL-01** — onboarding guiado (8 tarjetas no bloqueantes con highlights, 1.ª vez por personaje) + panel de ayuda permanente (tecla `?`/botón HUD) |
| 2026-09-22 | **ECON-02 v2 (revisión del dev senior):** la v1 era insegura (UpdateAsync cubre una clave, no la operación completa) → **DataStore = fuente de verdad por clave + MemoryStore = solo índice de catálogo (reconstruible) + MessagingService = avisos best effort**; protocolo de operaciones con **operationId, pasos idempotentes y reconciliación**; expiración por `expiresAt` en DataStore (no por TTL del índice); **sin filtros en v1** (precio ascendente); **corte 5% pagado por el VENDEDOR** (comprador paga precio exacto); estimación 4–6 sesiones · **NUEVA HU-ECONOMIA-03 (PREREQUISITO bloqueante):** `DataService` usa GetAsync/SetAsync sin session lock (confirmado en Studio) → session lock por jugador + `UpdateAsync` atómico por clave con backoff; sin ella NO se implementa ECON-01/02 |
| 2026-09-22 | **ECON-03 v2 (revisión del dev senior):** el lock separado no protege la clave del perfil → **lock DENTRO de la clave** (LockId verificado en cada `UpdateAsync`, patrón oficial); **contrato de escritura: solo el dueño escribe el perfil, los externos escriben `outbox_<userId>` y el dueño drena** (opId idempotente); migración de **TODOS** los puntos de escritura (inventario/vendedor/loot/XP/talentos/skills); carga fallida → perfil **notSaveable** (prohibido sobrescribir el real); teleport Hub→Dungeon con `handover` (no es doble login); resultados inciertos → verificación por opId; **ECON-03 NO hace atómico un trade entre perfiles → ECON-01 añade protocolo idempotente (retención→entrega→confirmación con opId)**; estimación 3–4 sesiones |
| 2026-09-22 | **ECON-01 v2 (revisión del dev senior):** la v1 "retenía a A y entregaba a B" ignoraba que ambos ofrecen y permitía revertir tras entrega → **máquina de estados duradera**: OFFERING → LOCKED (reserva durable de AMBOS lados, punto de compromiso: DEBE completarse) → EXCHANGING (tramos idempotentes `legsDone`) → DELIVERED/CANCELLED; **cambio de oferta sube `offerVersion` y anula confirmaciones**; cancelación solo pre-compromiso; post-compromiso la **reconciliación COMPLETA (nunca revierte)**; validación hostil (NaN/inf/negativos/stacks/instancias/espacio/ítems `tradeLocked`); estimación 3–4 sesiones |
| 2026-09-22 | **Armas — CORRECCIÓN 1 (PO, tras entrega del diseñador):** el diseñador replicó los uniques frost existentes (espada/arco/varita — réplicas DESCARTADAS, los originales EST-18 se mantienen) y NO produjo moradas normales ni blancas/verdes → **EST-34 corrige: 12 modelos nuevos** (2 blancas que reemplazan a espada 1H y escudo actuales ELIMINADOS · 5 verdes · 5 moradas NORMALES) + reuso de varita (cleric wand) y arco actuales como blancos + base de espadón entregado; **distinción morada NORMAL (16, cofre boss final, nunca uniques) vs unique frost (14, 4.º boss, mejores stats)** · **ITEMS-06 corrige: nombres GENÉRICOS en ReplicatedStorage** (sin prefijos de clase; renombrar hunter_bow/cleric_wand/sword_knight/shield_guard) + mapa de modelos + 17 templates |
| 2026-09-22 | **Armas — CORRECCIÓN 1 REVISADA (aclaración del dev):** morado = rareza **ÉPICA** (UI "ÉPICA"), **tier interno `frost`** (igual que `paladin_helmet_frost`) → **los modelos `*_frost_segmented` del diseñador SON las épicas (correctos, se integran)**; épica genérica existente `sword_champion` → `sword_frost` con modelo nuevo; uniques = `unique_frost_*` (3 existentes + nuevo 2H, 14, mejores stats, NO sustituyen a las épicas); **solo faltan 7 modelos** (2 blancas: espada+escudo con actuales eliminados · 5 verdes) + 7 iconos · **ITEMS-06: 13 templates nuevos** con el mapa correcto |
| 2026-09-22 | **ITEMS-06 — 4 dudas cerradas (revisión del dev):** (1) **Cofre final: 50% arma / 50% armadura** dentro del 35% épico de clase (Paladín: espada/espadón/escudo iguales · Cazador: arco · Clérigo: varita) — **extensión de LootService explícita** (ITEMS-04 enmendado); (2) **baseline de stats cerrado**: blancas reales (espada ATK 8/2, varita MATK 6/2) + espadón 2H ≈1.5× espada · multiplicadores ×1.4/×1.9/×2.5; único 2H ATK 32+afijos (supera épica 28); rarezas alineadas al tier (Common/Uncommon/Rare/Epic/Unique); (3) **pesos de loot por piso cerrados** (patrón ITEMS-01 ≤6; "azul 9+" = levelReq → pisos 3–5); (4) **conteo corregido: 17 templates nuevos** (2H×5 + arco×3 + varita×3 + escudo×4 + espada×2) + 4 renombres |
| 2026-09-22 | **Ajuste de balance de armas (decisión PO, para el RC de ITEMS-06):** (1) **afinidad del espadón 2H y su único = Paladín (Protector/Castigo)** — hoy no configurada (con el bonus +10% el único 2H pasa a ~46,2 ATK); (2) **penalización de offhand: una 1H en `OffHand` aporta solo el 25% de su ATK** (75% de penalización; solo afecta ATK, el resto de stats completas; regla documentada en ITEMS-01) — valor inicial a validar en el RC: el 2H debe superar al dual 1H+1H (único+épica ≈ 41,9–44,6 vs 46,2 del espadón afinado) |
| 2026-09-22 | **HU-R6.27 creada** — fix/mejoras UI: casillas de ítems con **fondo negro + hover de borde** (estilo micro menú; se elimina la iluminación lila en stats/equipo y bolsa), tipografía legible (tooltips de ítems, grimorio y talentos — los peores paneles), barra activa del grimorio con casillas adaptadas al icono (patrón skill bar del HUD), tooltips de skills con **rango real + daño/escalado**, y tooltips de vendedores con **levelReq real** (reportado por PO) |
| 2026-09-22 | **HU-ESTETICA-35 creada** — pantallas de economía (diseñador, Pencil): ventana de **trade** (2 lados, estados y candados de ECON-01) y **subasta** (4 pestañas: Explorar · Mis listados · Recompensas · Historial + publicar/compra); tokens EST-13 con acentos dorados y casillas estándar (R6.27) |
| 2026-09-22 | **HU-R6.28 + HU-ESTETICA-38 creadas (decisión PO):** límite de **3 resurrecciones por run** + **panel de muerte** (Reaparecer / Abandonar run) + **revive con Robux (50, Dev Product configurable, idempotente)** cuando se agotan; cubre solo/hub y party (contador individual); decisión de monetización registrada en **§11 como conveniencia acotada** (sin pay-to-progress) |
| 2026-09-22 | **BOSS FINAL REDISEÑADO (decisión PO):** se descarta la bestia colosal cuadrúpeda (EST-30 queda **OBSOLETA**) y el último enemigo del juego pasa a ser un **JOTUNN nórdico** — gigante de hielo humanoide ~3–3.5× el jugador, cuernos/barba de hielo, runas `Neon` y núcleo de cristal. **Nueva HU-ESTETICA-36**: rig de **10 partes** (pecho, cabeza, brazo sup/inf ×2, pierna sup/inf ×2) con **Motor6D bien puestos** (pivotes en articulaciones, C0/C1 correctos) para animar con Moon Animator; familia humanoide/biped. EST-31 (integración dev) actualizada a EST-36 |
| 2026-09-22 | **PELEA FINAL DEL JOTUNN (decisión PO — HU-R7.1):** 3 habilidades de posicionamiento — **Escombro helado** (círculo rojo sobre aggro 1 s → charco radio ~8, 30 s, tick, **CD 15 s → máx 2 charcos**; el tank reposiciona al jefe) · **Avalancha frontal** (rectángulo 8×14, 1,5 s, daño ~60 + **empuje** hacia adelante, CD 10 s; el tank orienta la cara para no empujar al party a un charco) · **Rugido congelante** (círculo centrado radio ~20, **casteo 1,5 s**, daño ~45 + **Congelado** slow 50 %/4 s, CD ~24 s); **sin invocaciones**; valores en banda R8d a validar en QA · **+2 variantes de ataque básico aleatorias** (solo básicos) y **placeholder de animación por ataque** (1 por habilidad + 1 por variante) hasta las animaciones finales (EST-31) |
| 2026-09-22 | **R6.28 — Recibo tardío de revive (decisión PM, rc076):** Roblox confirma/reintenta recibos tras desconexión o run terminada y no reembolsa solo → **grant eventual (patrón Roblox)**: recibo confirmado sin run activa = `pendingRevives += 1` (perfil), se consumen al iniciar la próxima run (`revivesLeft = 3 + pendingRevives`); la compra nunca se pierde y no otorga poder fuera de la dungeon · **Dev Product creado (PO): "Vandrheim - Revivir en Mazmorra" — ProductId `3717359753`** (50 Robux) — rc076 desbloqueado |
| 2026-09-22 | **R7.1 — 6 decisiones PM cerradas (RC aprobado en línea):** H1 tick **1 s / 8 DPS** · H2 empuje **~15 studs en 0,4 s** · H3 slow **50 %/4 s sin apilar, con renovación a 4 s** · **rotación por cooldown** (no estricta; H1 siempre sobre aggro) · H2 **dirección fija al inicio del casteo** (el área no persigue la cara) · **fallback de animación autorizado** (5 slots config-driven hasta las finales de EST-31) |
| 2026-09-22 | **Nombre canónico del boss final (decisión PO):** "Jotunn, Guardián de la Escarcha" (`helada_frostwarden`) — nombre unificado en el juego (config de R7, boss bar del HUD, matchmaking/info de EST-37/R9a.2) |
| 2026-09-22 | **HU-ESTETICA-39 creada** (renumerada por colisión con EST-38 Panel-Muerte) — iconos minimalistas de estadísticas (diseñador): 9 iconos `Icon_Stat_*` (ATK/MATK/DEF/MDEF/MaxHP/MaxMP/CRIT/GOLD/XP), trazo fino monocolor pergamino, **fondo transparente** (estándar vigente), legibles a 16–24 px; acompañan a los tooltips de R6.27 |
| 2026-09-22 | **HU-ESTETICA-40 creada** — iconos de estadísticas **estilo juego** para el Árbol de Talentos: 9 iconos `Icon_Talent_*` (mismos stats), pintados (estándar ASSETS_LIST, familia visual de skills/ítems), **fondo transparente**; complemento del set minimalista EST-39 (tooltips) |
| 2026-09-22 | **Tooltips centralizados (decisión PO — R6.27 §6):** **TooltipSystem** único con plantillas por tipo (`item_equipable` con delta+set+BoE · `item_consumible` · `skill` con rango real + daño/escalado · `talento` · `vendor_item` con levelReq real · `party_member` · `loot` · `stat`) y API `show`/`hide`; se agregan los faltantes (talentos, consumibles de barra, loot, party, stats); diseños del diseñador (`Tooltip_Item_*`, `Tooltip_Consumible_*`, `Tooltip_Skill_*`) con tokens EST-13 e iconos `Icon_Stat_*` (EST-39); móvil = tap-hold, anclaje al cursor con giro de lado |
| 2026-09-22 | **Tooltips entregados y verificados en el `.pen`:** los 3 tooltips completos (equipable con levelReq real 16 · consumible sin CD · skill con radio y escalado MATK) — listos para el TooltipSystem del RC de R6.27 |
| 2026-09-22 | **Reskins nuevos (diseños del diseñador aprobados por PO en el `.pen`):** **EST-41** — reskin del Árbol de Talentos estilo WoW (frame `Xff5t`: header/puntos/tabs de spec/3 ramas con gates y candados/**panel de información del nodo** con efecto real) · **EST-42** — reskin del Grimorio estilo libro WoW (frame `WUFrU`: libro con 6 tarjetas por rareza con datos reales incl. rango/escalado/fuente, filtros y **barra equipada 1–4** coherente con la skill bar del HUD). **EST-16/17 marcadas como visual superado** (referencia de contrato/instancias) |
| 2026-09-22 | **R6.29 — 2 decisiones PM cerradas (rc079):** (1) el loot va **directo al inventario** (sin pickups) → lo movible es el **LootPopup** (aviso temporal), que **NO se absorbe en el NotificationFrame de R6.31**; (2) **sin enemigos, el botón Target móvil LIMPIA la selección** (igual que TAB). **+OrdenUI con persistencia por plataforma** (PC no pisa móvil) |
| 2026-09-22 | **EST-41 corregido (decisión PO):** el **respec NO se maneja desde el árbol de talentos** (solo gasta puntos) — el respec con oro vive en el **Instructor del pueblo** (EST-12/15, REENTRENAR · 100 ORO) · **Nueva HU-R6.32 — drag & drop global:** **eliminar** ítems (drag fuera de la ventana + modal de confirmación, pila completa; protegidos: equipados/`tradeLocked`/custodia de subasta), **click derecho = USAR/EQUIPAR** (reemplaza al borrado actual), **equipar arrastrando** el ítem a su casilla (preferredSlot, reglas ITEMS-01), **skills del grimorio arrastrables solo a su barra equipada** (máx 4); móvil = tap-hold |
| 2026-09-22 | **Iconos de talentos producidos y subidos (EST-40):** 8 IDs registrados en ASSETS_LIST (ATK/MATK/DEF/MDEF/MaxHP/MaxMP/CRIT/**CDR** — el CDR se agrega al set porque es stat del juego y el capstone de Fuego da +3 % CDR); GOLD/XP fuera (ningún talento los usa); los nodos del árbol (EST-41) se enlazan por `iconId` |
| 2026-09-22 | **EST-41 — Regla de oro (dev replicaba el diseño viejo EST-08):** se implementa **SOLO el frame `Xff5t` aprobado** — **sin leyenda de estados, sin popup de respec ni elementos del diseño anterior**; el panel lateral de información ES el sub-frame "node info" del propio diseño (rama/gates/tarjetas/RANK/cerrar). El respec vive en el Instructor del pueblo (EST-12/15) |
| 2026-09-22 | **HU-ESTETICA-44 creada — Tooltips (registro formal de la entrega):** los 3 tooltips (equipable con stats texto/set/BoE/**levelReq 16** · consumible sin CD · skill con coste/CD/**radio 6**/escalado MATK), tokens EST-13 con 9-slice y puntero — referencia visual del **TooltipSystem de R6.27 §6**. **EST-43 queda reservado para el reskin de la mochila** (diseñador — brief 2026-09-22: grilla de 20 casillas sin panel de detalle; el detalle lo da el TooltipSystem) |
| 2026-09-22 | **HU-ESTETICA-45 creada — reskin del Panel de Personaje (dev):** variante **B** seleccionada (frame `HUMWS` en `MqBFE` "HU-EST-10 · Variantes") — título + identidad real, grupos **RECURSOS/ATAQUE/DEFENSA** (incl. CDR) con stripes y verde/neutro por valor, **9 slots** de equipo con ítem/vacío (order `ItemConfig.SLOTS`), cerrar; integra drag & drop (R6.32) y tooltips (R6.27); A/C/D descartadas documentadas |
| 2026-09-22 | **HU-ESTETICA-47 creada — reskin de PlayerFrame/TargetFrame/PartyFrame (dev):** frames `YDdLZ` (HP verde + MP azul, %/valores), `AKFQh` (HP rojo, **cast bar con label real** y **type label** "JEFE") y `cGcxE` simplificado (icono + nombre + "CLASE · NIV X", HP verde, estados) como componentes reusables aprobados · **R6.26 enmendada: fuera la spec** (línea "CLASE · NIV X" del diseño) y **party solo HP** (sin MP de aliados) — decisiones PO |
| 2026-09-22 | **Retratos de enemigos subidos (diseñador):** Jotunn `112251764292750` · Señor de la Escarcha `105086910359542` · genérico `99954963258644` (ASSETS_LIST) — el medallón del **TargetFrame** (EST-47) y la guía de dungeon (R9a.2) usan estos IDs |
| 2026-09-22 | **HU-ESTETICA-43 creada — reskin de la Mochila (dev):** frame `nwaNs` "Inventario de Eirik · Mochila" aprobado — grilla limpia de **20 casillas cuadradas** (cantidad con backing translúcido `#00000099`, vacío "VACÍO" gris), pie **"X / 20 ESPACIOS · ORO"** (icono EST-39) y cerrar; **SIN panel de detalle** (tooltips EST-44/R6.27 lo cubren); **sin badge Z/X** (decisión PO 2026-09-22) y **sin bordes de rareza** |
| 2026-09-22 | **Terminología de rareza (decisión PO):** NO existe la rareza "Unique" como clase — todo morado es **ÉPICA**. **ÉPICAS ÚNICAS** = las 4 armas del Señor de la Escarcha (`unique_frost_*`; exclusivas del boss piso 4, mejores stats) · **ÉPICAS DEL JOTUNN** (cofre final, 35 %, 50/50): **ARMADURAS = exclusivas de CLASE y de BOSS** (set Helada de tu clase — no existen en otro lado); **armas = SIN CLASE** (cualquier familia épica para cualquier jugador — la afinidad es bonus, no hard-lock). (ITEMS-06/04 actualizados) |
| 2026-09-22 | **Descripciones de ítems (propuesta PO):** nuevo `ITEMS_DESCRIPTIONS.md` — descripción para los **90 ítems** (60 armaduras por tier/clase/pieza · 21 armas · 7 pociones · collar/anillo); tiers cortos, épicas frost 1–2 frases, **4 Únicas con lore largo**; el dev las copia al campo `description` de `ItemConfig` (RCs de ITEMS-04/06) y elimina placeholders tipo "Casco visual de prueba" |
| 2026-09-22 | **Batch implementado (reporte PO — verificación/QA pendiente):** ITEMS-03/04/05/06 · EST-33/34 · R6.23/24/25/26/27/28/30/31/32 · EST-36/R7.1/EST-31 · EST-39/40/41/42/43 · R8d. **Quedan pendientes:** ECON-01/02/03 (RC por armar, orden bloqueante) · EST-35 (diseñador, espera Pencil) · R6.29 rc079 (cerrado, aprobación) · TUTORIAL-01 (RC) · EST-25/32 (espera Pencil) · R9a.2/EST-37 matchmaking (RC) |
| 2026-09-22 | **Sincronización de estados (reporte PO):** implementadas **R8a/b/c/e** (completa la épica R8), **PUBLICAR-01→04** (Dungeon_Helada publicada) e **ITEMS-01/02** (rc034 + seed). **Deuda restante:** R6.7, R6.10→22, R9a/a.1/b/c y EST-02→29 (estados viejos sin sincronizar — varias probablemente implementadas o superadas) |
| 2026-09-22 | **R6.12 retomada con diseño entregado:** el diseñador actualizó el frame `t0NUW` ("Nameplate · Troll de Escarcha", componente reusable 255×32, verificado) — la HU usa ese estilo (fondo transparente, track `#402126`, fill rojo `#B84E5B` coherente con R6.26, nombre pergamino fs 11); lista para RC (pendiente: confirmar tecla de toggle `N`). Los frames `TargetFrame · Jotunn` (`AKFQh`) y `PartyFrame · Simplificado` (`cGcxE`) también quedaron como componentes en el `.pen` |
| 2026-09-22 | **R6.12 — decisiones PO cerradas (sin pendientes):** tecla de toggle **`V`** · **botón móvil confirmado** (micromenú/HUD) · **aliados = SOLO nombre del PERSONAJE** (nunca el de la cuenta, sin barra de vida); propio jugador sin nameplate |
| 2026-10-12 | **Audio: R9b directo + PoC reorientada (decisión PO):** ForgeGUI descartado (audio solo con suscripción) → **HU-SFX-02 valida el flujo** con 1 sonido del PO (toolbox/externo) usando **el mismo contrato que R9b**; **R9b = sistema SFX completo (11 categorías) + música por contexto (`MusicConfig` + crossfade)** con assets del PO o **placeholders PENDIENTE** (completar después = solo cambiar assets por config) |
| 2026-10-12 | **Sonidos reales del PO (16 registrados):** 15 en `Workspace.Sounds` mapeados a R9b (melee/magia/cast/cura/escudo/AoE/muerte/lvlup/boss, todos subidos) + **transacciones monetarias `140395633128797`** (nueva categoría Moneda en R9b); pendientes: muerte del jugador y click UI (PoC); ASSETS_REGISTRY actualizado |
| 2026-10-12 | **Música mapeada (4 tracks del PO):** hub/pueblo · dungeon 1–2 · dungeon 3–5 (intenso) · Jotunn (solo en su batalla); victoria/muerte PENDIENTE. **Reglas PO:** una sola música a la vez (sin solaparse; SFX exentos) + loop por área con delay ≥10 s (anti-disco-rayado) |
| 2026-10-12 | **SFX-02 PoC implementada** (click UI del PO integrado; confirmar ID en registry en QA) · **muerte del jugador = `sfx_die` reutilizado** (temporal) — R9b sin pendientes de assets del PO |
| 2026-10-12 | **HU-R6.34 creada (bug crítico móvil):** en **teléfono real** no suenan músicas/SFX ni se ven animaciones (en simulador sí) — checklist de diagnóstico (silencio/volumen, carga de audio, SoundGroups, replicación/LOD, calidad mínima, logs del dispositivo del PO) · **HU-R9a.3 creada (bug crítico party):** entrar en grupo generaba **1 dungeon por integrante** con jefes duplicados → **UNA run compartida por party**, el **líder guía** y al salir hereda el siguiente **sin reset**, jefes idempotentes; **solo escala la dificultad** por integrantes |
| 2026-10-12 | **HU-VFX-01 creada (PoC VFX de clases):** mejora del VFX del **Anillo de luz del Paladín** (onda radio 6 + destello + impacto, sonido existente); si gusta, el estándar se replica al resto · **HU-R6.33 creada (batch 2):** números de combate (tamaño+duración+negrita) · AoE ground en móvil (soltar = castear) · frames player/target hasta 40 % · micromenú (contorno + icono `Icon_Menu_nameplates` `121076782362772`) · precasts con relleno de progreso, escombro sin celeste y escarcha con el slow |
| 2026-10-17 | **HU-R6.35 ampliada:** Dungeon/Guía/Party en micromenú global; atajos PC **J** (Dungeon), **G** (Guía), **O** (Party). Target sigue botón independiente solo móvil, editable por OrdenUI (PC TAB). `MenuCloseButton` reusable con `Icon_UI_close` para paneles/menús globales; `Icon_UI_currency_gold` canónico en todo el juego. IDs de los 6 iconos registrados en ASSETS_LIST. Correr/LootPopup conservan OrdenUI; se retiran botones móviles sueltos de Dungeon/Party. |
| 2026-10-17 | **HU-ESTETICA-46 creada — reskin de la Guía de la Helada (dev):** frame `y9v2HJ` (680×500) — libro de 2 páginas, **tabs compactos de piso**, overview/enemigos/encuentro/minijefe a la izquierda, retratos+botín (blanco/verde) a la derecha; abre desde el micromenú (R6.35, `Icon_Menu_dungeon_guide`); **se separa del lobby (EST-37)**, que deja de tener la guía embebida |
| 2026-10-17 | **Assets organizados (revisado tras aprobación total del PO):** finales en `Assets/Icons/`, `Assets/Images/` y `Assets/Clothing/`; masters, previews, prompts, versiones y herramientas de entregas aprobadas en `Assets/Source/`; **`Assets/Temp` vaciado**. ASSETS_LIST, ASSETS_POLICY, Assets/README.md y rutas de procedencia actualizados. |
| 2026-10-17 | **Guía — contenido corregido (EST-46):** reemplazados los textos inventados (warg/draugr/tejedor/guardia glacial no existen) por los **reales de `EnemyConfig`**: P1 ácaros+lobos→trol · P2 ácaros élite+arqueras→gólem · P3 lobos+arqueras élite→espectro (cono 1,5 s) · P4 elementales+caballeros→Señor de la Escarcha (invoca; 4 Épicas Únicas) · P5 élites→Jotunn (charcos/avalancha/rugido); textos Overview/Encuentro de la propuesta del dev incorporados como referencia |
| 2026-10-12 | **rc093 APROBADO (R6.33):** números **20–26 px / 1.0–1.5 s / bold** (bases 22 px, 1.2 s) · precasts con rojo interno al **40–60 %** (base 50 %, borde 100 %); **ajuste visual dentro de rangos autorizado en QA** sin nueva aprobación |
| 2026-10-12 | **HU-R2.1 creada — activar el 3er slot (nunca se activó, era stub):** **Game Pass** real (default **299 Robux**, a confirmar + GamePassId pendiente del PO), checkout con `PromptGamePassPurchase`, ownership server-side en compra y join, retiro del flag de test de Studio |
| 2026-10-12 | **Sistema de monetización (decisión PO) + `MONETIZATION.md`:** principios (sin pay-to-win; conveniencia + cosmética) · **Fase 1 (5 productos):** revive 50 (existe) · slot 3 299 · mochila +10 199 · subasta +10 149 (requiere ECON-02) · cambio de nombre 99 · Fase 2 en evaluación (transmog/mascotas/cosméticos) + Premium Payouts. **Descripción de tienda del pase slot 3** lista ("Tercer Personaje"). **Pendientes:** confirmar precio slot 3 + GamePassId · crear HUs de mochila/nombre/subasta · iconos de tienda 512 (diseñador) |
| 2026-10-12 | **Todo Dev Product, sin Game Passes — HU-ECONOMIA-04 (tokens PLEX/Bond):** 4 tokens (`token_slot3` 299 · `token_bag` 199 · `token_auction` 149 · `token_rename` 99) — compra Robux (idempotente + grant eventual) → canje permanente o venta por oro (F2P accede sin pagar); R2.1 migrada a token; `MONETIZATION.md` actualizado. **Pendientes:** IDs de los 4 Dev Products (PO) + HUs de mochila/nombre/subasta |
| 2026-10-19 | **Developer Products creados y confirmados por el PO:** revive `Vandrheim Token - Revivir en Mazmorra` (`3717359753`, 49 R$); `token_slot3` `Vandrheim Token - Tercer slot de personaje` (`3718622291`, 149 R$); `token_bag` `Vandrheim Token - Mochila ampliada` (`3720053583`, 99 R$); `token_auction` `Vandrheim Token - Mejora de subasta` (`3720054258`, 79 R$); `token_rename` `Vandrheim Token - Renombrar personaje` (`3720053841`, 49 R$). Los 4 últimos son las fichas de ECON-04; revive queda como producto independiente. |
| 2026-10-19 | **ECON-04 — entrega y alcance de perks:** las compras Robux generan un grant durable en el buzón de cuenta y el jugador elige un personaje existente para reclamar el token; slot 3 es por cuenta y mochila +10/renombre por personaje (decisión PO); la ampliación de subasta es por cuenta según el límite por jugador/UserId de ECON-02. |
| 2026-10-19 | **R6.31/R6.29 — notificaciones:** `NotificationFrame` agrupa los avisos pasivos de sistema y loot (el loot muestra icono + nombre) y es el único elemento de notificaciones movible con OrdenUI en PC/móvil; esta decisión supersede la excepción anterior de LootPopup independiente en R6.29. Máximo 2 avisos visibles; cola por prioridad error > aviso > éxito > info, FIFO dentro de prioridad; los errores no se descartan para mostrar avisos de menor prioridad. |
| 2026-10-19 | **Reversión PO de R6.31/R6.29:** la adquisición de loot permanece en `LootPopup`, independiente y movible en PC/móvil. `NotificationFrame` centraliza los demás avisos pasivos y no absorbe el toast de loot; la propuesta de incluir icono + nombre dentro del frame queda descartada. |
| 2026-10-22 | **HU-R6.38 creada:** hallazgo del dev: CRIT solo afecta ataques básicos. Se especifican críticos para impactos de habilidades Instant, SelfAoE y cada tick/objetivo elegible de GroundAoE, con CRIT existente y ×1,5; se excluyen DoT (Flecha venenosa y Aniquilación). Curación/escudos/buffs no tiran. |
| 2026-10-22 | **HU-R6.37 ampliada por el PO:** además del color de stats, incluye tooltips que explican el efecto de cada estadística y breakdown por origen/fuente, más descripciones individuales, distintivas y fieles a la mecánica para todas las skills. |
| 2026-10-22 | **HU-R6.37 cerrada por confirmación del PO:** ampliación, copy de stats/skills e implementación completados. |
| 2026-10-22 | **HU-VFX-01 exitosa por reporte del PO** (Anillo de luz del Paladín mejorado notablemente) y **HU-VFX-02 creada:** rediseño visual completo de las 30 skills, con propuestas por habilidad y criterios compartidos de legibilidad/performance; no modifica gameplay ni SFX. |
| 2026-10-23 | **HU-VFX-02 cerrada** por confirmación del PO: rediseño visual de las 30 habilidades implementado y QA completada. |
| 2026-10-23 | **HU-ESTETICA-50 creada:** integración del rediseño de matchmaking de Pencil con R9a.2 e iconos activos/inactivos de party roles. La referencia visual se corrigió después a los frames seleccionados por el PO. |
| 2026-10-23 | **Iconos simplificados de roles subidos/registrados:** Tank `99345927547899`, Heal `128865686691543`, DPS `111799977902329` y variantes uncovered; IDs en ASSETS_LIST y HU-ESTETICA-50. |
| 2026-10-23 | **Corrección de diseño matchmaking por el PO:** frames seleccionados `o0nxs` (Salas), `B3yoQT` (Crear sala) y `FRPZ6` (Tu sala); las referencias anteriores se retiran. El servidor inicia automáticamente cuando todos están listos; la composición 1/1/2 es informativa. |
| 2026-10-23 | **Incidente de integración matchmaking:** se detectó que la primera implementación utilizaba frames no seleccionados; HU-ESTETICA-50 registró el rework hacia `o0nxs`, `B3yoQT` y `FRPZ6`. |
| 2026-10-23 | **R9a.2 + HU-ESTETICA-50 cerradas por el PO:** matchmaking implementado y QA completo usando `o0nxs`, `B3yoQT` y `FRPZ6`; auto-inicio con todos listos. |
| 2026-10-23 | **Backlog propuesto R10+ (post-lanzamiento, sin priorizar):** semi-mundo abierto, biomas/enemigos/bosses/misiones; profesiones; nivel máximo y contenido de clases/ítems; ampliación de creación de personajes; PvP; oleadas PvE infinitas con recompensas; dificultades de dungeon; efectos y cosméticos. No son HUs comprometidas para el lanzamiento. |
| 2026-10-23 | **HU-R6.39 creada:** rediseño pre-lanzamiento de la Helada; retira el Corredor angosto, renueva ambiente/iluminación/decoración de Caverna y Salón y evalúa Terrain con una PoC híbrida. |
| 2026-10-23 | **Nueva tanda de bugs formalizada:** ECON-05 tooltips en Trade; R6.40 rangos de arco/Puntería (30 studs, Disparo mortal 35); R6.41 LOS para daño del jugador; R7.2 velocidad de bosses anti-kite; R7.3 cierre de arena a 10 s y reset de boss fugado. `SKILLS_CATALOG` pasa a v2.5. |
| 2026-10-23 | **HU-R6.42 creada:** ampliar ajustes del menú con sliders separados de SFX/música/pisadas, sensibilidad y límites de zoom; el fullscreen backdrop superior queda como extra opcional. |
| 2026-10-23 | **HU-R6.43 creada:** centrar el título de mochila y añadir filtro de rarezas compartido para venta/borrado masivo con resumen, confirmación y protección server-side; venta masiva requiere sesión/rango de vendor, borrado sigue disponible en dungeon; venta individual R5.2 sigue unitaria. |
| 2026-10-23 | **HU-R6.43 cerrada por confirmación del PO:** solo cuatro rarezas actuales, Común por defecto, multiselección, venta/borrado masivos con confirmación y vendor-gate para vender. Pencil incluye `nDUnt` (confirmar venta) y `w8ZVMb` (confirmar eliminación). |
| 2026-10-23 | **Cierre PO de la tanda pre-lanzamiento:** R9a.3, R6.38–R6.43, R7.1–R7.3, ECON-05, VFX-02, R8d y PUBLICAR-02/03/04 implementadas y verificadas. |
| 2026-10-23 | **HU-R9b cerrada por confirmación del PO:** SFX, música, screen shake y ajustes básicos de volumen/gráficos implementados y verificados. |
| 2026-10-19 | **HU-R6.31 cerrada por confirmación PO:** implementación y QA completos, con `NotificationFrame` central para avisos pasivos, `LootPopup` independiente, un solo elemento de notificaciones en OrdenUI y cola priorizada. |
| 2026-09-22 | **R6.32 — tap-hold móvil cerrado (decisión PM):** **300 ms** con umbral de movimiento 8 px (moverse antes = scroll; se cancela) · tap corto (<300 ms) conserva la interacción normal · una vez activado, el ítem sigue al dedo |
| 2026-09-22 | **R6.32 — contrato del lock de ítems (decisión PM):** campo `lock = { kind: "trade"\|"auction", opId }` en la instancia del ítem (R4) — escritores futuros: ECON-01 (`HOLD_ITEMS`) y ECON-02 (custodia); `RequestDeleteItem` lo consulta y rechaza si está activo; **hoy inerte** (la economía no está implementada → el campo siempre es nil) |
| 2026-09-22 | **Mejoras UI (reportadas por PO) — 3 HUs creadas:** **R6.29** — botón **Target** móvil (selecciona el más cercano y alterna, patrón TAB que no existía en móvil); **Correr y Target al OrdenUI (solo móvil, no en PC)**; **Loot movible en el OrdenUI (PC y móvil)** · **R6.30** — **auto-target**: lanzar una habilidad dirigida contra un enemigo no seleccionado lo deja seleccionado (indicador R3.3; sin tocar selección manual ni skills sin target) · **R6.31** — **sistema de notificaciones centralizado**: NotificationFrame único con cola/prioridad (error>aviso>éxito>info), API `notify()`, migración de todas las fuentes (consumibles, skills, inventario, vendors, loot, party, economía, tutorial, muerte), movible con el OrdenUI en PC y móvil |
| 2026-09-22 | **Renumeración EST-20→23** (Iconos del micromenú, de otra sesión, chocaba con el reskin del HUD dev) + **HU-ESTETICA-24 creada** (iconos de las 3 clases) + **HU-ESTETICA-25 creada** (reskin de Selección y Creación de PJ) |
| 2026-08-26 | **HU-ESTETICA-06 creada** — revisión del diseño de UI sobre EST-04 (solapamientos corregidos, iconos de mini-menú, rediseño del panel de stats, modernización general de las 12 pantallas); diseñador ejecuta, PM verifica |
| 2026-09-15 | **HU-ESTETICA-08/09/10 creadas** — diseño a fondo por panel en Pencil (solo diseñador, sin desarrollo, HUs independientes): 08 Panel de Talentos (árbol WoW con contenido real), 09 Grimorio (spellbook con estados y barra), 10 Ventana de Equipo y Stats (tecla C: 9 slots con equipo activo + desglose base/ítems/talentos + XP) |
| 2026-09-15 | **HU-ESTETICA-11/12 creadas** — diseño a fondo de Mochila (20 slots, pilas xN, rarezas, tooltips, atajos Z/X, estados) y Vendor (3 NPCs reales de VendorConfig, precios por rareza, compra/venta por unidad, respec del instructor) — solo diseñador, sin desarrollo |
| 2026-09-15 | **HU-ESTETICA-13 creada** — paquete de handoff de la UI para el dev: specs con valores exactos, mapeo de fuentes a Roblox (PlayfairDisplay/Inter/RobotoMono), assets exportables (9-slice, botones 3 estados, barras, iconos) y notas de adaptación (responsive, zona segura móvil, animaciones TweenService) |
| 2026-09-15 | **HU-ESTETICA-14 creada (dev)** — implementación del reskin de UI en Roblox desde el diseño de Pencil + paquete EST-13: 10 áreas (HUD, mochila, equipo/stats, talentos, grimorio, vendors, menú, selección/creación, recompensa, mobile), fuentes mapeadas, assets, animaciones Tween y regresión — sin tocar la lógica |
| 2026-09-15 | **HU-ESTETICA-15 creada (dev)** — reskin de las ventanas de vendor (subconjunto de EST-14): 3 ventanas independientes (consumibles/armero/instructor), referenciando el frame `BFPNI` del diseño de Pencil; precios y lógica intactos |
| 2026-09-15 | **EST-15 completa** — reskin de vendors implementado según reporte del dev (3 ventanas, similar al diseño) |
| 2026-09-15 | **HU-ESTETICA-16 creada (dev)** — reskin de la ventana de talentos, referenciando el frame `v1eO9E` del diseño (EST-08) y el paquete EST-13; árbol conectado, estados de nodo, tooltips y respec — sin tocar la lógica |
| 2026-09-15 | **EST-16 completa** — reskin de la ventana de talentos implementado según reporte del dev (árbol conectado y estados, similar al diseño) |
| 2026-09-15 | **HU-ESTETICA-17 creada (dev)** — reskin del grimorio, referenciando el frame `NXCBS` del diseño (EST-09) y el paquete EST-13; estados de skill, vista previa del loadout y tooltips — sin tocar la lógica |
| 2026-10-27 | **Decisión PO: beta abierta.** La Helada se lanza como beta, no como 1.0; ruta beta → 1.0 → v2 Fuego/Lava; backlog post-1.0 en `ROADMAP.md`. El copy de Roblox/Discord pasa a “Beta abierta”. |
| 2026-10-27 | **HU-R6.44 creada e implementada (reporte PO; QA/verificación pendiente):** corrección de dungeon — geometría transitable, reintento de jefes por muerte/wipe y personaje muerto inerte. |
| 2026-10-27 | **HU-R2.2 creada e implementada (reporte PO; QA/verificación pendiente):** avatar starter R15 Vandrheim + cabeza del jugador; enmienda GDD §2/§9. |
| 2026-10-27 | **R6.10 y onboarding implementados** según reporte del PO (QA/verificación pendiente); el menú ESC y el tutorial quedan listos para la beta. |
| 2026-10-27 | **HU-R6.45 creada:** pools del Jotunn visibles durante todo su daño, salto restaurado tras revivir y reset de arena en party cuando no queda ningún vivo dentro. |
| 2026-10-27 | **QUEST-01/02 creadas (adelanto de R10+):** framework de misiones + onboarding con el Guía; objetivo retención de primera sesión. Diseño en `QUEST_SYSTEM.md`. |
| 2026-11-04 | **Validación funcional del PO:** tutorial, quests y prólogo funcionan; R9c se difiere por balance suficiente; R6.48 PoC de mapa aprobada; único bug abierto R6.47 (música de Jotunn). |
| 2026-11-04 | **HU-R6.49 creada:** el mapa aprobado de R6.48 pasa a Hub activo, se archiva el viejo, se conectan NPCs/vendors/Guía/subasta/portal y se agregan zonas con banner. **HU-R6.50 creada/ajustada:** ácaros de escarcha y misiones diarias del Guía (polvo de escarcha y cacería, 2 recompensas/día por personaje; abandonar permite reintentar). **HU-R6.51 creada/ajustada:** Mercader Errante con tienda rotativa diaria compartida por servidor. |
| 2026-11-05 | **HU-R6.52 creada:** NPCs ambientales caminando (8 aldeanos en Valgard + 3 viajeros en caminos), server-side, sin interacción, sin target ni loot; con rutas, pausas, recuperación y gate para no aparecer en dungeon. |
| 2026-11-06 | **R6.49–R6.52 implementadas (reporte PO):** mapa/Hub integrado, misión diaria del Guía, tienda rotativa y NPCs ambientales. La decisión del mapa queda resuelta; QA de las cuatro pendiente. |
| 2026-11-06 | **HU-R6.53 y HU-ESTETICA-52 creadas:** Valgard vivo (NPCs con rutinas, microescenas, props/audio, POIs y coleccionables) y revisión de modelos nuevos para integrar arte final. |
| 2026-11-12 | **Programa Dopamina y mundo aprobado:** HUs R6.54–R6.61 + EST-53 creadas. Incluye juice, mina/diaria, piedras rúnicas, Endless semanal, logros/títulos, Codex, maestría cosmética y eventos de caravana/campamento. Maestría de clase solo cosmética, sin stats. |
| 2026-11-12 | **Senda del Jotunn implementada (ex Endless) y ajustes creados:** R6.62 (orbes de vida/maná, XP automática por oleada, cash-out azul/morado con pociones grandes y respawn seguro), R6.63 (Puntería/arco 45 studs, aggro con persecución y ranged enemigo máximo 40) y R6.64 (cooldowns separados de pociones + fusión de stacks). |
| 2026-11-21 | **HU-R6.65 creada — balance de Paladín Castigo:** con especialización activa, Golpe sagrado acumula 3 cargas; la tercera activa **Fe ardiente** durante **15 s** renovables con cada impacto. La conversión es **25% del ATK por carga en Castigo** (75% con 3) y **5% en Protector** (15% con 3), calibrada con la build real de **192 ATK / 50 MATK**. El estado muestra **alas de luz de valquiria** y se pierde al expirar o cambiar de contexto; sin spec no se acumula. |
| 2026-11-24 | **Iconos de micromenú entregados y registrados:** `Icon_Menu_camera_lock` (`rbxassetid://109768051296013`) e `Icon_Menu_drawer` (`rbxassetid://133130147824614`), con fuentes en `Assets/Source/Design/Micromenu-CameraLock-2026-11-24/` y `Micromenu-Drawer-2026-11-24/`. La HU de integración no está registrada en el proyecto local. |
| 2026-11-25 | **HU-R6.61 ampliada — facción Colmillo de Escarcha:** las caravanas y campamentos dejan de reutilizar solo enemigos existentes; se agregan 6 templates (merodeador, arponero, chamán, bruto, jefe de guerra y sabueso), carro con HP y saboteadores, tambor de guerra, tope diario y hooks de Codex/logros. |
| 2026-11-25 | **HU-ESTETICA-54 creada:** modelos y animaciones del Colmillo de Escarcha para R6.61; rig R6/Motor6D, reutilización prioritaria de animaciones existentes, presupuestos y placeholders hasta la entrega de arte final. |
| 2026-11-27 | **Reporte PO de implementación:** R6.54, R6.55, R6.56, R6.58, R6.61 (base de caravanas/campamentos), R6.62, R6.63 y R6.64 implementadas. Del programa Dopamina solo quedan R6.59 y R6.60; la ampliación Colmillo de Escarcha de R6.61 y R6.65 siguen en RC. |
| 2026-11-27 | **HU-R6.66 y HU-ESTETICA-55 creadas:** pantalla de carga global con fondos por contexto, logo, barra, tips y Omitir; 3 fondos de mundo + prólogo, Senda y Helada. |
| 2026-11-27 | **HU-R6.66 implementada y EST-55 entregada (reporte PO):** pantalla de carga global y seis fondos listos; QA de carga/responsive y aprobación visual pendientes. |
| 2026-11-27 | **HU-R6.65 implementada (reporte PO):** Fe ardiente y alas de valquiria en el build; QA/verificación pendiente. |
| 2026-11-28 | **Lore y campaña creados (borrador):** `LORE.md` define Vandrheim como décimo reino oculto, la Brasa, el Silencio, el Jotunn guardián y el Colmillo gris; `QUEST_CAMPAIGN.md` define 5 capítulos con **misión principal de mundo + incursión en la Helada**, secundarias y la Torre del Cuerno Roto. Pendiente de aprobación del PO. |
| 2026-11-28 | **Campaña v0.3:** se separan campaña, secundarias narrativas y diarias; la torre tiene una cadena secundaria (`side_tower_*`) y una actividad semanal posterior; se agregan NPCs con quests y handoffs (Sighard, Brenna, Orm, Tove, Rurik, Halvar, Yrsa). |
| 2026-11-28 | **Lore y campaña aprobados por el PO:** `LORE.md` y `QUEST_CAMPAIGN.md` quedan como canon de diseño; el siguiente paso es el vertical slice del Capítulo 1. |
| 2026-11-28 | **HU-R6.67 creada:** vertical slice del Capítulo 1 con Eir, fragmento rúnico, `main_01_primer_eco`, tres runas, dos entradas de lore y handoffs Guía → Eir → Guía/Brenna/Halvar → Eir. |
| 2026-11-28 | **HU-R6.59 (Codex) implementada (reporte PO):** bestiario, lore y lugares disponibles; QA/verificación pendiente. Solo queda R6.60 del programa Dopamina. |
| 2026-11-28 | **HU-R6.68 creada:** Torre del Cuerno Roto de 5 pisos en mundo abierto, con enemigos del Colmillo, tambor de guerra, Skall + 2 brutos, cadena secundaria y actividad semanal. |
| 2026-11-28 | **HU-ESTETICA-56 creada:** arte final opcional de Eir, Brasa Menor, tres runas e iconos de Codex para el vertical slice R6.67; no bloquea la implementación con placeholders. |
| 2026-11-29 | **R6.53 implementada y QA validado por el PO y jugadores:** Valgard vivo cerrado; bugs reportados corregidos. R6.67 desbloqueada para RC. |
| 2026-11-29 | **R6.61 confirmada implementada por el PO (base + ampliación Colmillo):** los seis templates y mecánicas de facción están disponibles. R6.68 queda desbloqueada salvo la dependencia declarada de R6.67. |
| 2026-11-29 | **R6.67 confirmada implementada por el PO:** vertical slice del Capítulo 1 cerrado. R6.68 queda desbloqueada y lista para RC; el arte final de EST-54 puede llegar después con placeholders. |
| 2026-11-29 | **Ubicación y runa de la torre fijadas por el PO:** HU-R6.68 centra la Torre del Cuerno Roto en el Part marcador `Workspace.Torre por aqui y luego borrar` (8×11×62 en 16767, 87.5, 16776) para ocupar el espacio vacío del Paso del Cuerno, y agrega `RunicStone_Tower` como cuarto destino de la red de piedras rúnicas de R6.56. |
| 2026-11-30 | **HUs R6.69–R6.72 creadas:** zona de buffs debajo del `PlayerFrame`; `RunicStone_Mine` y respawn reforzado de la Mina Helada; tres diarias nuevas (`frostfang_hunt`, `frostfang_howl` y `wisp_gather`) con el ítem `quest_green_wisp`, Colmillo desde nivel 5+ tras el rebalanceo a ~7–15; y Senda v2 con orbes compartidos a la party, carta “Vida extra”, cash-out con cobrar y continuar y cartas de mejora al 16%. |
| 2026-12-01 | **HU-R6.73 creada:** las misiones diarias pasan a **3 por personaje/día** (antes 2) y el giver pasa del Guía de la Helada al **Tabernero de Valgard** (`MeadTavern`). El Guía conserva onboarding y quests principales; migración desde R6.50. |
| 2026-12-01 | **Ajuste PO (duración):** las cantidades x2.5 se aplican solo a las nuevas del Colmillo (`frostfang_hunt` 5 arponeros + 5 merodeadores o 3 brutos; `frostfang_howl` 8 sabuesos + 3 chamanes). La cacería de la Helada queda en 6. Recompensas sin cambios. |
| 2026-12-01 | **HU-R6.74/R6.75 creadas:** sets épicos de la torre; **Trofeo del Cuerno Roto** (armadura BoP) y **Reliquias de los Nueve** (joyería tradeable); **todos los pisos y cofres de la torre pasan a reset diario**, 60% set, sin smart loot ni morado garantizado. |
| 2026-12-01 | **HU-ESTETICA-57 creada:** iconos de joyería de Reliquias de los Nueve y body skin R15 del Trofeo del Cuerno Roto; el Warlord es R6, así que se repinta sobre plantilla R15. Incluye revisión/renombre de los 3 iconos de armadura ya entregados. |
| 2026-12-02 | **EST-57 entregada e IDs registrados:** 6 iconos (3 armadura, 3 joyería) y body skin R15 del Trofeo del Cuerno Roto subidos a Roblox; IDs en ASSETS_LIST/ASSETS_POLICY. R6.74/R6.75 quedan listas para RC con arte final. |

---

## 20. Próximo paso de producción

> Este apartado reemplaza la lista anterior (R6.7/R6.8/R6.9 y EST-02/03 como “próximo”), que ya está completada o reordenada.

1. **Verificar y cerrar lo que queda de beta:** QA de R6.44, R6.45, R6.46, R6.10, R2.2, prólogo, onboarding y quests (implementados y validados funcionalmente según PO 2026-11-04); corregir R6.47 (música de Jotunn); R8d confirmado 2026-10-23; R9c diferida (monitoreo de balance en beta) y performance.
2. **Preparar la beta abierta:** copy beta en Roblox y Discord, anuncios, analítica, política de datos/compras, known issues y plan de rollback.
3. **Abrir la beta abierta** y ejecutar el plan de `ROADMAP.md`.
4. **Cerrar beta → 1.0** cuando se cumplan los criterios de salida definidos en `ROADMAP.md`.
5. **Mejoras de sistemas aprobadas (2026-11-30):** HUs R6.69 (zona de buffs bajo el `PlayerFrame`), R6.70 (`RunicStone_Mine` y respawn de la Mina), R6.71 (tres diarias del Tabernero: Colmillo y fuegos fatuos, desde nivel 5+), R6.72 (Senda v2: orbes compartidos, vida extra, cobro sin salir y cartas al 16%), R6.73 (3 misiones diarias por personaje y giver Tabernero), R6.74 (set épico de armadura de Skall, BoP), R6.75 (set épico de joyería de la torre, tradeable) y EST-57 (iconos de joyería y body skin R15). Listas para RC/diseño; priorizar R6.72 por balance y R6.73/R6.71 por retención.
6. **Después de 1.0:** v2 Fuego/Lava y backlog post-1.0 (profesiones, clases, niveles, biomas, PvP, mundo abierto, oleadas, dificultades, personalización).

---

## 21. Épica de assets (confirmada)

> Estado: **CONFIRMADA** — HU-ASSETS (`HU/assets/HU-ASSETS-Produccion-Estetica.md`). Capacidad del dev: modelos, materiales, colores, UI e iluminación **sí**; animaciones **solo de la Roblox Library** (no crea/riggea).

- **Foco:** modelos, materiales, colores/paletas, UI (HUD/ventanas/iconos), iluminación por Place + selección/registro de animaciones de la Library (~6 por skillType).
- **Fuente:** `ASSETS_POLICY.md` (§17). Placeholders hasta que existan los assets reales; reemplazo solo cambiando ids en config.
- **Transversal:** corre en paralelo con R5–R7; no bloquea gameplay.
- **Fuera:** crear/riggear animaciones, edición fina de meshes y crear paquetes nuevos de SFX; **VFX con partículas SÍ** (confirmado — ASSETS_POLICY §2/§6); R6.1 integra los sonidos de pisadas ya existentes en `FootstepSystem`.

---

## 22. Lore y campaña

> Estado: **APROBADO POR EL PO (2026-11-28)**. Diseño cerrado; vertical slice del Capítulo 1 implementado (2026-11-29); resto de la campaña pendiente.

- **Canon de mundo:** [`LORE.md`](./LORE.md). Vandrheim es el **décimo reino oculto**, construido sobre la Décima Raíz; la **Brasa** sella al **Silencio Blanco**; el **Jotunn** es un guardián trágico, no el villano.
- **Contenido narrativo:** [`QUEST_CAMPAIGN.md`](./QUEST_CAMPAIGN.md). Campaña de cinco capítulos; cada uno tiene una **misión principal de mundo** (Valgard, caminos, Santuario, Paso del Cuerno) y una **incursión en la Helada**. Incluye secundarias de Valgard/Colmillo/Senda/caravana/mina y una **cadena secundaria de la torre**; no son diarias ni campaña.
- **NPCs con quests:** además del Guía, dan misiones Eir, Sighard, Brenna, Orm, Tove, Halvar, Rurik, Yrsa y el Vigía; el **Tabernero de Valgard** es el giver de las misiones diarias. Los NPCs se mandan entre sí por handoffs (Guía → Eir → Sighard, Halvar → Rurik → Yrsa, etc.).
- **Facción gris:** el **Colmillo de Escarcha** son exiliados de la Caída; Skall, el Cuerno Roto, es su jefe de guerra y jefe de la torre.
- **Jugador:** el **Forastero**, portador de memorias que la Brasa recuerda; el prólogo es una memoria de la primera caída, no el presente.
- **Primer vertical slice:** Capítulo 1 — `intro_helada` + `main_01_primer_eco` + Eir + 3 runas + 5 entradas de Codex; sin sistemas nuevos. **HU:** [`HU-R6.67`](./HU/fases/HU-R6.67-Vertical-Slice-Capitulo-1.md).
- **Regla:** la campaña da XP/oro/ítems existentes, títulos y Codex; no entrega uniques ni poder exclusivo.
