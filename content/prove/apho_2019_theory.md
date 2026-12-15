---
title: APhO 2019 — Teorica
tipo: prova
tags:
  - kg/prova
  - paese/asia
  - comp/APhO
description: >-
  APhO 2019 — Teorica: 3 quesiti (Asia, Internazionale). Argomenti principali:
  Electromagnetism, Astrophysics, Circuits.
---
<div class="atom-reader" data-prova="apho_2019_theory"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="APhO 2019 — Teorica — Quesito 1" data-tags="kg/prova,paese/Asia,comp/APhO,topic/circuits,argomento/elettromagnetismo,difficolta/5,multidisciplina/multi,object/wire,object/capacitor,object/inductor,object/resistor,topic/electromagnetism,topic/modern-quantum-physics"></span>

<div class="qlang-switch" data-default="en"></div>



**RF reflectometry for spin readout for silicon quantum computing**

### Introduction

Developing the idea of quantum computing into a practical technology is one of the largest outstanding challenges in science and technology. A promising path is to manipulate individual electrons in silicon transistors by time-dependent electromagnetic fields.

In this question, we investigate the use of radio frequency (RF) reflectometry and single-electron transistors to read out the state of quantum bits in silicon-based quantum computer prototypes.

Part A and Part B discuss radio wave transmission through cables and transmission lines, part C is devoted to conditions for wave reflection, part D introduces the single-electron transistor, and parts E and F introduce and ask you to optimise the method of reflectometry.

### Part A: Lumped element model of a co-axial transmission line (2.0 points)

When modelling DC or low frequency signals, one often assumes that a voltage pulse travels instantaneously throughout the circuit. This assumption is valid when the wavelength of such signals is much longer than the size of the circuit, however when working with radio frequency signals, the dynamics are more complex, and we need to account for the intrinsic capacitance and inductance of our cables in our model. We model a co-axial transmission line which acts as a waveguide as described below, ignoring the small resistance of the copper and the small conductance through the dielectric. Throughout the problem, we consider the large-wavelength limit of electromagnetic waves in the co-axial cable such that electric and magnetic fields are perpendicular to the axis of the cable everywhere (the so-called transverse electromagnetic mode).

<!--fig:start-->
![[APhO_2019_theory_Q1_p1_f1.png]]
*Diagram of a coaxial cable showing C — the centre core, I — the dielectric insulator, S — the metallic shield and J — the plastic jacket.*
<!--fig:end-->

Consider a co-axial cable consisting of a copper inner core of negligible resistance, negligible magnetic permeability and radius $a$, covered by an outer co-axial copper shield with inner radius $b$. A dielectric of dimensionless relative permittivity $\varepsilon_r$ and dimensionless relative permeability $\mu_r$ separates the layers. When electromagnetic signals propagate through the co-axial cable, they are confined between the inner core and outer shielding.

**A.1** At what speed do electromagnetic waves propagate in the co-axial cable? *(0.2pt)*

**A.2** If there is a charge $\Delta q$ on a length $\Delta x$ of the inner core of the co-axial cable, and the outer shield is grounded, find the electric field in the region between the inner core and the shield. *(0.2pt)*

**A.3** Find the capacitance per unit length, $C_x$, of the co-axial cable. You may wish to consider a length $\Delta x$ of the cable. *(0.3pt)*

**A.4** Find the inductance per unit length, $L_x$, of the cable. *(0.3pt)*

A lumped element model of the cable is constructed by considering the inductance and capacitance of short sections of the cable. The inductance is assumed to be a property of the inner core, and the capacitance links the core with the shielding. A diagram of the lumped element model is shown below.

<!--fig:start-->
![[APhO_2019_theory_Q1_p2_f1.png]]
*Circuit diagram of lumped element model of coaxial cable.*
<!--fig:end-->

**A.5**
i. Show that the impedance $Z_0$ of a semi-infinite length of cable is $Z_0 = \sqrt{L_x/C_x}$.
ii. Find $b/a$ if the cable has impedance $Z_0 = 50\ \Omega$ and is made using a dielectric material with $\varepsilon_r = 4.0$ and $\mu_r = 1.0$.
*(1.0pt)*

### Part B: Hypothetical transmission line with return along a grounded plane (1.0 points)

An alternative hypothetical transmission line is shown in the diagram below. The input signal is sent through a very thin conductor of radius $a$, which is a distance $d \gg a$ from a highly conductive grounded plane. The material surrounding the conductor has dimensionless relative permittivity $\varepsilon_r$ and dimensionless relative permeability $\mu_r$. The return current flows along the grounded plane.

<!--fig:start-->
![[APhO_2019_theory_Q1_p2_f2.png]]
*Diagram of a hypothetical transmission line showing C — the conductor of radius $a$, at a distance $d \gg a$ from P — the grounded conducting plane. The conductor is embedded in a material with dimensionless relative permittivity $\varepsilon_r$ and dimensionless relative permeability $\mu_r$.*
<!--fig:end-->

**B.1** Find an expression for the characteristic impedance of this hypothetical transmission line. *(1.0pt)*

### Part C: Basics of RF reflectometry (1.2 points)

An electromagnetic wave can propagate in a transmission line in two opposite directions. For each direction of propagation, the characteristic impedance $Z_0$ can be used to relate the voltage $V_0$ and current $I_0$ amplitudes as in the Ohm's law, $Z_0 = V_0/I_0$.

Consider an interface between two transmission lines, with characteristic impedances $Z_0$ and $Z_1$. A schematic diagram of the circuit is shown below.

<!--fig:start-->
![[APhO_2019_theory_Q1_p3_f1.png]]
*Circuit diagram of a transmission line of impedance $Z_0$ connected to a transmission line of impedance $Z_1$. The physical size of the interface is much smaller than the wavelength.*
<!--fig:end-->

When a signal $V_i$ sent into the transmission line with impedance $Z_0$ reaches the interface it is partially transmitted into the second transmission line, resulting in a signal $V_t$ in that line which propagates forward. Some of the signal may also be reflected, resulting in a backward propagating signal in the initial transmission line $V_r$.

**C.1** Find the reflectance of the interface $\Gamma = V_r/V_i$. *(1.0pt)*

**C.2** State the condition(s) for the signal $V_i$ to have gained a $\pi$ phase change on reflection. *(0.2pt)*

### Part D: The single electron transistor (3.3 points)

A single electron transistor (SET) consists of a quantum dot, which is a small isolated conductor where electrons can be localised, and of several electrodes in its vicinity. The gate electrode couples capacitatively to the quantum dot, while the two other electrodes — the source and the drain — are connected via tunnel junctions, through which electrons can tunnel due to quantum mechanics. A simplified circuit diagram for an SET is shown in the figure.

<!--fig:start-->
![[APhO_2019_theory_Q1_p3_f2.png]]
*Circuit diagram representation of an SET. QD is the quantum dot, S is the source, D is the drain and G is the gate.*
<!--fig:end-->

The capacitance of the gate is $C_g$ and the capacitance of the tunnel junctions is $C_t \ll C_g$. Consider $C_g$ to be the total capacitance of the quantum dot. In this part of the problem, the source and the drain are held at zero potential, and the voltage on the gate electrode is fixed at $V_g$.

**D.1** Consider a state of the SET in which the quantum dot contains $n$ electrons.
i. Find the electrical potential $\varphi_n$ on the QD.
ii. Find the amount of energy $\Delta E_n$ that is necessary to bring an additional electron from the source or the drain onto the QD.
*(1.5pt)*

If $\Delta E_n < 0$ then electrons will spontaneously tunnel into the quantum dot until such a number $\mathcal{N} > n$ is reached that $\Delta E_{\mathcal{N}} \geq 0$. The equilibrium number of electrons $\mathcal{N}$ and the corresponding addition energy $\Delta E_{\mathcal{N}}$ can be controlled by choosing the appropriate voltage $V_g$.

**D.2** Find an expression for the maximal possible value $E_c = \max \Delta E_{\mathcal{N}}(V_g)$ of the equilibrium addition energy that can be achieved by tuning the gate voltage of the SET. *(0.5pt)*

If $\Delta E_{\mathcal{N}} = 0$ then tunnelling of electrons does not require extra energy and SET is in a highly conductive ON state. If $\Delta E_{\mathcal{N}} > 0$, then the conductance of the SET is reduced (high-resistance OFF).

For the number of electrons on the quantum dot to remain well-defined, certain conditions need to be satisfied. Firstly, if electrons in the source or drain have thermal energies sufficient to move spontaneously onto the quantum dot, the contrast between the ON and OFF states will disappear.

**D.3** Find a condition on the temperature of the electrons so that electrons cannot move onto the quantum dot by thermal excitation. *(0.5pt)*

Secondly, tunnelling of electrons onto or off the dot limits the lifetime of their energy states. This tunnelling can be modelled using an effective resistance of the tunnel junction with the characteristic tunnelling time equal to the characteristic time for charging or discharging the quantum dot through the junction.

**D.4**
i. Estimate the tunnelling time for a quantum dot in terms of capacitance $C_t$ and effective resistance $R_t$ of the tunnel junction.
ii. Find a condition on the effective resistance $R_t$ so that the electrons in the quantum dot retain sufficiently well-defined energy for the ON and OFF states to remain distinct.
*(0.8pt)*

### Part E: RF reflectometry to read out SET state (1.0 points)

The state of the SET is sensitive to electrical potentials created by nearby elements of the quantum circuit (such as quantum bits), and distinguishing between ON and OFF states provides a way to read out the information produced by the quantum computer. The SET in the ON state can be modelled by a resistance $R_{\text{ON}} = 100\ \text{k}\Omega$ while in the OFF state we can assume the SET to be a complete insulator (neglecting any capacitative connection between the source and the drain via the SET). While it is possible to determine the state of the SET by measuring the response to an input signal through the source, it is faster to do so using RF reflectometry to measure both the amplitude and phase of the reflected signal, i.e. determined the reflectance $\Gamma$.

The change in reflectance due to switching of an SET between ON and OFF states is

$$
\Delta\Gamma = |\Gamma_{\text{ON}} - \Gamma_{\text{OFF}}|, \tag{1}
$$

where $\Gamma_{\text{ON}}$ and $\Gamma_{\text{OFF}}$ are the reflectances in two different states.

<!--fig:start-->
![[APhO_2019_theory_Q1_p5_f1.png]]
*Circuit diagram of transmission cable of impedance $Z_0$ connected to an SET.*
<!--fig:end-->

**E.1** Find the change in reflectance $\Delta\Gamma$ between the conductive and insulating states for a typical SET connected to a co-axial cable with impedance of $50\ \Omega$. *(0.2pt)*

