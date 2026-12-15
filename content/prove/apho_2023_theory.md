---
title: APhO 2023 — Teorica
tipo: prova
tags:
  - kg/prova
  - paese/asia
  - comp/APhO
description: >-
  APhO 2023 — Teorica: 3 quesiti (Asia, Internazionale). Argomenti principali:
  Fluid Mechanics, Electromagnetism, Gravitation.
---
<div class="atom-reader" data-prova="apho_2023_theory"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="APhO 2023 — Teorica — Quesito 1" data-tags="kg/prova,paese/Asia,comp/APhO,topic/gravitation,argomento/gravitazione-e-astrofisica,difficolta/5,multidisciplina/multi,object/satellite,topic/fluid-mechanics,topic/electromagnetism"></span>

<div class="qlang-switch" data-default="en"></div>



**ISS Orbital Decay Dynamics [10.0 points]**

### Introduction

<!--fig:start-->
![[_attachments/APhO_2023_theory/APhO_2023_theory_Q1_p1_f1.png]]
*Figure 1: The International Space Station orbiting above the Earth.*
<!--fig:end-->

The ISS is currently maintained in a nearly circular orbit with a minimum mean altitude of $370\,km$ and a maximum of $460\,km$, in the center of the thermosphere, at an inclination of $\theta = 51.6^\circ$ (degrees) to Earth's equator. The trajectory of the spacecraft is similar to a spiral with a slowly changing distance from the station to the Earth's surface, and during one cycle of revolution the change in altitude is inconsiderable.

The ISS mass is $M_S = 4.5 \times 10^5\,kg$ and overall length is $L_S = 109\,m$. Huge solar panels with a width of $W_S = 73\,m$ provide the ISS with electrical energy [NASA Official Report (2023)].

Including all batteries and other parts, the effective cross area (section) of the station is approximately $S \approx 2.5 \times 10^3\ \mathrm{m^2}$ [European Space Agency, SDC6-23].

The ISS orbital decay is caused by one or more mechanisms which absorb energy from the orbital motion, the essential ones being:

- atmospheric drag at orbital altitude is caused by frequent collisions of gas molecules with the satellite,
- the Ampere force arising from the motion of the conductive apparatus in the Earth's magnetic field,
- the interaction with the atomic oxygen ions.

"... In May 2008, the altitude was 350 kilometers, the ISS lost $4.5\,km$ and was re-boosted by the Progess-60 supply ship by $5.5\,km$. Again, the ISS continued to lose altitude by $5.5\,km$ ..." [https://mod.jsc.nasa.gov]

<!--fig:start-->
![[_attachments/APhO_2023_theory/APhO_2023_theory_Q1_p2_f1.png]]
*Figure 2: The altitude of ISS ($km$) over the years.*
<!--fig:end-->

<!--fig:start-->
![[_attachments/APhO_2023_theory/APhO_2023_theory_Q1_p2_f2.png]]
*Figure 3: The ISS mean height ($km$) in 2022-2023.*
<!--fig:end-->

"... The ISS loses up to $330\,ft$ ($100\,m$) of altitude each day ..." [NASA Control Data (2021)]. In 2023 the ISS flies at altitudes of 410 km, with an orbital decay about $70\,m$ every day ($\sim 2\,km$ per month), and during magnetic storms the daily descent reaches $300\,m$. The ISS accomplishes the de-orbit maneuvers by using the propulsion capabilities of the ISS and its visiting vehicles [International Space Station Transition Report (2022)].

<!--fig:start-->
![[_attachments/APhO_2023_theory/APhO_2023_theory_Q1_p3_f1.png]]
*Figure 4: ISS model with the cross sections from different aspect angles ($dm^2$). The CROC provides $2481\,m^2$ cross section.*
<!--fig:end-->

### Denotations and Physical constants

| Quantity | Symbol | Value |
|---|---|---|
| Universal gas constant | $R$ | $8.31\ J\cdot K^{-1}\cdot mol^{-1}$ |
| Avogadro's number | $N_A$ | $6.022\cdot 10^{23}\ mol^{-1}$ |
| The molar mass of gas (for air) | $\mu$ | $0.029\ kg\cdot mol^{-1}$ |
| Mass of the Earth | $M_E$ | $5.97\cdot 10^{24}\ kg$ |
| Radius of the Earth | $R_E$ | $6.38\cdot 10^{6}\ m$ |
| Gravitational universal constant | $G$ | $6.67\cdot 10^{-11}\ m^3\cdot s^{-2}\cdot kg^{-1}$ |
| Density of air at Earth's surface | $\rho_0$ | $1.29\ kg/m^3$ |
| Gravitational acceleration at Earth's surface | $g_0$ | $9.81\ m\cdot s^{-2}$ |
| Average magnitude of Earth's magnetic field | $B$ | $5.0\cdot 10^{-5}\ T$ |
| The electron absolute charge | $e$ | $1.60\cdot 10^{-19}\ C$ |

### Part A: Modified barometric formula [2.0 points]

The pressure of atmospheric air, composed mainly of neutral $O_2$ and $N_2$ molecules, can be found by using the Clapeyron-Mendeleev law (the ideal gas law):
$$pV = \frac{M}{\mu}RT,$$
where $p$, $V$, $T$, $M$ and $\mu$ are the pressure, volume, temperature, mass and molar mass of a portion of air, $R$ is the ideal gas universal constant.

There are two equations for computing air pressure as a function of height. The first equation is applicable to the standard model of the troposphere ($h < 100\,km$) in which the temperature is assumed to vary with altitude at a lapse rate.

The second equation belongs to the standard model of the thermosphere ($h > 250\,km$) in which the temperature is assumed not to change considerably with altitude and is applicable to ISS.

We may assume that all pressure is hydrostatic and isotropic (i.e., it acts with equal magnitude in all directions).

**A.1** *(0.5pt)* Derive the general integral expression for the air pressure $p_h$ at ISS altitude $h$. This equation is called the general barometric formula. Hint: the temperature and gravitation may depend on $h$.

*Remark 1.* The temperature of Earth's thermosphere at altitude $300-600\,km$ does not change considerably and reaches averagely about $800-900\,K$ on the solar side [NASA data]. Therefore, one may put $T_h = T = const$ by investigating the ISS orbital flight. Particularly, since the spacecraft spends almost half of its flight time in the shadow side of the Earth, where the temperature drops sharply, we may take the value of $T = 425\,K$ as the average temperature at these altitudes. This temperature is also in agreement with the air density value $\rho_h \sim 10^{-12}\,kg/\mathrm{m^3}$ [MSISE-90 Model of Earth's Upper Atmosphere] at $h = 400\,km$.

<!--fig:start-->
![[_attachments/APhO_2023_theory/APhO_2023_theory_Q1_p4_f1.png]]
*Figure 5: The Earth's thermosphere.*
<!--fig:end-->

**A.2** *(0.3pt)* Write down the air pressure (the standard barometric formula) $p_h^{sta}$, when the temperature and gravitation $g_h$ do not depend on $h$. Calculate the parameter $h_0 = \dfrac{RT}{\mu g_0}$ for $T = 425\,K$.

**A.3** *(0.6pt)* Write down the air pressure (the improved barometric formula) $p_h^{imp}$ when the temperature is constant but the gravitation depends on $h$. Hint: Use the leading-order correction only, with accuracy $O(z_h^2)$. Hereby, the flight altitude $h$ above the Earth's surface is significantly smaller than the Earth's radius: $z_h \doteq h/R_E \ll 1$.

**A.4** *(0.4pt)* Write down the ratio of the 'standard' and 'improved' versions of the barometric formula $p_h^{imp}/p_h^{sta}$. Estimate it for $h = 4.0 \times 10^5\,m$. Further use the 'improved' version.

**A.5** *(0.2pt)* Write down the air density $\rho_h$ and the concentration of neutral air molecules $n_h$ at height $h$, with accuracy $O(z_h^2)$.

### Part B: Orbital deceleration and station descent rate [3.0 points]

Let us consider the problem of determining the rate of orbital decay of a satellite with mass $M_S$ that experiences constant friction force $\vec{F}_{drag}$ acting on it. We assume that the decrease in altitude $dh$ is much less than the flight altitude $h$ itself ($dh \ll h$).

**B.1** *(0.5pt)* Write down the satellite velocity $v_h$ and revolution period $\tau_h$ on a stable orbit of altitude $h$.

**B.2** *(0.5pt)* Write down the total energy $E_S$ of a satellite moving along a circular orbit with radius $R_E + h$.

**B.3** *(1.0pt)* The total decelerating force exerted on a satellite of constant mass is given by some external braking force $\vec{F}_{drag}$. As a result, the ISS slows down and its altitude decreases by a height $dh$ for a small time interval, $dt$. Write down the equation for the total energy balance of the ISS and surrounding system, given a value of $F_{drag}$.

**B.4** *(0.5pt)* Define the rate of descent (de-orbiting) speed $u_h$ of the satellite. Hint: The de-orbiting speed depends on the friction force, and on the altitude of the satellite, and on the mass of the satellite.

**B.5** *(0.5pt)* Write down the amount of descent $H_h$ for a revolution around the Earth and the total time $T_h$ for which the satellite will fall from the altitude $h$ to the earth's surface due to the friction. Hint: Take into account relations $h_0 \ll h \ll R_E$.

### Part C: Atmospheric drag [1.0 points]

The speed of the satellite $v$ is many times greater than the average velocities (hundreds m/s) of the thermal motion of atmospheric molecules at a height $h \approx 300 - 400\,km$, so we can assume that the molecules were at rest before the collision with the ISS. To roughly estimate the drag force, we assume that after the collision the molecules acquire the same speed as the satellite.

**C.1** *(0.5pt)* Write down the air drag force $F_{air}$, the de-orbiting descending velocity $u_h^{air}$ and the descent rate $H_h^{air}$.

**C.2** *(0.5pt)* Define the total time $T_h^{air}$ for which the satellite will fall from the altitude $h$ to the earth's surface due to air drag effect. Hint: Take into account relations $h_0 \ll h \ll R_E$.

### Part D: Drag by atomic oxygen ion [1.0 points]

In the thermosphere, under the influence of ultraviolet and X-ray solar radiation and cosmic radiation, air ionization occurs ("polar lights"). Unlike $O_2$, $N_2$ does not undergo strong dissociation under the action of solar radiation, therefore, in general, there is much less atomic nitrogen $N$ in the Earth's upper atmosphere than atomic oxygen. At altitudes above $250\,km$, atomic oxygen $O$ predominates. Layers containing electrons and ions of oxygen atoms appear on the day side of the atmosphere. In this case, the concentration of atomic oxygen ions reaches $n_{ion} \sim 10^{12}\ m^{-3}$.

**D.1** *(0.3pt)* Write down the decelerating force $F_{ion}$, averaged during a 24-hour, associated with the mechanical collisions of these particles. Take into account the strong decrease in ionized layers are negligible during the night. Express the density of ionized oxygen molecules $\rho_{ion}$.

**D.2** *(0.7pt)* Define the speed of fall of the satellite $u_h^{ion}$ due to deceleration by ions of atomic oxygen. Write down the descent rate $H_h^{ion}$ for a revolution caused by the ionization effect. Hint: Take into account relations $h_0 \ll h \ll R_E$.

### Part E: Drag by the Earth's magnetic field [2.0 points]

We consider the influence on the motion of the satellite of the Earth's magnetic field, the value of which near the Earth's surface is equal to $(3.5 - 6.5)\cdot 10^{-5}\,T$ with an average value of $B = 5\cdot 10^{-5}\,T$.

