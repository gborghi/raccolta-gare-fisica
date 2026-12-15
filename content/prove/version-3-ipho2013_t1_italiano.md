---
title: IPhO 2013 — Teorica — T1
tipo: prova
tags:
  - kg/prova
  - paese/international
  - comp/IPhO
description: >-
  IPhO 2013 — Teorica — T1: 1 quesito (International, Internazionale). Argomenti
  principali: Newtonian Mechanics, Nuclear & Particle Physics, Thermodynamics.
---
<div class="atom-reader" data-prova="version-3-ipho2013_t1_italiano"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="IPhO 2013 — Teorica — T1 — Quesito 1" data-tags="kg/prova,paese/International,comp/IPhO,tipo-gara/individuale,livello/internazionale,difficolta/5,multidisciplina/multi,topic/newtonian-mechanics,topic/thermodynamics,topic/nuclear-e-particle-physics,object/projectile,object/planet,object/nucleus"></span>

<div class="qlang-switch" data-default="it"></div>



**Il Meteorite Maribo**

### Introduzione

Un meteoroide è una piccola particella (tipicamente di dimensioni minori di 1 m) proveniente da una cometa o un asteroide. Quando un meteoroide cade sul suolo viene chiamato meteorite.

La notte del 17 gennaio 2009 molte persone vicino al mar Baltico videro una traccia brillante o una palla di fuoco attribuita ad un meteoroide in caduta nell'atmosfera terrestre. In Svezia una telecamera di sorveglianza registrò un video dell'avvenimento, alcuni fotogrammi del quale sono riprodotti nella figura 1.1(a).

Da queste inquadrature e dalle descrizioni dei testimoni oculari fu possibile restringere la possibile zona di impatto e sei settimane più tardi venne individuato un meteorite di massa $0{.}025\ \text{kg}$ nelle vicinanze della città di Maribo nella Danimarca meridionale. Misure effettuate sul meteorite, ora chiamato Maribo, e sulla sua orbita nel cielo diedero interessanti risultati. La sua velocità all'ingresso nell'atmosfera risultò estremamente alta. La sua età, $4{.}4 \times 10^{9}\ \text{anni}$, mostra che si formò poco dopo la nascita del sistema solare. Il meteorite Maribo potrebbe essere una parte della cometa Encke.

---

### La velocità di Maribo

La palla di fuoco si muoveva all'incirca in direzione ovest, più precisamente lungo un percorso che forma un angolo di $285°$ rispetto al nord, verso il luogo dove il meteorite fu successivamente trovato, come schematizzato in figura 1.1. Il meteorite fu individuato ad una distanza di $195\ \text{km}$ dalla telecamera di sorveglianza in direzione $230°$ rispetto al nord.

Dati da Fig. 1.1(b) — azimuth = posizione angolare dal nord in verso orario nel piano orizzontale; altitudine = posizione angolare sull'orizzonte:

| Fotogramma | Tempo | Azimuth | Altitudine |
|---|---|---|---|
| 155 | $1{.}46\ \text{s}$ | $215°$ | $19{.}2°$ |
| 161 | $2{.}28\ \text{s}$ | $221°$ | $14{.}7°$ |
| Atterraggio a M | — | $230°$ | $0{.}0°$ |

**Domanda 1.1** *(1.3 punti)*

Sulla base di quanto detto sopra e usando i dati forniti in Fig. 1.1, calcola la velocità media di Maribo nell'intervallo tra i fotogrammi 155 e 161. Trascura la curvatura della Terra e la forza gravitazionale sul meteoroide.

---

### L'attraversamento dell'atmosfera e la fusione

La forza di attrito dell'aria sul meteoroide in moto nella parte più esterna dell'atmosfera dipende in maniera complicata dalla forma e dalla velocità del meteoroide e dalla temperatura e densità dell'atmosfera. Con ragionevole approssimazione la forza d'attrito $F$ in questa regione è data dalla formula

$$F = \frac{1}{2}\,C_D\,\rho_{\text{atm}}\,A\,v^2,$$

dove $C_D$ è una costante adimensionale, $\rho_{\text{atm}}$ la densità dell'atmosfera, $A$ la sezione trasversale del meteorite proiettata nella direzione della velocità, e $v$ la sua velocità.

