---
title: Spagna 2025
tipo: prova
tags:
  - kg/prova
  - anno/2025
  - paese/Spagna
  - comp/Spagna
  - cluster/Meccanica
description: >-
  Spagna 2025: 1 quesito. Argomenti principali: Astrophysics, Gravitation,
  Newtonian Mechanics.
---
<div class="atom-reader" data-prova="p3_maniobra_orbital_de_hohmann"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="Spagna 2025 — Quesito 1" data-tags="kg/prova,paese/Spagna,comp/Spagna,cluster/Meccanica,object/satellite,object/planet,topic/gravitation,topic/astrophysics,topic/newtonian-mechanics"></span>

<div class="qlang-switch" data-default="es"></div>



**P3. Maniobra orbital de Hohmann**

Una característica de las maniobras orbitales son las alteraciones rápidas o lentas que se aplican a la velocidad orbital. Los principios de conservación de la mecánica indican que basta aplicar un único cambio brusco, $\Delta v$ (un empujón del motor), para cambiar los parámetros de la órbita. En particular, una forma eficiente de aumentar la altura de una órbita consiste en incrementar bruscamente la velocidad tangencial del satélite.

En este problema se analiza la maniobra orbital de Hohmann que permite mover un satélite desde una órbita circular a baja altura alrededor de la tierra LEO (*Low Earth Orbit*) hasta una órbita ecuatorial geoestacionaria GEO (*Geosynchronous Equatorial Orbit*). Esto se consigue mediante dos impulsos bruscos en la velocidad del satélite.

Consideremos primero dos órbitas ecuatoriales circulares diferentes de un satélite, la primera a baja altitud, que llamaremos LEO$_1$, y la segunda en una órbita ecuatorial geoestacionaria, que llamaremos GEO$_3$.

**a)** Considere primero que la órbita LEO$_1$ está a una altura $z_1$ sobre la superficie terrestre. Escriba (en función de $G$, $M_\oplus$, $m$ y del radio de la órbita $r_1$) las expresiones de la velocidad del satélite $v_1$, su periodo $T_1$, su energía total $E_1$ y su momento angular respecto a la Tierra $L_1$.

**b)** Considere ahora el satélite en la órbita geoestacionaria GEO$_3$. Escriba (en función de $G$, $M_\oplus$, $m$ y de la duración del día terrestre $T_\oplus$) las expresiones de su velocidad $v_3$, radio $r_3$, energía total $E_3$ y momento angular respecto a la Tierra $L_3$.

A continuación, estudiaremos la maniobra de Hohmann que permite al satélite pasar desde la órbita circular inicial LEO$_1$ a la circular final GEO$_3$ viajando por la llamada **órbita de transferencia**.

La maniobra orbital de Hohmann consigue mover un satélite desde la órbita circular $\textcircled{1}$ de altura $z_1$ sobre la superficie de la Tierra a otra circular $\textcircled{3}$ de altura $z_3$ mediante dos empujones bruscos aplicados en los puntos $P$ y $A$. La trayectoria elíptica intermedia $\textcircled{2}$, por la que ha de viajar el satélite, tendrá su perigeo $P$ a una distancia $r_1$ y su apogeo $A$ a una distancia $r_3$ del centro de la Tierra.

Resumiendo, la maniobra requiere que $r_P = r_1$ y $r_A = r_3$, siendo $r_P$ y $r_A$ los radios de perigeo y apogeo de la órbita elíptica de transferencia $\textcircled{2}$, cuyo foco estará en el centro de la Tierra.

Recuerde que en cada trayectoria del satélite no sólo se conserva la energía total. Al moverse debido a una fuerza central también se conserva su momento angular.

**c)** Determine la energía total $E$ y el momento angular $L$ del satélite, así como sus velocidades $v_P$ y $v_A$ en los puntos $P$ y $A$ en la órbita elíptica de transferencia $\textcircled{2}$. Escriba sus resultados en términos de $G$, $M_\oplus$, $m$, $r_P$ y $r_A$ únicamente.