In order to increase the change in reflectance, and hence the sensitivity of the RF reflectometry, the circuit is modified by inclusion of an inductor. The intrinsic capacitance due to the device geometry $C_0 \approx 0.4\ \text{pF}$ is also taken into account. The RF reflectometry is conducted using a signal of angular frequency $\omega_{\text{rf}}$.

<!--fig:start-->
![[APhO_2019_theory_Q1_p5_f2.png]]
*Modified SET circuit.*
<!--fig:end-->

**E.2** Estimate the value of the inductance $L_0$ that can result in the change in reflection on the order of one. Calculate your estimate for $L_0$ numerically for $\omega_{\text{rf}}/(2\pi) = 100\ \text{MHz}$ and compute the corresponding $\Delta\Gamma$. *(0.8pt)*

### Part F: Charge sensing with a single lead quantum dot (1.5 points)

For a scalable quantum computing architecture, the number of wires reaching each individual quantum bit need to be minimized. A promising alternative to an SET for charge sensing in silicon quantum computing is a Single Lead Quantum Dot (SLQD). In many ways it is similar to an SET, but does not have the source and drain leads. The gate is the only electrode, through which the electron energy states of the quantum dot are controlled and also through which RF reflectometry is conducted.

Like an SET, a SLQD has an OFF in which the SLQD behaves as a total insulator. In contrast to an SET, the ON state of the SLQD is capacitive, with capacitance $C_q$. In order to maximize the difference in reflectance $\Delta\Gamma$ of the SLQD, the following circuit is constructed. The parasitic capacitance $C_0 \approx 0.4\ \text{pF}$ is fixed by circuit geometry, but the value of $L_0$ and the operating frequency can be changed to optimize the performance. The characteristic impedance of the transmission line is $Z_0 = 50\ \Omega$.

<!--fig:start-->
![[APhO_2019_theory_Q1_p6_f1.png]]
*Circuit diagram of the SLQD readout circuit connected to the transmission line.*
<!--fig:end-->

**F.1** Suggest $\omega_{\text{rf}}$ and $Z_C = \sqrt{L_0/C_0}$ that allow $\Delta\Gamma \sim 1$ for given $C_0$ and $C_q$. *(1.0pt)*

Optimal values of $L_0$ are relatively large and not always technically feasible. Hence, other types of circuit elements may be needed to improve sensitivity of the reflectometry readout circuit.

**F.2** Assume that $L_0$ (and hence $Z_C$) is fixed. Draw a circuit diagram showing where to place an additional element in the SLQD readout circuit and specify the parameter(s) of this element such that $\Delta\Gamma \sim 1$ can still be achieved without requiring a large inductance. *(0.5pt)*

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1_A2haqCjQ-hbp6TN03DYXVpCgyoT2ZKA/view)

**Topic:** [[Circuits]], [[Electromagnetism]], [[Modern-Quantum Physics]]
**Metodi:** [[Equivalent Circuit Reduction (metodo)|Equivalent Circuit Reduction]], [[Gauss's Law (metodo)|Gauss's Law]], [[Ampère's Law (metodo)|Ampère's Law]], [[Electric Potential Method (metodo)|Electric Potential Method]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Wire (object)|Wire]], [[Capacitor (object)|Capacitor]], [[Inductor (object)|Inductor]], [[Resistor (object)|Resistor]]


<div class="qlang-split" data-lang="it"></div>

**Riflettometria RF per la lettura dello spin nella computazione quantistica al silicio**

### Introduzione

Sviluppare l'idea del calcolo quantistico fino a trasformarla in una tecnologia pratica rappresenta una delle maggiori sfide ancora aperte in ambito scientifico e tecnologico. Un percorso promettente consiste nel manipolare singoli elettroni all'interno di transistor al silicio mediante campi elettromagnetici dipendenti dal tempo.

In questa domanda, esaminiamo l'uso della riflettometria a radiofrequenza (RF) e dei transistor a singolo elettrone per leggere lo stato dei qubit nei prototipi di computer quantistici a base di silicio.

La Parte A e la Parte B trattano la trasmissione delle onde radio attraverso cavi e linee di trasmissione; la Parte C è dedicata alle condizioni per la riflessione delle onde; la Parte D introduce il transistor a singolo elettrone; le Parti E e F introducono il metodo di riflettometria e ti chiedono di ottimizzarlo.

### Parte A: Modello a elementi concentrati di una linea di trasmissione coassiale (2,0 punti)

Quando si modellano segnali in corrente continua o a bassa frequenza, spesso si assume che un impulso di tensione si propaghi istantaneamente in tutto il circuito. Questa ipotesi è valida quando la lunghezza d'onda di tali segnali è molto maggiore delle dimensioni del circuito; tuttavia, quando si lavora con segnali a radiofrequenza, la dinamica è più complessa e nel nostro modello dobbiamo tenere conto della capacità e dell'induttanza intrinseche dei nostri cavi. Modelliamo una linea di trasmissione coassiale che funge da guida d'onda come descritto di seguito, trascurando la piccola resistenza del rame e la piccola conduttanza attraverso il dielettrico. Nel corso dell'intero problema, consideriamo il limite a lunghezza d'onda grande per le onde elettromagnetiche nel cavo coassiale, in modo che i campi elettrico e magnetico siano ovunque perpendicolari all'asse del cavo (il cosiddetto modo elettromagnetico trasverso).

<!--fig:start-->
![[APhO_2019_theory_Q1_p1_f1.png]]
*Diagramma di un cavo coassiale che mostra C — il conduttore centrale, I — l'isolante dielettrico, S — la schermatura metallica e J — la guaina in plastica.*
<!--fig:end-->

Si consideri un cavo coassiale costituito da un nucleo interno di rame con resistenza trascurabile, permeabilità magnetica trascurabile e raggio $a$, ricoperto da una schermatura esterna coassiale di rame con raggio interno $b$. Un dielettrico avente permittività relativa adimensionale $\varepsilon_r$ e permeabilità relativa adimensionale $\mu_r$ separa gli strati. Quando i segnali elettromagnetici si propagano attraverso il cavo coassiale, essi rimangono confinati tra il nucleo interno e la schermatura esterna.

**A.1** A quale velocità si propagano le onde elettromagnetiche nel cavo coassiale? *(0.2 pt)*

**A.2** Se su una lunghezza $\Delta x$ del nucleo interno del cavo coassiale è presente una carica $\Delta q$ e la schermatura esterna è messa a terra, determinare il campo elettrico nella regione compresa tra il nucleo interno e la schermatura. *(0.2pt)*

**A.3** Determina la capacità per unità di lunghezza, $C_x$, del cavo coassiale. Potresti voler considerare una lunghezza $\Delta x$ del cavo. *(0.3pt)*

**A.4** Determinare l'induttanza per unità di lunghezza, $L_x$, del cavo. *(0.3pt)*

Si costruisce un modello a elementi concentrati del cavo considerando l'induttanza e la capacità di brevi tratti del cavo. Si assume che l'induttanza sia una proprietà del nucleo interno, mentre la capacità collega il nucleo allo schermo. Qui sotto è riportato uno schema del modello a elementi concentrati.

<!--fig:start-->
![[APhO_2019_theory_Q1_p2_f1.png]]
*Schema elettrico del modello a elementi concentrati del cavo coassiale.*
<!--fig:end-->

**A.5**
i. Dimostrare che l'impedenza $Z_0$ di un tratto di cavo di lunghezza seminfinita è $Z_0 = \sqrt{L_x/C_x}$. ii. Determinare $b/a$ se il cavo ha impedenza $Z_0 = 50\ \Omega$ ed è realizzato utilizzando un materiale dielettrico con $\varepsilon_r = 4.0$ e $\mu_r = 1.0$. *(1.0pt)*

### Parte B: Linea di trasmissione ipotetica con ritorno lungo un piano di riferimento messo a terra (1,0 punti)

Nel diagramma sottostante è mostrata un'alternativa ipotetica di linea di trasmissione. Il segnale di ingresso viene inviato attraverso un conduttore molto sottile di raggio $a$, il quale si trova a una distanza $d \gg a$ da un piano di massa altamente conduttivo. Il materiale che circonda il conduttore ha una permittività relativa adimensionale pari a $\varepsilon_r$ e una permeabilità relativa adimensionale pari a $\mu_r$. La corrente di ritorno fluisce lungo il piano di massa.

<!--fig:start-->
![[APhO_2019_theory_Q1_p2_f2.png]]
*Diagramma di una linea di trasmissione ipotetica che mostra C — il conduttore di raggio $a$, a una distanza $d \gg a$ da P — il piano conduttore a terra. Il conduttore è immerso in un materiale con permittività relativa adimensionale $\varepsilon_r$ e permeabilità relativa adimensionale $\mu_r$.*
<!--fig:end-->

**B.1** Trova un'espressione per l'impedenza caratteristica di questa ipotetica linea di trasmissione. *(1,0 pt)*

### Parte C: Fondamenti di riflettometria RF (1,2 punti)

Un'onda elettromagnetica può propagarsi in una linea di trasmissione in due direzioni opposte. Per ciascuna direzione di propagazione, l'impedenza caratteristica $Z_0$ può essere utilizzata per mettere in relazione le ampiezze della tensione $V_0$ e della corrente $I_0$ come nella legge di Ohm, $Z_0 = V_0/I_0$.

Si consideri un'interfaccia tra due linee di trasmissione, con impedenze caratteristiche $Z_0$ e $Z_1$. Di seguito è riportato uno schema del circuito.

<!--fig:start-->
![[APhO_2019_theory_Q1_p3_f1.png]]
*Schema del circuito di una linea di trasmissione con impedenza $Z_0$ collegata a una linea di trasmissione con impedenza $Z_1$. Le dimensioni fisiche dell'interfaccia sono molto inferiori alla lunghezza d'onda.*
<!--fig:end-->

Quando un segnale $V_i$ inviato nella linea di trasmissione avente impedenza $Z_0$ raggiunge l'interfaccia, viene parzialmente trasmesso nella seconda linea di trasmissione, generando in tale linea un segnale $V_t$ che si propaga in avanti. Una parte del segnale può anche essere riflessa, producendo un segnale che si propaga all'indietro nella linea di trasmissione iniziale $V_r$.

**C.1** Determina la riflettanza dell'interfaccia $\Gamma = V_r/V_i$. *(1.0pt)*

**C.2** Indicare la/e condizione/i affinché il segnale $V_i$ abbia subito una variazione di fase di $\pi$ alla riflessione. *(0.2pt)*

