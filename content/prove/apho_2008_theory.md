---
title: APhO 2008 — Teorica
tipo: prova
tags:
  - kg/prova
  - paese/asia
  - comp/APhO
description: >-
  APhO 2008 — Teorica: 3 quesiti (Asia, Internazionale). Argomenti principali:
  Electrostatics, Fluid Mechanics, Geometric Optics.
---
<div class="atom-reader" data-prova="apho_2008_theory"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="APhO 2008 — Teorica — Quesito 1" data-tags="kg/prova,paese/Asia,comp/APhO,topic/fluid-mechanics,argomento/fluidi,difficolta/5,multidisciplina/multi,object/bubble,object/tank-container,topic/thermodynamics"></span>

<div class="qlang-switch" data-default="en"></div>



**Tea Ceremony and Physics of Bubbles**

The tea ceremony is traditional in Asia. One of the important steps in preparation of tea is the boiling of fresh water when bubbles appear inside. Bubbles are familiar from daily life and occupy an important role in physics, chemistry, medicine and technology. Nevertheless, their behavior is often surprising and unexpected and, in many cases, still not understood.

At room temperature the pure water is saturated with gas. With increasing temperature the excess pressure of dissolved gas $P_{gb}$ increases, the dissolved air is liberated and air bubbles (**ABs**) appear at the bottom and walls of teakettle (Fig. 2). For pure water the wettability is sufficient and an AB represents a truncated sphere with radius $R_{ab}$ and with unwetted foundation with radius $r_{ab} << R_{ab}$. At more heating ABs expand and by reaching certain sizes can detach from the bottom (Fig. 3), flow up to the water surface and burst there. The vapor bubbles (**VBs**) appear when the water temperature at the bottom reaches the critical value $T_{cr}^b = T_{cr0}^b = 100\,^{\circ}C$ at which the pressure of the saturated vapor exceeds the external pressure. The vapor production increases ten times, the VBs expand and detach from the bottom. VB may be considered consisting only of vapor. If the water is heated sufficiently, the uprising VB continue to swell, reach the surface and burst. Else, water is not heated enough in the higher layers and there exits a vertical strong temperature gradient. By reaching relatively cold layers of water VB collapse in the volume of water (Fig. 4). This causes the induced degassing - strong oscillations and a considerable amount of dissolved air is released in the form of microscopic air bubbles (**MAB**). This can generate ultrasonic vibrations.

The main stages of the bubble evolution during the boiling process are:
- the appearance and growth of AB at the bottom and walls, their transmutation into VB;
- the detachment and uprising of VB, their disappearance in the water volume or at the surface;
- the appearance of MAB in the water volume and their uprising to the surface.

This theoretical description is in good agreement with modern experiments. Particularly, an interesting noise analysis experiment (**NAE**, Ural State University, Ekaterinburg) for the boiling water was performed. Highly sensitive microphones attached to wide-band amplifiers and brought to an electric teakettle have detected three main origins of noises:

1. ABs detachments from the bottom before boiling (generate oscillations with $\nu_1 \sim 100$ Hz);
2. VB's collapses in the volume of water (generate oscillations with $\nu_2 \sim 1$ kHz);
3. MAB's appearances under the water surface (generate oscillations with $\nu_3 \sim 35$ kHz to 60 kHz).

### Hints

**1)** It is well known that a small bubble rises along a rectilinear path and a laminar flow is observed - water flows easy and layer-wise (see Fig.1). Then, the Stokes formula describes the dissipative force for a particle moving with slow velocity $v_{slow}$:
$$ F_d = 6\pi\eta_w R_b v_{slow} $$

In contrast to this picture, when relatively large bubbles lift to the surface, it disturbs the surrounding water; cavitation hollows appear behind and the turbulent flow is observed (see Fig.1). In this case a part of the kinetic energy of an uprising bubble transfers into the dissipative work.

<!--fig:start-->
![[APhO_2008_theory_Q1_p2_f1.png]]
*Fig. 1. Laminar and turbulent types of flow for rising air bubbles in water.*
<!--fig:end-->

**2)** When the surface of liquid has a convex (concave) form there appears a surface tension force due to molecular interaction near the edge. This pressure can then be given by formula
$$ \Delta P = \frac{2\sigma}{R} $$
where $\sigma$ is the surface tension coefficient (unit = N/m), the force coming to unit of length of surface, $R$ is the radius of surface curvature.

**3)** When dealing with a short process with characteristic duration time "$\tau$", its inverse value may be considered as a characteristic frequency $\nu = \dfrac{1}{\tau}$. Use this definition for calculating the noise frequencies.

### Useful data

- $P_a = 1.016 \cdot 10^5$ [Pa] - atmospheric pressure,
- $\rho_w = 10^3$ [kg / m³] - water density,
- $\rho_{vapor} = 0.017$ [kg / m³] - vapor density at T = 293 K; ($\zeta = 0.596$ [kg / m³] at T = 373 K)
- $P_{vapor} = 0.023 \cdot 10^5$ [Pa] - vapor pressure at T = 293 K; ($1.016 \cdot 10^5$ [Pa] at T = 373 K)
- $g = 9.81$ [m / s²] - acceleration of gravity,
- $\mu_{air} = 0.029$ [kg / mole] - molecular weight of air,
- $R = 8.31$ [J / mole · K] - the gas universal constant,
- $\sigma = 0.0725$ [N / m] - surface tension coefficient of water,
- $\eta_w = 0.3 \cdot 10^{-3}$ [Pa · s] - coefficient of viscosity of water,
- H = 10 cm — Water attitude in teakettle.

<!--fig:start-->
![[APhO_2008_theory_Q1_p3_f2.png]]
*Fig. 2. Bubbles in teakettle.*
<!--fig:end-->