El brusco empujón tangencial $\Delta v_{1P}$ a la velocidad $v_1$ del satélite (que está en la órbita LEO$_1$), le dará la velocidad $v_P$, transfiriéndole a la órbita elíptica de transferencia $\textcircled{2}$ (cuyo apogeo $A$ estará en algún punto de la órbita circular GEO$_3$).

La maniobra aún no ha concluido; una vez llegado al apogeo $A$ de la órbita de transferencia $\textcircled{2}$ hay que aplicar otro empujón brusco adicional $\Delta v_{A3}$ para pasar de dicha órbita elíptica a la órbita geoestacionaria final GEO$_3$.

**d)** Determine los impulsos $\Delta v_{1P} = v_P - v_1$ y $\Delta v_{A3} = v_3 - v_A$ necesarios para poner al satélite en la órbita geoestacionaria GEO$_3$ desde la órbita inicial LEO$_1$, y calcule sus valores en metros por segundo.

**e)** Mediante la segunda ley de Kepler (la velocidad areolar es constante) demuestre que el periodo de la órbita de transferencia es

$$T_2 = \sqrt{\frac{4\pi^2 a^3}{GM_\oplus}},$$

siendo $a$ el semieje mayor de la elipse, $a = (r_P + r_A)/2$.

Determine el tiempo $t_{PA}$ que emplea el satélite en la órbita de transferencia y calcule su valor en segundos.

---

**Datos:**
- Masa del satélite $m$.
- Constante de gravitación universal $G$.
- Masa de la Tierra $M_\oplus$, $\;GM_\oplus = 398\,600\ \text{km}^3\,\text{s}^{-2}$.
- Radio de la Tierra $R_\oplus = 6378\ \text{km}$.
- Área de la elipse: $A = \pi ab$; excentricidad: $e = b/a = (r_A - r_P)/(r_A + r_P)$.
- Emplearemos los datos del European Data Relay Satellite (EDRS-C) de la ESA, lanzado el 6 de agosto de 2019 desde Kourou por el Ariane Space Launch Complex, cuya órbita de transferencia tenía el perigeo y apogeo a altitudes $z_P = 250\ \text{km}$ y $z_A = 35\,786\ \text{km}$, respectivamente.

<!--fig:start-->
![[_attachments/P3_Maniobra_orbital_de_Hohmann/P3_Maniobra_orbital_de_Hohmann_p1_f1.png]]
*Ariane 5 launch, Arianespace September 2019*
<!--fig:end-->
<!--fig:start-->
![[_attachments/P3_Maniobra_orbital_de_Hohmann/P3_Maniobra_orbital_de_Hohmann_p2_f2.png]]
*Hohmann transfer orbit diagram LEO to GEO*
<!--fig:end-->

**Topic:** [[Gravitation]], [[Astrophysics]], [[Newtonian Mechanics]]
**Metodi:** [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Kepler's Laws (metodo)|Kepler's Laws]], [[Conservation Laws (metodo)|Conservation Laws]], [[Conservation of Energy (metodo)|Conservation of Energy]], [[Conservation of Momentum (metodo)|Conservation of Momentum]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Satellite (object)|Satellite]], [[Planet (object)|Planet]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1qJSMfcxEQwtRw70dESknLmZoLAuH434l/view)


<div class="qlang-split" data-lang="it"></div>

**P3. Manovra orbitale di Hohmann**

Una caratteristica delle manovre orbitali è costituita dalle alterazioni rapide o lente che vengono applicate alla velocità orbitale. I principi di conservazione della meccanica indicano che basta applicare un'unica variazione brusca, $\Delta v$ (una spinta del motore), per modificare i parametri dell'orbita. In particolare, un modo efficiente per aumentare l'altitudine di un'orbita consiste nell'aumentare bruscamente la velocità tangenziale del satellite.

In questo problema si analizza la manovra orbitale di Hohmann che consente di spostare un satellite da un'orbita circolare a bassa quota attorno alla Terra, LEO (*Low Earth Orbit*), a un'orbita equatoriale geostazionaria GEO (*Geosynchronous Equatorial Orbit*). Ciò si ottiene mediante due impulsi bruschi sulla velocità del satellite.

