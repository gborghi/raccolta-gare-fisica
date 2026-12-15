---
title: IPhO 2025 — Sperimentale — Q1
tipo: prova
tags:
  - kg/prova
  - paese/international
  - comp/IPhO
description: >-
  IPhO 2025 — Sperimentale — Q1: 1 quesito (International, Internazionale).
  Argomenti principali: Electromagnetism, Magnetism, Oscillations & Waves.
---
<div class="atom-reader" data-prova="exam-experiment-q1"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="IPhO 2025 — Sperimentale — Q1 — Quesito 1" data-tags="kg/prova,paese/International,comp/IPhO,tipo-gara/individuale,livello/internazionale,difficolta/5,multidisciplina/multi,topic/magnetism,topic/oscillations-e-waves,topic/electromagnetism,argomento/meccanica,object/magnet,object/coil,object/wire,object/battery,object/magnetic-dipole"></span>

<div class="qlang-switch" data-default="it"></div>



## Misura del campo magnetico terrestre (10 punti)

### Introduzione

Si misura la componente orizzontale del campo magnetico terrestre. Un magnete viene prima caratterizzato con una bilancia di Gouy, e poi usato per la misura del campo. In tutto il problema le incertezze si ricavano solo dagli interpolamenti, non dai singoli punti sperimentali.

### Elenco del materiale

La figura 1 mostra l’attrezzatura. Il numero di pezzi, se è maggiore di uno, è tra parentesi quadre. Se qualcosa non funziona, chiedete aiuto.

- (a) Magneti [3]. Uno è fissato al sensore di forza (b) e non va tolto. Un altro è inserito nella navicella (f) e non va tolto finché non è indicato. Il terzo si usa in A.5. I magneti si considerano identici.
- (b) Sensore di forza. Collegato all’Arduino (c), misura la forza lungo il proprio asse, indicata con $m_f$, in grammi-forza («g»): è la forza che una massa di 1 grammo subisce sulla superficie terrestre, con $g_0=9{,}81\,\mathrm{m\cdot s^{-2}}$. Uno dei magneti (a) è fissato al sensore. Ogni volta che lo si riaccende, il display si azzera, qualunque sia la situazione. Non va soggetto a forze superiori a 200 grammi. Va disimballato con cura.
- (c) Arduino con display digitale. Alimenta le bobine (e) e misura forza e campo magnetico, visualizzati direttamente in grammi-forza («g») e in mT. La pila (j) che alimenta l’Arduino va nello slot (i); la pila (j) che alimenta le bobine (e) nello slot (ii). Attenzione alla polarità. Il sensore di forza (b) e il sensore di campo (d) vanno negli slot (iv) e (iii); i cavi di alimentazione delle bobine nello slot (v). Un interruttore (vi) chiude il circuito delle bobine (lo segnala un LED); la corrente si regola in (vii).
- (d) Sensore di campo magnetico con righello. Collegato all’Arduino (c), misura il campo $B_z$ lungo la direzione $\vec{e}_z$ del righello, in mT.
- (e) Bobine in configurazione anti-Helmholtz, avvolte in versi opposti. Vanno collegate in serie all’amperometro (g) e all’Arduino (c), e generano il campo magnetico.
- (f) Supporto metallico su base di legno, con navicella sospesa in cui è inserito all’inizio un magnete (a), e con i riferimenti angolari. Il montaggio è descritto sotto.
- (g) Multimetro. Si usa solo come amperometro, portata 10 A. Se resta inattivo si spegne: per riaccenderlo bisogna riportarlo su «OFF». Non usare i due cavi forniti nella custodia del multimetro.
- (h) Fili elettrici [3].
- (i) Righello da 40 cm.
- (j) Pile da 9 V [3]. La capacità è dell’ordine di $300\,\mathrm{mA\cdot h}$.
- (k) Cronometro.
- (l) Pasta adesiva. Si può usare in tutto il problema.

Figura 2. Uso dei sensori dentro le bobine anti-Helmholtz.

### Uso dei sensori collegati all’Arduino (figura 2)