<!--fig:start-->
![[APhO_2008_theory_Q1_p3_f3.png]]
*Fig. 3. Air bubble detaching from the bottom.*
<!--fig:end-->

<!--fig:start-->
![[APhO_2008_theory_Q1_p3_f4.png]]
*Fig. 4. Vapor bubble collapsing.*
<!--fig:end-->

### Questions (total 10 points)

Consider water boiling in a flat-bottomed cylinder glass teakettle at normal atmospheric pressure. The bottom of the kettle heats up uniformly and a vertical temperature gradient exists, bubbles appear and evolve (Fig.2).

**Q1.** Write the pressure condition of the growth of an AB in the water volume at height **h** = H, when H is the water surface level in the kettle. Use the condition that the inside pressure must be greater than the outside one. Write down the inequality $2\pi r_{ab} >> P_{vapor} \pi r_{ab}^2$, [*in terms of $P_a$, $P_v$, $R_{ab}$, $\rho$, $g$, $\sigma$, h, H*] (1.0 point)

**Q2.** Write for an AB the wettability condition of the detachment from the bottom of the teakettle (Fig.3). Take into account the relation $r_{ab} << R_{ab}$, [*in terms of $r_{ab}$, $R_{ab}$, $\rho$, $\sigma$*] (1.5 points)

**Q3.** Consider an AB with radius $R_a$ at the bottom of the teakettle. As water is boiled, the bubble is saturated with vapor and enlarges its radius. Write the ratio $\xi \equiv m_{air} / m_{vapor}$ of the masses of the air and saturated vapor inside the bubble at given temperature T. Calculate the ratio at room temperature T = 20 °C ($R_a = 0.5$ mm) and at boiling point at T = 100 °C ($R_a = 1$ mm). [*in terms of $\mu_{air}$, T, $P_a$, $P_{vapor}$, $R_a$, $\rho$, $\rho_v$, $\sigma$, H*] (1.5 points)

**Q4.** By using the NAE data and Newton's Law estimate the radius of the AB detached from the bottom and uprised in distance $R_{ac}$ (Fig.3). Assume, that the added-mass (taking into account surrounding water layer) of AB is half of the analogous water bubble. (1.0 point)

**Q5.** Write the radius of the foundation of an AB just before the uprising, when the connecting "neck" is very narrow (see Fig.3). [*in terms of $R_{ab}$, $\rho$, $\sigma$*] Calculate it by using the radius found in Q4. (1.5 points)

**Q6.** By using the NAE data estimate the radius of collapsing VB (Fig.4) by assuming that the radial pressure is about **3kPa** during this process. (1.2 points)

**Q7.** By using previous data for typical AB by using the Stokes law of a laminar flow. [*in terms of $R_{ab}$, $\rho_w$, $\eta_w$*] Estimate the uprising time for H = 10 cm. (0.6 points)

**Q8.** Write the apparent velocity for typical VB by using the Stokes law of a laminar flow. [*in terms of $R_{ab}$, $\rho_w$, $\eta_w$*] Estimate the uprising time for H = 10 cm. (1.2 points)

**Q9.** Write the average velocity of the elevation of VB with turbulent type of flow [*in terms of $R_{ab}$, $\rho_w$, $\eta_w$*] Estimate the uprising time for H = 10 cm. (1.2 points)

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1b-hts8Wr_kM0yi2o1LW40D85Ngqmm5U3/view)

**Topic:** [[Fluid Mechanics]], [[Thermodynamics]]
**Metodi:** [[Hydrostatic Equilibrium (metodo)|Hydrostatic Equilibrium]], [[Ideal Gas Law (metodo)|Ideal Gas Law]], [[Order-of-Magnitude Estimation (metodo)|Order-of-Magnitude Estimation]], [[Free-Body Diagram (metodo)|Free-Body Diagram]]
**Competenze:** [[Estimation & Approximation (competenza)|Estimation & Approximation]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Bubble (object)|Bubble]], [[Tank-Container (object)|Tank/Container]]


<div class="qlang-split" data-lang="it"></div>

**Cerimonia del tè e fisica delle bolle**

La cerimonia del tè è tradizionale in Asia. Uno dei passaggi importanti nella preparazione del tè è il bollore dell'acqua fresca, quando all'interno compaiono delle bolle. Le bolle sono familiari nella vita quotidiana e svolgono un ruolo importante in fisica, chimica, medicina e tecnologia. Tuttavia, il loro comportamento è spesso sorprendente e inaspettato e, in molti casi, non è ancora compreso.

A temperatura ambiente, l'acqua pura è satura di gas. Con l'aumentare della temperatura, la pressione in eccesso del gas disciolto $P_{gb}$ aumenta, l'aria disciolta viene liberata e bolle d'aria (**ABs**) compaiono sul fondo e sulle pareti del bollitore (Fig. 2). Per l'acqua pura, la bagnabilità è sufficiente e un'AB rappresenta una sfera troncata con raggio $R_{ab}$ e con base non bagnata di raggio $r_{ab} << R_{ab}$. Con ulteriore riscaldamento, le ABs si espandono e, raggiungendo determinate dimensioni, possono staccarsi dal fondo (Fig. 3), risalire fino alla superficie dell'acqua e scoppiare lì. Le bolle di vapore (**VBs**) compaiono quando la temperatura dell'acqua sul fondo raggiunge il valore critico $T_{cr}^b = T_{cr0}^b = 100\,^{\circ}C$, al quale la pressione del vapore saturo supera la pressione esterna. La produzione di vapore aumenta di dieci volte, le VBs si espandono e si staccano dal fondo. Si può considerare che una VB sia costituita esclusivamente da vapore. Se l'acqua viene riscaldata sufficientemente, le VB in risalita continuano a gonfiarsi, raggiungono la superficie e scoppiano. Altrimenti, nelle strati superiori l'acqua non viene riscaldata a sufficienza e sussiste un forte gradiente di temperatura verticale. Raggiungendo gli strati relativamente freddi dell'acqua, le VB collassano all'interno del volume d'acqua (Fig. 4). Ciò provoca la degassazione indotta: si generano forti oscillazioni e una quantità considerevole di aria disciolta viene rilasciata sotto forma di bolle d'aria microscopiche (**MAB**). Ciò può generare vibrazioni ultrasoniche.

