---
title: IPhO 2025 — Teorica — Q3
tipo: prova
tags:
  - kg/prova
  - paese/international
  - comp/IPhO
description: >-
  IPhO 2025 — Teorica — Q3: 4 quesiti (International, Internazionale). Argomenti
  principali: Thermodynamics, Fluid Mechanics, Newtonian Mechanics.
---
<div class="atom-reader" data-prova="exam-theory-q3"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="IPhO 2025 — Teorica — Q3 — Quesito 1" data-tags="kg/prova,paese/International,comp/IPhO,tipo-gara/individuale,livello/internazionale,difficolta/5,multidisciplina/multi,topic/fluid-mechanics,topic/thermodynamics,topic/oscillations-e-waves,argomento/meccanica,object/bubble,object/tank-container"></span>

<div class="qlang-switch" data-default="en"></div>



1. A glass filled with champagne.

Part A. Nucleation, growth and rise of bubbles

Immediately after opening a bottle of champagne at temperature $T_0 = 20\ ^\circ\text{C}$ , we fill a glass. The pressure in the liquid is $P_0$ and its temperature stays constant at $T_0$. The concentration $c_\ell$ of dissolved CO2 exceeds the equilibrium concentration and we study the nucleation of a CO2 bubble. We note $a$ its radius and $P_b$ its inner pressure.

A.1
Express the pressure $P_b$ in terms of $P_0$, $a$ and $\sigma$.
0.2pt

In the liquid, the concentration of dissolved CO2 depends on the distance to the bubble. At long distance we recover the value $c_\ell$ and we note $c_b$ the concentration close to the bubble surface. According to Henry's law, $c_b = k_H P_b$. We furthermore assume in all the problem that bubbles contain only CO2.
Since $c_\ell \neq c_b$, CO2 molecules diffuse from areas of high to low concentration. We assume also that any molecule from the liquid phase reaching the bubble surface is transferred to the vapour.

A.2
Express the critical radius $a_c$ above which a bubble is expected to grow in terms
of $P_0$, $\sigma$, $c_\ell$ and $c_0$ where $c_0 = k_H P_0$. Calculate numerically $a_c$ for $c_\ell = 4c_0$.
0.5pt

In practice, bubbles mainly grow from pre-existing gas cavities. Consider then a bubble with initial radius
$a_0 \approx 40\ \mu\text{m}$. The number of moles of CO2 transferred at the bubble's surface per unit area and time is noted
$j$. Two models are possible for $j$.
• model (1) $j = \dfrac{D}{a}(c_\ell - c_b)$ where $D$ is the diffusion coefficient of CO2 in the liquid.
• model (2) $j = K(c_\ell - c_b)$ where $K$ is a constant here.
Experimentally, the bubble radius $a(t)$ is found to depend on time as shown in Fig. 2. Here $c_\ell \approx 4c_0$, and since bubbles are large enough to be visible, the excess pressure due to surface tension can be neglected and $P_b \approx P_0$.

A.3
Express the number of CO2 moles in the bubble $n_c$ in terms of $a$, $P_0$, $T_0$ and ideal
gas constant $R$. Find $a(t)$ for both models. Indicate which model explains the
experimental results in Fig. 2. Depending on your answer, calculate numerically $K$ or $D$.
1.2pt

Fig. 2. Time evolution of CO2 bubble radius in a glass of champagne (adapted from [1]).
Eventually bubbles detach from the bottom of the glass and continue to grow while rising. Fig. 3. shows
a train of bubbles. The bubbles of the train have the same initial radius and are emitted at a constant
frequency $f_b = 20\ \text{Hz}$.
$z$, $\vec{u}_z$, $\vec{g}_0$, 1 mm
Fig. 3. A train of bubbles. The photo is rotated horizontally for the page layout (adapted from
[1]).
For the range of velocities studied here, the drag force $F$ on a bubble of radius $a$ moving at velocity $v$ in a
liquid of dynamic viscosity $\eta$ is given by Stokes' law $F = 6\pi\eta a v$. Measurements show that at any moment
in time, the bubble can be assumed to be travelling at its terminal velocity.

A.4
Give the expression of the main forces exerted on a vertically rising bubble.
Obtain the expression of $v(a)$. Give a numerical estimate of $\eta$ using $\rho_\ell$, $g_0$ and
quantities measured on Fig. 3.
0.8pt