Il sensore di campo (d) scorre nelle bobine (e) come in (i), e misura il campo sull’asse. La posizione $z=0$ del sensore è quella di (ii); $z$ cresce quando il sensore entra nelle bobine.

Il sensore di forza (b) si inserisce nelle bobine come in (iii); poi si ruota l’insieme come in (iv), in modo che il trasduttore sia verticale. I fili vanno fatti passare nelle scanalature previste.

### Montaggio dell’attrezzatura (f) (figura 3)

Si monta solo prima della parte B, con un filo di 34 cm.

- Inserire il palo metallico (f0a) nella piastra di legno con i piedini di plastica (f0b): è il supporto (f0).
- Il pezzo (f1) sta in basso e segna l’angolo della navicella. Fissare il braccio (f1b) al palo con una vite (f4), poi fissarvi il pezzo (f1a) con una seconda vite (f4).
- Il pezzo (f2) sta in alto e regge il filo della navicella. Fissare il braccio (f2b) al palo con una vite (f4), poi inserirvi il pezzo (f2a).
- Per la navicella (f3), inserire la sbarra di inerzia (f3b) e uno stuzzicadente (f3c) nel supporto (f3a), nel quale un magnete (a) è già inserito. Far passare il filo della navicella nel pezzo (f2a) e fissarlo con una vite (f4). Ruotando (f2a) si cambia l’angolo a cui il filo è attaccato. Lo stuzzicadente serve a leggere con precisione la posizione angolare della navicella.

Figura 3. Montaggio della navicella sul supporto metallico. I pezzi (f1a), (f1b), (f2a), (f2b) e (f3a) sono mostrati da due angoli. Le viti di plastica (f4) sono quattro, identiche.

## Parte A. Bilancia di Gouy e momento magnetico

### Modello

Il magnete si tratta come un dipolo di momento magnetico $\vec{m}_{\mathrm{m}}$. La forza su un dipolo $\vec{m}_{\mathrm{m}}=m_{\mathrm{m}}\vec{e}_z$ in un campo $\vec{B}=B(z)\vec{e}_z$ è

$$
\vec{F}(z)=m_{\mathrm{m}}\frac{\mathrm{d}B(z)}{\mathrm{d}z}\,\vec{e}_z. \tag{1}
$$

Quando nelle bobine anti-Helmholtz circola una corrente $i$, il campo lungo il versore $\vec{e}_z$ dell’asse di rivoluzione è

$$
\vec{B}(z)=\alpha i(z-z_0)\vec{e}_z. \tag{2}
$$

La (2) vale solo vicino al centro dell’apparecchio, $z=z_0$.

### Campo magnetico nelle bobine

**A.1.** Stimare numericamente il tempo di funzionamento tipico $\tau$ di una delle pile usate nell’esperimento, con una corrente dell’ordine di 2 A. (0,2 pt)

Il risultato va tenuto presente nei protocolli successivi: le bobine si usano solo nella parte A. Se serve, c’è una pila di riserva.

Inserire il sensore di campo nelle bobine, come nella figura 2. La stessa figura identifica la posizione del sensore.

**A.2.** A corrente fissa $i_0\simeq 1{,}0\,\mathrm{A}$, misurare e riportare in grafico il campo $B_z$ in funzione della posizione $z$ del sensore sull’asse delle bobine. Individuare l’intervallo più ampio $[z_{\min},z_{\max}]$ in cui il campo è, sperimentalmente, lineare con la posizione. (0,8 pt)

**A.3.** Con il sensore in due posizioni $(z_1,z_2)$ di questa regione lineare, tracciare una curva che verifichi la dipendenza di $\vec{B}$ dalla corrente data dalla (2), e determinare $\alpha$ con la sua incertezza. (0,9 pt)

### Bilancia di Gouy

Togliere il sensore di campo dalle bobine e inserirvi con cura il sensore di forza, come nella figura 2, facendo passare i fili nelle scanalature.

**A.4.** Misurare la forza in grammi-forza $m_f$ in funzione della corrente $i$. Tracciare il grafico adatto e determinare il momento magnetico $m_{\mathrm{m}}$ del magnete, con l’incertezza. (0,8 pt)