Le fasi principali dell'evoluzione delle bolle durante il processo di ebollizione sono: - la comparsa e la crescita delle AB sul fondo e sulle pareti, la loro trasformazione in VB; - il distacco e la risalita delle VB, la loro scomparsa nel volume d'acqua o in superficie; - la comparsa delle MAB nel volume d'acqua e la loro risalita verso la superficie.

Questa descrizione teorica è in buon accordo con gli esperimenti moderni. In particolare, è stato condotto un interessante esperimento di analisi del rumore (**NAE**, Università Statale degli Urali, Ekaterinburg) relativo all'acqua in ebollizione. Microfoni altamente sensibili collegati ad amplificatori a banda larga e applicati a una teiera elettrica hanno rilevato tre fonti principali di rumore:

1. I distaccamenti ABs dal fondo prima dell'ebollizione (generano oscillazioni con $\nu_1 \sim 100$ Hz);
2. I VB collassano nel volume d'acqua (generano oscillazioni con $\nu_2 \sim 1$ kHz);
3. Le comparsa del MAB sotto la superficie dell'acqua (generano oscillazioni con $\nu_3 \sim 35$ kHz fino a 60 kHz).

### Suggerimenti

**1)** È ben noto che una piccola bolla sale lungo una traiettoria rettilinea e si osserva un flusso laminare: l'acqua scorre agevolmente e a strati (vedi Fig.1). Inoltre, la formula di Stokes descrive la forza dissipativa per una particella che si muove con una velocità lenta $v_{slow}$: $$ F_d = 6\pi\eta_w R_b v_{slow} $$

A differenza di questa immagine, quando bolle relativamente grandi risalgono in superficie, queste perturbano l'acqua circostante; dietro di esse compaiono cavità di cavitazione e si osserva un flusso turbolento (vedi Fig. 1). In questo caso, una parte dell'energia cinetica di una bolla in risalita si trasforma in lavoro dissipativo.

<!--fig:start-->
![[APhO_2008_theory_Q1_p2_f1.png]]
*Fig. 1. Tipi di flusso laminare e turbolento per le bolle d'aria che salgono nell'acqua.*
<!--fig:end-->

**2)** Quando la superficie del liquido ha una forma convessa (concava), in prossimità del bordo compare una forza di tensione superficiale dovuta all'interazione molecolare. Questa pressione può poi essere espressa dalla formula $$ \Delta P = \frac{2\sigma}{R} $$, dove $\sigma$ è il coefficiente di tensione superficiale (unità = N/m), cioè la forza per unità di lunghezza della superficie, e $R$ è il raggio di curvatura della superficie.

**3)** Quando si ha a che fare con un processo breve avente un tempo di durata caratteristico "$\tau$", il suo valore inverso può essere considerato come una frequenza caratteristica $\nu = \dfrac{1}{\tau}$. Utilizzare questa definizione per calcolare le frequenze del rumore.

### Dati utili

- $P_a = 1.016 \cdot 10^5$ [Pa] - pressione atmosferica,
- $\rho_w = 10^3$ [kg / m³] - densità dell'acqua,
- $\rho_{vapor} = 0.017$ [kg / m³] - densità del vapore a T = 293 K; ($\zeta = 0.596$ [kg / m³] a T = 373 K)
- $P_{vapor} = 0.023 \cdot 10^5$ [Pa] - pressione di vapore a T = 293 K; ($1.016 \cdot 10^5$ [Pa] a T = 373 K)
- $g = 9.81$ [m/s²] - accelerazione di gravità,
- $\mu_{air} = 0.029$ [kg/mol] - peso molecolare dell'aria,
- $R = 8.31$ [J / mole · K] - la costante universale dei gas,
- $\sigma = 0.0725$ [N / m] - coefficiente di tensione superficiale dell'acqua,
- $\eta_w = 0.3 \cdot 10^{-3}$ [Pa · s] - coefficiente di viscosità dell'acqua,
- H = 10 cm — Livello dell'acqua nella teiera.

<!--fig:start-->
![[APhO_2008_theory_Q1_p3_f2.png]]
*Fig. 2. Bolle nella teiera.*
<!--fig:end-->

<!--fig:start-->
![[APhO_2008_theory_Q1_p3_f3.png]]
*Fig. 3. Bolla d'aria che si stacca dal fondo.*
<!--fig:end-->

<!--fig:start-->
![[APhO_2008_theory_Q1_p3_f4.png]]
*Fig. 4. Collasso di una bolla di vapore.*
<!--fig:end-->

### Domande (totale 10 punti)

Si consideri l'acqua che bolle in una teiera di vetro cilindrica dal fondo piatto, a pressione atmosferica normale. Il fondo della teiera si riscalda in modo uniforme e esiste un gradiente di temperatura verticale; compaiono delle bolle che si evolvono (Fig. 2).