The quasi-stationary growth of bubbles with rate $q_a = \dfrac{da}{dt}$ still applies during bubble rise.

A.5
Express the radius $a_{H_\ell}$ of a bubble reaching the free surface in terms of height
travelled $H_\ell$, growth rate $q_a = \dfrac{da}{dt}$, and any constants you may need. Assume
$a_{H_\ell} \gg a_0$ and $q_a$ constant, and give the numerical value of $a_{H_\ell}$ with $H_\ell = 10\ \text{cm}$
and $q_a$ corresponding to Fig. 2.
0.5pt

There are $N_b$ nucleation sites of bubbles. Assume that the bubbles are nucleated at a constant frequency
$f_b$ at the bottom of a glass of champagne (height $H_\ell$ for a volume $V_\ell$), with $a_0$ still negligible. Neglect
diffusion of CO2 at the free surface.

A.6
Write the differential equation for $c_\ell(t)$. Obtain from this equation the characteristic time $\tau$ for the decay of the concentration of dissolved CO2 in the liquid.
1.1pt

Part B. Acoustic emission of a bursting bubble

Small bubbles are nearly spherical as they reach the free surface. Once the liquid film separating the
bubble from the air thins out sufficiently, a circular hole of radius $r$ forms in the film and, driven by
surface tension, opens very quickly (Fig. 4. left). The hole opens at constant speed $v_f$ (Fig. 4. right). The
film outside the rim remains still, with constant thickness $h$.

Fig. 4. (Left) ($\alpha$) Bubble at the surface: (1) liquid, (2) air at pressure $P_0$ and (3), CO2 at pressure
$P_b$, ($\beta$) and ($\gamma$) retraction of the liquid film, where the rim is in dark blue, ($\delta$) bubble collapse.
(Right) Retraction of the liquid film at time $t$. Top: sketch of the pierced film seen from above.
Bottom: cross-section of the rim and the retracting film. During $dt$ the rim accumulates nearby
liquid (dotted).
Due to dissipative processes, only half of the difference of the surface energy between $t$ and $t+dt$ of the
rim and the accumulated liquid is transformed into kinetic energy. We further assume that the variation
of the surface of the rim is negligible compared to that of the film.

B.1
Express $v_f$ in terms of $\rho_\ell$, $\sigma$ and $h$.
1.1pt

Fig. 5. (Left) a Helmholtz resonator. (Right) a bubble as
an oscillator.
When the film bursts, it releases internal
pressure and emits a sound. We model
this acoustic emission by a Helmholtz resonator: a cavity open to the atmosphere
at $P_0$ through a bottleneck aperture of
area $S$ (Fig. 5. left). In the neck, a mass
$m_p$ makes small amplitude position oscillations due to the pressure forces it experiences as the gas in the cavity expands
or compresses adiabatically.
The gravity force on $m_p$ is negligible compared to
pressure forces. Let $V_0$ be the volume of
gas under the mass $m_p$ for $P = P_0$ as $z = 0$.

B.2
Express the frequency of oscillation $f_0$ of $m_p$. Hint: for $\varepsilon \ll 1$, $(1+\varepsilon)^\alpha \approx 1+\alpha\varepsilon$.
1.1pt

The Helmholtz model may be used for a bubble of radius $a$. $V_0$ is the volume of the closed bubble. From
litterature, the mass of the equivalent of the piston is $m_p = 8\rho_g r^3/3$ where $r$ is the radius of the circular
aperture and $\rho_g = 1.8\ \text{kg}\cdot\text{m}^{-3}$ is the density of the gas (Fig. 5. right). During the bursting process, $r$ goes
from 0 to $r_c$, given by $r_c = \dfrac{2}{\sqrt{3}} a^2 \dfrac{\rho_\ell g_0}{\sigma}$. At the same time, the frequency of emitted sound increases until
a maximum value of $40\ \text{kHz}$ and the bursting time is $t_b = 3\times10^{-2}$ ms.

B.3
Find the radius $a$ and the thickness $h$ of the champagne film separating the
bubble from the atmosphere.
1.1pt

Part C. Popping champagne