Per analizzare il meteoroide si facciano le seguenti ipotesi semplificatrici: l'oggetto mentre entra nell'atmosfera era una sfera di massa $m_0 = 0{.}5\ \text{kg}$, raggio $r_0 = 0{.}04\ \text{m}$, temperatura $T_0 = 300\ \text{K}$ e velocità $v_0 = 3{.}0 \times 10^{4}\ \text{m\,s}^{-1}$. La densità dell'atmosfera viene assunta costante (con valore pari a quello ad una altezza di 40 km sulla superficie della Terra), $\rho_{\text{atm}} = 3{.}97 \times 10^{-3}\ \text{kg\,m}^{-3}$, e il coefficiente di attrito è $C_D = 1{.}0$.

**Domanda 1.2a** *(0.7 punti)*

Trova il valore dell'intervallo di tempo trascorso a partire dall'ingresso nell'atmosfera del meteoroide affinché la sua velocità si riduca del 10% dal valore $v_0$ fino a $0{.}9\,v_0$. Trascura la forza gravitazionale agente sul meteoroide e assumi che esso mantenga la stessa massa e forma.

**Domanda 1.2b** *(0.3 punti)*

Calcola quante volte l'energia cinetica del meteoroide all'ingresso nell'atmosfera $E_k$ è maggiore dell'energia $E_{\text{fus}}$ necessaria per fonderlo completamente (si veda la tabella dei dati numerici).

---

### Il riscaldamento di Maribo durante la caduta nell'atmosfera

Quando il meteoroide di pietra Maribo entrò nell'atmosfera a velocità supersonica apparve come una palla di fuoco a causa dell'aria circostante incandescente. Nondimeno, solo lo strato più esterno di Maribo era riscaldato. Assumi che Maribo sia una sfera omogenea di densità $\rho_m$, calore specifico $c_m$ e conducibilità termica $\kappa_m$ (i valori sono riportati nella tabella dei dati numerici). Inoltre, all'ingresso nell'atmosfera, aveva temperatura $T_0 = 300\ \text{K}$, mentre attraversando l'atmosfera la sua temperatura superficiale rimaneva costante $T_s = 1500\ \text{K}$ a causa dell'attrito con l'aria, riscaldando progressivamente in questo modo il suo interno.

Dopo essere caduto per un tempo $t$ nell'atmosfera, lo strato più esterno di Maribo di spessore $d$ risulterà essere stato riscaldato ad una temperatura significativamente maggiore di $T_0$. Questo valore dello spessore può essere stimato sulla base di una analisi dimensionale come un semplice prodotto di potenze dei parametri termodinamici:

$$d \propto \kappa_m^{\,\alpha}\, c_m^{\,\beta}\, \rho_m^{\,\gamma}\, t^{\,\delta}.$$

**Domanda 1.3a** *(0.6 punti)*

Determina mediante analisi dimensionale delle unità il valore dei quattro esponenti $\alpha$, $\beta$, $\gamma$ e $\delta$.

**Domanda 1.3b** *(0.4 punti)*

Calcola lo spessore $d$ dopo un tempo di caduta $t = 30\ \text{s}$, e determina il rapporto $d/r_0$.

---

### L'età di un meteorite

Le proprietà chimiche di elementi radioattivi possono essere differenti, cosicché durante la cristallizzazione dei minerali di un dato meteorite qualche minerale avrà un alto contenuto di uno specifico elemento radioattivo e altri un basso contenuto. Questa differenza può essere utilizzata per determinare l'età di un meteorite mediante datazione radiometrica dei suoi minerali radioattivi.

Come esempio specifico studiamo l'isotopo $^{87}_{37}\text{Rb}$ (elemento n. 37), che decade nell'isotopo stabile $^{87}_{38}\text{Sr}$ (elemento n. 38) con una emivita di $t_{1/2} = 4{.}88 \times 10^{10}\ \text{anni}$, relativamente all'isotopo stabile $^{86}\text{Sr}$. All'epoca della cristallizzazione il rapporto ${}^{87}\text{Sr}/{}^{86}\text{Sr}$ era lo stesso per tutti i minerali mentre il rapporto ${}^{87}\text{Rb}/{}^{86}\text{Sr}$ era differente. Con il trascorrere del tempo, la quantità di $^{87}\text{Rb}$ diminuisce per decadimento mentre, conseguentemente, la quantità di $^{87}\text{Sr}$ aumenta. Come risultato oggi il rapporto ${}^{87}\text{Sr}/{}^{86}\text{Sr}$ sarà differente. In Fig. 1.2(a), i punti sulla retta orizzontale si riferiscono al rapporto ${}^{87}\text{Rb}/{}^{86}\text{Sr}$ in differenti minerali all'istante di tempo in cui essi sono cristallizzati.