**Q1.** Scrivi la condizione di pressione per la crescita di un AB nel volume d'acqua a quota **h** = H, quando H è il livello della superficie dell'acqua nella caldaia. Usa la condizione secondo cui la pressione interna deve essere maggiore di quella esterna. Scrivi la disuguaglianza $2\pi r_{ab} >> P_{vapor} \pi r_{ab}^2$, [*in termini di $P_a$, $P_v$, $R_{ab}$, $\rho$, $g$, $\sigma$, h, H*] (1,0 punto)

**Q2.** Per un AB, scrivi la condizione di bagnabilità per il distacco dal fondo della teiera (Fig.3). Tieni conto della relazione $r_{ab} << R_{ab}$, [*in termini di $r_{ab}$, $R_{ab}$, $\rho$, $\sigma$*] (1,5 punti)

**Q3.** Si consideri una bolla AB con raggio $R_a$ sul fondo del bollitore. Mentre l'acqua bolle, la bolla si satura di vapore e il suo raggio aumenta. Si scriva il rapporto $\xi \equiv m_{air} / m_{vapor}$ tra le masse dell'aria e del vapore saturo all'interno della bolla a una data temperatura T. Si calcoli il rapporto a temperatura ambiente T = 20 °C ($R_a = 0.5$ mm) e al punto di ebollizione, a T = 100 °C ($R_a = 1$ mm). [*in termini di $\mu_{air}$, T, $P_a$, $P_{vapor}$, $R_a$, $\rho$, $\rho_v$, $\sigma$, H*] (1,5 punti)

**Q4.** Utilizzando i dati NAE e la legge di Newton, stimare il raggio dell'AB distaccatosi dal fondo e sollevatosi di una distanza $R_{ac}$ (Fig.3). Si assuma che la massa aggiuntiva (tenendo conto dello strato d'acqua circostante) dell'AB sia pari alla metà di quella di una bolla d'acqua analoga. (1,0 punto)

**Q5.** Scrivi il raggio della fondazione di una AB subito prima della sollevazione, quando il "collo" di collegamento è molto stretto (vedi Fig.3). [*in termini di $R_{ab}$, $\rho$, $\sigma$*] Calcolalo utilizzando il raggio trovato in Q4. (1,5 punti)

**Q6.** Utilizzando i dati NAE, stimare il raggio del VB in collasso (Fig.4) supponendo che, durante questo processo, la pressione radiale sia pari a circa **3 kPa**. (1,2 punti)

**Q7.** Utilizzando i dati precedenti relativi all'AB tipico e la legge di Stokes per un flusso laminare. [*in termini di $R_{ab}$, $\rho_w$, $\eta_w$*] Stimare il tempo di risalita per H = 10 cm. (0,6 punti)

**Q8.** Scrivi la velocità apparente per VB tipico utilizzando la legge di Stokes per un flusso laminare. [*in termini di $R_{ab}$, $\rho_w$, $\eta_w$*] Stima il tempo di risalita per H = 10 cm. (1,2 punti)

**Q9.** Scrivi la velocità media dell'innalzamento di VB con un tipo di flusso turbolento [*in termini di $R_{ab}$, $\rho_w$, $\eta_w$*]. Stimare il tempo di sollevamento per H = 10 cm. (1,2 punti)

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1b-hts8Wr_kM0yi2o1LW40D85Ngqmm5U3/view)

**Topic:** [[Fluid Mechanics]], [[Thermodynamics]]
**Metodi:** [[Hydrostatic Equilibrium (metodo)|Hydrostatic Equilibrium]], [[Ideal Gas Law (metodo)|Ideal Gas Law]], [[Order-of-Magnitude Estimation (metodo)|Order-of-Magnitude Estimation]], [[Free-Body Diagram (metodo)|Free-Body Diagram]]
**Competenze:** [[Estimation & Approximation (competenza)|Estimation & Approximation]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Bubble (object)|Bubble]], [[Tank-Container (object)|Tank/Container]]



<span class="atom-split" id="q02" data-atom="q02" data-title="APhO 2008 — Teorica — Quesito 2" data-tags="kg/prova,paese/Asia,comp/APhO,topic/electrostatics,argomento/elettromagnetismo,difficolta/5,multidisciplina/multi,object/point-charge,object/atom,topic/modern-quantum-physics"></span>

<div class="qlang-switch" data-default="en"></div>



**Ionic Crystal, Yukawa-type Potential and Pauli Principle**

Atoms of many chemical elements possess very low ionization energy and easily lose the outer electrons. Vice versa, atoms of other elements accept easily the electrons. Taken into one volume, these positive and negative ions can combine into stable ionic structures. Many solids exhibit a crystal structure, in which the atoms are arranged in extremely regular, periodic patterns. In an ideal crystal the same basic structural unit is repeated through the space.

<!--fig:start-->
![[APhO_2008_theory_Q2_p1_f1.png]]
*Fig.1 — The face-centered cubic lattice of the sodium chloride (NaCl). The lattice spacing between the atomar centres is constant and is given by parameter $r_0$.*
<!--fig:end-->

The main contribution to the binding energy of an ionic crystal is given by the electrostatic potential energy of ions.

The electric interaction acting between two point charges $q_1$ and $q_2$ standing in distance R is well defined by Coulomb's potential:
$$ V_C(R) = k\,\frac{q_1 q_2}{R} $$
where $k = 1/4\pi\varepsilon_0 \approx 9 \cdot 10^9$ [N · m² / C²] is the Coulomb constant. A negative force implies an attractive force. The force is directed along the line joining the two charges. For the case of NaCl crystals both types of ions has the unit charge $\pm e$ and one should also take into account many other neighbors acting on the chosen ion. Taking into account all positive and negative ions in a crystal of the infinite sizes results in the **attractive** potential energy $V_{att}(r) = \alpha \cdot V_C(r)$, where $r$ is the distance between nearest neighbors and $\alpha = 1.74756$ is the Madelung constant [*E. Madelung, Phys. Zs, 19 (1918) p542*] and used in determining the energy of a single ion in a crystal.