When a satellite moves at high speed in a magnetic field, an inducted electric current (electromotive force (EMF)) occurs in the current-conducting elements of the satellite's structure. This electromotive force causes a redistribution of electric charges in the current-conducting elements of the satellite structure. An electric field appears around the satellite, which affects the movement electrically charged particles in the environment. Electrons are attracted to those parts of the satellite that have a positive potential (relative to the middle part of the satellite), and positively charged ions are attracted to those parts of the satellite that have a negative potential. Electrons and ions that hit the surface of the satellite structures are combined into neutral oxygen atoms, while the electrons 'travel' in the satellite's conductive structures, creating an electric current. The satellite, moving in space, 'collects' electrons and ions from the surrounding space and collides with them. For a rough estimate of the magnitude of the current that can flow through the conductive structures of the satellite, we will assume that the collection occurs only from an area equal to the cross-sectional area $S$ of the satellite, and all ions and electrons participate in the creation of this current.

**E.1** *(0.6pt)* Evaluate approximately the magnitude of the induced electric current $I_{ind}$.

**E.2** *(0.6pt)* Determine an approximate expression for the induced 'braking' Ampere force $F_{ind}$ in the direction opposite to the direction of the satellite's motion. Let $\phi$ be the angle between the Earth magnetic field $\vec{B}$ along the longitude lines. To simplify, you may approximate the length of the satellite $L$ as the square root of the satellite area $S$. Additionally, instead of computing the average of $\sin(\phi)$, you may approximate it with $\sin(\pi/2 - \theta)$. You may use a discrete number of sample points to compute an average value.

**E.3** *(0.8pt)* Write down the descent speed $u_{ind}$ of the satellite due to Earth's magnetic field. Write down the descent rate $H_h^{ind}$ for a revolution caused by the magnetic drag effect. Hint: Take into account relations $h \ll R_E$.

### Part F: Numerical results and conclusion [1.0 points]

**F.1** *(0.4pt)* Calculate and fill Table 1 in the Answer Sheet.

**F.2** *(0.4pt)* Calculate and fill Table 2 in the Answer Sheet.

**F.3** *(0.2pt)* Rank these three orbital slowing processes in order of how strong an impact they have on ISS orbital altitudes higher than $380\,km$. For the International Space Station, orbiting at an altitude above $380\,km$, write down the most significant factors contributing to orbital decay.

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1MGt2u1UM9fUkBTsgnEmUuy8kJqKh08fN/view)

**Topic:** [[Gravitation]], [[Fluid Mechanics]], [[Electromagnetism]]
**Metodi:** [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Hydrostatic Equilibrium (metodo)|Hydrostatic Equilibrium]], [[Conservation of Energy (metodo)|Conservation of Energy]], [[Lorentz Force Analysis (metodo)|Lorentz Force Analysis]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Estimation & Approximation (competenza)|Estimation & Approximation]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Satellite (object)|Satellite]]


<div class="qlang-split" data-lang="it"></div>

Dinamiche del decadimento orbitale dell'ISS [10,0 punti]

### Introduzione

<!--fig:start-->
![[_attachments/APhO_2023_theory/APhO_2023_theory_Q1_p1_f1.png]]
*Figura 1: La Stazione Spaziale Internazionale in orbita sopra la Terra.*
<!--fig:end-->

Attualmente, la ISS è mantenuta in un'orbita quasi circolare con un'altitudine media minima di $370\,km$ e una massima di $460\,km$, al centro della termosfera, con un'inclinazione di $\theta = 51.6^\circ$ (gradi) rispetto all'equatore terrestre. La traiettoria del veicolo spaziale è simile a una spirale, con una distanza tra la stazione e la superficie terrestre che varia lentamente; nel corso di un ciclo di rivoluzione, la variazione di altitudine è trascurabile.

La massa della ISS è $M_S = 4.5 \times 10^5\,kg$ e la lunghezza complessiva è $L_S = 109\,m$. Enormi pannelli solari larghi $W_S = 73\,m$ forniscono energia elettrica alla ISS [Rapporto Ufficiale della NASA (2023)].

Includendo tutte le batterie e le altre parti, l'area trasversale effettiva (sezione) della stazione è di circa $S \approx 2.5 \times 10^3\ \mathrm{m^2}$ [Agenzia Spaziale Europea, SDC6-23].

Il decadimento orbitale della ISS è causato da uno o più meccanismi che assorbono energia dal moto orbitale; i meccanismi essenziali sono:

- La resistenza atmosferica all'altitudine orbitale è causata dalle frequenti collisioni tra le molecole gassose e il satellite,
- la forza amperiana derivante dal moto dell'apparato conduttore nel campo magnetico terrestre,
- l'interazione con gli ioni di ossigeno atomico.