In a bottle, the total quantity of CO2 is $n_T = 0.2\ \text{mol}$, either dissolved in the volume $V_L = 750\ \text{mL}$ of liquid
champagne, or as a gas in the volume $V_G = 25\ \text{mL}$ under the cork (Fig. 6. left). $V_G$ contains only CO2.
The equilibrium between both CO2 phases follows Henry's Law. We suppose that the fast gaseous CO2
expansion when the bottle is opened, is adiabatic and reversible. Ambient temperature $T_0$ and pressure
$P_0 = 1\ \text{bar}$ are constant.

Fig. 6. Left: traditional bottleneck: (1) surrounding air, (2) cork stopper, (3) headspace, (4)
liquid champagne. Right: Two phenomena observed while opening the bottle at two different
temperatures (adapted from [2]).

C.1
Give the numerical value of the pressure $P_i$ of gaseous CO2 in the bottle for
$T_0 = 6\ ^\circ\text{C}$ and $T_0 = 20\ ^\circ\text{C}$.
0.4pt

Another step of champagne production (not described here) leads to the following values of $P_i$ that we
will use for the next questions: $P_i = 4.69\ \text{bar}$ at $T_0 = 6\ ^\circ\text{C}$ and $P_i = 7.45\ \text{bar}$ at $T_0 = 20\ ^\circ\text{C}$.
During bottle opening, two different phenomena can be observed, depending on $T_0$ (Fig. 6. right).
• either a blue fog appears, due to the formation of solid CO2 crystals (but water condensation is
inhibited);
• or a grey-white fog appears, due to water vapor condensation in the air surrounding the bottleneck.
In this latter case, there is no formation of CO2 solid crystals.
The saturated vapor pressure $P^{\text{CO2}}_{\text{sat}}$ for the CO2 solid/gas transition follows : $\log_{10}\left(\dfrac{P^{\text{CO2}}_{\text{sat}}}{P_0}\right) = A - \dfrac{B}{T+C}$ with
$T$ in K, $A = 6.81$, $B = 1.30\times10^3$ K and $C = -3.49$ K.

C.2
Give the numerical value $T_f$ of the CO2 gas at the end of the expansion, af

<!--fig:start-->
**p.1** — Bicchiere riempito di champagne
![[_attachments/exam-theory-Q3/exam-theory-Q3_p1_f1.png]]
<!--fig:end-->

<!--fig:start-->
**p.2** — Raggio della bolla di CO2 nel tempo
![[_attachments/exam-theory-Q3/exam-theory-Q3_p2_f2.png]]
<!--fig:end-->

<!--fig:start-->
**p.2** — Treno di bolle in salita
![[_attachments/exam-theory-Q3/exam-theory-Q3_p2_f3.png]]
<!--fig:end-->

<!--fig:start-->
**p.3** — Bolla che scoppia in superficie, calotta sferica
![[_attachments/exam-theory-Q3/exam-theory-Q3_p3_f4.png]]
<!--fig:end-->

<!--fig:start-->
**p.4** — Risonatore di Helmholtz
![[_attachments/exam-theory-Q3/exam-theory-Q3_p4_f5.png]]
<!--fig:end-->

**Topic:** [[Fluid Mechanics]], [[Thermodynamics]], [[Oscillations & Waves]]
**Metodi:** [[Ideal Gas Law (metodo)|Ideal Gas Law]], [[Differential Equations (metodo)|Differential Equations]], [[Hydrostatic Equilibrium (metodo)|Hydrostatic Equilibrium]], [[Simple Harmonic Motion Analysis (metodo)|Simple Harmonic Motion Analysis]], [[Conservation of Energy (metodo)|Conservation of Energy]], [[Continuity Equation (metodo)|Continuity Equation]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Experimental Data Analysis (competenza)|Experimental Data Analysis]]
**Objects:** [[Bubble (object)|Bubble]], [[Tank-Container (object)|Tank/Container]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1hG6fb-vBIyfJsv1_MKEsQcARXufWaq6G/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/1HENXB2FVaGcLTN46WfrSwZAnBwO-sMEJ/view)


<div class="qlang-split" data-lang="it"></div>

1. Un bicchiere pieno di champagne.

Parte A. Nucleazione, crescita e ascesa delle bolle