**Domanda 1.4a** *(0.3 punti)*

Scrivi lo schema di decadimento del ${}^{87}_{37}\text{Rb}$ in ${}^{87}_{38}\text{Sr}$.

**Domanda 1.4b** *(0.7 punti)*

Mostra che il grafico del rapporto ${}^{87}\text{Sr}/{}^{86}\text{Sr}$ al tempo presente riportato in funzione del rapporto ${}^{87}\text{Rb}/{}^{86}\text{Sr}$ al tempo presente per campioni di minerali differenti ma provenienti dallo stesso meteorite è una linea retta, la cosiddetta **linea isocrona**, con pendenza

$$s(t) = e^{\lambda t} - 1.$$

Qui $t$ è il tempo trascorso dalla formazione dei minerali mentre $\lambda$ è la costante di decadimento inversamente proporzionale all'emivita $t_{1/2}$.

**Domanda 1.4c** *(0.4 punti)*

Determina l'età $t_0$ del meteorite utilizzando la linea isocrona di Fig. 1.2(b).

---

### La cometa Encke, da cui Maribo può provenire

Nella sua orbita intorno al Sole la distanza minima e massima tra la cometa Encke e il Sole sono rispettivamente $r_{\min} = 0{.}3140\ \text{AU}$ e $r_{\max} = 4{.}429\ \text{AU}$.

**Domanda 1.5** *(0.6 punti)*

Calcola il periodo orbitale $T_{\text{Encke}}$ della cometa Encke.

---

### Conseguenze dell'impatto di un asteroide con la Terra

65 milioni di anni fa la Terra fu colpita da un enorme asteroide con densità $\rho_a = 2500\ \text{kg\,m}^{-3}$, raggio $r_a = 5{.}0\ \text{km}$ e velocità finale $v_a = 7{.}4 \times 10^{4}\ \text{m\,s}^{-1}$. Questo impatto provocò la sparizione di molte forme viventi sulla Terra e la formazione dell'enorme Cratere Chicxulub. Assumi che un identico asteroide colpisca oggi la Terra in un urto completamente anelastico e usa il fatto che il momento di inerzia della Terra è $0.83$ volte quello di una sfera omogenea della stessa massa e raggio. Il momento di inerzia di una sfera omogenea di massa $M$ e raggio $R$ è $\tfrac{2}{5}MR^2$. Trascura ogni cambiamento nell'orbita della Terra.

**Domanda 1.6a** *(0.7 punti)*

Supponi che l'asteroide urti il Polo Nord. Trova la massima variazione dell'orientazione angolare $\Delta\theta$ dell'asse della Terra dopo l'impatto.

**Domanda 1.6b** *(0.7 punti)*

Supponi che l'asteroide colpisca l'Equatore con un urto radiale. Trova la variazione $\Delta T$ nella durata di una rivoluzione della Terra dopo l'impatto.

**Domanda 1.6c** *(0.7 punti)*

Supponi che l'asteroide colpisca l'Equatore con un urto tangenziale nel piano equatoriale. Trova la variazione $\Delta T$ nella durata di una rivoluzione della Terra dopo l'impatto.

---

### Velocità massima di impatto

Considera un corpo celeste, gravitazionalmente legato al sistema solare, che urta la superficie della Terra con velocità $v_{\text{imp}}$. Inizialmente l'effetto del campo gravitazionale della Terra sul corpo può essere trascurato. Trascura l'attrito con l'atmosfera, l'effetto degli altri corpi celesti e la rotazione della Terra.

**Domanda 1.7** *(1.6 punti)*

Calcola $v_{\text{imp}}^{\max}$, il valore massimo possibile di $v_{\text{imp}}$.

---

<!--fig:start-->
**p.2** — Fotogrammi della palla di fuoco nel cielo
![[_attachments/Version 3 IPhO2013_T1_Italiano/Version 3 IPhO2013_T1_Italiano_p2_f1.png]]
<!--fig:end-->

<!--fig:start-->
**p.2** — Mappa Copenaghen-Maribo con azimut
![[_attachments/Version 3 IPhO2013_T1_Italiano/Version 3 IPhO2013_T1_Italiano_p2_f2.png]]
<!--fig:end-->