Consideriamo innanzitutto due orbite equatoriali circolari diverse di un satellite: la prima a bassa altitudine, che chiameremo LEO$_1$, e la seconda in un'orbita equatoriale geostazionaria, che chiameremo GEO$_3$.

**a)** Si consideri innanzitutto che l'orbita LEO$_1$ si trova a un'altezza $z_1$ sopra la superficie terrestre. Si scrivano (in funzione di $G$, $M_\oplus$, $m$ e del raggio dell'orbita $r_1$) le espressioni della velocità del satellite $v_1$, del suo periodo $T_1$, della sua energia totale $E_1$ e del suo momento angolare rispetto alla Terra $L_1$.

**b)** Si consideri ora il satellite sull'orbita geostazionaria GEO$_3$. Si scrivano (in funzione di $G$, $M_\oplus$, $m$ e della durata del giorno terrestre $T_\oplus$) le espressioni della sua velocità $v_3$, del suo raggio $r_3$, della sua energia totale $E_3$ e del suo momento angolare rispetto alla Terra $L_3$.

Successivamente, studieremo la manovra di Hohmann che consente al satellite di passare dall'orbita circolare iniziale LEO$_1$ a quella circolare finale GEO$_3$, viaggiando lungo la cosiddetta **orbita di trasferimento**.

La manovra orbitale di Hohmann riesce a spostare un satellite dall'orbita circolare $\textcircled{1}$, a un'altitudine $z_1$ sopra la superficie della Terra, a un'altra orbita circolare $\textcircled{3}$, a un'altitudine $z_3$, mediante due impulsi bruschi applicati nei punti $P$ e $A$. La traiettoria ellittica intermedia $\textcircled{2}$, lungo la quale il satellite dovrà viaggiare, avrà il perigeo $P$ a una distanza $r_1$ e l'apogeo $A$ a una distanza $r_3$ dal centro della Terra.

In sintesi, la manovra richiede che $r_P = r_1$ e $r_A = r_3$, essendo $r_P$ e $r_A$ i raggi del perigeo e dell'apogeo dell'orbita ellittica di trasferimento $\textcircled{2}$, il cui fuoco sarà nel centro della Terra.

Ricordi che, in ciascuna traiettoria del satellite, non si conserva solo l'energia totale. Quando il satellite si muove a causa di una forza centrale, si conserva anche il suo momento angolare.

**c)** Determinare l'energia totale $E$ e il momento angolare $L$ del satellite, nonché le sue velocità $v_P$ e $v_A$ nei punti $P$ e $A$ sull'orbita ellittica di trasferimento $\textcircled{2}$. Scrivere i risultati esclusivamente in termini di $G$, $M_\oplus$, $m$, $r_P$ e $r_A$.

La brusca spinta tangenziale $\Delta v_{1P}$, alla velocità $v_1$ del satellite (che si trova sull'orbita LEO$_1$), gli conferirà la velocità $v_P$, trasferendolo sull'orbita ellittica di trasferimento $\textcircled{2}$ (il cui apogeo $A$ sarà in un punto qualsiasi dell'orbita circolare GEO$_3$).

La manovra non è ancora conclusa; una volta raggiunto l'apogeo $A$ dell'orbita di trasferimento $\textcircled{2}$, occorre applicare un altro impulso brusco aggiuntivo $\Delta v_{A3}$ per passare da tale orbita ellittica all'orbita geostazionaria finale GEO$_3$.

**d)** Determinate gli impulsi $\Delta v_{1P} = v_P - v_1$ e $\Delta v_{A3} = v_3 - v_A$ necessari per portare il satellite sull'orbita geostazionaria GEO$_3$ partendo dall'orbita iniziale LEO$_1$, e calcolatene i valori in metri al secondo.

**e)** Mediante la seconda legge di Keplero (la velocità areolare è costante), dimostri che il periodo dell'orbita di trasferimento è

$$T_2 = \sqrt{\frac{4\pi^2 a^3}{GM_\oplus}},$$