Subito dopo aver aperto una bottiglia di champagne a una temperatura di $T_0 = 20\ ^\circ\text{C}$, riempiamo un bicchiere. La pressione nel liquido è $P_0$ e la sua temperatura rimane costante a $T_0$. La concentrazione $c_\ell$ del CO2 disciolto supera la concentrazione di equilibrio e studiamo la nucleazione di una bolla di CO2. Notiamo $a$ il suo raggio e $P_b$ la sua pressione interna.

A.1
Esprimi la pressione $P_b$ in funzione di $P_0$, $a$ e $\sigma$. 0.2pt

Nel liquido, la concentrazione di CO2 disciolta dipende dalla distanza dalla bolla. A grande distanza si recupera il valore $c_\ell$ e si indica con $c_b$ la concentrazione vicino alla superficie della bolla. Secondo la legge di Henry, $c_b = k_H P_b$. Inoltre, in tutto il problema si assume che le bolle contengano solo CO2. Poiché $c_\ell \neq c_b$, le molecole di CO2 diffondono dalle zone ad alta concentrazione verso quelle a bassa concentrazione. Si assume inoltre che qualsiasi molecola della fase liquida che raggiunga la superficie della bolla venga trasferita nel vapore.

A.2
Esprimi il raggio critico $a_c$, al di sopra del quale ci si aspetta che una bolla cresca, in termini di $P_0$, $\sigma$, $c_\ell$ e $c_0$, dove $c_0 = k_H P_0$. Calcola numericamente $a_c$ per $c_\ell = 4c_0$. 0.5pt

In pratica, le bolle crescono principalmente a partire da cavità gassose preesistenti. Si consideri quindi una bolla con raggio iniziale $a_0 \approx 40\ \mu\text{m}$. Il numero di moli di CO2 trasferite sulla superficie della bolla per unità di area e di tempo è indicato con $j$. Per $j$ sono possibili due modelli. • modello (1) $j = \dfrac{D}{a}(c_\ell - c_b)$, dove $D$ è il coefficiente di diffusione del CO2 nel liquido. • modello (2) $j = K(c_\ell - c_b)$, dove $K$ è qui una costante. Sperimentalmente, si riscontra che il raggio della bolla $a(t)$ dipende dal tempo come mostrato in Fig. 2. Qui $c_\ell \approx 4c_0$, e poiché le bolle sono abbastanza grandi da essere visibili, si può trascurare la pressione in eccesso dovuta alla tensione superficiale e $P_b \approx P_0$.

A.3
Esprimi il numero di moli di CO2 nella bolla $n_c$ in funzione di $a$, $P_0$, $T_0$ e della costante dei gas ideali $R$. Determina $a(t)$ per entrambi i modelli. Indica quale modello spiega i risultati sperimentali in Fig. 2. A seconda della tua risposta, calcola numericamente $K$ o $D$. 1.2pt

Fig. 2. Evoluzione nel tempo del raggio della bolla di CO2 in un bicchiere di champagne (adattato da [1]). Alla fine le bolle si staccano dal fondo del bicchiere e continuano a crescere mentre salgono. La Fig. 3 mostra una catena di bolle. Le bolle della catena hanno lo stesso raggio iniziale e vengono emesse con una frequenza costante $f_b = 20\ \text{Hz}$. $z$, $\vec{u}_z$, $\vec{g}_0$, 1 mm Fig. 3. Una catena di bolle. La foto è ruotata orizzontalmente per la impaginazione della pagina (adattato da [1]). Per l'intervallo di velocità studiato qui, la forza di trascinamento $F$ su una bolla di raggio $a$ che si muove a velocità $v$ in un liquido di viscosità dinamica $\eta$ è data dalla legge di Stokes $F = 6\pi\eta a v$. Le misurazioni mostrano che, in qualsiasi istante, si può supporre che la bolla si stia muovendo alla sua velocità terminale.

A.4
Dai l'espressione delle forze principali agenti su una bolla che sale verticalmente. Ottieni l'espressione di $v(a)$. Fornisci una stima numerica di $\eta$ utilizzando $\rho_\ell$, $g_0$ e le grandezze misurate in Fig. 3. 0.8pt

Durante la salita delle bolle, continua a valere la crescita quasi stazionaria delle bolle con tasso $q_a = \dfrac{da}{dt}$.