### Parte D: Il transistor a singolo elettrone (3,3 punti)

Un transistore a singolo elettrone (SET) è costituito da un punto quantico, che è un piccolo conduttore isolato in cui gli elettroni possono localizzarsi, e da diversi elettrodi situati nelle sue vicinanze. L'elettrodo di gate è accoppiato in modo capacitivo al punto quantico, mentre gli altri due elettrodi — il source e il drain — sono collegati tramite giunzioni tunnelling, attraverso le quali gli elettroni possono effettuare il tunnelling per effetto della meccanica quantistica. Nella figura è mostrato uno schema circuitale semplificato di un SET.

<!--fig:start-->
![[APhO_2019_theory_Q1_p3_f2.png]]
*Rappresentazione in schema a circuiti di un SET. QD è il punto quantico, S è la sorgente, D è il drenaggio e G è la porta.*
<!--fig:end-->

La capacità della porta è $C_g$ e la capacità delle giunzioni tunnel è $C_t \ll C_g$. Si consideri $C_g$ come la capacità totale del punto quantico. In questa parte del problema, la sorgente e il drenaggio sono mantenuti a potenziale zero, e la tensione sull'elettrodo di porta è fissata a $V_g$.

**D.1** Si consideri uno stato del SET in cui il punto quantico contiene $n$ elettroni.
i. Determina il potenziale elettrico $\varphi_n$ sul QD. ii. Determina la quantità di energia $\Delta E_n$ necessaria per portare un elettrone aggiuntivo dalla sorgente o dal drenaggio sul QD. *(1.5pt)*

Se $\Delta E_n < 0$, allora gli elettroni tunnelleranno spontaneamente all'interno del punto quantico finché non sarà raggiunto un numero $\mathcal{N} > n$ tale che $\Delta E_{\mathcal{N}} \geq 0$. Il numero di equilibrio degli elettroni $\mathcal{N}$ e l'energia di aggiunta corrispondente $\Delta E_{\mathcal{N}}$ possono essere controllati scegliendo la tensione appropriata $V_g$.

**D.2** Trova un'espressione per il valore massimo possibile $E_c = \max \Delta E_{\mathcal{N}}(V_g)$ dell'energia di aggiunta all'equilibrio che si può ottenere regolando la tensione di gate del SET. *(0.5 pt)*

Se $\Delta E_{\mathcal{N}} = 0$, allora il tunnelling degli elettroni non richiede energia aggiuntiva e il SET si trova in uno stato ON ad alta conduttività. Se $\Delta E_{\mathcal{N}} > 0$, allora la conduttanza del SET è ridotta (OFF ad alta resistenza).

Affinché il numero di elettroni sul punto quantico rimanga ben definito, è necessario che siano soddisfatte alcune condizioni. Innanzitutto, se gli elettroni nella sorgente o nel drenaggio possiedono energie termiche sufficienti per spostarsi spontaneamente sul punto quantico, il contrasto tra gli stati ON e OFF scomparirà.

**D.3** Trovare una condizione sulla temperatura degli elettroni tale che gli elettroni non possano passare sul punto quantico per eccitazione termica. *(0.5 pt)*

In secondo luogo, il tunneling degli elettroni verso il punto quantico o fuori da esso limita la vita media dei loro stati energetici. Questo tunneling può essere modellato utilizzando una resistenza efficace della giunzione tunnel, con un tempo di tunneling caratteristico pari al tempo caratteristico di carica o scarica del punto quantico attraverso la giunzione.

**D.4**
i. Stimare il tempo di tunnelling per un punto quantico in funzione della capacità $C_t$ e della resistenza efficace $R_t$ della giunzione a tunnelling. ii. Trovare una condizione sulla resistenza efficace $R_t$ affinché gli elettroni nel punto quantico mantengano un'energia sufficientemente ben definita, così che gli stati ON e OFF rimangano distinti. *(0.8pt)*

### Parte E: riflettometria RF per leggere lo stato SET (1,0 punti)

Lo stato del SET è sensibile ai potenziali elettrici generati dagli elementi vicini del circuito quantistico (come i qubit), e la distinzione tra gli stati ON e OFF offre un modo per leggere le informazioni prodotte dal computer quantistico. Il SET nello stato ON può essere modellato come una resistenza $R_{\text{ON}} = 100\ \text{k}\Omega$, mentre nello stato OFF possiamo supporre che il SET sia un isolante perfetto (trascurando qualsiasi collegamento capacitivo tra sorgente e drenaggio tramite il SET). Sebbene sia possibile determinare lo stato del SET misurando la risposta a un segnale di ingresso attraverso la sorgente, è più rapido farlo utilizzando la riflettometria RF per misurare sia l'ampiezza sia la fase del segnale riflesso, cioè determinando il coefficiente di riflessione $\Gamma$.

La variazione della riflettanza dovuta al passaggio di un SET dallo stato ON allo stato OFF è

$$
\Delta\Gamma = |\Gamma_{\text{ON}} - \Gamma_{\text{OFF}}|, \tag{1}
$$

dove $\Gamma_{\text{ON}}$ e $\Gamma_{\text{OFF}}$ sono le riflettanze in due stati diversi.

<!--fig:start-->
![[APhO_2019_theory_Q1_p5_f1.png]]
*Schema del circuito del cavo di trasmissione avente impedenza $Z_0$, collegato a un SET.*
<!--fig:end-->

**E.1** Determinare la variazione di riflettanza $\Delta\Gamma$ tra lo stato conduttivo e quello isolante per un tipico SET collegato a un cavo coassiale con impedenza di $50\ \Omega$. *(0.2pt)*

Al fine di aumentare la variazione di riflettanza e, di conseguenza, la sensibilità della riflettometria RF, il circuito viene modificato mediante l'inserimento di un induttore. Si tiene conto anche della capacità intrinseca dovuta alla geometria del dispositivo $C_0 \approx 0.4\ \text{pF}$. La riflettometria RF viene eseguita utilizzando un segnale a frequenza angolare $\omega_{\text{rf}}$.

<!--fig:start-->
![[APhO_2019_theory_Q1_p5_f2.png]]
*Circuito SET modificato.*
<!--fig:end-->

**E.2** Stimare il valore dell'induttanza $L_0$ che può determinare una variazione della riflessione dell'ordine di uno. Calcolare numericamente la propria stima per $L_0$ relativa a $\omega_{\text{rf}}/(2\pi) = 100\ \text{MHz}$ e calcolare il corrispondente $\Delta\Gamma$. *(0.8pt)*

### Parte F: Rilevamento della carica con un punto quantico a un solo terminale (1,5 punti)

Per un'architettura di calcolo quantistico scalabile, il numero di conduttori che raggiungono ciascun singolo bit quantistico deve essere minimizzato. Un'alternativa promettente all'SET per la rilevazione della carica nel calcolo quantistico al silicio è il punto quantico a singolo terminale (SLQD). Per molti aspetti è simile a un SET, ma non presenta i terminali di sorgente e di drenaggio. Il gate è l'unico elettrodo, tramite il quale vengono controllati gli stati energetici degli elettroni del punto quantico e tramite il quale si effettua anche la riflettometria a radiofrequenza.

Come un SET, un SLQD presenta uno stato OFF in cui l'SLQD si comporta come un isolante totale. A differenza di un SET, lo stato ON dell'SLQD è capacitivo, con una capacità di $C_q$. Al fine di massimizzare la differenza di riflettanza $\Delta\Gamma$ dell'SLQD, si realizza il seguente circuito. La capacità parassita $C_0 \approx 0.4\ \text{pF}$ è fissata dalla geometria del circuito, ma il valore di $L_0$ e la frequenza di funzionamento possono essere modificati per ottimizzare le prestazioni. L'impedenza caratteristica della linea di trasmissione è $Z_0 = 50\ \Omega$.

<!--fig:start-->
![[APhO_2019_theory_Q1_p6_f1.png]]
*Schema del circuito di lettura SLQD collegato alla linea di trasmissione.*
<!--fig:end-->

**F.1** Suggerire $\omega_{\text{rf}}$ e $Z_C = \sqrt{L_0/C_0}$ che consentano $\Delta\Gamma \sim 1$ per i dati $C_0$ e $C_q$. *(1.0pt)*

I valori ottimali di $L_0$ sono relativamente elevati e non sono sempre tecnicamente realizzabili. Pertanto, potrebbero essere necessari altri tipi di elementi di circuito per migliorare la sensibilità del circuito di lettura della riflettometria.

**F.2** Si assuma che $L_0$ (e di conseguenza $Z_C$) sia fisso. Disegnare uno schema di circuito che mostri dove collocare un elemento aggiuntivo nel circuito di lettura SLQD e specificare il/i parametro/i di tale elemento in modo che $\Delta\Gamma \sim 1$ possa comunque essere raggiunto senza richiedere un'induttanza elevata. *(0.5 pt)*

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1_A2haqCjQ-hbp6TN03DYXVpCgyoT2ZKA/view)

**Topic:** [[Circuits]], [[Electromagnetism]], [[Modern-Quantum Physics]]
**Metodi:** [[Equivalent Circuit Reduction (metodo)|Equivalent Circuit Reduction]], [[Gauss's Law (metodo)|Gauss's Law]], [[Ampère's Law (metodo)|Ampère's Law]], [[Electric Potential Method (metodo)|Electric Potential Method]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Wire (object)|Wire]], [[Capacitor (object)|Capacitor]], [[Inductor (object)|Inductor]], [[Resistor (object)|Resistor]]



<span class="atom-split" id="q02" data-atom="q02" data-title="APhO 2019 — Teorica — Quesito 2" data-tags="kg/prova,paese/Asia,comp/APhO,topic/astrophysics,argomento/gravitazione-e-astrofisica,difficolta/5,multidisciplina/multi,object/black-hole,object/electron,object/photon,topic/special-relativity,topic/electromagnetism"></span>

<div class="qlang-switch" data-default="en"></div>



**X-ray jets from active galactic nuclei**

### Introduction

Active galactic nuclei (AGN) are supermassive black holes which form the centres of galaxies, and emit large amounts of energy in radiation and particle flows. One feature of many AGN are jetted outflows, which can be observed through radio emission, and sometimes also in other parts of the electromagnetic spectrum, including x-rays. These jets are large flows of plasma at relativistic speeds, over lengths of order $10^{20}\ \text{m}$, which is tens of thousands of light years. The x-ray emission from jets is usually dominated by synchrotron emission from relativistic electrons gyrating in the magnetic field of the jet.