essendo $a$ il semiasse maggiore dell'ellisse, $a = (r_P + r_A)/2$.

Determina il tempo $t_{PA}$ che il satellite impiega nell'orbita di trasferimento e calcola il suo valore in secondi.

---

**Dati:** - Massa del satellite $m$. - Costante di gravitazione universale $G$. - Massa della Terra $M_\oplus$, $\;GM_\oplus = 398\,600\ \text{km}^3\,\text{s}^{-2}$. - Raggio della Terra $R_\oplus = 6378\ \text{km}$. - Area dell'ellisse: $A = \pi ab$; eccentricità: $e = b/a = (r_A - r_P)/(r_A + r_P)$. - Utilizzeremo i dati del European Data Relay Satellite (EDRS-C) dell'ESA, lanciato il 6 agosto 2019 da Kourou dal complesso di lancio Ariane Space, la cui orbita di trasferimento aveva il perigeo e l'apogeo a altitudini $z_P = 250\ \text{km}$ e $z_A = 35\,786\ \text{km}$, rispettivamente.

<!--fig:start-->
![[_attachments/P3_Maniobra_orbital_de_Hohmann/P3_Maniobra_orbital_de_Hohmann_p1_f1.png]]
*Lancio di Ariane 5, Arianespace, settembre 2019*
<!--fig:end-->
<!--fig:start-->
![[_attachments/P3_Maniobra_orbital_de_Hohmann/P3_Maniobra_orbital_de_Hohmann_p2_f2.png]]
*Diagramma dell'orbita di trasferimento di Hohmann da LEO a GEO*
<!--fig:end-->

**Topic:** [[Gravitation]], [[Astrophysics]], [[Newtonian Mechanics]]
**Metodi:** [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Kepler's Laws (metodo)|Kepler's Laws]], [[Conservation Laws (metodo)|Conservation Laws]], [[Conservation of Energy (metodo)|Conservation of Energy]], [[Conservation of Momentum (metodo)|Conservation of Momentum]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Satellite (object)|Satellite]], [[Planet (object)|Planet]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1qJSMfcxEQwtRw70dESknLmZoLAuH434l/view)

<div class="qlang-split" data-lang="en"></div>

**P3. Hohmann orbital maneuver**

A characteristic of orbital maneuvers is the rapid or slow alterations applied to orbital velocity. The conservation principles of mechanics indicate that a single abrupt change, $\Delta v$ (a motor thrust), is sufficient to alter the orbital parameters. In particular, an efficient way to increase the altitude of an orbit is to abruptly increase the satellite's tangential velocity.

This problem analyzes the Hohmann orbital maneuver that makes it possible to move a satellite from a low Earth circular orbit, LEO (*Low Earth Orbit*), to a geostationary equatorial orbit, GEO (*Geosynchronous Equatorial Orbit*). This is achieved by means of two brief, impulsive changes in the satellite's velocity.

Let us first consider two different circular equatorial orbits of a satellite: the first at low altitude, which we will call LEO$_1$, and the second an equatorial geostationary orbit, which we will call GEO$_3$.

**a)** First, consider that the LEO$_1$ orbit is at an altitude $z_1$ above the Earth's surface. Write (in terms of $G$, $M_\oplus$, $m$, and the orbital radius $r_1$) the expressions for the satellite's velocity $v_1$, its period $T_1$, its total energy $E_1$, and its angular momentum with respect to the Earth $L_1$.

**b)** Now consider the satellite in the geostationary orbit GEO$_3$. Write (in terms of $G$, $M_\oplus$, $m$, and the duration of the Earth day $T_\oplus$) the expressions for its velocity $v_3$, radius $r_3$, total energy $E_3$, and angular momentum with respect to the Earth $L_3$.

Next, we will study the Hohmann maneuver, which allows the satellite to transfer from the initial circular LEO$_1$ orbit to the final circular GEO$_3$ orbit by traveling along the so-called **transfer orbit**.