... Nel maggio 2008, l'altitudine era di 350 chilometri, la ISS ha perso $4.5\,km$ ed è stata rialzata dall'orbita dalla navetta di rifornimento Progress-60 di $5.5\,km$. Ancora una volta, la ISS ha continuato a perdere altitudine di $5.5\,km$ ... [https://mod.jsc.nasa.gov]

<!--fig:start-->
![[_attachments/APhO_2023_theory/APhO_2023_theory_Q1_p2_f1.png]]
*Figura 2: L'altitudine della ISS ($km$) nel corso degli anni.*
<!--fig:end-->

<!--fig:start-->
![[_attachments/APhO_2023_theory/APhO_2023_theory_Q1_p2_f2.png]]
*Figura 3: L'altezza media dell'ISS ($km$) nel 2022-2023.*
<!--fig:end-->

"... La ISS perde fino a $330\,ft$ ($100\,m$) di altitudine ogni giorno ..." [Dati di controllo della NASA (2021)]. Nel 2023 la ISS vola a un'altitudine di 410 km, con un decadimento orbitale di circa $70\,m$ al giorno ($\sim 2\,km$ al mese), e durante le tempeste magnetiche la discesa giornaliera raggiunge $300\,m$. La ISS effettua le manovre di deorbitazione utilizzando le capacità propulsive della ISS e dei suoi veicoli in visita [Rapporto sulla transizione della Stazione Spaziale Internazionale (2022)].

<!--fig:start-->
![[_attachments/APhO_2023_theory/APhO_2023_theory_Q1_p3_f1.png]]
*Figura 4: modello ISS con le sezioni trasversali da diversi angoli di visuale ($dm^2$). Il CROC fornisce la sezione trasversale $2481\,m^2$.*
<!--fig:end-->

### Denotazioni e costanti fisiche

| Quantità | Simbolo | Valore |
|---|---|---|
| Costante universale dei gas | $R$ | $8.31\ J\cdot K^{-1}\cdot mol^{-1}$ |
| Numero di Avogadro | $N_A$ | $6.022\cdot 10^{23}\ mol^{-1}$ |
| Massa molare del gas (per l'aria) | $\mu$ | $0.029\ kg\cdot mol^{-1}$ |
| Massa della Terra | $M_E$ | $5.97\cdot 10^{24}\ kg$ |
| Raggio della Terra | $R_E$ | $6.38\cdot 10^{6}\ m$ |
| Costante gravitazionale universale | $G$ | $6.67\cdot 10^{-11}\ m^3\cdot s^{-2}\cdot kg^{-1}$ |
| Densità dell'aria alla superficie terrestre | $\rho_0$ | $1.29\ kg/m^3$ |
| Accelerazione di gravità alla superficie terrestre | $g_0$ | $9.81\ m\cdot s^{-2}$ |
| Intensità media del campo magnetico terrestre | $B$ | $5.0\cdot 10^{-5}\ T$ |
| Carica assoluta dell'elettrone | $e$ | $1.60\cdot 10^{-19}\ C$ |

### Parte A: Formula barometrica modificata [2,0 punti]

La pressione dell'aria atmosferica, composta principalmente da molecole neutre di $O_2$ e $N_2$, può essere determinata utilizzando la legge di Clapeyron-Mendeleev (la legge dei gas ideali): $$pV = \frac{M}{\mu}RT,$$, dove $p$, $V$, $T$, $M$ e $\mu$ sono la pressione, il volume, la temperatura, la massa e la massa molare di una porzione d'aria, e $R$ è la costante universale dei gas ideali.

Esistono due equazioni per calcolare la pressione dell'aria in funzione dell'altitudine. La prima equazione è applicabile al modello standard della troposfera ($h < 100\,km$), in cui si assume che la temperatura vari con l'altitudine secondo un gradiente termico.

La seconda equazione appartiene al modello standard della termosfera ($h > 250\,km$), in cui si presume che la temperatura non vari in modo significativo con l'altitudine, e è applicabile alla ISS.

Possiamo supporre che tutta la pressione sia idrostatica e isotropa (ossia che agisca con uguale intensità in tutte le direzioni).

**A.1** *(0.5 pt)* Deriva l'espressione integrale generale per la pressione dell'aria $p_h$ all'altitudine $h$ della ISS. Questa equazione è detta formula barometrica generale. Suggerimento: la temperatura e la gravitazione possono dipendere da $h$.

*Osservazione 1.* La temperatura della termosfera terrestre a un'altitudine di $300-600\,km$ non varia in modo considerevole e raggiunge in media circa $800-900\,K$ sul lato esposto al Sole [dati NASA]. Pertanto, si può porre $T_h = T = const$ indagando il volo orbitale della ISS. In particolare, poiché il veicolo spaziale trascorre quasi metà del tempo di volo sul lato in ombra della Terra, dove la temperatura cala bruscamente, si può assumere il valore di $T = 425\,K$ come temperatura media a queste altitudini. Questa temperatura è inoltre coerente con il valore della densità dell'aria $\rho_h \sim 10^{-12}\,kg/\mathrm{m^3}$ [Modello MSISE-90 dell'alta atmosfera terrestre] a $h = 400\,km$.

<!--fig:start-->
![[_attachments/APhO_2023_theory/APhO_2023_theory_Q1_p4_f1.png]]
*Figura 5: La termosfera terrestre.*
<!--fig:end-->

**A.2** *(0.3pt)* Scrivere la pressione dell'aria (la formula barometrica standard) $p_h^{sta}$, quando la temperatura e la gravitazione $g_h$ non dipendono da $h$. Calcolare il parametro $h_0 = \dfrac{RT}{\mu g_0}$ per $T = 425\,K$.

**A.3** *(0.6pt)* Scrivere la pressione dell'aria (la formula barometrica migliorata) $p_h^{imp}$ quando la temperatura è costante ma la gravitazione dipende da $h$. Suggerimento: utilizzare solo la correzione del termine principale, con precisione $O(z_h^2)$. In questo caso, l'altitudine di volo $h$ sopra la superficie terrestre è notevolmente inferiore al raggio della Terra: $z_h \doteq h/R_E \ll 1$.

**A.4** *(0.4pt)* Scrivi il rapporto tra le versioni 'standard' e 'migliorata' della formula barometrica $p_h^{imp}/p_h^{sta}$. Stimalo per $h = 4.0 \times 10^5\,m$. Utilizza inoltre la versione 'migliorata'.

**A.5** *(0.2pt)* Scrivere la densità dell'aria $\rho_h$ e la concentrazione delle molecole neutre d'aria $n_h$ a quota $h$, con precisione $O(z_h^2)$.

### Parte B: Decelerazione orbitale e tasso di discesa verso la stazione [3,0 punti]

Consideriamo il problema di determinare la velocità di decadimento orbitale di un satellite di massa $M_S$ soggetto a una forza di attrito costante $\vec{F}_{drag}$ che agisce su di esso. Si assume che la diminuzione di altitudine $dh$ sia molto inferiore all'altitudine di volo $h$ stessa ($dh \ll h$).

**B.1** *(0.5pt)* Scrivere la velocità del satellite $v_h$ e il periodo di rivoluzione $\tau_h$ su un'orbita stabile di altitudine $h$.

**B.2** *(0.5pt)* Scrivi l'energia totale $E_S$ di un satellite che si muove lungo un'orbita circolare di raggio $R_E + h$.

**B.3** *(1,0 pt)* La forza decelerante totale esercitata su un satellite di massa costante è data da una certa forza frenante esterna $\vec{F}_{drag}$. Di conseguenza, la ISS rallenta e la sua altitudine diminuisce di un'altezza $dh$ per un breve intervallo di tempo, $dt$. Scrivi l'equazione per il bilancio energetico totale della ISS e del sistema circostante, dato un valore di $F_{drag}$.

**B.4** *(0.5 pt)* Definisci la velocità di discesa (di deorbitazione) $u_h$ del satellite. Suggerimento: la velocità di deorbitazione dipende dalla forza di attrito, dall'altitudine del satellite e dalla massa del satellite.

**B.5** *(0.5 pt)* Scrivi l'entità della discesa $H_h$ per una rivoluzione attorno alla Terra e il tempo totale $T_h$ per cui il satellite cadrà dall'altitudine $h$ fino alla superficie terrestre a causa dell'attrito. Suggerimento: tieni conto delle relazioni $h_0 \ll h \ll R_E$.

### Parte C: Resistenza atmosferica [1,0 punti]

La velocità del satellite $v$ è molte volte superiore alle velocità medie (centinaia di m/s) del moto termico delle molecole atmosferiche a un'altitudine $h \approx 300 - 400\,km$, perciò possiamo supporre che le molecole fossero in quiete prima della collisione con la ISS. Per stimare approssimativamente la forza di trascinamento, supponiamo che, dopo la collisione, le molecole acquisiscano la stessa velocità del satellite.

**C.1** *(0.5pt)* Scrivere la forza di resistenza dell'aria $F_{air}$, la velocità discendente di deorbitazione $u_h^{air}$ e la velocità di discesa $H_h^{air}$.

**C.2** *(0.5 pt)* Definisci il tempo totale $T_h^{air}$ per cui il satellite cadrà dall'altitudine $h$ fino alla superficie terrestre a causa dell'effetto della resistenza dell'aria. Suggerimento: tieni conto delle relazioni $h_0 \ll h \ll R_E$.

### Parte D: Trascinamento da parte dell'ione di ossigeno atomico [1,0 punti]

Nella termosfera, sotto l'influenza della radiazione solare ultravioletta e a raggi X e della radiazione cosmica, si verifica l'ionizzazione dell'aria ("aurore polari"). A differenza di $O_2$, $N_2$ non subisce una forte dissociazione sotto l'azione della radiazione solare; pertanto, in generale, nella parte superiore dell'atmosfera terrestre il azoto atomico $N$ è molto meno abbondante dell'ossigeno atomico. A quote superiori a $250\,km$, predomina l'ossigeno atomico $O$. Sul lato diurno dell'atmosfera compaiono strati contenenti elettroni e ioni di atomi di ossigeno. In questo caso, la concentrazione degli ioni di ossigeno atomico raggiunge $n_{ion} \sim 10^{12}\ m^{-3}$.

**D.1** *(0.3pt)* Scrivere la forza di decelerazione $F_{ion}$, media nell'arco di 24 ore, associata alle collisioni meccaniche di queste particelle. Tenere conto della forte diminuzione: gli strati ionizzati sono trascurabili durante la notte. Esprimere la densità delle molecole di ossigeno ionizzate $\rho_{ion}$.

**D.2** *(0.7 pt)* Definisci la velocità di caduta del satellite $u_h^{ion}$ dovuta alla decelerazione causata dagli ioni di ossigeno atomico. Scrivi il tasso di discesa $H_h^{ion}$ per una rivoluzione causata dall'effetto di ionizzazione. Suggerimento: tieni conto delle relazioni $h_0 \ll h \ll R_E$.

### Parte E: Trascinamento da parte del campo magnetico terrestre [2,0 punti]

Consideriamo l'influenza del campo magnetico terrestre sul moto del satellite; il valore di tale campo vicino alla superficie terrestre è pari a $(3.5 - 6.5)\cdot 10^{-5}\,T$, con un valore medio di $B = 5\cdot 10^{-5}\,T$.

Quando un satellite si muove ad alta velocità in un campo magnetico, negli elementi conduttori di corrente della struttura del satellite si genera una corrente elettrica indotta (forza elettromotrice (FEM)). Questa forza elettromotrice provoca una ridistribuzione delle cariche elettriche negli elementi conduttori di corrente della struttura del satellite. Intorno al satellite compare un campo elettrico che influenza il moto delle particelle elettricamente cariche presenti nell'ambiente. Gli elettroni vengono attratti verso quelle parti del satellite che hanno un potenziale positivo (rispetto alla parte centrale del satellite), mentre gli ioni a carica positiva vengono attratti verso quelle parti del satellite che hanno un potenziale negativo. Gli elettroni e gli ioni che impattano sulla superficie delle strutture del satellite si combinano formando atomi di ossigeno neutri, mentre gli elettroni "viaggiano" nelle strutture conduttrici del satellite, generando una corrente elettrica. Il satellite, muovendosi nello spazio, "raccoglie" elettroni e ioni dallo spazio circostante e collide con essi. Per stimare in via approssimativa l'entità della corrente che può fluire attraverso le strutture conduttrici del satellite, supporremo che la raccolta avvenga solo da un'area pari all'area della sezione trasversale $S$ del satellite, e che tutti gli ioni e gli elettroni partecipino alla creazione di questa corrente.

**E.1** *(0.6 pt)* Valuta approssimativamente l'entità della corrente elettrica indotta $I_{ind}$.

**E.2** *(0.6 pt)* Determinare un'espressione approssimata per la forza di Ampère 'frenante' indotta $F_{ind}$, nella direzione opposta a quella del moto del satellite. Sia $\phi$ l'angolo tra il campo magnetico terrestre $\vec{B}$ lungo le linee di longitudine. Per semplificare, si può approssimare la lunghezza del satellite $L$ come la radice quadrata dell'area del satellite $S$. Inoltre, invece di calcolare la media di $\sin(\phi)$, la si può approssimare con $\sin(\pi/2 - \theta)$. Si può utilizzare un numero discreto di punti campione per calcolare un valore medio.

**E.3** *(0.8pt)* Scrivi la velocità di discesa $u_{ind}$ del satellite dovuta al campo magnetico terrestre. Scrivi il tasso di discesa $H_h^{ind}$ per una rivoluzione causata dall'effetto dell'attrito magnetico. Suggerimento: tieni conto delle relazioni $h \ll R_E$.

### Parte F: Risultati numerici e conclusione [1,0 punti]

**F.1** *(0,4 pt)* Calcola e compila la Tabella 1 nel Foglio delle Risposte.

**F.2** *(0,4 pt)* Calcola e compila la Tabella 2 nel Foglio delle Risposte.

**F.3** *(0.2 pt)* Classifica questi tre processi di rallentamento orbitale in ordine di intensità dell'impatto che hanno sulle altitudini orbitali della ISS superiori a $380\,km$. Per la Stazione Spaziale Internazionale, che orbita a un'altitudine superiore a $380\,km$, elenca i fattori più significativi che contribuiscono al decadimento orbitale.

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1MGt2u1UM9fUkBTsgnEmUuy8kJqKh08fN/view)

**Topic:** [[Gravitation]], [[Fluid Mechanics]], [[Electromagnetism]]
**Metodi:** [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Hydrostatic Equilibrium (metodo)|Hydrostatic Equilibrium]], [[Conservation of Energy (metodo)|Conservation of Energy]], [[Lorentz Force Analysis (metodo)|Lorentz Force Analysis]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Estimation & Approximation (competenza)|Estimation & Approximation]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Satellite (object)|Satellite]]



<span class="atom-split" id="q02" data-atom="q02" data-title="APhO 2023 — Teorica — Quesito 2" data-tags="kg/prova,paese/Asia,comp/APhO,topic/rotational-dynamics,argomento/meccanica,difficolta/5,multidisciplina/multi,object/ball,topic/newtonian-mechanics,topic/magnetism"></span>

<div class="qlang-switch" data-default="en"></div>



**A ball on a turntable [10.0 points]**

### Preamble

**Notations and conventions:** The length of a vector $\vec{A}$ is simply denoted as $A \equiv |\vec{A}|$. Its $x, y, z$ components are denoted by $A_x, A_y, A_z$, respectively. The time derivative of a quantity is denoted by the dot over the quantity: $\dot{\vec{A}} \equiv d\vec{A}/dt$, $\dot{A} \equiv dA/dt$. The unit vector along the direction of vector $\vec{A}$ is denoted as $\hat{A}$. The unit vectors along the Cartesian coordinates are, therefore, $\hat{x}$, $\hat{y}$ and $\hat{z}$. The definitions of scalar and vector products are:

$$(\vec{A}\cdot\vec{B}) = (\vec{B}\cdot\vec{A}) = A_x B_x + A_y B_y + A_z B_z = AB\cos\theta$$

$$(\vec{A}\times\vec{B}) = -(\vec{B}\times\vec{A}) = (A_y B_z - A_z B_y)\,\hat{x} + (A_z B_x - A_x B_z)\,\hat{y} + (A_x B_y - A_y B_x)\,\hat{z}$$

$$|\vec{A}\times\vec{B}| = AB\sin\theta,$$

where $\theta$ is the angle between $\vec{A}$ and $\vec{B}$. You may need the following properties of vectors and their multiplications. Triple product rules for vectors:

$$(\vec{A}\times\vec{B})\times\vec{C} = (\vec{A}\cdot\vec{C})\vec{B} - (\vec{B}\cdot\vec{C})\vec{A},$$

$$(\vec{A}\times\vec{B})\cdot\vec{C} = (\vec{B}\times\vec{C})\cdot\vec{A} = (\vec{C}\times\vec{A})\cdot\vec{B}.$$

The vector products are very useful in describing many relations in physics. For example:
$$\vec{v} = \vec{\omega}\times\vec{r},\qquad \vec{F}_{Lorentz} = Q\,\vec{v}\times\vec{B},$$
and, often, saves time combining three equations for vector components into a single equation.

### The statement

<!--fig:start-->
![[_attachments/APhO_2023_theory/APhO_2023_theory_Q2_p1_f1.png]]
*Figure 1. Ball rolling on the turntable without slipping*
<!--fig:end-->

A ball of mass $m$ and radius $r$ is rolling on a horizontal turntable without slipping (see Figure 1). Its mass density has a spherical symmetry, i.e. only depends on the distance from its center. The moment of inertia of the ball is $I$. In part B and C, where the turntable can rotate freely, the moment of inertia of the turntable is denoted as $I_d$. The purpose of the problem is to analyze the motion and trajectory of the ball with respect to the laboratory frame. Throughout the problem, assume the turntable is large enough so that the ball does not fall off. The following notations are used:

- $\Omega$ — the magnitude of the turntable angular velocity,
- $\vec{\omega}$ — the spinning angular velocity of the ball with respect to its spinning axis,
- $\vec{R}$ — the horizontal position of the ball center with respect to the rotation axis of the turntable,
- $\vec{v}$ — the velocity of the ball at $\vec{R}$ with respect to the laboratory frame.

Assume that the initial position $\vec{R}_0 \equiv \vec{R}(0)$ and velocity $\vec{v}_0 \equiv \vec{v}(0)$ of the ball, the angular velocity of the turntable $\Omega_0 \equiv \Omega(0)$ are known. For the initial vector quantities $\vec{R}_0 \equiv \vec{R}(0)$ and $\vec{v}_0 \equiv \vec{v}(0)$, assume that their directions are known. In addition, whenever you need to express a vector quantity, you may use $\hat{z}$ in your expression. Also, if asked to write your expression in terms of the known quantity you may use any or all of $m, r, I$ and $I_d$. Unless otherwise stated, keep $I$ as general. The following notations are recommended:

$$\alpha = \frac{I}{I + mr^2}, \qquad \delta = \frac{I_d}{mr^2}.$$

You may write the final answers as vector expressions involving cross product (vector product), dot product (scalar product) and unit vectors in axis directions.

### Part A: Ball on turntable with constant angular velocity [1.5 points]

First we start with the simplest case wherein the turntable angular velocity with respect to vertical axis $\hat{z}$ is constant, therefore $\Omega = \Omega_0$.

**A.1** *(0.1pt)* Express the ball's velocity $\vec{v}$ in terms of $\Omega$, $\vec{\omega}$, $r$ and $\vec{R}$ from a kinematic constraint.

**A.2** *(0.2pt)* Using Newton's equation and torque equation with respect to its center, find the acceleration of the ball $\vec{a} \equiv \dot{\vec{v}}$ in terms of $\Omega$, $\vec{v}$, $r$, $m$ and $I$.

**A.3** *(0.2pt)* Find the velocity $\vec{v}$ in terms of $\Omega$, $\vec{R}$, $\vec{v}_0$, $\vec{R}_0$, $r$, $m$ and $I$.

**A.4** *(0.5pt)* Write an explicit solution for the trajectory of the ball given the initial conditions $\vec{v}_0$ and $\vec{R}_0$.

**A.5** *(0.5pt)* Assume this time that the ball has a uniform mass density, i.e. $I = 2mr^2/5$. Trajectory you have found is a circle and its radius is $R_t$. Choose its magnitude to be the same as $R_0$. How long does it take for the ball to approach the initial spot on the table (the position on the turntable at $t = 0$) with the closest distance?

### Part B: Ball on freely rotating turntable [4.0 points]

In this part, the turntable can rotate freely without any friction around $z$-axis. Therefore its free rotation is hindered only by the ball's friction.

**B.1** *(0.2pt)* Find the velocity $\vec{v}$ and acceleration $\dot{\vec{v}}$ of the ball in terms of $\Omega$, $\vec{R}$, $\Omega_0$, $\vec{R}_0$, $\dot{\Omega}$, $r$, $m$ and $I$.

**B.2** *(0.6pt)* Find the magnitude of the angular acceleration of the turntable $\dot{\Omega}$ in terms of $\Omega$, $\Omega_0$, $\vec{R}$, $\vec{R}_0$, $\vec{v}_0$, $r$, $m$, $I$ and $I_d$. You may use the constants $\alpha$ and $\delta$ defined in the beginning of the problem.

**B.3** *(0.6pt)* Find the magnitude of the angular velocity of the turntable $\Omega$ as a function of $R$ only. Use this constants in your expression: $\Omega_0$, $R_0$, $r$, $m$, $I$, $I_d$.

**B.4** *(0.1pt)* From the result of B.3, for a given $\Omega_0$, $R_0$, find the maximum possible $\Omega$.

**B.5** *(2.5pt)* Write down the vertical component the angular momentum $\hat{z}M_z$ of the whole system. Subtract any constant term and rename the remaining part as $\hat{z}L$. In part B.1 you found the velocity of the ball $\vec{v}$, which can be written as the sum of a part that depends on the position of the ball $\vec{R}$ and a constant vector. Let us call this constant vector $\vec{c}$. Choose the direction of $x$-axis along this vector and $y$-axis along $\hat{z}\times\vec{c}$. In this frame of reference, find $\Omega$ in terms of $L$, $\vec{R}$, $\vec{c}$, $\hat{z}$, $R^2$, $r$, $m$, $I$ and $I_d$. Combining this with the result of B.3, write down an equation only containing $R^2$ and $y$ variables and $L$, $r$, $m$, $I$, $c$ and $I_d$. Here $c$ is the magnitude of $\vec{c}$. Substituting $R^2 = x^2 + y^2$, write down an expression containing only $x$ and $y$ variables and describing a curve. From this, list all possible types of trajectories.

### Part C: Ball on turntable in magnetic field [4.5 points]

In this part, we consider a density profile so that $I = mr^2/10$. This can be realized, for example, if the ball is filled up to half of its radius with uniform density and the remaining part has a negligible mass. In addition, on its outer surface, the ball has a uniform charge density $Q/(4\pi r^2)$, where $Q$ is the total surface charge. The whole setup is in a uniform magnetic field $\vec{B}$ that is in $\hat{z}$ direction. The turntable rotates with constant $\Omega$ like in Part A.

<!--fig:start-->
![[_attachments/APhO_2023_theory/APhO_2023_theory_Q2_p3_f1.png]]
*Figure 2. Ball rolling on the turntable in a constant magnetic field $\vec{B}$*
<!--fig:end-->

**C.1** *(0.5pt)* Write down Newton's equation and the torque $\vec{\tau}_s$ equation for the ball. Find expression for the torque due to the spinning of the ball around its axis in terms of $Q$, $r$, $\vec{\omega}$ and $\vec{B}$.

**C.2** *(0.5pt)* Using the results of C.1, find expression for the linear acceleration of the ball with respect to the laboratory frame in terms of $Q$, $r$, $\vec{\omega}$ and $\vec{B}$.

**C.3** *(1.0pt)* We assume all quantities of unit length are measured by meter, all angular velocities have unit of 1 Hertz, and all quantities of time have the unit of 1 second. The equation for the linear acceleration you found in part C.2 is a second order differential equation for $\vec{R}$ of the following form:

$$\frac{d^2\vec{R}}{dt^2} - \gamma\frac{d\vec{R}}{dt}\times\hat{z} + \beta\vec{R} = 0.$$

Write down $\gamma$ and $\beta$ constants in terms of $Q$, $r$, $B$, $I$, $m$, $\Omega$. Make the following transformation to a polar coordinates for the components of $\vec{R}$:

$$x(t) = \rho(t)\cos(\eta(t)), \qquad y(t) = \rho(t)\sin(\eta(t))$$

so that the new equations do not have the first time derivative term. Here the polar angle $\eta(t)$ is a function of time. Find the form of this function. Express the coefficient $\beta'$ of $\rho(t)$ in the new equation in terms of $\gamma$ and $\beta$. Write down the conditions for different types of behavior of $\rho(t)$ with respect to time: harmonic, exponential etc.

**C.4** *(0.9pt)* Consider the following initial conditions for the solution found in part C.3:
$$x(0) = 1\ m, \quad y = 0\ m, \quad v_x(0) = \dot{x}|_{t=0} = 1\ m/s, \quad v_y(0) = \dot{y}|_{t=0} = -1\ m/s.$$
From these conditions, find $\beta$ and $\gamma$. Using them find the corresponding $\Omega$. Sketch the trajectory. Is the charge of the surface negative or positive? For the negative write $-$ and for the positive write $+$ on your answer sheet.

**C.5** *(1.6pt)* Consider the solution you have found in part C.4. If you identified it correctly your solution should have a rotating $\vec{R}(t)$. Find the expressions for the total and per rotation changes in energy for $N \gg 1$ number of rotations. Here you may ignore the terms small compared to $N$. In this part assume the mass and the radius of the ball are $m = 1\ kg$ and $r = 1\ m$ so that $I = 1/11\ kg\cdot m^2$.

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1xRaCt27TXndEGTpm-z255u1kgQH5O85a/view)

**Topic:** [[Rotational Dynamics]], [[Newtonian Mechanics]], [[Magnetism]]
**Metodi:** [[Torque & Angular Momentum Analysis (metodo)|Torque & Angular Momentum Analysis]], [[Conservation Laws (metodo)|Conservation Laws]], [[Differential Equations (metodo)|Differential Equations]], [[Lorentz Force Analysis (metodo)|Lorentz Force Analysis]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]]
**Objects:** [[Ball (object)|Ball]]


<div class="qlang-split" data-lang="it"></div>

**Una palla su un piatto girevole [10,0 punti]**

### Premessa

**Notazioni e convenzioni:** La lunghezza di un vettore $\vec{A}$ è indicata semplicemente con $A \equiv |\vec{A}|$. Le sue componenti $x, y, z$ sono indicate rispettivamente con $A_x, A_y, A_z$. La derivata temporale di una grandezza è indicata con un punto sopra la grandezza: $\dot{\vec{A}} \equiv d\vec{A}/dt$, $\dot{A} \equiv dA/dt$. Il versore lungo la direzione del vettore $\vec{A}$ è indicato con $\hat{A}$. I versori lungo le coordinate cartesiane sono pertanto $\hat{x}$, $\hat{y}$ e $\hat{z}$. Le definizioni del prodotto scalare e del prodotto vettoriale sono:

$$(\vec{A}\cdot\vec{B}) = (\vec{B}\cdot\vec{A}) = A_x B_x + A_y B_y + A_z B_z = AB\cos\theta$$

$$(\vec{A}\times\vec{B}) = -(\vec{B}\times\vec{A}) = (A_y B_z - A_z B_y)\,\hat{x} + (A_z B_x - A_x B_z)\,\hat{y} + (A_x B_y - A_y B_x)\,\hat{z}$$

$$|\vec{A}\times\vec{B}| = AB\sin\theta,$$

dove $\theta$ è l'angolo tra $\vec{A}$ e $\vec{B}$. Potresti aver bisogno delle seguenti proprietà dei vettori e delle loro moltiplicazioni. Regole del prodotto triplo per i vettori:

$$(\vec{A}\times\vec{B})\times\vec{C} = (\vec{A}\cdot\vec{C})\vec{B} - (\vec{B}\cdot\vec{C})\vec{A},$$

$$(\vec{A}\times\vec{B})\cdot\vec{C} = (\vec{B}\times\vec{C})\cdot\vec{A} = (\vec{C}\times\vec{A})\cdot\vec{B}.$$

I prodotti vettoriali sono molto utili per descrivere molte relazioni in fisica. Ad esempio: $$\vec{v} = \vec{\omega}\times\vec{r},\qquad \vec{F}_{Lorentz} = Q\,\vec{v}\times\vec{B},$$ e, spesso, consente di risparmiare tempo combinando tre equazioni per le componenti vettoriali in un'unica equazione.

### L'affermazione

<!--fig:start-->
![[_attachments/APhO_2023_theory/APhO_2023_theory_Q2_p1_f1.png]]
*Figura 1. Sfera che rotola sul piatto girevole senza slittare*
<!--fig:end-->