<!--fig:start-->
![[APhO_2019_theory_Q2_p1_f1.png]]
*Figure 1: X-ray image of the jet from the Centaurus A AGN. Darker regions represent regions of higher intensity x-rays. Brighter regions within the fainter jet are called knots. (Snios et al., 2019)*
<!--fig:end-->

### Part A: 1D fluid model of a jet

A simple model of the flow of jets assumes that the flow is steady and directed radially away from the central AGN, so approximately one dimensional, and that the plasma in the jet is in pressure equilibrium with its surroundings. There is assumed to be a constant rate per volume of mass injected into the jet from stars which lose their outer layers as they move through their life cycle.

The jet is described in terms of the coordinate representing distance from the AGN, $s$, and the opening radius $r$ of the conical jet. These distances are measured in parsecs, where $1\ \text{pc} = 3.086 \times 10^{16}\ \text{m}$. The speed of the jet flow is assumed to be directed radially away from the central AGN, and be a function of $s$ only. The plasma in the jet is comprised of electrons, protons, and some heavier ionised nuclei. The average energy carried by each particle in the jet, in the reference frame of the bulk flow of the jet (which we will call the jet frame), is $\epsilon_{\text{av}} = \mu_{pp} c^2 + h$, where the term $h$ includes all thermal kinetic energy and potential energies in terms of the pressure $P$ and $n$ is the number density of the plasma.

As the stars, which the jet flows past, move through their life cycles they can lose part of their atmosphere. This results in a uniform rate of injection of mass per unit volume $\alpha$ into the jet, and the injected particles are assumed to be at rest relative to the AGN.

This model can be applied to the Centaurus A jet. Centaurus A is one of the nearest AGN, so it is possible to observe its jet at relatively high spatial resolution. The total power carried by the jet is estimated to be $P_j = 1 \times 10^{36}\ \text{J}\cdot\text{s}^{-1}$. See below for a diagram of a simple geometrical description of the Centaurus A jet, including measurements of some jet parameters. $s_1$ is the coordinate of the start of the jet, and $s_2$ the coordinate of the end of the jet. In Centaurus A the average mass per particle is $\mu_{pp} = 0.59\,m_p$ and $h = \tfrac{13}{4}\,P/n$. The pressure in the plasma surrounding the jet is $P(s) = 5.7 \times 10^{-12} \left(\dfrac{s}{s_0}\right)^{-1.5}\ \text{Pa}$, where $s_0 = 1\ \text{kpc}$.

<!--fig:start-->
![[APhO_2019_theory_Q2_p2_f1.png]]
*Figure 2: The Centaurus A jet, showing the geometry compared to the active galactic nucleus (AGN). Labelled values: $s_1 = 252\ \text{pc}$, $r_1 = 30\ \text{pc}$, $v_1 = 0.667c$, $s_2 = 5.94\ \text{kpc}$, $r_2 = 500\ \text{pc}$, $v_2 = 0.52c$.*
<!--fig:end-->

The jet is described by the following parameters, all of which depend on the distance $s$ from the AGN:
- the opening radius of the jet $r(s)$ in the AGN frame
- the cross sectional area of the jet $A(s)$ in the AGN frame
- the speed of the jet $v(s)$ in the AGN frame
- the lorentz gamma factor of the jet $\gamma(s)$ in the AGN frame
- the number density $n(s)$ in the frame of the jet

Any of these parameters can be used in your answers to A1–4.

**A.1** Find the number density of particles, $n'(s)$, in the frame of the AGN, in terms of the proper number density, $n(s)$ and other jet parameters. The proper number density is the number density in the frame which is locally co-moving with the jet plasma outflow, which we will call the jet frame. *(0.3pt)*

**A.2** Find the flux of particles, $F_p(s)$, across a cross section of the jet with area $A$, at a distance $s$ from the AGN. *(0.2pt)*

**A.3** Write a continuity relationship between the particle flux into the jet and out of the jet in terms of the jet parameters at $s_1$ and $s_2$, and $V$, the total volume of the Centaurus A jet and other required parameters. *(0.5pt)*

**A.4** Write a relationship between the energy flux into the jet, and the energy flux out of the jet in terms of the jet speeds, cross sectional areas and proper number densities at $s_1$ and $s_2$, the volume, $V$, of the jet and any other required parameters of the Centaurus A jet. *(0.6pt)*

The power carried by a jet is defined to be the sum of the total bulk kinetic energy flux and the total thermal energy flux, so

$$
P_j(s) = F_E(s) - \dot{M} c^2 \tag{1}
$$

where $F_E(s)$ is the flux of energy through the cross section of the jet at $s$, and $\dot{M}$ is the mass flux through the jet cross section at the same distance $s$ from the AGN.

**A.5** Using your answers to previous parts find $\dfrac{dP_j}{ds}$. *(0.6pt)*

**A.6** Find numerical values for the mass fluxes $\dot{M}_1$, into the Centaurus A jet at $s_1$, and also $\dot{M}_2$, out of the Centaurus A jet at $s_2$. *(0.4pt)*

**A.7** Find an expression for the total momentum flux, $\Pi$, into the Centaurus A jet. Also numerically evaluate this expression. *(0.5pt)*

**A.8** Find a numerical value for the total force due to external pressure, $F_{\text{Pr}}$, on the Centaurus A jet. *(0.5pt)*

**A.9** Write the expected relationship between $\Pi$ and $F_{\text{Pr}}$. Also, calculate the percentage difference between the model value of $\Pi$, which you found in A7, and the expected value. *(0.2pt)*

### Part B: Gas of ultra relativistic electrons

Consider a gas of ultra relativistic electrons ($\gamma \gg 1$), with an isotropic distribution of velocities (does not depend on direction). The proper number density of particles with energies between $\epsilon$ and $\epsilon + d\epsilon$ is given by $f(\epsilon)\,d\epsilon$, where $\epsilon$ is the energy per particle. Consider also a wall of area $\Delta A$, which is in contact with the gas.

**B.1** Write an integral expression for the total energy per volume of the electron gas. *(0.2pt)*

**B.2** Find an expression for the total rate of change in momentum $\Delta p_z/\Delta t$ of the gas, in the z-direction which is normal to the wall, due to collisions with the wall. *(0.8pt)*

**B.3** Derive an equation of state for an ultra relativistic electron gas, relating the pressure, volume and total internal energy. *(0.6pt)*

**B.4** Derive a relationship between the pressure and volume of an ultra relativistic electron gas undergoing an adiabatic expansion. *(0.6pt)*

### Part C: Synchrotron emission

In the jets from AGN, we have populations of highly energetic electrons in regions with strong magnetic fields. This creates the conditions for the emission of high fluxes of synchrotron radiation. The electrons are often so highly energetic, that they can be described as ultra relativistic with $\gamma \gg 1$.

**C.1** Find an expression for $\Omega$, the angular frequency of gyration of an electron with lorentz factor $\gamma$ and travelling at an angle $\phi$ to the magnetic field $B$. *(0.7pt)*

As the electron is accelerated due to the magnetic field it emits electromagnetic radiation. In a frame at which the electron is momentarily at rest, there is no preferred direction for the emission of the radiation. Half is emitted in the forward direction, and half in the backward direction. However, in the frame of the observer, for an electron moving at an ultra relativistic speed, with $\gamma \gg 1$, the radiation is concentrated in a forward cone with $\theta \lesssim 1/\gamma$ (so the total angle of cone is $2/\gamma$). As the electron is gyrating around the magnetic field, any observer will only see pulses of radiation as the forward cone sweeps through the line of sight.

<!--fig:start-->
![[APhO_2019_theory_Q2_p4_f1.png]]
*Figure 3: The diagram on the left shows the distribution of power in radiation from an electron accelerating up the page in the frame at which the electron in momentarily at rest. The diagram on the right shows the distribution of power in radiation for the same electron in the observer's frame, where most radiation is emitted in the forward cone. In the observers frame, the direction of the electron's acceleration is shown by a vector labelled a and the direction of its velocity is shown by a vector labelled v.*
<!--fig:end-->

**C.2** Find the duration of a pulse, $\Delta t$, of synchrotron radiation observed from an electron with lorentz factor $\gamma$, travelling at an angle $\phi$ to the magnetic field. *(0.5pt)*

**C.3** Hence, estimate the characteristic frequency, $\nu_{\text{chr}}$, of the synchrotron radiation. *(0.3pt)*

The total synchrotron power emitted is

$$
P_s = \frac{1}{6\pi\varepsilon_0} \left( \frac{q^4 B^2 \sin^2\phi}{m^4 c^5} \right) E^2 \tag{2}
$$

**C.4** Estimate the time, $\tau$, for an electron of energy $E$ to lose its energy through synchrotron cooling. *(0.2pt)*

### Part D: Synchrotron emission from an AGN jet

The distribution of electron energies in a jet from an AGN is typically a power law, of the form $f(\epsilon) = \kappa\epsilon^{-p}$, where $f(\epsilon)\,d\epsilon$ is the number density of particles with energies between $\epsilon$ and $\epsilon + d\epsilon$. The corresponding spectrum of synchrotron emission depends on the electron energy distribution, rather than the spectrum for an individual electron. This spectrum is

$$
j(\nu)\,d\nu \propto B^{(1+p)/2}\,\nu^{(1-p)/2}\,d\nu. \tag{3}
$$

Here $j(\nu)\,d\nu$ is the energy per unit volume emitted as photons with frequencies between $\nu$ and $\nu + d\nu$.

Observations of the Centaurus A jet, and other jets, show a knotty structure, with compact regions of brighter emission called knots. Observations of these knots at different times have shown both motion and brightness changes for some knots. Two possible mechanisms for the reductions in brightness are adiabatic expansion of the gas in the knot, and synchrotron cooling of electrons in the gas in knot.

The magnetic field in the plasma in the jets is assumed to be frozen in. Considering an arbitrary volume of plasma, the magnetic flux through the surface bounding it must remain constant, even as the volume containing the plasma changes shape and size.

**D.1** For a spherical knot which expands uniformly in all directions from a volume of $V_0$ to a volume $V$, with an initial uniform magnetic field $B_0$ find the magnetic field $B$ in the expanded knot. *(0.4pt)*

**D.2** Find $f(\epsilon)$, the distribution of electron energies after adiabatic expansion of a spherical knot to a volume $V$ on the distribution of electron energy densities, given that the knot of volume $V_0$ has an initial distribution of electrons $f_0(\epsilon) = \kappa_0 \epsilon^{-p}$, where $f_0(\epsilon)\,d\epsilon$ is the number density of particles with energies between $\epsilon$ and $\epsilon + d\epsilon$. *(1.0pt)*