A.5
Esprimi il raggio $a_{H_\ell}$ di una bolla che raggiunge la superficie libera in funzione dell'altezza percorsa $H_\ell$, del tasso di crescita $q_a = \dfrac{da}{dt}$ e di eventuali costanti di cui tu possa aver bisogno. Supponi che $a_{H_\ell} \gg a_0$ e $q_a$ siano costanti, e fornisci il valore numerico di $a_{H_\ell}$ con $H_\ell = 10\ \text{cm}$ e $q_a$ corrispondenti alla Fig. 2. 0.5pt

Ci sono $N_b$ siti di nucleazione delle bolle. Si assuma che le bolle si nucleino con una frequenza costante $f_b$ sul fondo di un calice di champagne (altezza $H_\ell$ per un volume $V_\ell$), con $a_0$ ancora trascurabile. Si trascuri la diffusione della CO2 alla superficie libera.

A.6
Scrivere l'equazione differenziale per $c_\ell(t)$. A partire da questa equazione, ottenere il tempo caratteristico $\tau$ per il decadimento della concentrazione di CO2 disciolta nel liquido. 1.1pt

Parte B. Emissione acustica di una bolla che scoppia

Le bolle piccole sono quasi sferiche quando raggiungono la superficie libera. Una volta che il film liquido che separa la bolla dall'aria si assottiglia sufficientemente, nel film si forma un foro circolare di raggio $r$ che, spinto dalla tensione superficiale, si apre molto rapidamente (Fig. 4, a sinistra). Il foro si apre a velocità costante $v_f$ (Fig. 4, a destra). Il film all'esterno del bordo rimane fermo, con spessore costante $h$.

Fig. 4. (A sinistra) ($\alpha$) Bolla in superficie: (1) liquido, (2) aria a pressione $P_0$ e (3) CO2 a pressione $P_b$, ($\beta$) e ($\gamma$) ritrazione della pellicola liquida, dove il bordo è di colore blu scuro, ($\delta$) collasso della bolla. (A destra) Ritrazione della pellicola liquida al tempo $t$. In alto: schizzo della pellicola perforata visto dall'alto. In basso: sezione trasversale del bordo e della pellicola in ritrazione. Durante $dt$, il bordo accumula liquido nelle vicinanze (a tratti). A causa dei processi dissipativi, solo metà della differenza di energia di superficie tra $t$ e $t+dt$ del bordo e del liquido accumulato viene trasformata in energia cinetica. Si assume inoltre che la variazione della superficie del bordo sia trascurabile rispetto a quella della pellicola.

B.1
Esprimi $v_f$ in funzione di $\rho_\ell$, $\sigma$ e $h$. 1.1pt

Fig. 5. (A sinistra) un risonatore di Helmholtz. (A destra) una bolla come oscillatore. Quando la pellicola si rompe, rilascia la pressione interna ed emette un suono. Modelliamo questa emissione acustica mediante un risonatore di Helmholtz: una cavità aperta all'atmosfera in $P_0$ attraverso un'apertura ristretta di area $S$ (Fig. 5, a sinistra). Nel collo, una massa $m_p$ compie oscillazioni di posizione di piccola ampiezza a causa delle forze di pressione che subisce mentre il gas nella cavità si espande o si comprime adiabaticamente. La forza di gravità su $m_p$ è trascurabile rispetto alle forze di pressione. Sia $V_0$ il volume del gas sotto la massa $m_p$ per $P = P_0$ come $z = 0$.

B.2
Esprimi la frequenza di oscillazione $f_0$ di $m_p$. Suggerimento: per $\varepsilon \ll 1$, $(1+\varepsilon)^\alpha \approx 1+\alpha\varepsilon$. 1.1pt

Il modello di Helmholtz può essere utilizzato per una bolla di raggio $a$. $V_0$ è il volume della bolla chiusa. Dalla letteratura, la massa dell'equivalente del pistone è $m_p = 8\rho_g r^3/3$, dove $r$ è il raggio dell'apertura circolare e $\rho_g = 1.8\ \text{kg}\cdot\text{m}^{-3}$ è la densità del gas (Fig. 5, a destra). Durante il processo di scoppio, $r$ va da 0 a $r_c$, dato da $r_c = \dfrac{2}{\sqrt{3}} a^2 \dfrac{\rho_\ell g_0}{\sigma}$. Allo stesso tempo, la frequenza del suono emesso aumenta fino a raggiungere un valore massimo di $40\ \text{kHz}$, e il tempo di scoppio è di $t_b = 3\times10^{-2}$ ms.