### Altra misura del momento magnetico

Nell’approssimazione di dipolo, il campo di un magnete di momento $m_{\mathrm{m}}$ sul suo asse di rivoluzione $z$ è

$$
B_z(z)=\frac{\mu_0 m_{\mathrm{m}}}{2\pi(z-z_a)^{3}}, \tag{3}
$$

dove $z_a$ non è necessariamente il centro geometrico del magnete, e $\mu_0=4\pi\times 10^{-7}\,\mathrm{H\cdot m^{-1}}$.

**A.5.** Misurare il campo $B_z$ lungo l’asse di rivoluzione del magnete libero, in funzione della distanza $z$. Tracciare una curva che verifichi il modello (3) e ne mostri gli scostamenti sperimentali. Ricavarne un nuovo valore di $m_{\mathrm{m}}$, con l’incertezza. (1,3 pt)

**A.6.** Dai due risultati di A.4 e A.5, proporre un valore sperimentale finale di $m_{\mathrm{m}}$, con l’incertezza. (0,2 pt)

## Parte B. Il campo magnetico terrestre

### Modello

Si studia ora l’oscillazione del magnete in un piano orizzontale, per stimare la componente orizzontale $B_e$ del campo terrestre. Si vedano la figura 3 e le istruzioni di montaggio. La navicella (f3), con il magnete, è soggetta a due momenti rispetto all’asse verticale.

- Il momento del filo, $\Gamma_f=-(C_f/L)(\theta-\theta_0)$, dove $C_f$ è una costante, $L$ è la lunghezza totale del filo tra i due attacchi, e $\theta_0$ è l’angolo a cui il filo non è torto.
- Il momento del campo magnetico terrestre, $\Gamma_e=-m_{\mathrm{m}}B_e\sin(\theta-\theta_e)$, dove $\theta_e$ è la posizione angolare del campo terrestre.

Se $J$ è il momento d’inerzia incognito dell’insieme navicella e magnete rispetto all’asse verticale, il teorema del momento angolare dà

$$
J\frac{\mathrm{d}^{2}\theta}{\mathrm{d}t^{2}}=\Gamma_f+\Gamma_e=-\frac{C_f}{L}(\theta-\theta_0)-m_{\mathrm{m}}B_e\sin(\theta-\theta_e). \tag{4}
$$

Quando vale $\sin(\theta-\theta_e)\simeq\theta-\theta_e$, il moto è un’oscillazione sinusoidale di periodo $T$.

In questa parte la pasta adesiva (l) si può modellare in qualunque forma e attaccare agli altri pezzi.

Attenzione: per non essere disturbati da campi esterni, il magnete va tenuto ad almeno 20 cm da ogni oggetto metallico e da ogni sorgente magnetica, compresi gli altri magneti.

### Montaggio e prima misura

Per le domande da B.1 a B.5, il filo è lungo $L=34\,\mathrm{cm}$ e non è torto. Si comincia supponendo che il momento del filo sia trascurabile rispetto a quello del campo terrestre: l’ipotesi si riprenderà dopo.

Per allineare $\theta_0$ a $\theta_e$, si usa il pezzo (f2a) e si regola $\theta_0$ in modo che la navicella (f3) non ruoti quando si toglie il magnete. Poi si reinserisce il magnete e si lascia $\theta_0$ invariato fino a B.5.

**B.1.** Proporre un protocollo sperimentale per determinare $B_e$. Indicare le grandezze che si misureranno e le loro unità. Riportarle su uno schema dettagliato e collegarle, con un’equazione, a quelle delle istruzioni. Per ogni grandezza, dire se nel protocollo è fissa (F) o variabile (V). (0,3 pt)

**B.2.** Con il protocollo precedente, tracciare un grafico e determinare un primo valore di $B_e$, con l’incertezza. (1,1 pt)

### Il momento del filo

**B.3.** Con $L=34\,\mathrm{cm}$, studiare il moto della navicella senza magnete e determinare $C_f$, con l’incertezza sperimentale: una misura di periodo per due configurazioni del sistema. Scrivere l’equazione che lega $C_f$ alle grandezze misurate. (0,7 pt)