**D.3** How will synchrotron cooling affect the distribution of the electrons? After a time interval where electrons have been undergoing synchrotron cooling, will the distribution of electron energies as a function of $\epsilon$ be steeper, shallower or leave it unchanged. Justify your answer with equations, by considering two electron energies $\epsilon_1 < \epsilon_2$. *(0.3pt)*

The table below summarises some observations of knots (brighter regions) in jets from two AGN, Centaurus A (Cen A) and M87.

| AGN | Time between observations | Knot | Brightness change in x-rays | Spectral changes in x-rays | Brightness changes in other bands (e.g. UV, optical) |
|---|---|---|---|---|---|
| Cen A | 15 years | AX1C | −23% | No change | No data |
| Cen A | 15 years | BX2 | −15% | No change | No data |
| M87 | 5 years | HST-1 | −73% | No data | No change |
| M87 | 5 years | Knot A | −12% | No data | No change |

*(Data from Snios et al., 2019a; 2019b.)*

**D.4** In the table in the answer sheet, identify the more likely cause of reduced brightness for each knot, and identify which previous part or parts support your conclusion. *(0.6pt)*

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/130cgnyx-vU6Dp2isQNhrySyF_jS-O1Kk/view)

**Topic:** [[Astrophysics]], [[Special Relativity]], [[Electromagnetism]]
**Metodi:** [[Relativistic Energy-Momentum (metodo)|Relativistic Energy-Momentum]], [[Continuity Equation (metodo)|Continuity Equation]], [[Conservation Laws (metodo)|Conservation Laws]], [[Lorentz Force Analysis (metodo)|Lorentz Force Analysis]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Estimation & Approximation (competenza)|Estimation & Approximation]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Black Hole (object)|Black Hole]], [[Electron (object)|Electron]], [[Photon (object)|Photon]]


<div class="qlang-split" data-lang="it"></div>

Getti a raggi X provenienti da nuclei galattici attivi

### Introduzione

I nuclei galattici attivi (AGN) sono buchi neri supermassicci che costituiscono i centri delle galassie ed emettono grandi quantità di energia sotto forma di radiazione e flussi di particelle. Una caratteristica di molti AGN è rappresentata da flussi espulsivi a getto, osservabili tramite l'emissione radio e talvolta anche in altre parti dello spettro elettromagnetico, compresi i raggi X. Questi getti sono grandi flussi di plasma a velocità relativistiche, estesi per lunghezze dell'ordine di $10^{20}\ \text{m}$, pari a decine di migliaia di anni luce. L'emissione a raggi X proveniente dai getti è solitamente dominata dall'emissione di sincrotrone prodotta da elettroni relativistici che spiraleggiano nel campo magnetico del getto.

<!--fig:start-->
![[APhO_2019_theory_Q2_p1_f1.png]]
*Figura 1: Immagine a raggi X del getto proveniente dall'AGN di Centaurus A. Le regioni più scure corrispondono a zone con raggi X di intensità maggiore. Le regioni più luminose all'interno del getto più debole sono chiamate nodi. (Snios et al., 2019)*
<!--fig:end-->

### Parte A: modello fluidodinamico 1D di un getto

Un modello semplice del flusso dei getti presume che il flusso sia stazionario e diretto radialmente all'esterno a partire dall'AGN centrale, quindi approssimativamente unidimensionale, e che il plasma nel getto sia in equilibrio di pressione con l'ambiente circostante. Si assume che vi sia un tasso costante, per unità di volume, di massa iniettata nel getto a partire dalle stelle che perdono i loro strati esterni nel corso del loro ciclo vitale.

Il getto è descritto in termini della coordinata che rappresenta la distanza dall'AGN, $s$, e del raggio di apertura $r$ del getto conico. Queste distanze sono misurate in parsec, dove $1\ \text{pc} = 3.086 \times 10^{16}\ \text{m}$. Si assume che la velocità del flusso del getto sia diretta radialmente allontanandosi dall'AGN centrale e dipenda solo da $s$. Il plasma nel getto è composto da elettroni, protoni e alcuni nuclei ionizzati più pesanti. L'energia media trasportata da ciascuna particella nel getto, nel sistema di riferimento del flusso bulk del getto (che chiameremo sistema di riferimento del getto), è $\epsilon_{\text{av}} = \mu_{pp} c^2 + h$, dove il termine $h$ comprende tutta l'energia cinetica termica e le energie potenziali in termini della pressione $P$, e $n$ è la densità numerica del plasma.

Man mano che le stelle, accanto alle quali scorre il getto, attraversano i loro cicli vitali, possono perdere parte della propria atmosfera. Ciò determina un tasso uniforme di iniezione di massa per unità di volume $\alpha$ nel getto, e si assume che le particelle iniettate siano a riposo rispetto all'AGN.

Questo modello può essere applicato al getto di Centaurus A. Centaurus A è uno degli AGN più vicini, quindi è possibile osservare il suo getto con una risoluzione spaziale relativamente elevata. Si stima che la potenza totale trasportata dal getto sia $P_j = 1 \times 10^{36}\ \text{J}\cdot\text{s}^{-1}$. Di seguito si trova un diagramma di una semplice descrizione geometrica del getto di Centaurus A, comprese le misurazioni di alcuni parametri del getto. $s_1$ è la coordinata dell'inizio del getto, e $s_2$ è la coordinata della fine del getto. In Centaurus A, la massa media per particella è $\mu_{pp} = 0.59\,m_p$ e $h = \tfrac{13}{4}\,P/n$. La pressione nel plasma che circonda il getto è $P(s) = 5.7 \times 10^{-12} \left(\dfrac{s}{s_0}\right)^{-1.5}\ \text{Pa}$, dove $s_0 = 1\ \text{kpc}$.

<!--fig:start-->
![[APhO_2019_theory_Q2_p2_f1.png]]
*Figura 2: Il getto di Centaurus A, che mostra la geometria in confronto al nucleo galattico attivo (AGN). Valori etichettati: $s_1 = 252\ \text{pc}$, $r_1 = 30\ \text{pc}$, $v_1 = 0.667c$, $s_2 = 5.94\ \text{kpc}$, $r_2 = 500\ \text{pc}$, $v_2 = 0.52c$.*
<!--fig:end-->

Il getto è descritto dai seguenti parametri, tutti i quali dipendono dalla distanza $s$ dall'AGN: - il raggio di apertura del getto $r(s)$ nel sistema di riferimento dell'AGN - l'area della sezione trasversale del getto $A(s)$ nel sistema di riferimento dell'AGN - la velocità del getto $v(s)$ nel sistema di riferimento dell'AGN - il fattore gamma di Lorentz del getto $\gamma(s)$ nel sistema di riferimento dell'AGN - la densità numerica $n(s)$ nel sistema di riferimento del getto

Qualsiasi di questi parametri può essere utilizzato nelle tue risposte alle domande A1–4.

**A.1** Determina la densità numerica di particelle, $n'(s)$, nel sistema di riferimento dell'AGN, in funzione della densità numerica propria, $n(s)$, e di altri parametri del getto. La densità numerica propria è la densità numerica nel sistema di riferimento che è localmente a riposo rispetto all'outflow del plasma del getto; tale sistema lo chiameremo sistema di riferimento del getto. *(0.3pt)*

**A.2** Determinare il flusso di particelle, $F_p(s)$, attraverso una sezione trasversale del getto di area $A$, a una distanza $s$ dall'AGN. *(0.2pt)*

**A.3** Scrivere una relazione di continuità tra il flusso di particelle che entra nel getto e quello che esce dal getto, in termini dei parametri del getto in $s_1$ e $s_2$, e $V$, del volume totale del getto di Centaurus A e di altri parametri richiesti. *(0.5pt)*

**A.4** Scrivere una relazione tra il flusso di energia che entra nel getto e il flusso di energia che esce dal getto, in termini delle velocità del getto, delle aree della sezione trasversale e delle densità numeriche proprie in $s_1$ e $s_2$, del volume $V$ del getto e di qualsiasi altro parametro richiesto del getto di Centaurus A. *(0.6pt)*

La potenza trasportata da un getto è definita come la somma del flusso totale di energia cinetica di massa e del flusso totale di energia termica, quindi

$$
P_j(s) = F_E(s) - \dot{M} c^2 \tag{1}
$$

dove $F_E(s)$ è il flusso di energia attraverso la sezione trasversale del getto a $s$, e $\dot{M}$ è il flusso di massa attraverso la sezione trasversale del getto alla stessa distanza $s$ dall'AGN.

**A.5** Utilizzando le tue risposte alle parti precedenti, determina $\dfrac{dP_j}{ds}$. *(0.6 pt)*

**A.6** Determina i valori numerici dei flussi di massa $\dot{M}_1$, che entrano nel getto di Centaurus A in $s_1$, e anche $\dot{M}_2$, che escono dal getto di Centaurus A in $s_2$. *(0.4pt)*

**A.7** Trova un'espressione per il flusso totale di quantità di moto, $\Pi$, che entra nel getto di Centaurus A. Valuta inoltre numericamente questa espressione. *(0.5pt)*

**A.8** Determina un valore numerico per la forza totale dovuta alla pressione esterna, $F_{\text{Pr}}$, sul getto di Centaurus A. *(0.5pt)*

**A.9** Scrivi la relazione attesa tra $\Pi$ e $F_{\text{Pr}}$. Calcola inoltre la differenza percentuale tra il valore del modello di $\Pi$, che hai trovato in A7, e il valore atteso. *(0.2pt)*

### Parte B: Gas di elettroni ultrarelativistici

Si consideri un gas di elettroni ultrarelativistici ($\gamma \gg 1$), con una distribuzione isotropa delle velocità (che non dipende dalla direzione). La densità numerica propria delle particelle con energie comprese tra $\epsilon$ e $\epsilon + d\epsilon$ è data da $f(\epsilon)\,d\epsilon$, dove $\epsilon$ è l'energia per particella. Si consideri inoltre una parete di area $\Delta A$, che è a contatto con il gas.

**B.1** Scrivi un'espressione integrale per l'energia totale per unità di volume del gas di elettroni. *(0.2pt)*

**B.2** Trovare un'espressione per il tasso totale di variazione della quantità di moto $\Delta p_z/\Delta t$ del gas, nella direzione z normale al muro, dovuto alle collisioni con il muro. *(0.8 pt)*

**B.3** Deriva un'equazione di stato per un gas di elettroni ultrarelativistici, che metta in relazione pressione, volume ed energia interna totale. *(0.6pt)*