<!--fig:start-->
**p.3** — Figura 1.2 isocrone datazione del meteorite
![[_attachments/Version 3 IPhO2013_T1_Italiano/Version 3 IPhO2013_T1_Italiano_p3_f3.png]]
<!--fig:end-->

**Topic:** [[Newtonian Mechanics]], [[Thermodynamics]], [[Nuclear & Particle Physics]]
**Metodi:** [[Kinematic Equations (metodo)|Kinematic Equations]], [[Differential Equations (metodo)|Differential Equations]], [[Dimensional Analysis (metodo)|Dimensional Analysis]], [[Radioactive Decay Law (metodo)|Radioactive Decay Law]], [[Kepler's Laws (metodo)|Kepler's Laws]], [[Conservation of Energy (metodo)|Conservation of Energy]], [[Conservation of Momentum (metodo)|Conservation of Momentum]], [[Torque & Angular Momentum Analysis (metodo)|Torque & Angular Momentum Analysis]], [[Graph Linearization (metodo)|Graph Linearization]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Graph Linearization (competenza)|Graph Linearization]]
**Objects:** [[Projectile (object)|Projectile]], [[Planet (object)|Planet]], [[Nucleus (object)|Nucleus]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1wPOOx_-WER4HgwqaflTJSJpxA6AawCrq/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/181XaRk8rlzLuC3eafGZXvO2xQi54tabZ/view)


<div class="qlang-split" data-lang="en"></div>

The Maribo Meteorite

### Introduction

A meteoroid is a small particle (typically less than 1 m in size) originating from a comet or an asteroid. When a meteoroid falls to the ground, it is called a meteorite.

On the night of January 17, 2009, many people near the Baltic Sea saw a bright trail or a fireball attributed to a meteoroid falling into Earth's atmosphere. In Sweden, a surveillance camera recorded a video of the event; some frames from it are shown in Figure 1.1(a).

From these frames and from the eyewitness accounts, it was possible to narrow down the possible impact zone, and six weeks later a meteorite with a mass of $0{.}025\ \text{kg}$ was found near the town of Maribo in southern Denmark. Measurements taken on the meteorite—now called Maribo—and on its orbit across the sky yielded interesting results. Its velocity upon entry into the atmosphere was found to be extremely high. Its age, $4{.}4 \times 10^{9}\ \text{anni}$, indicates that it formed shortly after the birth of the Solar System. The Maribo meteorite could be part of Comet Encke.

---

### The Speed of Maribo

The fireball was moving roughly in a westerly direction—more precisely, along a path that formed an angle of $285°$ with north—toward the location where the meteorite was later found, as schematically illustrated in Figure 1.1. The meteorite was located at a distance of $195\ \text{km}$ from the surveillance camera in the direction of $230°$ relative to north.

Data from Fig. 1.1(b) — azimuth = angular position measured from north clockwise in the horizontal plane; altitude = angular position on the horizon:

| Frame | Time | Azimuth | Altitude |
|---|---|---|---|
| 155 | $1{.}46\ \text{s}$ | $215°$ | $19{.}2°$ |
| 161 | $2{.}28\ \text{s}$ | $221°$ | $14{.}7°$ |
| Landing at M | — | $230°$ | $0{.}0°$ |

**Question 1.1** *(1.3 points)*

Based on what has been said above and using the data provided in Fig. 1.1, calculate Maribo's average velocity in the interval between frames 155 and 161. Ignore the curvature of the Earth and the gravitational force acting on the meteoroid.

---

### Passage Through the Atmosphere and Fusion

The aerodynamic drag force on the meteoroid moving in the outermost part of the atmosphere depends in a complicated way on the shape and velocity of the meteoroid and on the temperature and density of the atmosphere. To a reasonable approximation, the drag force $F$ in this region is given by the formula

$$F = \frac{1}{2}\,C_D\,\rho_{\text{atm}}\,A\,v^2,$$

where $C_D$ is a dimensionless constant, $\rho_{\text{atm}}$ is the density of the atmosphere, $A$ is the cross-section of the meteorite projected in the direction of its velocity, and $v$ is its velocity.