Una sfera di massa $m$ e raggio $r$ rotola senza strisciare su un piatto girevole orizzontale (vedi Figura 1). La sua densità di massa presenta simmetria sferica, cioè dipende solo dalla distanza dal suo centro. Il momento d'inerzia della sfera è $I$. Nelle parti B e C, in cui il piatto girevole può ruotare liberamente, il momento d'inerzia del piatto girevole è indicato con $I_d$. Lo scopo del problema è analizzare il moto e la traiettoria della sfera rispetto al sistema di riferimento del laboratorio. Nel corso dell'intero problema, si assuma che il piatto girevole sia sufficientemente grande affinché la sfera non cada giù. Si utilizzano le seguenti notazioni:

- $\Omega$ — il modulo della velocità angolare del piatto girevole,
- $\vec{\omega}$ — la velocità angolare di rotazione della palla rispetto al suo asse di rotazione,
- $\vec{R}$ — la posizione orizzontale del centro della sfera rispetto all'asse di rotazione del piatto girevole,
- $\vec{v}$ — la velocità della palla in $\vec{R}$ rispetto al sistema di riferimento del laboratorio.

Si assuma che la posizione iniziale $\vec{R}_0 \equiv \vec{R}(0)$ e la velocità $\vec{v}_0 \equiv \vec{v}(0)$ della palla, nonché la velocità angolare del piatto girevole $\Omega_0 \equiv \Omega(0)$, siano note. Per le grandezze vettoriali iniziali $\vec{R}_0 \equiv \vec{R}(0)$ e $\vec{v}_0 \equiv \vec{v}(0)$, si assuma che le loro direzioni siano note. Inoltre, ogni volta che sia necessario esprimere una grandezza vettoriale, si può utilizzare $\hat{z}$ nell'espressione. Inoltre, se si viene invitati a scrivere l'espressione in termini della grandezza nota, si possono utilizzare una o tutte le grandezze $m, r, I$ e $I_d$. Salvo diversa indicazione, si mantenga $I$ generale. Si raccomandano le seguenti notazioni:

$$\alpha = \frac{I}{I + mr^2}, \qquad \delta = \frac{I_d}{mr^2}.$$

È possibile scrivere le risposte finali come espressioni vettoriali che coinvolgono il prodotto vettoriale, il prodotto scalare e i versori nelle direzioni degli assi.

### Parte A: Sfera sul piatto girevole con velocità angolare costante [1,5 punti]

Per prima cosa, partiamo dal caso più semplice in cui la velocità angolare del piatto girevole rispetto all'asse verticale $\hat{z}$ è costante, quindi $\Omega = \Omega_0$.

**A.1** *(0.1 pt)* Esprimi la velocità della palla $\vec{v}$ in funzione di $\Omega$, $\vec{\omega}$, $r$ e $\vec{R}$ a partire da una vincolo cinematico.

**A.2** *(0.2pt)* Utilizzando l'equazione di Newton e l'equazione del momento rispetto al suo centro, determina l'accelerazione della palla $\vec{a} \equiv \dot{\vec{v}}$ in funzione di $\Omega$, $\vec{v}$, $r$, $m$ e $I$.

**A.3** *(0.2pt)* Determina la velocità $\vec{v}$ in funzione di $\Omega$, $\vec{R}$, $\vec{v}_0$, $\vec{R}_0$, $r$, $m$ e $I$.

**A.4** *(0.5 pt)* Scrivi una soluzione esplicita per la traiettoria della palla, dati i dati iniziali $\vec{v}_0$ e $\vec{R}_0$.

**A.5** *(0.5 pt)* Questa volta, supponi che la sfera abbia una densità di massa uniforme, cioè $I = 2mr^2/5$. La traiettoria che hai trovato è un cerchio e il suo raggio è $R_t$. Scegli che il suo modulo sia uguale a $R_0$. Quanto tempo ci vuole perché la sfera si avvicini al punto iniziale sul tavolo (la posizione sul piatto girevole in $t = 0$) con la distanza più piccola?

### Parte B: Sfera su un piatto girevole a rotazione libera [4,0 punti]

In questa parte, il piatto girevole può ruotare liberamente, senza alcuna attrito, attorno all'asse $z$. Pertanto, la sua rotazione libera è ostacolata solo dall'attrito della sfera.

**B.1** *(0.2pt)* Determina la velocità $\vec{v}$ e l'accelerazione $\dot{\vec{v}}$ della palla in funzione di $\Omega$, $\vec{R}$, $\Omega_0$, $\vec{R}_0$, $\dot{\Omega}$, $r$, $m$ e $I$.

**B.2** *(0.6 pt)* Determina il modulo dell'accelerazione angolare del piatto girevole $\dot{\Omega}$ in funzione di $\Omega$, $\Omega_0$, $\vec{R}$, $\vec{R}_0$, $\vec{v}_0$, $r$, $m$, $I$ e $I_d$. Puoi utilizzare le costanti $\alpha$ e $\delta$ definite all'inizio del problema.

**B.3** *(0.6 pt)* Determina il modulo della velocità angolare del piatto girevole $\Omega$ in funzione di $R$ soltanto. Utilizza queste costanti nella tua espressione: $\Omega_0$, $R_0$, $r$, $m$, $I$, $I_d$.

**B.4** *(0.1 pt)* A partire dal risultato di B.3, per dati $\Omega_0$ e $R_0$, determinare il valore massimo possibile di $\Omega$.

**B.5** *(2.5pt)* Scrivi la componente verticale della quantità di moto angolare $\hat{z}M_z$ dell'intero sistema. Sottrai eventuali termini costanti e rinomina la parte rimanente come $\hat{z}L$. Nella parte B.1 hai trovato la velocità della palla $\vec{v}$, che può essere scritta come la somma di una parte che dipende dalla posizione della palla $\vec{R}$ e di un vettore costante. Chiamiamo questo vettore costante $\vec{c}$. Scegli la direzione dell'asse $x$ lungo questo vettore e quella dell'asse $y$ lungo $\hat{z}\times\vec{c}$. In questo sistema di riferimento, determina $\Omega$ in funzione di $L$, $\vec{R}$, $\vec{c}$, $\hat{z}$, $R^2$, $r$, $m$, $I$ e $I_d$. Combinando questo con il risultato di B.3, scrivi un'equazione che contenga solo variabili $R^2$ e $y$ e $L$, $r$, $m$, $I$, $c$ e $I_d$. Qui $c$ è il modulo di $\vec{c}$. Sostituendo $R^2 = x^2 + y^2$, scrivi un'espressione che contenga solo variabili $x$ e $y$ e descriva una curva. Da questa, elenca tutti i tipi possibili di traiettorie.

### Parte C: Sfera sul piatto girevole in un campo magnetico [4,5 punti]

In questa parte, consideriamo un profilo di densità tale che $I = mr^2/10$. Ciò può essere realizzato, ad esempio, se la sfera è riempita fino a metà del proprio raggio con densità uniforme e la parte rimanente ha una massa trascurabile. Inoltre, sulla sua superficie esterna, la sfera presenta una densità di carica uniforme $Q/(4\pi r^2)$, dove $Q$ è la carica superficiale totale. L'intero sistema si trova in un campo magnetico uniforme $\vec{B}$ orientato nella direzione $\hat{z}$. Il piatto girevole ruota con $\Omega$ costante, come nella Parte A.

<!--fig:start-->
![[_attachments/APhO_2023_theory/APhO_2023_theory_Q2_p3_f1.png]]
*Figura 2. Sfera che rotola sul piatto girevole in un campo magnetico costante $\vec{B}$*
<!--fig:end-->

**C.1** *(0.5 pt)* Scrivi l'equazione di Newton e l'equazione del momento torcente $\vec{\tau}_s$ per la palla. Trova l'espressione del momento torcente dovuto alla rotazione della palla attorno al proprio asse in funzione di $Q$, $r$, $\vec{\omega}$ e $\vec{B}$.

**C.2** *(0.5 pt)* Utilizzando i risultati di C.1, determina l'espressione dell'accelerazione lineare della palla rispetto al sistema di riferimento del laboratorio in funzione di $Q$, $r$, $\vec{\omega}$ e $\vec{B}$.

**C.3** *(1.0pt)* Si assume che tutte le grandezze di lunghezza unitaria siano misurate in metri, che tutte le velocità angolari abbiano come unità di misura 1 hertz e che tutte le grandezze di tempo abbiano come unità di misura 1 secondo. L'equazione per l'accelerazione lineare che hai trovato nella parte C.2 è un'equazione differenziale del secondo ordine per $\vec{R}$ della seguente forma:

$$\frac{d^2\vec{R}}{dt^2} - \gamma\frac{d\vec{R}}{dt}\times\hat{z} + \beta\vec{R} = 0.$$

Scrivi le costanti $\gamma$ e $\beta$ in termini di $Q$, $r$, $B$, $I$, $m$, $\Omega$. Esegui la seguente trasformazione in coordinate polari per le componenti di $\vec{R}$:

$$x(t) = \rho(t)\cos(\eta(t)), \qquad y(t) = \rho(t)\sin(\eta(t))$$

In modo che le nuove equazioni non contengano il termine della prima derivata rispetto al tempo. Qui l'angolo polare $\eta(t)$ è una funzione del tempo. Determina la forma di questa funzione. Esprimi il coefficiente $\beta'$ di $\rho(t)$ nella nuova equazione in termini di $\gamma$ e $\beta$. Scrivi le condizioni per i diversi tipi di comportamento di $\rho(t)$ rispetto al tempo: armonico, esponenziale, ecc.

**C.4** *(0,9 pt)* Si considerino le seguenti condizioni iniziali per la soluzione trovata nella parte C.3:
$$x(0) = 1\ m, \quad y = 0\ m, \quad v_x(0) = \dot{x}|_{t=0} = 1\ m/s, \quad v_y(0) = \dot{y}|_{t=0} = -1\ m/s.$$ A partire da queste condizioni, determina $\beta$ e $\gamma$. Utilizzandole, determina il corrispondente $\Omega$. Disegna uno schizzo della traiettoria. La carica della superficie è negativa o positiva? Nel caso di carica negativa, scrivi $-$, mentre nel caso di carica positiva scrivi $+$ sul foglio delle risposte.

**C.5** *(1.6pt)* Si consideri la soluzione trovata nella parte C.4. Se l'hai identificata correttamente, la tua soluzione dovrebbe presentare un $\vec{R}(t)$ rotante. Determina le espressioni per le variazioni di energia totale e per rotazione, relative a $N \gg 1$ rotazioni. Qui puoi trascurare i termini piccoli rispetto a $N$. In questa parte, si assuma che la massa e il raggio della sfera siano $m = 1\ kg$ e $r = 1\ m$, in modo che $I = 1/11\ kg\cdot m^2$.

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1xRaCt27TXndEGTpm-z255u1kgQH5O85a/view)

**Topic:** [[Rotational Dynamics]], [[Newtonian Mechanics]], [[Magnetism]]
**Metodi:** [[Torque & Angular Momentum Analysis (metodo)|Torque & Angular Momentum Analysis]], [[Conservation Laws (metodo)|Conservation Laws]], [[Differential Equations (metodo)|Differential Equations]], [[Lorentz Force Analysis (metodo)|Lorentz Force Analysis]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]]
**Objects:** [[Ball (object)|Ball]]



<span class="atom-split" id="q03" data-atom="q03" data-title="APhO 2023 — Teorica — Quesito 3" data-tags="kg/prova,paese/Asia,comp/APhO,topic/fluid-mechanics,argomento/fluidi,difficolta/5,multidisciplina/multi,object/bubble,topic/oscillations-e-waves,topic/thermodynamics"></span>

<div class="qlang-switch" data-default="en"></div>



**Cavitation [10.0 points]**

### Introduction