**B.4.** Dalle misure precedenti, scrivere l’espressione e calcolare la lunghezza critica $L_c$ alla quale i fattori di ampiezza $C_f/L$ e $m_{\mathrm{m}}B_e$ dei momenti $\Gamma_f$ e $\Gamma_e$ sono uguali. In B.2, qual era il rapporto $(C_f/L)/(m_{\mathrm{m}}B_e)$? Scegliere tra gli intervalli $[0\,\%,\,1\,\%[$, $[1\,\%,\,5\,\%[$, $[5\,\%,\,20\,\%[$, $[20\,\%,\,50\,\%[$, $[50\,\%,\,\infty[$. (0,3 pt)

### Misura in regime statico

Si propone ora una misura statica del campo terrestre. Reinserire il magnete nella navicella. Con il pezzo (f2a) della figura 3 si regola la posizione angolare $\theta_0$, e il filo si torce.

**B.5.** Sempre con $L=34\,\mathrm{cm}$, tracciare il grafico adatto per studiare come la posizione di equilibrio del magnete $\theta_{\mathrm{eq}}$ dipende dall’angolo $\theta_0$, e determinare un secondo valore di $B_e$, con l’incertezza. (1,1 pt)

**B.6.** Variare la lunghezza $L$ e ripetere lo studio precedente per altre due lunghezze, in modo da verificare la dipendenza del momento del filo da $L$. Con un grafico finale che raccolga tutte le dipendenze, determinare un nuovo valore di $B_e$, con l’incertezza. (2,3 pt)

<!--fig:start-->
**p.1** — Fotografie dell'attrezzatura sperimentale
![[_attachments/exam-experiment-Q1/exam-experiment-Q1_p1_f1.png]]
<!--fig:end-->

<!--fig:start-->
**p.2** — Sensori con bobine di Helmholtz
![[_attachments/exam-experiment-Q1/exam-experiment-Q1_p2_f2.png]]
<!--fig:end-->

<!--fig:start-->
**p.3** — Installazione del pod sul supporto metallico
![[_attachments/exam-experiment-Q1/exam-experiment-Q1_p3_f3.png]]
<!--fig:end-->

**Topic:** [[Magnetism]], [[Oscillations & Waves]], [[Electromagnetism]]
**Metodi:** [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Graph Linearization (metodo)|Graph Linearization]], [[Simple Harmonic Motion Analysis (metodo)|Simple Harmonic Motion Analysis]], [[Torque & Angular Momentum Analysis (metodo)|Torque & Angular Momentum Analysis]], [[Error Propagation (metodo)|Error Propagation]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Graph Linearization (competenza)|Graph Linearization]], [[Error Propagation (competenza)|Error Propagation]]
**Objects:** [[Magnet (object)|Magnet]], [[Coil (object)|Coil]], [[Wire (object)|Wire]], [[Battery (object)|Battery]], [[Magnetic Dipole (object)|Magnetic Dipole]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1AkUD_JZL-OMyVaNUJoJQPZiftnNf1EwA/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/1psHRX2DWCBW373Tc5I_tmI3MlK7YSpXc/view)


<div class="qlang-split" data-lang="en"></div>

Experiment Q1-1 English (Official) Earth's Magnetic Field Measurement (10 Points) Introduction This problem aims to measure the horizontal component of the Earth's magnetic field. A magnet will first be characterized using a so-called Gouy balance, before being used to measure this magnetic field. In the entire problem, uncertainties are expected to be determined only from the fits and not from the individual experimental points. Equipment List Fig. 1. Photographs of all equipment. The list of equipment is given below and illustrated in Fig. 1. The number of items is indicated between [] when it is greater than one. Students should ask for help if something appears not to be working. • (a) Magnets [3]. One magnet is attached to the force sensor (b) and should not be removed. Another magnet is inserted into the pod (f) and should not be removed until specified. The last one will be used in A.5. All magnets are supposed to be identical. • (b) Force sensor. Connected to the Arduino (c), this sensor measures the force along its axis, denoted mf, in gram-force ("g"), which is the force experienced by a 1-gram mass on the Earth's surface in the gravity field (g0 = $9.81m\cdots-2$). One of the magnets (a) is attached to it. Each time it is switched back on, the sensor display is reset to 0, regardless of the situation. This sensor must not be subjected to forces in excess of 200 grams. It needs to be unpacked carefully. • (c) Arduino with digital display. This element is used to power the coils (e) and to perform force and magnetic field measurements, displayed directly in gram-force ("g") and mT. The battery (j) powering the Arduino must be connected to slot (i), and the battery (j) powering the coils (e) to slot (ii) (pay attention to connection polarity). The force sensor (b) and magnetic field sensor (d) should be connected to slots (iv) and (iii) respectively, and the coil power cables to slots (v). A switch (vi) closes the coil supply circuit (indicated by an LED), whose electric current can be controlled in (vii).

Experiment Q1-2 English (Official) • (d) Magnetic field sensor with ruler. Connected to the Arduino (c), this probe measures the field Bz along the direction $-\to$ ez of the ruler, in mT. • (e) Coils in anti-Helmholtz configuration (wound in opposite directions). These coils must be connected in series with the ammeter (g) and to the Arduino (c) to create a magnetic field. • (f) Metallic stand on a wooden base, with suspended pod where a magnet (a) is initially inserted, and with angle markers. The detailed assembly of this device is explained below. • (g) Multimeter. Only used as an ammeter at the 10A range. If left inactive, the multimeter switches off, and must be switched back on by returning it to the “OFF” position. Do not use the two cables supplied in the multimeter case. • (h) Electric wires [3]. • (i) 40 cm ruler. • (j) 9V batteries [3]. Their capacity is of the order of $300mA\cdot h$. • (k) Chronometer. • (l) Adhesive paste. Can be used for the entire problem. Fig. 2. Use of sensors inside the anti-Helmholtz coils. Use of sensors interfaced with the Arduino (Fig. 2) The magnetic field sensor (d) can slide in the coils (e) as shown in (i), while measuring the field on their axis. The z = 0 position for the sensor is shown in (ii), and z increases as it moves inside the coils. The force sensor (b) is inserted into the coils as shown in (iii), before turning the coil as in (iv) so that the transducer is vertical. To do this, be sure to route the electrical wires through the gutters provided. Installation of equipment (f) (Fig. 3), to be mounted only before starting part B, with a 34 cm wire • Insert the metal post (f0a) into the wooden plate with plastic feet (f0b) to form the stand (f0). • The part (f1) is located on the lower part and marks the angle of the pod. Install the arm (f1b) on the metal post by means of a screw (f4), then fix the part (f1a) on it with a second screw (f4). • The part (f2) is located on the upper part and holds the wire supporting the pod. Install the arm (f2b) on the metal post by means of a screw (f4), then insert the part (f2a) on it. • To build the pod (f3), insert the inertia bar (f3b) and a toothpick (f3c) into the carrier part (f3a) on which a magnet (a) is already inserted. Insert the wire supporting the pod into the part (f2a), and secure it with a screw (f4). Turning part (f2a) changes the angle at which the wire is attached. The toothpick allows to precisely measure the angular position of the pod.

Experiment Q1-3 English (Official) Fig. 3. Installation of the pod on the metallic stand. Parts (f1a), (f1b), (f2a), (f2b), and (f3a) are shown from two different angles. There are four identical (f4) plastic screws. Part A. Gouy balance and magnetic moment Modeling We assume that a magnet can be treated as a magnetic dipole of magnetic moment $-\to$ mm. The force experienced by such a dipole of magnetic moment $-\to$ mm = $mm-\to$ ezin a magnetic field $-\to$ B= $B(z)-\to$ ezis $-\to$ F(z) = mm dB(z) dz $-\to$ ez. (1) When an electric current iflows through the anti-Helmholtz coils, the field $-\to$ Balong the unit vector $-\to$ ezof revolution axis is $-\to$ B(z) = $αi(z-z0)-\to$ ez. (2) This equation is only valid near the center of the device, denoted by z= z0. Magnetic field in the coils
A.1
Numerically estimate the typical operating time τ of one of the batteries used in the experiment, with an electric current of the order of 2 A. 0.2 pt This result must be taken into account when developing the protocols later on, knowing that the coils are only used in part A. Note that a spare battery is available if required.

Experiment Q1-4 English (Official) Insert the magnetic field sensor into the coils, as shown in Fig 2. See also this figure for the identification of the sensor position in the coils.
A.2
At a fixed electric current i0 $\simeq1.0A$, measure and plot the magnetic field Bz as a function of the position z of the sensor on the axis of the coils. Identify the largest region [zmin,zmax] where the magnetic field is experimentally linear with respect to position. 0.8pt
A.3
By placing the sensor at two positions (z1,z2) in this region of linear dependency, draw a curve to verify the electric current dependency of $-\to$ B given by equation (2), and determine the value of α, with its uncertainty. 0.9pt Gouy balance Remove the magnetic field sensor from the coils, and carefully place the force sensor inside, as described in Fig. 2, with particular attention to the placement of electrical wires in the gutters.
A.4
Perform experimental measurements of the gram-force mf as a function of current i. Draw an appropriate plot to determine the value of the magnetic moment mm of the magnet, with its uncertainty. 0.8pt Alternative measurement of the magnetic moment In the dipolar approximation, the magnetic field of a magnet of magnetic moment mm on its revolution axis z is Bz(z) = μ0mm $2π(z-za)3$ , (3) where za is not necessarily the geometric center of the magnet, and where μ0 = $4π10-7 H\cdot m-1$.
A.5
Measure the magnetic field Bz along the revolution axis of the free magnet as a function of distance z. Draw a curve to verify the model given by Eq. (3), showing its experimental deviations. Deduce a new value for mm, with uncertainty. 1.3pt
A.6
Given the two results obtained in A.4 and A.5, propose a final experimental value of mm with its uncertainty. 0.2pt Part B. Determining the earth's magnetic field Modeling We now study the oscillating motion of the magnet in a horizontal plane to estimate the value of the horizontal component Be of the Earth's magnetic field, see Fig. 3 and the assembly instructions above Fig.3. The pod (f3), containing the magnet, is subjected to two torques around the vertical axis: • the torque of the wire, modeled as Γf = $-Cf$ $L(θ-θ0$), where Cf is a constant and L the total length between the two attachments of the wire, and θ0 corresponds to the angle for which the wire is not twisted,

Experiment Q1-5 English (Official) • the torque of the Earth’s magnetic fiel

<!--fig:start-->
**p.1** — Photographs of the experimental equipment
![[_attachments/exam-experiment-Q1/exam-experiment-Q1_p1_f1.png]]
<!--fig:end-->

<!--fig:start-->
**p.2** — Sensors with Helmholtz coils
![[_attachments/exam-experiment-Q1/exam-experiment-Q1_p2_f2.png]]
<!--fig:end-->

<!--fig:start-->
**p.3** — Installation of the pod on the metal support
![[_attachments/exam-experiment-Q1/exam-experiment-Q1_p3_f3.png]]
<!--fig:end-->

**Topic:** [[Magnetism]], [[Oscillations & Waves]], [[Electromagnetism]]
**Metodi:** [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Graph Linearization (metodo)|Graph Linearization]], [[Simple Harmonic Motion Analysis (metodo)|Simple Harmonic Motion Analysis]], [[Torque & Angular Momentum Analysis (metodo)|Torque & Angular Momentum Analysis]], [[Error Propagation (metodo)|Error Propagation]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Graph Linearization (competenza)|Graph Linearization]], [[Error Propagation (competenza)|Error Propagation]]
**Objects:** [[Magnet (object)|Magnet]], [[Coil (object)|Coil]], [[Wire (object)|Wire]], [[Battery (object)|Battery]], [[Magnetic Dipole (object)|Magnetic Dipole]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1AkUD_JZL-OMyVaNUJoJQPZiftnNf1EwA/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/1psHRX2DWCBW373Tc5I_tmI3MlK7YSpXc/view)