To analyze the meteoroid, the following simplifying assumptions shall be made: when it entered the atmosphere, the object was a sphere with mass $m_0 = 0{.}5\ \text{kg}$, radius $r_0 = 0{.}04\ \text{m}$, temperature $T_0 = 300\ \text{K}$, and velocity $v_0 = 3{.}0 \times 10^{4}\ \text{m\,s}^{-1}$. The density of the atmosphere is assumed to be constant (with a value equal to that at an altitude of 40 km above the Earth's surface), $\rho_{\text{atm}} = 3{.}97 \times 10^{-3}\ \text{kg\,m}^{-3}$, and the friction coefficient is $C_D = 1{.}0$.

**Question 1.2a** *(0.7 points)*

Find the value of the time interval elapsed since the meteoroid entered the atmosphere, such that its speed decreases by 10% from the value $v_0$ to $0{.}9\,v_0$. Neglect the gravitational force acting on the meteoroid and assume that it retains the same mass and shape.

**Question 1.2b** *(0.3 points)*

Calculate how many times the kinetic energy of the meteoroid at atmospheric entry $E_k$ is greater than the energy $E_{\text{fus}}$ required to melt it completely (see the numerical data table).

---

### The heating of Maribo during atmospheric entry

When the stony meteoroid Maribo entered the atmosphere at supersonic speed, it appeared as a fireball due to the incandescent surrounding air. Nevertheless, only the outermost layer of Maribo was heated. Assume that Maribo is a homogeneous sphere with density $\rho_m$, specific heat $c_m$, and thermal conductivity $\kappa_m$ (the values are given in the numerical data table). Furthermore, at entry into the atmosphere, it had a temperature of $T_0 = 300\ \text{K}$, while, as it traversed the atmosphere, its surface temperature remained constant at $T_s = 1500\ \text{K}$ owing to friction with the air, thereby progressively heating its interior.

After falling through the atmosphere for a time $t$, Maribo's outermost layer, with a thickness of $d$, will have been heated to a temperature significantly greater than $T_0$. This value of the thickness can be estimated on the basis of a dimensional analysis as a simple product of powers of the thermodynamic parameters:

$$d \propto \kappa_m^{\,\alpha}\, c_m^{\,\beta}\, \rho_m^{\,\gamma}\, t^{\,\delta}.$$

**Question 1.3a** *(0.6 points)*

Determine the values of the four exponents $\alpha$, $\beta$, $\gamma$, and $\delta$ by dimensional analysis of the units.

**Question 1.3b** *(0.4 points)*

Calculate the thickness $d$ after a fall time $t = 30\ \text{s}$, and determine the ratio $d/r_0$.

---

### The Age of a Meteorite

The chemical properties of radioactive elements can differ, so during the crystallization of the minerals of a given meteorite, some minerals will have a high content of a specific radioactive element, while others will have a low content. This difference can be used to determine the age of a meteorite by radiometric dating of its radioactive minerals.

As a specific example, we study the isotope $^{87}_{37}\text{Rb}$ (element no. 37), which decays to the stable isotope $^{87}_{38}\text{Sr}$ (element no. 38) with a half-life of $t_{1/2} = 4{.}88 \times 10^{10}\ \text{anni}$, relative to the stable isotope $^{86}\text{Sr}$. At the time of crystallization, the ratio ${}^{87}\text{Sr}/{}^{86}\text{Sr}$ was the same for all minerals, whereas the ratio ${}^{87}\text{Rb}/{}^{86}\text{Sr}$ was different. Over time, the amount of $^{87}\text{Rb}$ decreases due to decay, and consequently, the amount of $^{87}\text{Sr}$ increases. As a result, today the ratio ${}^{87}\text{Sr}/{}^{86}\text{Sr}$ will be different. In Fig. 1.2(a), the points on the horizontal line refer to the ratio ${}^{87}\text{Rb}/{}^{86}\text{Sr}$ in different minerals at the instant when they crystallized.

**Question 1.4a** *(0.3 points)*

Write the decay scheme of ${}^{87}_{37}\text{Rb}$ into ${}^{87}_{38}\text{Sr}$.

**Question 1.4b** *(0.7 points)*

Show that the graph of the ratio ${}^{87}\text{Sr}/{}^{86}\text{Sr}$ at the present time, plotted against the ratio ${}^{87}\text{Rb}/{}^{86}\text{Sr}$ at the present time, for different mineral samples but from the same meteorite, is a straight line—the so-called **isochron line**—with slope

$$s(t) = e^{\lambda t} - 1.$$

Here, $t$ is the time elapsed since the formation of the minerals, while $\lambda$ is the decay constant inversely proportional to the half-life $t_{1/2}$.

**Question 1.4c** *(0.4 points)*

Determine the age $t_0$ of the meteorite using the isochron in Fig. 1.2(b).

---

### Encke's Comet, from which Maribo may originate

In its orbit around the Sun, the minimum and maximum distances between Comet Encke and the Sun are $r_{\min} = 0{.}3140\ \text{AU}$ and $r_{\max} = 4{.}429\ \text{AU}$, respectively.

**Question 1.5** *(0.6 points)*

Calculate the orbital period $T_{\text{Encke}}$ of Comet Encke.

---

### Consequences of an Asteroid Impact with Earth

65 million years ago, Earth was struck by an enormous asteroid with density $\rho_a = 2500\ \text{kg\,m}^{-3}$, radius $r_a = 5{.}0\ \text{km}$, and final velocity $v_a = 7{.}4 \times 10^{4}\ \text{m\,s}^{-1}$. This impact caused the disappearance of many forms of life on Earth and the formation of the enormous Chicxulub Crater. Assume that an identical asteroid strikes Earth today in a completely inelastic collision, and use the fact that Earth's moment of inertia is $0.83$ times that of a homogeneous sphere with the same mass and radius. The moment of inertia of a homogeneous sphere with mass $M$ and radius $R$ is $\tfrac{2}{5}MR^2$. Neglect any change in Earth's orbit.

**Question 1.6a** *(0.7 points)*

Suppose the asteroid strikes the North Pole. Find the maximum change in the angular orientation $\Delta\theta$ of the Earth's axis after the impact.

**Question 1.6b** *(0.7 points)*

Suppose the asteroid strikes the Equator with a radial impact. Find the change $\Delta T$ in the duration of one revolution of the Earth after the impact.

**Question 1.6c** *(0.7 points)*

Suppose the asteroid strikes the Equator with a tangential impact in the equatorial plane. Find the change $\Delta T$ in the duration of one revolution of the Earth after the impact.

---

### Maximum impact velocity

Consider a celestial body gravitationally bound to the Solar System that strikes the Earth's surface with velocity $v_{\text{imp}}$. Initially, the effect of the Earth's gravitational field on the body can be neglected. Neglect friction with the atmosphere, the effect of other celestial bodies, and the Earth's rotation.

**Question 1.7** *(1.6 points)*

Calculate $v_{\text{imp}}^{\max}$, the maximum possible value of $v_{\text{imp}}$.

---

<!--fig:start-->
**p.2** — Frames of the fireball in the sky
![[_attachments/Version 3 IPhO2013_T1_Italiano/Version 3 IPhO2013_T1_Italiano_p2_f1.png]]
<!--fig:end-->

<!--fig:start-->
**p.2** — Copenhagen-Maribo Map with Azimuth
![[_attachments/Version 3 IPhO2013_T1_Italiano/Version 3 IPhO2013_T1_Italiano_p2_f2.png]]
<!--fig:end-->

<!--fig:start-->
**p.3** — Figure 1.2: isochron dating of the meteorite
![[_attachments/Version 3 IPhO2013_T1_Italiano/Version 3 IPhO2013_T1_Italiano_p3_f3.png]]
<!--fig:end-->

**Topic:** [[Newtonian Mechanics]], [[Thermodynamics]], [[Nuclear & Particle Physics]]
**Metodi:** [[Kinematic Equations (metodo)|Kinematic Equations]], [[Differential Equations (metodo)|Differential Equations]], [[Dimensional Analysis (metodo)|Dimensional Analysis]], [[Radioactive Decay Law (metodo)|Radioactive Decay Law]], [[Kepler's Laws (metodo)|Kepler's Laws]], [[Conservation of Energy (metodo)|Conservation of Energy]], [[Conservation of Momentum (metodo)|Conservation of Momentum]], [[Torque & Angular Momentum Analysis (metodo)|Torque & Angular Momentum Analysis]], [[Graph Linearization (metodo)|Graph Linearization]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Graph Linearization (competenza)|Graph Linearization]]
**Objects:** [[Projectile (object)|Projectile]], [[Planet (object)|Planet]], [[Nucleus (object)|Nucleus]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1wPOOx_-WER4HgwqaflTJSJpxA6AawCrq/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/181XaRk8rlzLuC3eafGZXvO2xQi54tabZ/view)