Cavitation is the phenomenon of vapour bubbles or "cavities" occurring in a liquid medium due to drop in pressure. This is in contrast to boiling, where vapour bubbles are created due to rise in temperature. Since the vapour bubbles collapse and generate shock waves as well as supersonic jets when the dropped pressure is restored, cavitation is a constant source of damage and even of catastrophe in hydraulic machines, ships, and more generally in any device involving liquid flow. On the other hand, it has found many positive applications, for example in chemical industry, cleaning, and in treatment of kidney stones.

<!--fig:start-->
![[_attachments/APhO_2023_theory/APhO_2023_theory_Q3_p1_f1.png]]
*Figure 1. (a) Cavitating propeller (b) Cavitation damage (Source: Wikimedia Commons)*
<!--fig:end-->

It is understood that cavitation generally grow out of microscopic bubbles, called nuclei, that preexisted in the liquid. These micro-bubbles are a few microns in size and contain both vapour and non-condensable gas (the latter is just air when ordinary water is under consideration). If the pressure in the liquid becomes sufficiently low, the nuclei grow into a macroscopic size, initiating cavitation. Liquid purified of such nuclei can even withstand negative pressure without cavitating. One usually compares this with solid under tension, which does not rupture easily if there are no preexisting pockets or cracks in it.

In this problem, we will be concerned with various idealized scenarios related to cavitation. As is often the case, we can glean some nontrivial information from simple dimensional analysis. However, we will need differential equations embodying fundamental laws such as Newton's second law of motion and Fick's law of diffusion, if we want to conduct a more precise study.

One of the first things we want to know is the so called critical (or threshold) pressure, that is the minimum value of the water pressure so that the nuclei remain microscopic without growing into macroscopic bubbles. The critical pressure is roughly equal to the vapour pressure at the given temperature, but the exact value is slightly lower due to surface tension and the air content of the nucleus.

<!--fig:start-->
![[_attachments/APhO_2023_theory/APhO_2023_theory_Q3_p2_f1.png]]
*Figure 2. (a) Cavitation (down arrow) and boiling (right arrow) on a phase diagram (b) Typical bubble (see Table 1 for notations)*
<!--fig:end-->

If the external pressure suddenly drops below the critical pressure of a nucleus, then the nucleus starts expanding and the expansion rate quickly reaches a stable value. In practice, after the bubble becomes macroscopic in size, the pressure is typically restored to its original value, and the bubble starts collapsing. We will model this situation by considering a macroscopic bubble in equilibrium, whose external pressure is then suddenly risen. The collapsing bubble will rebound after reaching a minimum size if the bubble had air in it. On the other hand, a pure vapour bubble would completely dissolve, with the shrinkage rate growing unboundedly as the radius of the bubble reaches zero. In reality, towards the end of the collapse, the bubble would lose its spherical shape, and the compressibility of water would become important. However, unless a particular question explicitly asserts otherwise, we will neglect those effects here.

Another interesting question is what happens when sound wave is transmitted through water containing bubbles. It turns out that not only the bubbles pulsate following the pressure oscillations, but also the sound wave induces translational motions of the bubbles. These effects can be used to manipulate bubbles with the help of acoustic waves. For example, in acoustic cavitation, high intensity ultrasound is employed to generate cavitation or cause collapse of bubbles.

Finally, there is a sort of paradox regarding the existence of nuclei in the first place. The theory predicts that unless water is saturated with dissolved air, diffusion of air from any nucleus into water through the gas-water interface must induce a complete dissolution of the nucleus in a matter of seconds. However, in reality, micron sized nuclei exist in water and it is in fact extremely difficult to get rid of them. We will consider one of a few potential resolutions of this paradox, namely the suggestion that small crevices in solid walls or in solid particles carried by water are responsible for acting as micro-pockets of air and vapour.

### Potentially useful information

#### Vapour pressure

Let us say we have a closed jar containing water and air. If the air is too dry, then its humidity will increase due to evaporation of water. If the air is too wet, then its humidity will decrease due to condensation. It turns out that in equilibrium, the partial pressure $p_v = p_v(T)$ of vapour in air is a function of temperature.

<!--fig:start-->
![[_attachments/APhO_2023_theory/APhO_2023_theory_Q3_p3_f1.png]]
*Figure 3. (a) Closed jar containing air and water in equilibrium (b) Diffusion flux through the surface S is proportional to the concentration gradient across S*
<!--fig:end-->

Now if a bubble changes its volume in an instant, then the humidity inside the bubble will lose its equilibrium with the surrounding water, and a new equilibrium must be reached either by condensation or evaporation. In reality this process is so rapid that we can justifiably assume that equilibrium is maintained at all times. Moreover, the heat lost or gained by the surrounding water during this process is negligible, so that the temperature remains constant. To conclude, we assume that the partial pressure of vapour contained in a bubble remains equal to $p_v$ at all times.

#### Henry's law

While the concept of vapour pressure gives us a good handle on the vapour content of a bubble, Henry's law offers at least a partial handle on the air content. Thinking of a closed jar containing water and air, it says that in equilibrium, the concentration of dissolved air in water is proportional to the partial pressure of air above the water:

$$u = Hq$$

where, $u$ is the concentration of air in water, $H$ is the so called Henry's constant, and $q$ is the partial pressure of air adjacent to water. As before, we will assume that equilibrium of air content in the sense of Henry's law is maintained at least in the immediate vicinity of the bubble at all times, and that this maintenance does not cause any temperature change.

#### Fick's law

To complement Henry's law, we need to know how dissolved air in water moves from places with high concentration to places with low concentration. This is where Fick's law enters, which states that the diffusion flux across an area element $S$ is proportional to how fast the concentration changes along the direction perpendicular to $S$, see Figure 3:

$$J = \kappa\frac{\partial u}{\partial x}$$

Here $J$ is the diffusion flux, that is the amount of air moving across the surface per unit area per unit time, $\kappa$ is the diffusivity coefficient, and we have assumed that the $x$ coordinate axis is perpendicular to $S$. When $u$ is a function of $x$ and possibly other variables, the notation $\dfrac{\partial u}{\partial x}$ means that we have taken the derivative of $u$ with respect to the variable $x$, while holding all other variables constant.

#### Diffusion equation

If you need to find a function $w = w(x, t)$ in the first quadrant $Q = \{(x, t) : x > 0, t > 0\}$ satisfying $\dfrac{\partial w}{\partial t} = \dfrac{\partial^2 w}{\partial x^2}$ in $Q$, and
$$\begin{cases} w(x, 0) = f(x) & \text{for } x > 0, \\ w(0, t) = 0 & \text{for } t > 0, \end{cases}$$
then the solution is given by
$$w(x, t) = \frac{1}{\sqrt{4\pi t}}\int_0^\infty \left( e^{-(x-y)^2/(4t)} - e^{-(x+y)^2/(4t)} \right) f(y)\, dy.$$

#### Gaussian type integrals

The following integrals may come in handy.
$$\int_0^\infty e^{-bx^2}\, dx = \frac{\sqrt{\pi}}{2\sqrt{b}}, \qquad \int_0^\infty x^2 e^{-bx^2}\, dx = \frac{\sqrt{\pi}}{4b\sqrt{b}} \qquad (b > 0).$$

#### Notations and typical values of parameters

In Table 1, we list the notations used in the statement of the problem, and the typical values of some important constants.

| symbol | assigned meaning | typical value |
|---|---|---|
| $\rho$ | water density | $997\ \mathrm{kg/m^3}$ |
| $p_\infty$ | water pressure far from a bubble | $101\ \mathrm{kPa}$ |
| $p_v$ | vapour pressure | $2340\ \mathrm{Pa}$ |
| $\sigma$ | surface tension | $72.8\cdot 10^{-3}\ \mathrm{N/m}$ |
| $R$ | bubble radius | |
| $R_0$ | initial radius of a bubble | $10^{-5}\ \mathrm{m}$ |
| $\delta$ | density of air | $1.29\ \mathrm{kg/m^3}$ |
| $q$ | partial pressure of air in a bubble | |
| $q_0$ | initial value of $q$ | |
| $\gamma$ | adiabatic exponent of air | $1.4$ |
| $u$ | concentration of dissolved air in water | |
| $\kappa$ | diffusivity coefficient for air in water | $2\cdot 10^{-9}\ \mathrm{m^2/s}$ |
| $H$ | Henry's constant for air in water | $0.24\cdot 10^{-6}\ \mathrm{s^2/m^2}$ |
| $t$ | time | |
| $f_0$ | natural/resonant frequency | |

*Table 1.*

### Assumptions

Unless otherwise specified, throughout this problem we assume the following.

- Water is incompressible, inviscid, and homogeneous.
- Water fills the entire space.
- Pressure variation due to gravity is negligible.
- No spatial or temporal variation in temperature.
- There is a single bubble.
- The bubble remains spherical and without translatory motion.
- No migration of air between the bubble cavity and the surrounding water.
- Air is an ideal gas.

### Part A: Preliminary analysis [1.5 points]

These are warm-up questions to get the initial feel of the phenomenon.

**A.1** *(0.5pt)* By performing a simple dimensional analysis, estimate the collapse time $T$ of a pure vapour bubble, in terms of bubble's initial radius $R_0$, water density $\rho$, water pressure $p_\infty$, and the vapour pressure $p_v$. Evaluate the formula with the numerical constant implicit in the formula equal to 1, when $R_0 = 1\ \mathrm{mm}$ and the quantities $\rho$, $p_\infty$, and $p_v$ take their typical values from previous Notation Table. Assume no surface tension: $\sigma = 0$.

**A.2** *(1.0pt)* Suppose that a nucleus consisting of air and vapour, with radius $R_0 = 10^{-5}\ \mathrm{m}$, is in equilibrium when the external pressure $p_\infty = 101\ \mathrm{kPa}$. Find the partial pressure $q_0$ of air in the bubble. Now suppose that the external pressure $p_\infty$ was gradually decreased, and that the air inside the bubble follows an isothermal process. Find the critical pressure $p_c$, defined by the condition that if $p_\infty < p_c$ the bubble size grows without bound. The quantities $p_v$ and $\sigma$ take their typical values from the above Notation Table.

### Part B: Main dynamics [6.0 points]

Now we will study the detailed dynamics of a spherical bubble consisting of a mixture of air and vapour. Please assume that there is no air migration through the bubble wall, and hence that the whole dynamics is governed by pressure only. Note however that as we have mentioned, there will be evaporation and condensation of water vapour at the bubble wall, that maintains the vapour pressure $p_v$ within the bubble.

**B.1** *(1.5pt)* Suppose that a single spherical bubble resides within water that fills space uniformly, and that the bubble may evolve in size without distorting its spherical shape, due to changes, e.g., in the external pressure $p_\infty$. Derive an equation that relates the bubble radius $R(t)$ and its time derivatives $R'(t)$ and $R''(t)$, surface tension $\sigma$, water density $\rho$, the pressure far from the bubble $p_\infty$, and the pressure inside the bubble $p$. Then split the pressure $p$ into two terms, by assuming that the bubble has both vapour (with partial pressure $p_v$) and air in it, and that the air follows an adiabatic process with exponent $\gamma$. To give a reference point, the partial air pressure must be $q_0$ when the bubble size equals $R_0$. Assume that evaporation, condensation, or transfer of air between the bubble cavity and the surrounding water has no effect on the water volume.