**B.4** Deriva una relazione tra la pressione e il volume di un gas di elettroni ultrarelativistici sottoposto a un'espansione adiabatica. *(0.6 pt)*

### Parte C: Emissione sinchrotronica

Nei getti degli AGN, si riscontrano popolazioni di elettroni altamente energetici in regioni caratterizzate da forti campi magnetici. Ciò crea le condizioni per l'emissione di flussi elevati di radiazione di sincrotrone. Gli elettroni sono spesso così altamente energetici da poter essere descritti come ultra-relativistici con $\gamma \gg 1$.

**C.1** Trova un'espressione per $\Omega$, la frequenza angolare di girazione di un elettrone con fattore di Lorentz $\gamma$ e che si muove formando un angolo $\phi$ rispetto al campo magnetico $B$. *(0.7pt)*

Poiché l'elettrone viene accelerato a causa del campo magnetico, emette radiazione elettromagnetica. In un sistema di riferimento in cui l'elettrone è momentaneamente a riposo, non c'è alcuna direzione preferenziale per l'emissione della radiazione. Metà della radiazione viene emessa in avanti e metà all'indietro. Tuttavia, nel sistema di riferimento dell'osservatore, per un elettrone che si muove a una velocità ultrarelativistica, con $\gamma \gg 1$, la radiazione è concentrata in un cono diretto in avanti con $\theta \lesssim 1/\gamma$ (cosicché l'angolo totale del cono è $2/\gamma$). Poiché l'elettrone descrive un moto circolare attorno al campo magnetico, qualsiasi osservatore vedrà soltanto impulsi di radiazione mentre il cono diretto in avanti spazza la linea di vista.

<!--fig:start-->
![[APhO_2019_theory_Q2_p4_f1.png]]
*Figura 3: Il diagramma a sinistra mostra la distribuzione della potenza nella radiazione emessa da un elettrone che accelera verso l'alto nel foglio, nel sistema di riferimento in cui l'elettrone è momentaneamente a riposo. Il diagramma a destra mostra la distribuzione della potenza nella radiazione per lo stesso elettrone nel sistema di riferimento dell'osservatore, in cui la maggior parte della radiazione viene emessa nel cono anteriore. Nel sistema di riferimento dell'osservatore, la direzione dell'accelerazione dell'elettrone è indicata da un vettore etichettato a, e la direzione della sua velocità è indicata da un vettore etichettato v.*
<!--fig:end-->

**C.2** Determina la durata di un impulso, $\Delta t$, di radiazione di sincrotrone osservata da un elettrone con fattore di Lorentz $\gamma$, che si muove formando un angolo $\phi$ rispetto al campo magnetico. *(0.5pt)*

**C.3** Pertanto, stimare la frequenza caratteristica, $\nu_{\text{chr}}$, della radiazione di sincrotrone. *(0.3pt)*

La potenza sincrotronica totale emessa è

$$
P_s = \frac{1}{6\pi\varepsilon_0} \left( \frac{q^4 B^2 \sin^2\phi}{m^4 c^5} \right) E^2 \tag{2}
$$

**C.4** Stimare il tempo, $\tau$, necessario a un elettrone di energia $E$ per perdere la propria energia tramite raffreddamento sincrotronico. *(0.2pt)*

### Parte D: Emissione di sincrotrone da un getto di un AGN

La distribuzione delle energie degli elettroni in un getto proveniente da un AGN è tipicamente descritta da una legge di potenza, della forma $f(\epsilon) = \kappa\epsilon^{-p}$, dove $f(\epsilon)\,d\epsilon$ è la densità numerica delle particelle con energie comprese tra $\epsilon$ e $\epsilon + d\epsilon$. Lo spettro corrispondente dell'emissione di sincrotrone dipende dalla distribuzione delle energie degli elettroni, anziché dallo spettro di un singolo elettrone. Questo spettro è

$$
j(\nu)\,d\nu \propto B^{(1+p)/2}\,\nu^{(1-p)/2}\,d\nu. \tag{3}
$$

Qui $j(\nu)\,d\nu$ è l'energia per unità di volume emessa sotto forma di fotoni con frequenze comprese tra $\nu$ e $\nu + d\nu$.

Le osservazioni del getto di Centaurus A e di altri getti mostrano una struttura nodosa, con regioni compatte di emissione più intensa chiamate nodi. Le osservazioni di questi nodi in momenti diversi hanno evidenziato, per alcuni nodi, sia movimenti sia variazioni di luminosità. Due possibili meccanismi per le riduzioni di luminosità sono l'espansione adiabatica del gas all'interno del nodo e il raffreddamento sincrotronico degli elettroni nel gas all'interno del nodo.

Si presume che il campo magnetico nel plasma dei getti sia congelato. Considerando un volume arbitrario di plasma, il flusso magnetico attraverso la superficie che lo delimita deve rimanere costante, anche quando il volume che contiene il plasma cambia forma e dimensioni.

**D.1** Per un nodo sferico che si espande uniformemente in tutte le direzioni da un volume di $V_0$ a un volume di $V$, con un campo magnetico iniziale uniforme di $B_0$, determinare il campo magnetico $B$ nel nodo espanso. *(0.4pt)*

**D.2** Determinare $f(\epsilon)$, la distribuzione delle energie degli elettroni dopo l'espansione adiabatica di un nodo sferico fino a un volume $V$, a partire dalla distribuzione delle densità di energia degli elettroni, sapendo che il nodo di volume $V_0$ ha una distribuzione iniziale di elettroni $f_0(\epsilon) = \kappa_0 \epsilon^{-p}$, dove $f_0(\epsilon)\,d\epsilon$ è la densità numerica delle particelle con energie comprese tra $\epsilon$ e $\epsilon + d\epsilon$. *(1.0pt)*

**D.3** In che modo il raffreddamento sincrotronico influenzerà la distribuzione degli elettroni? Dopo un intervallo di tempo in cui gli elettroni hanno subito il raffreddamento sincrotronico, la distribuzione delle energie degli elettroni in funzione di $\epsilon$ sarà più ripida, meno ripida o rimarrà invariata? Giustifica la tua risposta con equazioni, considerando due energie degli elettroni $\epsilon_1 < \epsilon_2$. *(0.3pt)*

La tabella seguente riassume alcune osservazioni dei nodi (regioni più luminose) nei getti provenienti da due AGN, Centaurus A (Cen A) e M87.

| AGN | Intervallo tra le osservazioni | Nodo | Variazione di luminosità nei raggi X | Variazioni spettrali nei raggi X | Variazioni di luminosità nelle altre bande (es. UV, ottica) |
|---|---|---|---|---|---|
| Cen A | 15 anni | AX1C | −23% | Nessuna variazione | Nessun dato |
| Cen A | 15 anni | BX2 | −15% | Nessuna variazione | Nessun dato |
| M87 | 5 anni | HST-1 | −73% | Nessun dato | Nessuna variazione |
| M87 | 5 anni | Nodo A | −12% | Nessun dato | Nessuna variazione |

*(Dati tratti da Snios et al., 2019a; 2019b.)*

**D.4** Nella tabella presente nel foglio delle risposte, individua la causa più probabile della ridotta luminosità per ciascun nodo e indica quale parte o quali parti precedenti supportano la tua conclusione. *(0,6 pt)*

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/130cgnyx-vU6Dp2isQNhrySyF_jS-O1Kk/view)

**Topic:** [[Astrophysics]], [[Special Relativity]], [[Electromagnetism]]
**Metodi:** [[Relativistic Energy-Momentum (metodo)|Relativistic Energy-Momentum]], [[Continuity Equation (metodo)|Continuity Equation]], [[Conservation Laws (metodo)|Conservation Laws]], [[Lorentz Force Analysis (metodo)|Lorentz Force Analysis]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Estimation & Approximation (competenza)|Estimation & Approximation]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Black Hole (object)|Black Hole]], [[Electron (object)|Electron]], [[Photon (object)|Photon]]



<span class="atom-split" id="q03" data-atom="q03" data-title="APhO 2019 — Teorica — Quesito 3" data-tags="kg/prova,paese/Asia,comp/APhO,topic/rotational-dynamics,argomento/meccanica,difficolta/5,multidisciplina/mono,object/spinning-top,object/sphere,topic/newtonian-mechanics"></span>

<div class="qlang-switch" data-default="en"></div>



**Tippe top**

### Part A (10.0 points)

A Tippe top is a special kind of top that can spontaneously invert once it has been set spinning. One can model a Tippe top as a sphere of radius $R$ that is truncated, with a stem added. It has rotational symmetry about an axis through the stem, which is at angle $\theta$ from the vertical. As shown in Figure 1(a), its centre of mass $C$ is offset from its geometric centre $O$ by $\alpha R$ along its symmetry axis. The Tippe top makes contact with the surface it rests on at point $A$; we assume this surface is planar, and refer to it as the floor. Given certain geometrical constraints and if spun fast enough initially, the Tippe top will tip so that the stem points increasingly downwards, until it starts to spin on in its stem, and eventually comes to a stop.

<!--fig:start-->
![[APhO_2019_theory_Q3_p1_f1.png]]
*Figure 1. Views of the Tippe top (a) from the side and (b) from above.*
<!--fig:end-->

Let $xyz$ be the rotating reference frame defined such that $\hat{z}$ is stationary and upwards, and the top's symmetry axis is within the $xz$-plane. Two views of the Tippe top are shown in Figure 1: from the side, and from above. As shown in Figure 1(b), the top's symmetry axis is aligned with the $x$-axis when viewed from above.

Figure 2 shows the top's motion at several phases after it is started spinning:
- **A.** phase I: immediately after it is initially set spinning, with $\theta \sim 0$
- **B.** phase II: soon after, having tipped to angle $0 < \theta < \tfrac{\pi}{2}$
- **C.** phase III: when the stem first touches the floor, with $\theta > \tfrac{\pi}{2}$
- **D.** phase IV: after inversion, when the top is spinning on its stem, with $\theta \sim \pi$
- **E.** phase V: in its final state, at rest on its stem $\theta = \pi$.

<!--fig:start-->
![[APhO_2019_theory_Q3_p2_f1.png]]
*Figure 2. Phases I to V of the Tippe top's motion, shown in the $xz$-plane.*
<!--fig:end-->

Let $XYZ$ be the inertial frame, where the surface the top is on is wholly in the $XY$-plane. The frame $xyz$ is defined as above, and reached from $XYZ$ via rotation around the $Z$ axis by $\phi$. The transformation from the $XYZ$ frame to frame $xyz$ is shown in Figure 3(a). In particular, $\hat{z} = \hat{Z}$.