B.3
Trova il raggio $a$ e lo spessore $h$ della pellicola di champagne che separa la bolla dall'atmosfera. 1.1pt

Parte C. Lo spumante che scoppia

In una bottiglia, la quantità totale di CO2 è $n_T = 0.2\ \text{mol}$, oppure disciolta nel volume $V_L = 750\ \text{mL}$ di champagne liquido, oppure sotto forma di gas nel volume $V_G = 25\ \text{mL}$ sotto il tappo (Fig. 6, a sinistra). $V_G$ contiene solo CO2. L'equilibrio tra le due fasi di CO2 segue la legge di Henry. Si suppone che la rapida espansione del CO2 gassoso all'apertura della bottiglia sia adiabatica e reversibile. La temperatura ambiente $T_0$ e la pressione $P_0 = 1\ \text{bar}$ sono costanti.

Fig. 6. A sinistra: collo di bottiglia tradizionale: (1) aria circostante, (2) tappo di sughero, (3) spazio di testa, (4) champagne liquido. A destra: due fenomeni osservati durante l'apertura della bottiglia a due temperature diverse (adattato da [2]).

C.1
Indicare il valore numerico della pressione $P_i$ del CO2 gassoso nella bottiglia per $T_0 = 6\ ^\circ\text{C}$ e $T_0 = 20\ ^\circ\text{C}$. 0.4pt

Un'altra fase della produzione dello champagne (non descritta qui) porta ai seguenti valori di $P_i$ che utilizzeremo per le prossime domande: $P_i = 4.69\ \text{bar}$ a $T_0 = 6\ ^\circ\text{C}$ e $P_i = 7.45\ \text{bar}$ a $T_0 = 20\ ^\circ\text{C}$. Durante l'apertura della bottiglia, a seconda di $T_0$, si possono osservare due fenomeni diversi (Fig. 6, a destra). • O compare una nebbia blu, dovuta alla formazione di cristalli solidi di CO2 (ma la condensazione dell'acqua è inibita); • Oppure compare una nebbia grigio-bianca, dovuta alla condensazione del vapore acqueo nell'aria che circonda il collo della bottiglia. In quest'ultimo caso, non si formano cristalli solidi di CO2. La pressione di vapore saturo $P^{\text{CO2}}_{\text{sat}}$ per la transizione solido/gas del CO2 è data da: $\log_{10}\left(\dfrac{P^{\text{CO2}}_{\text{sat}}}{P_0}\right) = A - \dfrac{B}{T+C}$, con $T$ in K, $A = 6.81$, $B = 1.30\times10^3$ K e $C = -3.49$ K.

C.2
Dai il valore numerico $T_f$ del gas CO2 alla fine dell'espansione, af

<!--fig:start-->
**p.1** — Calice riempito di champagne
![[_attachments/exam-theory-Q3/exam-theory-Q3_p1_f1.png]]
<!--fig:end-->

<!--fig:start-->
**p.2** — Raggio della bolla di CO2 nel tempo
![[_attachments/exam-theory-Q3/exam-theory-Q3_p2_f2.png]]
<!--fig:end-->

<!--fig:start-->
**p.2** — Treno di bolle in salita
![[_attachments/exam-theory-Q3/exam-theory-Q3_p2_f3.png]]
<!--fig:end-->

<!--fig:start-->
**p.3** — Bolla che scoppia in superficie, calotta sferica
![[_attachments/exam-theory-Q3/exam-theory-Q3_p3_f4.png]]
<!--fig:end-->

<!--fig:start-->
**p.4** — Risonatore di Helmholtz
![[_attachments/exam-theory-Q3/exam-theory-Q3_p4_f5.png]]
<!--fig:end-->

**Topic:** [[Fluid Mechanics]], [[Thermodynamics]], [[Oscillations & Waves]]
**Metodi:** [[Ideal Gas Law (metodo)|Ideal Gas Law]], [[Differential Equations (metodo)|Differential Equations]], [[Hydrostatic Equilibrium (metodo)|Hydrostatic Equilibrium]], [[Simple Harmonic Motion Analysis (metodo)|Simple Harmonic Motion Analysis]], [[Conservation of Energy (metodo)|Conservation of Energy]], [[Continuity Equation (metodo)|Continuity Equation]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Experimental Data Analysis (competenza)|Experimental Data Analysis]]
**Objects:** [[Bubble (object)|Bubble]], [[Tank-Container (object)|Tank/Container]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1hG6fb-vBIyfJsv1_MKEsQcARXufWaq6G/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/1HENXB2FVaGcLTN46WfrSwZAnBwO-sMEJ/view)