Along the attractive potential energy there should to be a **repulsive** potential energy due to the Pauli Exclusion Principle and the overlap of electron shells in a crystal lattice. In contrast to the Coulomb-type attractive part, the repulsive potential energy is very short range.

There are two different models to describe the repulsive potential.

**Model #1.** A reasonable approximation to the repulsive potential is an exponential function:
$$ V_{rep}(r) = \lambda \cdot e^{-r/\rho}, \qquad (\lambda, \rho > 0) $$
which describes the repulsion interaction of selected ion with the entire crystal lattice. Here $\lambda$ is coupling strength and $\rho$ stands for the range parameter.

**Model #2.** Another good approximation to the repulsive potential is an inverse power
$$ V_{rep}(r) = b/r^n, \qquad (b > 0) $$
where $b$ is coupling strength and $n$ is integer greater than 1 (the Born exponent). These parameters take into account the repulsion with entire crystals.

Obviously, the physical parameters and model potentials depend on the type of crystal lattice.

Experimental data for the lattice constant $r_0$ and the dissociation energy $E_{\infty}$ (needed to break the lattice into separate ions) are given in Table 1 for some ionic crystals at normal temperature and pressure.

*Table 1 — Properties of Salt Crystals with the NaCl Structure [C. Kittel, "Introduction to Solid State Physics", N.Y., Wiley (1976) p.92] (in one mole there are the Avogadro's number of pairs of ions or atoms).*

| Crystal | $r_0$ [nm] | $E_{\infty}$ [kJ / mole] |
|---------|-----------|--------------------------|
| NaCl    | 0.282     | −764.4                   |
| LiF     | 0.214     | −1014.0                  |
| RbBr    | 0.345     | −638.8                   |

### Questions (total 10 points)

**Q1.** Write down the Coulomb potential $V_{cr}(r)$ for an ion located at the centre of cubic lattice in Fig. 1. Let it interact only with the nearest neighbors (in distance up to and including $r = \sqrt{3}r_0$) of a crystal lattice. Find the Madelung constant $\alpha_c$ corresponding to this approximation. (1.5 points)

**Q2.** By using Model #1 write down the net potential energy per ion $V_1(r)$. Determine its equilibrium equation for $r = r_0$ and write down the net potential energy $V_1(r_0)$ [*in terms of $\alpha, r_0, \rho, \lambda$*]. Use exact Madelung constant $\alpha$. (1.5 points)

**Q3.** By using experimental data estimate the range parameter $\rho$. Use $N_A = 6.022 \cdot 10^{23}$ [1 / mole]. (2.0 points)

**Q4.** By using Model #2 write down the net potential energy $V_2(r)$ per ion. Determine its equilibrium position $r = r_0$ and write down the net potential energy $V_2(r_0)$. Use exact Madelung constant $n$. [*in terms of $\alpha, r_0, n$*] (2.0 points)

**Q5.** By using experimental data (from Table 1) estimate the Born exponent $n$ for NaCl. Estimate the proportions of the Coulomb interaction and the Pauli exclusion (repulsive part) in the entire net potential energy in the equilibrium state? (1.5 points)

**Q6.** The ionization energy (required to extract an electron from an atom) of the Na atom is +**5.14 eV**, the electron affinity (required to receive an electron to an atom) of the Cl atom is −**3.61 eV**. Estimate the total binding energy (holds an atom inside lattice) per atom in the NaCl crystal. The experimental result is $E_{exp} = -3.28$ [eV]. [*in terms of eV*] Use the conversion that: 1 [eV] = $1.602 \cdot 10^{-19}$ [J]. (1.5 points)

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1BxZ3dBOc0RrMOulbsDjt1XnmUzHiAEYh/view)

**Topic:** [[Electrostatics]], [[Modern-Quantum Physics]]
**Metodi:** [[Coulomb's Law (metodo)|Coulomb's Law]], [[Electric Potential Method (metodo)|Electric Potential Method]], [[Energy Conservation Method (metodo)|Energy Conservation Method]], [[Superposition Principle (metodo)|Superposition Principle]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Point Charge (object)|Point Charge]], [[Atom (object)|Atom]]


<div class="qlang-split" data-lang="it"></div>

Cristallo ionico, potenziale di tipo Yukawa e principio di Pauli

Gli atomi di molti elementi chimici possiedono un'energia di ionizzazione molto bassa e perdono facilmente gli elettroni esterni. Viceversa, gli atomi di altri elementi accettano facilmente gli elettroni. Raccolti in un unico volume, questi ioni positivi e negativi possono combinarsi formando strutture ioniche stabili. Molti solidi presentano una struttura cristallina, in cui gli atomi sono disposti secondo schemi periodici estremamente regolari. In un cristallo ideale, la stessa unità strutturale di base si ripete nello spazio.

<!--fig:start-->
![[APhO_2008_theory_Q2_p1_f1.png]]
*Fig.1 — La struttura reticolare cubica a facce centrate del cloruro di sodio (NaCl). La distanza reticolare tra i centri atomici è costante e viene data dal parametro $r_0$.*
<!--fig:end-->

Il contributo principale all'energia di legame di un cristallo ionico è fornito dall'energia potenziale elettrostatica degli ioni.