<!--fig:start-->
![[APhO_2019_theory_Q3_p2_f2.png]]
*Figure 3. Transformations between reference frames: (a) to $xyz$ from $XYZ$, and (b) to 123 from $xyz$.*
<!--fig:end-->

Any rotational motion in 3-dimensional space can be described by the three Euler angles $(\theta, \phi, \psi)$. The transformations between the inertial frame $XYZ$, the intermediate frame $xyz$, and the top's frame $123$ can be understood in terms of these Euler angles.

In our description of the Tippe top's motion, the angles $\theta$ and $\phi$ are the standard zenith and azimuthal angles respectively, in spherical polar coordinates. In the $XYZ$ frame they are defined as follows: $\theta$ is the angle of the top's symmetry axis from the vertical $Z$-axis, representing how far from vertical its stem is, while $\phi$ represents the top's angular position about the $Z$-axis, and is defined as the angle between the $XZ$-plane and the plane through points $O, A, C$ (i.e. the vertical projection of the top's symmetry axis).

The third Euler angle $\psi$ describes the rotation of the top about its own symmetry axis, i.e. its 'spin', which has angular velocity $\dot{\psi}$.

The reference frame of the spinning top is defined as a new rotating frame $123$, which is reached by rotating $xyz$ by $\theta$ around $\hat{y}$: 'tilting' the $\hat{z}$-axis down by $\theta$ to meet the top's symmetry axis $\hat{3}$. The transformation from the $xyz$ frame to the $123$ frame is shown in Figure 3(b). In particular, $\hat{2} = \hat{y}$.

> **NOTE:** For a reference frame $\tilde{K}$ rotating in inertial frame $K$ with angular velocity $\omega$, the time derivatives of a vector $\mathbf{A}$ within both frames $K$ and $\tilde{K}$ are related via:
> $$
> \left(\frac{\partial \mathbf{A}}{\partial t}\right)_K = \left(\frac{\partial \mathbf{A}}{\partial t}\right)_{\tilde{K}} + \omega \times \mathbf{A} \tag{1}
> $$

The motion that a Tippe top undergoes is complex, involving the time evolution of the three Euler angles, as well the translational velocities (or positions) and the motion of the top's symmetry axis. All of these parameters are coupled. To solve for the motion of a Tippe top, one would use standard tools including Newton's laws to prepare the system of equations, then program a computer to solve them numerically via simulation.

In this question, you will perform the first part of this process, investigating the physics of the Tippe top to set up the system of equations.

Friction between the Tippe top and the surface it is moving on drives the motion of the Tippe top. Assume that the top remains in contact with the floor at point $A$, until such time as the stem contacts the floor. It is in motion at point $A$ with velocity $\mathbf{v}_A$ relative to the floor. The frictional coefficient $\mu_k$ between the top and floor is kinetic, with $|\mathbf{F}_f| = \mu_k N$, where $\mathbf{F}_f = F_{f,x}\hat{x} + F_{f,y}\hat{y}$ is the frictional force, and $N$ is the magnitude of the normal force. Assume that the top is initially set spinning only, i.e. there is no translational impulse given to the top.

Let the mass of the Tippe top be $m$. Its moments of inertia are: $I_3$ about the axis of symmetry, and $I_1 = I_2$ about the mutually perpendicular principal axes. Let $\mathbf{s}$ be the position vector of the centre of mass, and $\mathbf{a} = \overrightarrow{CA}$ be the vector from the centre of mass to the point of contact.

Unless otherwise specified, give your answers in the $xyz$ reference frame for full marks. All torques and angular momentum are considered about the centre of mass $C$, unless otherwise specified. You may give your answers in terms of $N$. Except for part A.8, you need only consider the top where $\theta < \tfrac{\pi}{2}$, and the stem is not in contact with the floor.

**A.1** Find the total external force $\mathbf{F}_{\text{ext}}$ on the Tippe top. Draw a free body diagram of the top, projected onto each of the $xz$- and $xy$-planes. Indicate the direction of $\mathbf{v}_A$ in the space provided, on your diagram in the $xy$-plane. *(1pt)*

**A.2** Find the total external torque $\tau_{\text{ext}}$ on the Tippe top about the centre of mass. *(0.8pt)*

**A.3** Given the contact condition, i.e. $(\mathbf{s} + \mathbf{a}) \cdot \hat{z} = 0$, show that the velocity at $A$ has no component in the $z$-direction, i.e. we can write $\mathbf{v}_A = v_x\hat{x} + v_y\hat{y}$. *(0.4pt)*

**A.4** Find the total angular velocity $\omega$ of the rotating top about its centre of mass $C$ in terms of the time derivatives of the Euler angles:
$$\dot{\theta} = \frac{d\theta}{dt}, \quad \dot{\phi} = \frac{d\phi}{dt}, \quad \text{and} \quad \dot{\psi} = \frac{d\psi}{dt}.$$
Use Figure 3 if this is helpful. Give your answer in the $xyz$ frame, and in the $123$ frame. *(0.8pt)*

**A.5** Find the total energy of a spinning Tippe top, in terms of time derivatives of the Euler angles, $v_x$, and $v_y$. For partial marks, you may leave your answer in terms of $\dot{\mathbf{s}} = \dfrac{d\mathbf{s}}{dt}$. *(1pt)*

**A.6** Find the rate of change of the angular momentum about the $z$-axis. *(0.4pt)*

**A.7** Which force(s) do work against gravity? Find an expression for the instantaneous rate of change of the top's energy — you may leave your answer in terms of $\mathbf{v}_A$. Identify and identify the components of the force and the torque that cause the change(s) in energy terms in A.5. *(1.4pt)*

**A.8** Qualitatively sketch the following energy terms in the answer sheet as a function of time, over the top's motion through the five phases I to V shown in Figure 2: the total energy $E_T$, gravitational potential energy $U_G$, translational kinetic energy $K_T$, and rotational kinetic energy $K_R$. The energy axes of your sketches are not required to be to scale. *(2pt)*

**A.9** Show that the components of the angular momentum $\mathbf{L}$ and angular velocity $\omega$ that are perpendicular to the $\hat{3}$ direction are proportional, i.e.
$$
\mathbf{L} \times \hat{3} = k(\omega \times \hat{3}), \tag{2}
$$
and find the proportionality constant $k$. *(0.5pt)*

Combining your answers to A.1 and A.2 with subsequent results will give you the magnitude $N$ of the normal force, as well as a system of equations, relating the Euler angles, the components $v_x$ and $v_y$ of the velocity at $A$, the unit vector for the axis of symmetry $\hat{3}$, and their time derivatives. This system is not integrable, but instead could be solved numerically.

Integrals of motion are quantities which remain constant, and can reduce the dimensionality of the system (i.e. number of simultaneous equations to solve, whether analytically or numerically). Typically quantities such as energy, momentum, and angular momentum are conserved in closed systems, and significantly simplify the problem.

**A.10** As you have seen, neither the energy nor the angular momentum are conserved for a Tippe top, due to a dissipative force and external torque. However, there is a related quantity known as Jellett's integral $\lambda$, which represents a component of the angular momentum that is conserved, i.e. some vector $\mathbf{v}$ such that $\lambda = \mathbf{L} \cdot \mathbf{v}$ is constant in time.

Use your understanding of the Tippe top and results found so far, to give an expression for such a vector $\mathbf{v}$. Show that the time derivative of $\lambda$ is zero. *(1.7pt)*

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1sU7aPmVeVI9xsx59jQ2KpythYDiPAhaa/view)

**Topic:** [[Rotational Dynamics]], [[Newtonian Mechanics]]
**Metodi:** [[Torque & Angular Momentum Analysis (metodo)|Torque & Angular Momentum Analysis]], [[Free-Body Diagram (metodo)|Free-Body Diagram]], [[Conservation Laws (metodo)|Conservation Laws]], [[Vector Decomposition (metodo)|Vector Decomposition]]
**Competenze:** [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Spinning Top (object)|Spinning Top]], [[Sphere (object)|Sphere]]


<div class="qlang-split" data-lang="it"></div>

**Tippe top**

### Parte A (10,0 punti)

Un trottola Tippe è un tipo speciale di trottola che può invertirsi spontaneamente una volta messa in rotazione. Si può modellare una trottola Tippe come una sfera di raggio $R$ troncata, a cui è stato aggiunto un stelo. Essa presenta simmetria rotazionale attorno a un asse che passa per lo stelo, il quale forma un angolo $\theta$ con la verticale. Come mostrato nella Figura 1(a), il suo centro di massa $C$ è disallineato dal suo centro geometrico $O$ di una quantità $\alpha R$ lungo il proprio asse di simmetria. La trottola Tippe entra in contatto con la superficie su cui poggia nel punto $A$; si assume che questa superficie sia piana e la si indica come pavimento. Data una certa serie di vincoli geometrici e purché venga fatta roteare abbastanza velocemente all'inizio, la trottola Tippe si inclinerà in modo che lo stelo punti sempre più verso il basso, finché non inizierà a ruotare sullo stelo stesso e alla fine si fermerà.

<!--fig:start-->
![[APhO_2019_theory_Q3_p1_f1.png]]
*Figura 1. Viste del Tippe top (a) di lato e (b) dall'alto.*
<!--fig:end-->

Sia $xyz$ il sistema di riferimento rotante definito in modo tale che $\hat{z}$ sia fermo e rivolto verso l'alto, e che l'asse di simmetria del trottola sia contenuto nel piano $xz$. Nella Figura 1 sono mostrate due viste della trottola Tippe: di lato e dall'alto. Come mostrato nella Figura 1(b), quando si guarda dall'alto, l'asse di simmetria della trottola è allineato con l'asse $x$.

La Figura 2 mostra il moto della trottola in diverse fasi dopo che ha iniziato a girare:
- **A.** fase I: immediatamente dopo che viene avviato inizialmente in rotazione, con $\theta \sim 0$
- **B.** fase II: poco dopo, essendo inclinato di un angolo di $0 < \theta < \tfrac{\pi}{2}$
- **C.** fase III: quando il fusto tocca per la prima volta il pavimento, con $\theta > \tfrac{\pi}{2}$
- **D.** fase IV: dopo l'inversione, quando la parte superiore ruota sul proprio stelo, con $\theta \sim \pi$
- **E.** fase V: nel suo stato finale, a riposo sul suo stelo $\theta = \pi$.

<!--fig:start-->
![[APhO_2019_theory_Q3_p2_f1.png]]
*Figura 2. Fasi da I a V del moto del trottolino Tippe, mostrate nel piano $xz$.*
<!--fig:end-->