The Hohmann orbital maneuver manages to move a satellite from the circular $\textcircled{1}$ orbit at an altitude of $z_1$ above the Earth's surface to another circular $\textcircled{3}$ orbit at an altitude of $z_3$ by means of two impulsive burns applied at points $P$ and $A$. The intermediate elliptical $\textcircled{2}$ trajectory that the satellite must follow will have its perigee $P$ at a distance of $r_1$ and its apogee $A$ at a distance of $r_3$ from the Earth's center.

In summary, the maneuver requires that $r_P = r_1$ and $r_A = r_3$, where $r_P$ and $r_A$ are the perigee and apogee radii of the elliptical transfer orbit $\textcircled{2}$, whose focus will be at the center of the Earth.

Remember that on each satellite trajectory, total energy is not the only quantity that is conserved. As the satellite moves under the action of a central force, its angular momentum is also conserved.

**c)** Determine the total energy $E$ and the angular momentum $L$ of the satellite, as well as its velocities $v_P$ and $v_A$ at the points $P$ and $A$ in the elliptical transfer orbit $\textcircled{2}$. Express your results solely in terms of $G$, $M_\oplus$, $m$, $r_P$, and $r_A$.

The abrupt tangential push $\Delta v_{1P}$ applied to the satellite's velocity $v_1$ (the satellite being in the LEO$_1$ orbit) will give it the velocity $v_P$, transferring it to the elliptical transfer orbit $\textcircled{2}$ (whose apogee $A$ will be at some point on the circular GEO$_3$ orbit).

The maneuver has not yet concluded; once the apogee $A$ of the transfer orbit $\textcircled{2}$ has been reached, another additional impulsive burn $\Delta v_{A3}$ must be applied to transition from that elliptical orbit to the final geostationary orbit GEO$_3$.

**d)** Determine the impulses $\Delta v_{1P} = v_P - v_1$ and $\Delta v_{A3} = v_3 - v_A$ required to place the satellite into the geostationary orbit GEO$_3$ from the initial LEO$_1$ orbit, and calculate their values in meters per second.

**e)** Using Kepler's second law (the areal velocity is constant), prove that the period of the transfer orbit is

$$T_2 = \sqrt{\frac{4\pi^2 a^3}{GM_\oplus}},$$

where $a$ is the semi-major axis of the ellipse, $a = (r_P + r_A)/2$.

Determine the time $t_{PA}$ that the satellite takes in the transfer orbit, and calculate its value in seconds.

---

**Data:** - Mass of the satellite $m$. - Universal gravitational constant $G$. - Mass of the Earth $M_\oplus$, $\;GM_\oplus = 398\,600\ \text{km}^3\,\text{s}^{-2}$. - Radius of the Earth $R_\oplus = 6378\ \text{km}$. - Area of the ellipse: $A = \pi ab$; eccentricity: $e = b/a = (r_A - r_P)/(r_A + r_P)$. - We will use the data for the European Data Relay Satellite (EDRS-C) of the ESA, launched on 6 August 2019 from Kourou by the Ariane Space Launch Complex, whose transfer orbit had a perigee and an apogee at altitudes $z_P = 250\ \text{km}$ and $z_A = 35\,786\ \text{km}$, respectively.

<!--fig:start-->
![[_attachments/P3_Maniobra_orbital_de_Hohmann/P3_Maniobra_orbital_de_Hohmann_p1_f1.png]]
*Ariane 5 launch, Arianespace September 2019*
<!--fig:end-->
<!--fig:start-->
![[_attachments/P3_Maniobra_orbital_de_Hohmann/P3_Maniobra_orbital_de_Hohmann_p2_f2.png]]
*Hohmann transfer orbit diagram: LEO to GEO*
<!--fig:end-->

**Topic:** [[Gravitation]], [[Astrophysics]], [[Newtonian Mechanics]]
**Metodi:** [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Kepler's Laws (metodo)|Kepler's Laws]], [[Conservation Laws (metodo)|Conservation Laws]], [[Conservation of Energy (metodo)|Conservation of Energy]], [[Conservation of Momentum (metodo)|Conservation of Momentum]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Satellite (object)|Satellite]], [[Planet (object)|Planet]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1qJSMfcxEQwtRw70dESknLmZoLAuH434l/view)