L'interazione elettrica che agisce tra due cariche puntiformi $q_1$ e $q_2$ poste a distanza R è ben definita dal potenziale di Coulomb: $$ V_C(R) = k\,\frac{q_1 q_2}{R} $$, dove $k = 1/4\pi\varepsilon_0 \approx 9 \cdot 10^9$ [N · m² / C²] è la costante di Coulomb. Una forza negativa implica una forza attrattiva. La forza è diretta lungo la retta che congiunge le due cariche. Nel caso dei cristalli di NaCl, entrambi i tipi di ioni hanno carica unitaria $\pm e$, e si dovrebbero inoltre tenere in conto molti altri vicini che agiscono sull'ione scelto. Tenendo conto di tutti gli ioni positivi e negativi in un cristallo di dimensioni infinite, si ottiene l'energia potenziale **attrattiva** $V_{att}(r) = \alpha \cdot V_C(r)$, dove $r$ è la distanza tra i vicini più prossimi e $\alpha = 1.74756$ è la costante di Madelung [*E. Madelung, Phys. Zs, 19 (1918) p542*], utilizzata per determinare l'energia di un singolo ione in un cristallo.

Lungo l'energia potenziale attrattiva dovrebbe esserci un'energia potenziale **repulsiva** dovuta al principio di esclusione di Pauli e al sovrapporsi degli gusci elettronici in una struttura reticolare cristallina. A differenza della componente attrattiva di tipo coulombiano, l'energia potenziale repulsiva ha una portata molto breve.

Esistono due modelli diversi per descrivere il potenziale repulsivo.

**Modello n. 1.** Una approssimazione ragionevole del potenziale repulsivo è una funzione esponenziale: $$ V_{rep}(r) = \lambda \cdot e^{-r/\rho}, \qquad (\lambda, \rho > 0) $$, che descrive l'interazione repulsiva dell'ione selezionato con l'intera struttura reticolare cristallina. Qui $\lambda$ è l'intensità di accoppiamento e $\rho$ rappresenta il parametro di portata.

**Modello n. 2.** Un'altra buona approssimazione del potenziale repulsivo è una potenza inversa $$ V_{rep}(r) = b/r^n, \qquad (b > 0) $$, dove $b$ è l'intensità di accoppiamento e $n$ è un numero intero maggiore di 1 (l'esponente di Born). Questi parametri tengono conto della repulsione con i cristalli interi.

Ovviamente, i parametri fisici e i potenziali del modello dipendono dal tipo di reticolo cristallino.

I dati sperimentali relativi alla costante reticolare $r_0$ e all'energia di dissociazione $E_{\infty}$ (necessaria per scomporre il reticolo in ioni separati) sono riportati nella Tabella 1 per alcuni cristalli ionici a temperatura e pressione normali.

*Tabella 1 — Proprietà dei cristalli di sale con struttura NaCl [C. Kittel, "Introduction to Solid State Physics", N.Y., Wiley (1976), p. 92] (in un mole vi sono tante coppie di ioni o atomi quanti sono i numeri di Avogadro).*

| Cristallo | $r_0$ [nm] | $E_{\infty}$ [kJ / mole] |
|-----------|-----------|--------------------------|
| NaCl      | 0.282     | −764.4                   |
| LiF       | 0.214     | −1014.0                  |
| RbBr      | 0.345     | −638.8                   |

### Domande (totale 10 punti)

**Q1.** Scrivi il potenziale di Coulomb $V_{cr}(r)$ per uno ione collocato al centro della rete cubica in Fig. 1. Supponi che interagisca solo con i vicini più prossimi (a distanza non superiore a $r = \sqrt{3}r_0$, inclusa) di una rete cristallina. Determina la costante di Madelung $\alpha_c$ corrispondente a questa approssimazione. (1,5 punti)

**Q2.** Utilizzando il Modello n. 1, scrivi l'energia potenziale netta per ione $V_1(r)$. Determina la sua equazione di equilibrio per $r = r_0$ e scrivi l'energia potenziale netta $V_1(r_0)$ [*in funzione di $\alpha, r_0, \rho, \lambda$*]. Usa la costante di Madelung esatta $\alpha$. (1,5 punti)

**Q3.** Utilizzando i dati sperimentali, stimare il parametro di range $\rho$. Utilizzare $N_A = 6.022 \cdot 10^{23}$ [1 / mole]. (2,0 punti)

**Q4.** Utilizzando il Modello n. 2, scrivete l'energia potenziale netta $V_2(r)$ per ione. Determinatene la posizione di equilibrio $r = r_0$ e scrivete l'energia potenziale netta $V_2(r_0)$. Utilizzate la costante di Madelung esatta $n$. [*in termini di $\alpha, r_0, n$*] (2,0 punti)

**Q5.** Utilizzando i dati sperimentali (tratti dalla Tabella 1), stimare l'esponente di Born $n$ per il NaCl. Stimare le proporzioni dell'interazione coulombiana e di quella di esclusione di Pauli (parte repulsiva) nell'intera energia potenziale netta nello stato di equilibrio? (1,5 punti)

**Q6.** L'energia di ionizzazione (necessaria per estrarre un elettrone da un atomo) dell'atomo di Na è di +**5.14 eV**, l'affinità elettronica (necessaria per far accogliere un elettrone da un atomo) dell'atomo di Cl è di −**3.61 eV**. Stimare l'energia di legame totale (che trattiene un atomo all'interno del reticolo) per atomo nel cristallo di NaCl. Il risultato sperimentale è $E_{exp} = -3.28$ [eV]. [*in termini di eV*] Utilizzare la conversione secondo cui: 1 [eV] = $1.602 \cdot 10^{-19}$ [J]. (1.5 punti)

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1BxZ3dBOc0RrMOulbsDjt1XnmUzHiAEYh/view)