Sia $XYZ$ il sistema di riferimento inerziale, in cui la superficie su cui poggia la cima si trova interamente nel piano $XY$. Il sistema di riferimento $xyz$ è definito come sopra ed è raggiunto a partire da $XYZ$ mediante una rotazione attorno all'asse $Z$ di $\phi$. La trasformazione dal sistema di riferimento $XYZ$ al sistema di riferimento $xyz$ è mostrata nella Figura 3(a). In particolare, $\hat{z} = \hat{Z}$.

<!--fig:start-->
![[APhO_2019_theory_Q3_p2_f2.png]]
*Figura 3. Trasformazioni tra sistemi di riferimento: (a) da $XYZ$ a $xyz$, e (b) da $xyz$ a 123.*
<!--fig:end-->

Qualsiasi moto rotatorio nello spazio tridimensionale può essere descritto dai tre angoli di Eulero $(\theta, \phi, \psi)$. Le trasformazioni tra il sistema di riferimento inerziale $XYZ$, il sistema di riferimento intermedio $xyz$ e il sistema di riferimento del trottolino $123$ possono essere intese in termini di questi angoli di Eulero.

Nella nostra descrizione del moto della trottola tippante, gli angoli $\theta$ e $\phi$ sono rispettivamente l'angolo zenitale e l'angolo azimutale standard, nelle coordinate polari sferiche. Nel sistema di riferimento $XYZ$, essi sono definiti come segue: $\theta$ è l'angolo formato dall'asse di simmetria della trottola rispetto all'asse verticale $Z$, e rappresenta quanto il suo stelo si discosti dalla verticale, mentre $\phi$ rappresenta la posizione angolare della trottola attorno all'asse $Z$, ed è definito come l'angolo tra il piano $XZ$ e il piano passante per i punti $O, A, C$ (ossia la proiezione verticale dell'asse di simmetria della trottola).

Il terzo angolo di Eulero $\psi$ descrive la rotazione del trottolino attorno al proprio asse di simmetria, cioè la sua "rotazione di spin", che ha velocità angolare $\dot{\psi}$.

Il sistema di riferimento del trottolino è definito come un nuovo sistema di riferimento rotante $123$, ottenuto ruotando $xyz$ di $\theta$ attorno a $\hat{y}$: 'inclinando' verso il basso l'asse $\hat{z}$ di $\theta$ per farlo coincidere con l'asse di simmetria $\hat{3}$ del trottolino. La trasformazione dal sistema di riferimento $xyz$ al sistema di riferimento $123$ è mostrata nella Figura 3(b). In particolare, $\hat{2} = \hat{y}$.

> **NOTA:** Per un sistema di riferimento $\tilde{K}$ che ruota nel sistema di riferimento inerziale $K$ con velocità angolare $\omega$, le derivate temporali di un vettore $\mathbf{A}$ nei due sistemi di riferimento $K$ e $\tilde{K}$ sono collegate mediante: > $$ > \left(\frac{\partial \mathbf{A}}{\partial t}\right)_K = \left(\frac{\partial \mathbf{A}}{\partial t}\right)_{\tilde{K}} + \omega \times \mathbf{A} \tag{1} > $$

Il moto che subisce un trottola Tippe è complesso: comporta l'evoluzione nel tempo dei tre angoli di Eulero, nonché le velocità traslazionali (o le posizioni) e il moto dell'asse di simmetria della trottola. Tutti questi parametri sono accoppiati. Per determinare il moto di una trottola Tippe, si utilizzerebbero strumenti standard, tra cui le leggi di Newton, per preparare il sistema di equazioni; poi si programmerebbe un computer per risolverle numericamente mediante simulazione.

In questa domanda, eseguirai la prima parte di questo processo, indagando la fisica del trottolino Tippe per impostare il sistema di equazioni.

L'attrito tra il pirottone Tippe e la superficie su cui si muove determina il moto del pirottone Tippe. Si assuma che il pirottone rimanga a contatto con il pavimento nel punto $A$ finché lo stelo non entra in contatto con il pavimento. Nel punto $A$ è in moto con velocità $\mathbf{v}_A$ rispetto al pavimento. Il coefficiente di attrito $\mu_k$ tra il pirottone e il pavimento è cinetico, con $|\mathbf{F}_f| = \mu_k N$, dove $\mathbf{F}_f = F_{f,x}\hat{x} + F_{f,y}\hat{y}$ è la forza di attrito e $N$ è il modulo della forza normale. Si assuma che inizialmente il pirottone venga messo in rotazione soltanto, cioè che non gli venga impresso alcun impulso traslatorio.

Sia $m$ la massa del trottolino Tippe. I suoi momenti d'inerzia sono: $I_3$ rispetto all'asse di simmetria, e $I_1 = I_2$ rispetto agli assi principali mutuamente perpendicolari. Sia $\mathbf{s}$ il vettore posizione del centro di massa, e sia $\mathbf{a} = \overrightarrow{CA}$ il vettore che va dal centro di massa al punto di contatto.

Salvo diversa indicazione, fornisci le risposte nel sistema di riferimento $xyz$ per ottenere il punteggio pieno. Tutti i momenti torcenti e la quantità di moto angolare sono considerati rispetto al centro di massa $C$, salvo diversa indicazione. Puoi esprimere le risposte in termini di $N$. Fatta eccezione per la parte A.8, devi considerare solo il cappello quando $\theta < \tfrac{\pi}{2}$, e il fusto non è a contatto con il pavimento.

**A.1** Determina la forza esterna totale $\mathbf{F}_{\text{ext}}$ che agisce sul trottola Tippe. Disegna il diagramma del corpo libero della trottola, proiettato su ciascuno dei piani $xz$ e $xy$. Indica la direzione di $\mathbf{v}_A$ nello spazio previsto, sul tuo diagramma nel piano $xy$. *(1 pt)*

**A.2** Determina il momento torcente esterno totale $\tau_{\text{ext}}$ sul trottola Tippe rispetto al centro di massa. *(0.8 pt)*

**A.3** Data la condizione di contatto, cioè $(\mathbf{s} + \mathbf{a}) \cdot \hat{z} = 0$, dimostrare che la velocità in $A$ non ha componente nella direzione $z$, cioè possiamo scrivere $\mathbf{v}_A = v_x\hat{x} + v_y\hat{y}$. *(0.4pt)*

**A.4** Determinare la velocità angolare totale $\omega$ del trottolone rotante attorno al suo centro di massa $C$ in termini delle derivate temporali degli angoli di Eulero:
$$\dot{\theta} = \frac{d\theta}{dt}, \quad \dot{\phi} = \frac{d\phi}{dt}, \quad \text{and} \quad \dot{\psi} = \frac{d\psi}{dt}.$$ Utilizza la Figura 3 se è utile. Fornisci la tua risposta nel telaio $xyz$ e nel telaio $123$. *(0.8 pt)*

**A.5** Determina l'energia totale di un trottola Tippe in rotazione, in termini di derivate temporali degli angoli di Eulero, $v_x$ e $v_y$. Per ottenere punteggio parziale, puoi lasciare la risposta in termini di $\dot{\mathbf{s}} = \dfrac{d\mathbf{s}}{dt}$. *(1pt)*

**A.6** Determina la velocità di variazione del momento angolare rispetto all'asse $z$. *(0.4pt)*

**A.7** Quale/i forza/e compie/compiono lavoro contro la gravità? Trova un'espressione per la velocità di variazione istantanea dell'energia del trottola: puoi lasciare la risposta in termini di $\mathbf{v}_A$. Identifica e identifica le componenti della forza e della coppia che causano/no le variazioni in termini di energia in A.5. *(1.4pt)*

**A.8** Abbozza qualitativamente, sul foglio delle risposte, i seguenti termini energetici in funzione del tempo, durante il moto del cappello attraverso le cinque fasi da I a V mostrate nella Figura 2: l'energia totale $E_T$, l'energia potenziale gravitazionale $U_G$, l'energia cinetica traslazionale $K_T$ e l'energia cinetica rotazionale $K_R$. Non è richiesto che gli assi energetici dei tuoi abbozzi siano in scala. *(2pt)*

**A.9** Dimostrare che le componenti della quantità di moto angolare $\mathbf{L}$ e della velocità angolare $\omega$ perpendicolari alla direzione $\hat{3}$ sono proporzionali, cioè
$$ \mathbf{L} \times \hat{3} = k(\omega \times \hat{3}), \tag{2} $$ e determina la costante di proporzionalità $k$. *(0.5pt)*

Combinando le tue risposte ad A.1 e A.2 con i risultati successivi, otterrai la grandezza $N$ della forza normale, nonché un sistema di equazioni che mette in relazione gli angoli di Eulero, le componenti $v_x$ e $v_y$ della velocità in $A$, il vettore unitario per l'asse di simmetria $\hat{3}$ e le loro derivate temporali. Questo sistema non è integrabile, ma potrebbe invece essere risolto numericamente.

Gli integrali del moto sono grandezze che rimangono costanti e possono ridurre la dimensionalità del sistema (ossia il numero di equazioni simultanee da risolvere, sia in modo analitico sia numerico). Tipicamente, grandezze come l'energia, la quantità di moto e il momento angolare sono conservate nei sistemi chiusi e semplificano notevolmente il problema.

**A.10** Come si è visto, né l'energia né il momento angolare sono conservati per un trottola Tippe, a causa di una forza dissipativa e di una coppia esterna. Tuttavia, esiste una grandezza correlata nota come integrale di Jellett $\lambda$, che rappresenta una componente del momento angolare conservata, cioè un certo vettore $\mathbf{v}$ tale che $\lambda = \mathbf{L} \cdot \mathbf{v}$ è costante nel tempo.

Utilizzando la tua comprensione del trottola tippente e i risultati ottenuti finora, fornisci un'espressione per un tale vettore $\mathbf{v}$. Dimostra che la derivata temporale di $\lambda$ è nulla. *(1.7pt)*

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1sU7aPmVeVI9xsx59jQ2KpythYDiPAhaa/view)

**Topic:** [[Rotational Dynamics]], [[Newtonian Mechanics]]
**Metodi:** [[Torque & Angular Momentum Analysis (metodo)|Torque & Angular Momentum Analysis]], [[Free-Body Diagram (metodo)|Free-Body Diagram]], [[Conservation Laws (metodo)|Conservation Laws]], [[Vector Decomposition (metodo)|Vector Decomposition]]
**Competenze:** [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Spinning Top (object)|Spinning Top]], [[Sphere (object)|Sphere]]