<span class="atom-split" id="q02" data-atom="q02" data-title="IPhO 2025 — Teorica — Q3 — Quesito 2" data-tags="kg/prova,paese/International,comp/IPhO,tipo-gara/individuale,livello/internazionale,difficolta/5,multidisciplina/mono,topic/thermodynamics,argomento/meccanica"></span>

<div class="qlang-switch" data-default="en"></div>



2. At $T_0 = 6\ ^\circ\text{C}$ a blue fog appears while opening the bottle.

**Topic:** [[Thermodynamics]]
**Metodi:** [[First Law of Thermodynamics (metodo)|First Law of Thermodynamics]], [[Thermodynamic Cycle Analysis (metodo)|Thermodynamic Cycle Analysis]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** —
**Fonte:** [Testo (PDF) — p.5](https://drive.google.com/file/d/1hG6fb-vBIyfJsv1_MKEsQcARXufWaq6G/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/1HENXB2FVaGcLTN46WfrSwZAnBwO-sMEJ/view)


<div class="qlang-split" data-lang="it"></div>

2. A $T_0 = 6\ ^\circ\text{C}$, durante l'apertura della bottiglia, compare una nebbia blu.

**Topic:** [[Thermodynamics]]
**Metodi:** [[First Law of Thermodynamics (metodo)|First Law of Thermodynamics]], [[Thermodynamic Cycle Analysis (metodo)|Thermodynamic Cycle Analysis]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** —
**Fonte:** [Testo (PDF) — p.5](https://drive.google.com/file/d/1hG6fb-vBIyfJsv1_MKEsQcARXufWaq6G/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/1HENXB2FVaGcLTN46WfrSwZAnBwO-sMEJ/view)



<span class="atom-split" id="q03" data-atom="q03" data-title="IPhO 2025 — Teorica — Q3 — Quesito 3" data-tags="kg/prova,paese/International,comp/IPhO,tipo-gara/individuale,livello/internazionale,difficolta/5,multidisciplina/mono,topic/thermodynamics,argomento/meccanica"></span>

<div class="qlang-switch" data-default="en"></div>



3. At $T_0 = 20\ ^\circ\text{C}$ a grey-white fog appears while opening the bottle.

**Topic:** [[Thermodynamics]]
**Metodi:** [[First Law of Thermodynamics (metodo)|First Law of Thermodynamics]], [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** —
**Fonte:** [Testo (PDF) — p.5](https://drive.google.com/file/d/1hG6fb-vBIyfJsv1_MKEsQcARXufWaq6G/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/1HENXB2FVaGcLTN46WfrSwZAnBwO-sMEJ/view)


<div class="qlang-split" data-lang="it"></div>

3. A $T_0 = 20\ ^\circ\text{C}$, durante l'apertura della bottiglia, compare una nebbia grigio-bianca.

**Topic:** [[Thermodynamics]]
**Metodi:** [[First Law of Thermodynamics (metodo)|First Law of Thermodynamics]], [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** —
**Fonte:** [Testo (PDF) — p.5](https://drive.google.com/file/d/1hG6fb-vBIyfJsv1_MKEsQcARXufWaq6G/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/1HENXB2FVaGcLTN46WfrSwZAnBwO-sMEJ/view)



<span class="atom-split" id="q04" data-atom="q04" data-title="IPhO 2025 — Teorica — Q3 — Quesito 4" data-tags="kg/prova,paese/International,comp/IPhO,tipo-gara/individuale,livello/internazionale,difficolta/5,multidisciplina/bi,topic/newtonian-mechanics,topic/thermodynamics,argomento/meccanica,object/tank-container,object/projectile"></span>

<div class="qlang-switch" data-default="en"></div>



4. At $T_0 = 20\ ^\circ\text{C}$ a blue fog appears while opening the bottle.
0.7pt

During bottle opening, the cork stopper pops out. We now determine the maximum height $H_c$ it reaches.
Assume that the friction force $F$ due to the bottleneck on the cork stopper is $F = \alpha A$ where $A$ is the area
of contact and $\alpha$ is a constant to determine. Initially, the pressure force slightly overcomes the friction
force. The cork's mass is $m = 10\ \text{g}$, its diameter $d = 1.8\ \text{cm}$ and the length of the cylindrical part initially
stuck in the bottleneck is $\ell_0 = 2.5\ \text{cm}$. Once the cork has left the bottleneck, you can neglect the net
pressure force.

C.3
Give the numerical value of $H_c$ if the external temperature is $T_0 = 6\ ^\circ\text{C}$.
1.3pt

[1] Liger-Belair et al, Am. J. Enol. Vitic., Vol. 50, No. 3 (1999).
[2] Liger-Belair et al., Sc. Reports 7, 10938 (2017).

<!--fig:start-->
**p.4** — Apertura della bottiglia, tappo che salta
![[_attachments/exam-theory-Q3/exam-theory-Q3_p4_f6.png]]
<!--fig:end-->

**Topic:** [[Newtonian Mechanics]], [[Thermodynamics]]
**Metodi:** [[Free-Body Diagram (metodo)|Free-Body Diagram]], [[Kinematic Equations (metodo)|Kinematic Equations]], [[Energy Conservation Method (metodo)|Energy Conservation Method]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]]
**Objects:** [[Tank-Container (object)|Tank/Container]], [[Projectile (object)|Projectile]]
**Fonte:** [Testo (PDF) — p.5](https://drive.google.com/file/d/1hG6fb-vBIyfJsv1_MKEsQcARXufWaq6G/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/1HENXB2FVaGcLTN46WfrSwZAnBwO-sMEJ/view)


<div class="qlang-split" data-lang="it"></div>

4. A $T_0 = 20\ ^\circ\text{C}$, durante l'apertura della bottiglia, compare una nebbia blu.
0,7 pt

Durante l'apertura della bottiglia, il tappo di sughero schizza fuori. Ora determiniamo l'altezza massima $H_c$ che raggiunge. Si assuma che la forza di attrito $F$ esercitata dal collo della bottiglia sul tappo di sughero sia $F = \alpha A$, dove $A$ è l'area di contatto e $\alpha$ è una costante da determinare. Inizialmente, la forza di pressione supera di poco la forza di attrito. La massa del tappo è $m = 10\ \text{g}$, il suo diametro è $d = 1.8\ \text{cm}$ e la lunghezza della parte cilindrica inizialmente incastrata nel collo della bottiglia è $\ell_0 = 2.5\ \text{cm}$. Una volta che il tappo è uscito dal collo della bottiglia, si può trascurare la forza di pressione netta.

C.3
Indica il valore numerico di $H_c$ se la temperatura esterna è $T_0 = 6\ ^\circ\text{C}$. 1,3 pt

[1] Liger-Belair et al., Am. J. Enol. Vitic., vol. 50, n. 3 (1999). [2] Liger-Belair et al., Sc. Reports 7, 10938 (2017).

<!--fig:start-->
**p.4** — Apertura della bottiglia, tappo che salta
![[_attachments/exam-theory-Q3/exam-theory-Q3_p4_f6.png]]
<!--fig:end-->

**Topic:** [[Newtonian Mechanics]], [[Thermodynamics]]
**Metodi:** [[Free-Body Diagram (metodo)|Free-Body Diagram]], [[Kinematic Equations (metodo)|Kinematic Equations]], [[Energy Conservation Method (metodo)|Energy Conservation Method]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]]
**Objects:** [[Tank-Container (object)|Tank/Container]], [[Projectile (object)|Projectile]]
**Fonte:** [Testo (PDF) — p.5](https://drive.google.com/file/d/1hG6fb-vBIyfJsv1_MKEsQcARXufWaq6G/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/1HENXB2FVaGcLTN46WfrSwZAnBwO-sMEJ/view)