**Topic:** [[Electrostatics]], [[Modern-Quantum Physics]]
**Metodi:** [[Coulomb's Law (metodo)|Coulomb's Law]], [[Electric Potential Method (metodo)|Electric Potential Method]], [[Energy Conservation Method (metodo)|Energy Conservation Method]], [[Superposition Principle (metodo)|Superposition Principle]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Point Charge (object)|Point Charge]], [[Atom (object)|Atom]]



<span class="atom-split" id="q03" data-atom="q03" data-title="APhO 2008 — Teorica — Quesito 3" data-tags="kg/prova,paese/Asia,comp/APhO,topic/special-relativity,argomento/fisica-moderna,difficolta/5,multidisciplina/multi,object/point-charge,topic/geometric-optics"></span>

<div class="qlang-switch" data-default="en"></div>



**How does a superluminal object look like?**

Can a body move faster than the speed of light? The answer is "No" if the object is moving in the vacuum. But the answer can be "Yes", if we deal with the phase speed of light in an optically dense medium with refractive index of $n$ ($n = c/u$, where $u$ is the speed of light in the medium, and $c$ is the speed of light in the vacuum).

We say a body is superluminal, if $u < v < c$, where $v$ is the velocity of the body. One of the well known examples of the superluminal body is a charged particle generating Cherenkov radiation.

Throughout the problem we will deal with a superluminal body of constant velocity $v$ in an optical medium without dispersion. $u$ is the velocity of light in the medium.

For the simplicity, we introduce a notation $\gamma = \dfrac{1}{\sqrt{1 - (v/c)^2}}$ and an angle $\theta$ given by $\cos\theta = u/v$ and $\tan\theta = \sqrt{\dfrac{v^2}{u^2} - 1}$.

### 1. Radiating superluminal particle

As shown in Fig.1, a radiating particle is moving along the $x$-axis with a constant velocity $v$ ($v > u$).

An observer $M$ is located at the distance $d$ from $x$-axis.

We choose the point nearest to the observer as the point $O$, the origin on the $x$-axis. The time when the particle actually passes over the point $x = 0$ is taken to be $t = 0$.

<!--fig:start-->
![[APhO_2008_theory_Q3_p1_f1.png]]
*Figure 1*
<!--fig:end-->

**(1)** Suppose the light radiated at the given time $t'$ is observed at time $t$. Express $t$ in terms of $d, t', u$ and $v$. (1.0 point)

**(2)** At time $t = t_0$, the observer first sees the particle at position $x'_0$. Find the apparent position $x'_0$ and the observed time $t_0$ for this first appearance in terms of $d, v$ and $\theta$. (2.0 points)

**(3)** Find the apparent position(s) $x'$ of the particle for any given time $t$. Write your answer in terms of $v, \theta, t$ and $t_0$. (2.0 points)

**(4)** Find the apparent velocity(s) $v'(t)$ of the particle for any given time $t$. Write your answer in terms of $v, \theta, t$, and $t_0$. (1.0 point)

**(5)** Find the apparent velocity(s) $v'$ of the first appearance of the particle. (0.2 points)

**(6)** Find the apparent velocity(s) $v'$ of the particle at infinite distances from the origin, $O$. Write your answer in terms of $v$ and $u$. (0.2 points)

**(7)** Sketch the graph of the apparent velocity $v'$ versus time $t$, indicating clearly asymptotic values of the apparent velocity. (1.0 point)

**(8)** Can an apparent velocity exceed the light speed in the vacuum, i.e. $v' > c$? (0.2 points)

### 2. Radiating linear object

Consider a linear object, radiating light and moving along the $x$-axis. The length of the linear object is $L$ in the rest frame of the object.

#### A. Parallel movement

In this section, we assume that the radiating linear object moves longitudinally along $x$-axis as shown in Fig.2.

<!--fig:start-->
![[APhO_2008_theory_Q3_p2_f2.png]]
*Figure 2*
<!--fig:end-->

**(9)** Determine the time interval of complete appearance of the whole linear object from the first appearance of its front point. Write your answer in terms of $L, \gamma$ and $v$. (0.3 points)

**(10)** Determine the apparent length(s) of the object at the moment of its complete appearance. Write your answer in terms of $d, L, \theta$ and $\gamma$. (0.4 points)

#### B. Perpendicular movement

In this section, we assume that the radiating linear object moves perpendicularly along $x$-axis as shown in Fig.3. Let the observer be located at the origin of $x$-axis ($d = 0$). The object is symmetrical with respect to $x$-axis.

<!--fig:start-->
![[APhO_2008_theory_Q3_p3_f3.png]]
*Figure 3*
<!--fig:end-->

**(11)** Show that for a given time $t$, the apparent form of this object is an ellipse or part(s) of an ellipse. (0.7 points)

Find the following quantities and express them in terms of $v, \theta$, and $t$.

**(12)** Find the position $x_c$ of the centre of symmetry of the ellipse for a given time $t$ in terms of $v, \theta$ and $t$. (0.5 points)

**(13)** Determine the lengths of the semi-major and semi-minor axes of the ellipse for a given time $t$ in terms of $v, \theta$ and $t$. (0.5 points)

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1C5ZfU7uEbq9oSWj2tSev-t7iZK8-b29W/view)

**Topic:** [[Special Relativity]], [[Geometric Optics]]
**Metodi:** [[Lorentz Transformation (metodo)|Lorentz Transformation]], [[Kinematic Equations (metodo)|Kinematic Equations]], [[Vector Decomposition (metodo)|Vector Decomposition]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]]
**Objects:** [[Point Charge (object)|Point Charge]]


<div class="qlang-split" data-lang="it"></div>

**Come appare un oggetto superluminale?**