**B.2** *(1.0pt)* A water tank under the external pressure $p_\infty^- = 101\ \mathrm{kPa}$, containing a nucleus of radius $R_0 = 10^{-5}\ \mathrm{m}$ initially in equilibrium, was exposed to vacuum, so that the system suddenly has $p_\infty = 0$. Estimate the terminal (asymptotic) value of the growth speed $R'$, as well as the time it reaches this terminal value.

**B.3** *(1.0pt)* A water tank under the external pressure $p_\infty^- = 1.600\ \mathrm{kPa}$, containing a gas bubble of radius $R_0 = 10^{-5}\ \mathrm{m}$ initially in equilibrium, was suddenly exposed to the atmospheric pressure $p_\infty = 101\ \mathrm{kPa}$. Estimate the minimum radius of the bubble before it rebounds.

**B.4** *(0.5pt)* If there is no gas other than water vapour present in a bubble, the bubble completely collapses in finite time. Determine the characteristic exponent $\alpha$ in
$$R(t) \sim (T - t)^\alpha,$$
where $T$ is the collapse time.

**B.5** *(1.0pt)* Based on the equation derived in B3, find the natural frequency of the spherical oscillation of a bubble of radius $R_0 = 0.1\ \mathrm{mm}$.

**B.6** *(1.0pt)* Suppose that the bubble described in the previous part is subjected to a standing sound wave along the $x$-axis, whose pressure field is given by
$$p(x, t) = p_0 + A\sin\left(\frac{2\pi f}{c}(x + a)\right)\sin(2\pi f t),$$
where $f$ is the frequency, and $c$ is the speed of sound. The parameters $p_0$, $A$ and $a$ are constants, whose meanings may readily be deduced from the equation. Find the average force exerted upon the bubble. The bubble is situated at the origin of the $xyz$ coordinate system, and its size is much smaller than the wavelength of the sound.

### Part C: Dissolution of nuclei through diffusion [2.5 points]

In this final section, complementary to Part B, we focus on the effect of diffusion across the bubble wall.

**C.1** *(2.0pt)* Suppose that a nucleus consisting of air and vapour, with radius $R_0 = 10^{-5}\ \mathrm{m}$, is placed in water-air solution, in which the dissolved air is in equilibrium with the atmospheric pressure above the water. The partial pressure of air in the bubble is $q = 1.70\cdot 10^5\ \mathrm{Pa}$, and the vapour pressure can be neglected. Estimate the time required for the bubble to be completely resorbed into water. The quantities $p_\infty$, $\kappa$, $\delta$ and $\sigma$ take their typical values from Table 1. Assume that the region surrounding the bubble in which air diffusion takes place immediately gets much larger than the bubble itself.

**C.2** *(0.5pt)* Consider a conical crevice in the wall of a water container, with an aperture angle $\alpha$, see the following Figure. A small amount of air and vapour reside within the cone. Write down the condition of mechanical and diffusive equilibrium. Determine when the pocket of air stays in the crevice without disappearing. The contact angle of water on the surface is $\theta$.

<!--fig:start-->
![[_attachments/APhO_2023_theory/APhO_2023_theory_Q3_p7_f1.png]]
*Conical Crevice*
<!--fig:end-->

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1rjk7rhzOjiVeuvUOnDEEUZ37CS9u-88s/view)

**Topic:** [[Fluid Mechanics]], [[Oscillations & Waves]], [[Thermodynamics]]
**Metodi:** [[Differential Equations (metodo)|Differential Equations]], [[Dimensional Analysis (metodo)|Dimensional Analysis]], [[Simple Harmonic Motion Analysis (metodo)|Simple Harmonic Motion Analysis]], [[Calculus-Integration (metodo)|Calculus-Integration]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Bubble (object)|Bubble]]


<div class="qlang-split" data-lang="it"></div>

**Cavitazione [10,0 punti]**

### Introduzione

La cavitazione è il fenomeno per cui, in un mezzo liquido, si formano bolle di vapore o "cavità" a causa di una caduta di pressione. Ciò contrasta con l'ebollizione, in cui le bolle di vapore si formano a causa di un aumento della temperatura. Poiché le bolle di vapore collassano e generano onde d'urto nonché getti supersonici quando la pressione calata viene ripristinata, la cavitazione è una fonte costante di danni e persino di catastrofi nelle macchine idrauliche, nelle navi e, più in generale, in qualsiasi dispositivo che comporti un flusso di liquido. D'altra parte, ha trovato molte applicazioni positive, ad esempio nell'industria chimica, nella pulizia e nel trattamento dei calcoli renali.

<!--fig:start-->
![[_attachments/APhO_2023_theory/APhO_2023_theory_Q3_p1_f1.png]]
*Figura 1. (a) Elica con cavitazione (b) Danni da cavitazione (Fonte: Wikimedia Commons)*
<!--fig:end-->

Si intende che la cavitazione nasce generalmente da bolle microscopiche, dette nuclei, che preesistevano nel liquido. Queste microbolle hanno dimensioni dell'ordine di pochi micron e contengono sia vapore sia gas non condensabile (quest'ultimo è semplicemente aria quando si considera l'acqua comune). Se la pressione nel liquido diventa sufficientemente bassa, i nuclei crescono fino a raggiungere dimensioni macroscopiche, dando origine alla cavitazione. Un liquido depurato da tali nuclei può persino sopportare una pressione negativa senza cavitare. Di solito si confronta questo caso con quello di un solido soggetto a trazione, il quale non si rompe facilmente se non presenta sacche o cricche preesistenti.

In questo problema, ci occuperemo di vari scenari idealizzati legati alla cavitazione. Come spesso accade, possiamo ricavare alcune informazioni non banali da una semplice analisi dimensionale. Tuttavia, se vogliamo condurre uno studio più preciso, avremo bisogno di equazioni differenziali che incorporino leggi fondamentali come la seconda legge del moto di Newton e la legge di diffusione di Fick.

Una delle prime cose che vogliamo conoscere è la cosiddetta pressione critica (o di soglia), cioè il valore minimo della pressione dell'acqua affinché i nuclei rimangano microscopici senza trasformarsi in bolle macroscopiche. La pressione critica è approssimativamente uguale alla pressione di vapore alla temperatura data, ma il valore esatto è leggermente inferiore a causa della tensione superficiale e del contenuto d'aria del nucleo.

<!--fig:start-->
![[_attachments/APhO_2023_theory/APhO_2023_theory_Q3_p2_f1.png]]
*Figura 2. (a) Cavitazione (freccia verso il basso) e ebollizione (freccia verso destra) su un diagramma di fase (b) Bolla tipica (per le notazioni, vedere la Tabella 1)*
<!--fig:end-->

Se la pressione esterna scende improvvisamente al di sotto della pressione critica di un nucleo, allora il nucleo inizia a espandersi e la velocità di espansione raggiunge rapidamente un valore stabile. In pratica, dopo che la bolla raggiunge dimensioni macroscopiche, la pressione viene di solito riportata al suo valore originale e la bolla inizia a collassare. Modelleremo questa situazione considerando una bolla macroscopica in equilibrio, la cui pressione esterna viene poi aumentata improvvisamente. La bolla in collasso rimbalzerà dopo aver raggiunto una dimensione minima se all'interno della bolla c'era aria. D'altra parte, una bolla di vapore puro si dissolverebbe completamente, con la velocità di contrazione che cresce senza limite man mano che il raggio della bolla tende a zero. In realtà, verso la fine del collasso, la bolla perderebbe la sua forma sferica e la compressibilità dell'acqua diventerebbe importante. Tuttavia, a meno che una questione specifica non affermi esplicitamente il contrario, qui trascureremo tali effetti.

Un'altra domanda interessante è cosa accade quando un'onda sonora viene trasmessa attraverso l'acqua che contiene bolle. Si scopre che non solo le bolle pulsano seguendo le oscillazioni di pressione, ma che l'onda sonora induce anche movimenti traslatori delle bolle. Questi effetti possono essere sfruttati per manipolare le bolle con l'aiuto delle onde acustiche. Ad esempio, nella cavitazione acustica, si impiega un ultrasuono ad alta intensità per generare cavitazione o provocare il collasso delle bolle.

Infine, c'è una sorta di paradosso riguardo all'esistenza stessa dei nuclei. La teoria prevede che, a meno che l'acqua non sia satura di aria disciolta, la diffusione dell'aria da qualsiasi nucleo verso l'acqua attraverso l'interfaccia gas-acqua debba indurre la dissoluzione completa del nucleo nel giro di pochi secondi. Tuttavia, in realtà, nell'acqua esistono nuclei di dimensioni micrometriche e, di fatto, è estremamente difficile sbarazzarsene. Considereremo una delle poche possibili soluzioni di questo paradosso, vale a dire l'ipotesi secondo cui piccole fessure nelle pareti solide o nelle particelle solide trasportate dall'acqua fungerebbero da micro-cavità di aria e vapore.

### Informazioni potenzialmente utili

#### Pressione di vapore

Diciamo di avere un barattolo chiuso contenente acqua e aria. Se l'aria è troppo secca, la sua umidità aumenterà a causa dell'evaporazione dell'acqua. Se l'aria è troppo umida, la sua umidità diminuirà a causa della condensazione. Si scopre che, in condizioni di equilibrio, la pressione parziale $p_v = p_v(T)$ del vapore nell'aria è una funzione della temperatura.

<!--fig:start-->
![[_attachments/APhO_2023_theory/APhO_2023_theory_Q3_p3_f1.png]]
*Figura 3. (a) Barattolo chiuso contenente aria e acqua in equilibrio (b) Il flusso di diffusione attraverso la superficie S è proporzionale al gradiente di concentrazione attraverso S*
<!--fig:end-->

Ora, se una bolla cambia il proprio volume in un istante, l'umidità all'interno della bolla perderà l'equilibrio con l'acqua circostante, e si dovrà raggiungere un nuovo equilibrio mediante condensazione o evaporazione. In realtà, questo processo è così rapido che possiamo ragionevolmente supporre che l'equilibrio sia mantenuto in ogni momento. Inoltre, il calore perso o assorbito dall'acqua circostante durante questo processo è trascurabile, cosicché la temperatura rimane costante. In conclusione, supponiamo che la pressione parziale del vapore contenuto in una bolla rimanga uguale a $p_v$ in ogni momento.

#### Legge di Henry

Mentre il concetto di pressione di vapore ci permette di valutare abbastanza bene il contenuto di vapore di una bolla, la legge di Henry offre almeno una valutazione parziale del contenuto d'aria. Considerando un barattolo chiuso che contiene acqua e aria, tale legge afferma che, all'equilibrio, la concentrazione dell'aria disciolta nell'acqua è proporzionale alla pressione parziale dell'aria al di sopra dell'acqua:

$$u = Hq$$

Dove, $u$ è la concentrazione dell'aria nell'acqua, $H$ è la cosiddetta costante di Henry e $q$ è la pressione parziale dell'aria adiacente all'acqua. Come prima, supporremo che l'equilibrio del contenuto di aria nel senso della legge di Henry sia mantenuto almeno nelle immediate vicinanze della bolla in ogni momento, e che tale mantenimento non provochi alcuna variazione di temperatura.

#### Legge di Fick

Per completare la legge di Henry, dobbiamo sapere come l'aria disciolta nell'acqua si sposti da zone ad alta concentrazione a zone a bassa concentrazione. È qui che entra in gioco la legge di Fick, secondo cui il flusso di diffusione attraverso un elemento di area $S$ è proporzionale alla velocità con cui la concentrazione varia lungo la direzione perpendicolare a $S$; si veda la Figura 3:

$$J = \kappa\frac{\partial u}{\partial x}$$

Qui $J$ è il flusso di diffusione, cioè la quantità d'aria che attraversa la superficie per unità di area e per unità di tempo; $\kappa$ è il coefficiente di diffusività, e abbiamo supposto che l'asse di coordinate $x$ sia perpendicolare a $S$. Quando $u$ è una funzione di $x$ e possibilmente di altre variabili, la notazione $\dfrac{\partial u}{\partial x}$ indica che abbiamo calcolato la derivata di $u$ rispetto alla variabile $x$, mantenendo costanti tutte le altre variabili.

#### Equazione di diffusione

Se è necessario trovare una funzione $w = w(x, t)$ nel primo quadrante $Q = \{(x, t) : x > 0, t > 0\}$ che soddisfi $\dfrac{\partial w}{\partial t} = \dfrac{\partial^2 w}{\partial x^2}$ in $Q$, e $$\begin{cases} w(x, 0) = f(x) & \text{for } x > 0, \\ w(0, t) = 0 & \text{for } t > 0, \end{cases}$$, allora la soluzione è data da $$w(x, t) = \frac{1}{\sqrt{4\pi t}}\int_0^\infty \left( e^{-(x-y)^2/(4t)} - e^{-(x+y)^2/(4t)} \right) f(y)\, dy.$$

#### Integrali di tipo gaussiano

I seguenti integrali potrebbero tornare utili. $$\int_0^\infty e^{-bx^2}\, dx = \frac{\sqrt{\pi}}{2\sqrt{b}}, \qquad \int_0^\infty x^2 e^{-bx^2}\, dx = \frac{\sqrt{\pi}}{4b\sqrt{b}} \qquad (b > 0).$$

#### Notazioni e valori tipici dei parametri

Nella Tabella 1 elenchiamo le notazioni utilizzate nella formulazione del problema e i valori tipici di alcune costanti importanti.

| simbolo | significato assegnato | valore tipico |
|---|---|---|
| $\rho$ | densità dell'acqua | $997\ \mathrm{kg/m^3}$ |
| $p_\infty$ | pressione dell'acqua lontano da una bolla | $101\ \mathrm{kPa}$ |
| $p_v$ | pressione del vapore | $2340\ \mathrm{Pa}$ |
| $\sigma$ | tensione superficiale | $72.8\cdot 10^{-3}\ \mathrm{N/m}$ |
| $R$ | raggio della bolla | |
| $R_0$ | raggio iniziale di una bolla | $10^{-5}\ \mathrm{m}$ |
| $\delta$ | densità dell'aria | $1.29\ \mathrm{kg/m^3}$ |
| $q$ | pressione parziale dell'aria in una bolla | |
| $q_0$ | valore iniziale di $q$ | |
| $\gamma$ | esponente adiabatico dell'aria | $1.4$ |
| $u$ | concentrazione dell'aria disciolta nell'acqua | |
| $\kappa$ | coefficiente di diffusività dell'aria nell'acqua | $2\cdot 10^{-9}\ \mathrm{m^2/s}$ |
| $H$ | costante di Henry per l'aria nell'acqua | $0.24\cdot 10^{-6}\ \mathrm{s^2/m^2}$ |
| $t$ | tempo | |
| $f_0$ | frequenza naturale/di risonanza | |

*Tabella 1.*

### Ipotesi

Salvo diversa indicazione, in tutto il presente problema si assume quanto segue.

- L'acqua è incomprimibile, inviscida e omogenea.
- L'acqua riempie tutto lo spazio.
- La variazione di pressione dovuta alla gravità è trascurabile.
- Nessuna variazione spaziale o temporale della temperatura.
- C'è una sola bolla.
- La bolla rimane sferica e priva di moto traslatorio.
- Nessuna migrazione di aria tra la cavità della bolla e l'acqua circostante.
- L'aria è un gas ideale.

### Parte A: Analisi preliminare [1,5 punti]

Queste sono domande di riscaldamento per farsi un'idea iniziale del fenomeno.

**A.1** *(0.5 pt)* Effettuando una semplice analisi dimensionale, stimare il tempo di collasso $T$ di una bolla di vapore puro in funzione del raggio iniziale della bolla $R_0$, della densità dell'acqua $\rho$, della pressione dell'acqua $p_\infty$ e della pressione del vapore $p_v$. Valutare la formula con la costante numerica implicita nella formula pari a 1, quando $R_0 = 1\ \mathrm{mm}$ e le grandezze $\rho$, $p_\infty$ e $p_v$ assumono i loro valori tipici tratti dalla Tabella di notazione precedente. Si assuma l'assenza di tensione superficiale: $\sigma = 0$.

**A.2** *(1,0 pt)* Si supponga che un nucleo costituito da aria e vapore, con raggio $R_0 = 10^{-5}\ \mathrm{m}$, sia in equilibrio quando la pressione esterna è $p_\infty = 101\ \mathrm{kPa}$. Si determini la pressione parziale $q_0$ dell'aria all'interno della bolla. Ora si supponga che la pressione esterna $p_\infty$ sia stata gradualmente ridotta e che l'aria all'interno della bolla segua un processo isotermo. Si determini la pressione critica $p_c$, definita dalla condizione che, se $p_\infty < p_c$, le dimensioni della bolla crescono senza limite. Le grandezze $p_v$ e $\sigma$ assumono i loro valori tipici dalla Tabella delle notazioni sopra riportata.

### Parte B: Dinamiche principali [6,0 punti]

Ora studieremo la dinamica dettagliata di una bolla sferica costituita da una miscela di aria e vapore. Si supponga che non vi sia migrazione di aria attraverso la parete della bolla e che, di conseguenza, l'intera dinamica sia governata unicamente dalla pressione. Si noti tuttavia che, come abbiamo menzionato, alla parete della bolla avverranno evaporazione e condensazione del vapore acqueo, il che mantiene all'interno della bolla la pressione del vapore $p_v$.

**B.1** *(1,5 pt)* Si supponga che all'interno di acqua che riempie uniformemente lo spazio si trovi una singola bolla sferica, e che la bolla possa variare di dimensioni senza distorcere la propria forma sferica, a causa di variazioni, ad esempio, della pressione esterna $p_\infty$. Si ricavi un'equazione che metta in relazione il raggio della bolla $R(t)$ e le sue derivate temporali $R'(t)$ e $R''(t)$, la tensione superficiale $\sigma$, la densità dell'acqua $\rho$, la pressione a grande distanza dalla bolla $p_\infty$ e la pressione all'interno della bolla $p$. Poi si scompona la pressione $p$ in due termini, supponendo che nella bolla siano presenti sia vapore (con pressione parziale $p_v$) sia aria, e che l'aria segua un processo adiabatico con esponente $\gamma$. A titolo di riferimento, la pressione parziale dell'aria deve essere $q_0$ quando le dimensioni della bolla sono pari a $R_0$. Si supponga che l'evaporazione, la condensazione o il trasferimento di aria tra la cavità della bolla e l'acqua circostante non abbiano alcun effetto sul volume dell'acqua.

**B.2** *(1.0pt)* Un serbatoio d'acqua sottoposto alla pressione esterna $p_\infty^- = 101\ \mathrm{kPa}$, contenente un nucleo di raggio $R_0 = 10^{-5}\ \mathrm{m}$ inizialmente in equilibrio, è stato esposto al vuoto, cosicché il sistema presenta improvvisamente $p_\infty = 0$. Si stimi il valore terminale (asintotico) della velocità di crescita $R'$, nonché il tempo necessario affinché tale valore terminale venga raggiunto.

**B.3** *(1,0 pt)* Un serbatoio d'acqua sottoposto alla pressione esterna $p_\infty^- = 1.600\ \mathrm{kPa}$, contenente una bolla di gas di raggio $R_0 = 10^{-5}\ \mathrm{m}$ inizialmente in equilibrio, è stato improvvisamente esposto alla pressione atmosferica $p_\infty = 101\ \mathrm{kPa}$. Stimare il raggio minimo della bolla prima che rimbalzi.

**B.4** *(0.5 pt)* Se in una bolla non è presente alcun gas diverso dal vapore acqueo, la bolla collassa completamente in un tempo finito. Determina l'esponente caratteristico $\alpha$ in
$$R(t) \sim (T - t)^\alpha,$$, dove $T$ è il tempo di collasso.

**B.5** *(1,0 pt)* Sulla base dell'equazione ricavata in B3, determinare la frequenza naturale dell'oscillazione sferica di una bolla di raggio $R_0 = 0.1\ \mathrm{mm}$.

**B.6** *(1,0 pt)* Si supponga che la bolla descritta nella parte precedente sia sottoposta a un'onda sonora stazionaria lungo l'asse $x$, il cui campo di pressione è dato da
$$p(x, t) = p_0 + A\sin\left(\frac{2\pi f}{c}(x + a)\right)\sin(2\pi f t),$$, dove $f$ è la frequenza e $c$ è la velocità del suono. I parametri $p_0$, $A$ e $a$ sono costanti, il cui significato può essere facilmente dedotto dall'equazione. Determinare la forza media esercitata sulla bolla. La bolla si trova all'origine del sistema di coordinate $xyz$, e le sue dimensioni sono molto inferiori alla lunghezza d'onda del suono.

### Parte C: Dissoluzione dei nuclei tramite diffusione [2,5 punti]

In questa sezione finale, complementare alla Parte B, ci concentriamo sull'effetto della diffusione attraverso la parete della bolla.

**C.1** *(2.0pt)* Si supponga che un nucleo costituito da aria e vapore, con raggio $R_0 = 10^{-5}\ \mathrm{m}$, venga collocato in una soluzione acqua-aria in cui l'aria disciolta è in equilibrio con la pressione atmosferica al di sopra dell'acqua. La pressione parziale dell'aria all'interno della bolla è $q = 1.70\cdot 10^5\ \mathrm{Pa}$, e la pressione del vapore può essere trascurata. Si stimi il tempo necessario affinché la bolla venga completamente riassorbita nell'acqua. Le grandezze $p_\infty$, $\kappa$, $\delta$ e $\sigma$ assumono i loro valori tipici dalla Tabella 1. Si assuma che la regione circostante la bolla, in cui avviene la diffusione dell'aria, diventi immediatamente molto più grande della bolla stessa.

**C.2** *(0.5 pt)* Si consideri una fessura conica nella parete di un contenitore d'acqua, con angolo di apertura $\alpha$; si veda la figura seguente. All'interno del cono si trovano una piccola quantità di aria e di vapore. Scrivere la condizione di equilibrio meccanico e diffusivo. Determinare quando la tasca d'aria rimane nella fessura senza scomparire. L'angolo di contatto dell'acqua sulla superficie è $\theta$.

<!--fig:start-->
![[_attachments/APhO_2023_theory/APhO_2023_theory_Q3_p7_f1.png]]
*Fessura Conica*
<!--fig:end-->

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1rjk7rhzOjiVeuvUOnDEEUZ37CS9u-88s/view)

**Topic:** [[Fluid Mechanics]], [[Oscillations & Waves]], [[Thermodynamics]]
**Metodi:** [[Differential Equations (metodo)|Differential Equations]], [[Dimensional Analysis (metodo)|Dimensional Analysis]], [[Simple Harmonic Motion Analysis (metodo)|Simple Harmonic Motion Analysis]], [[Calculus-Integration (metodo)|Calculus-Integration]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Bubble (object)|Bubble]]