Un corpo può muoversi più velocemente della velocità della luce? La risposta è "No" se l'oggetto si muove nel vuoto. Ma la risposta può essere "Sì" se si considera la velocità di fase della luce in un mezzo otticamente denso con indice di rifrazione pari a $n$ ($n = c/u$, dove $u$ è la velocità della luce nel mezzo e $c$ è la velocità della luce nel vuoto).

Diciamo che un corpo è superluminale se $u < v < c$, dove $v$ è la velocità del corpo. Uno degli esempi ben noti di corpo superluminale è una particella carica che genera radiazione Cherenkov.

Nel corso del problema, tratteremo un corpo superluminale a velocità costante $v$ in un mezzo ottico privo di dispersione. $u$ è la velocità della luce nel mezzo.

Per semplicità, introduciamo una notazione $\gamma = \dfrac{1}{\sqrt{1 - (v/c)^2}}$ e un angolo $\theta$ dato da $\cos\theta = u/v$ e $\tan\theta = \sqrt{\dfrac{v^2}{u^2} - 1}$.

### 1. Particella superluminale radiante

Come mostrato nella Fig.1, una particella radiante si muove lungo l'asse $x$ con una velocità costante $v$ ($v > u$).

Un osservatore $M$ si trova alla distanza $d$ dall'asse $x$.

Scegliamo il punto più vicino all'osservatore come punto $O$, l'origine sull'asse $x$. Il tempo in cui la particella passa effettivamente sopra il punto $x = 0$ è considerato $t = 0$.

<!--fig:start-->
![[APhO_2008_theory_Q3_p1_f1.png]]
*Figura 1*
<!--fig:end-->

**(1)** Supponiamo che la luce irradiata all'istante dato $t'$ venga osservata all'istante $t$. Esprimi $t$ in funzione di $d, t', u$ e $v$. (1,0 punto)

**(2)** Al tempo $t = t_0$, l'osservatore vede per la prima volta la particella nella posizione $x'_0$. Determinare la posizione apparente $x'_0$ e il tempo osservato $t_0$ per questa prima apparizione in termini di $d, v$ e $\theta$. (2,0 punti)

**(3)** Determina la posizione apparente $x'$ della particella per un qualsiasi istante dato $t$. Esprimi la risposta in termini di $v, \theta, t$ e $t_0$. (2,0 punti)

**(4)** Determina la (le) velocità apparente(i) $v'(t)$ della particella per un qualsiasi istante dato $t$. Esprimi la risposta in termini di $v, \theta, t$ e $t_0$. (1,0 punto)

**(5)** Determina la/e velocità apparente/i $v'$ della prima comparsa della particella. (0,2 punti)

**(6)** Determina la (le) velocità apparente(i) $v'$ della particella a distanze infinite dall'origine, $O$. Esprimi la risposta in termini di $v$ e $u$. (0,2 punti)

**(7)** Disegna lo schema del grafico della velocità apparente $v'$ in funzione del tempo $t$, indicando chiaramente i valori asintotici della velocità apparente. (1,0 punto)

**(8)** Una velocità apparente può superare la velocità della luce nel vuoto, cioè $v' > c$? (0,2 punti)

### 2. Oggetto lineare irradiante

Si consideri un oggetto lineare che irradia luce e si muove lungo l'asse $x$. La lunghezza dell'oggetto lineare è di $L$ nel sistema di riferimento a riposo dell'oggetto.

#### A. Movimento parallelo

In questa sezione, si assume che l'oggetto lineare irradiante si muova longitudinalmente lungo l'asse $x$, come mostrato nella Fig. 2.

<!--fig:start-->
![[APhO_2008_theory_Q3_p2_f2.png]]
*Figura 2*
<!--fig:end-->

**(9)** Determina l'intervallo di tempo compreso tra la prima comparsa del punto frontale dell'oggetto lineare e la comparsa completa dell'intero oggetto lineare. Esprimi la risposta in termini di $L, \gamma$ e $v$. (0,3 punti)

**(10)** Determina la lunghezza o le lunghezze apparenti dell'oggetto nel momento della sua comparsa completa. Esprimi la risposta in termini di $d, L, \theta$ e $\gamma$. (0,4 punti)

#### B. Movimento perpendicolare

In questa sezione, si assume che l'oggetto lineare irradiante si muova perpendicolarmente lungo l'asse $x$, come mostrato nella Fig.3. Si supponga che l'osservatore si trovi all'origine dell'asse $x$ ($d = 0$). L'oggetto è simmetrico rispetto all'asse $x$.

<!--fig:start-->
![[APhO_2008_theory_Q3_p3_f3.png]]
*Figura 3*
<!--fig:end-->

**(11)** Dimostrare che, per un tempo dato $t$, la forma apparente di questo oggetto è un'ellisse o parti di un'ellisse. (0,7 punti)

Trova le seguenti grandezze ed esprimile in termini di $v, \theta$ e $t$.

**(12)** Determina la posizione $x_c$ del centro di simmetria dell'ellisse per un tempo dato $t$ in funzione di $v, \theta$ e $t$. (0,5 punti)

**(13)** Determinare le lunghezze dei semiassi maggiore e minore dell'ellisse per un tempo dato $t$ in termini di $v, \theta$ e $t$. (0,5 punti)

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1C5ZfU7uEbq9oSWj2tSev-t7iZK8-b29W/view)

**Topic:** [[Special Relativity]], [[Geometric Optics]]
**Metodi:** [[Lorentz Transformation (metodo)|Lorentz Transformation]], [[Kinematic Equations (metodo)|Kinematic Equations]], [[Vector Decomposition (metodo)|Vector Decomposition]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]]
**Objects:** [[Point Charge (object)|Point Charge]]
