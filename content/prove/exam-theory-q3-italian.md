---
title: IPhO 2018 — Teorica — Q3
tipo: prova
tags:
  - kg/prova
  - paese/international
  - comp/IPhO
description: >-
  IPhO 2018 — Teorica — Q3: 1 quesito (International, Internazionale). Argomenti
  principali: Circuits, Elasticity & Materials, Fluid Mechanics.
---
<div class="atom-reader" data-prova="exam-theory-q3-italian"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="IPhO 2018 — Teorica — Q3 — Quesito 1" data-tags="kg/prova,paese/International,comp/IPhO,tipo-gara/individuale,livello/internazionale,difficolta/5,multidisciplina/multi,topic/fluid-mechanics,topic/circuits,topic/elasticity-e-materials,argomento/meccanica,object/pipe-tube,object/capacitor,object/inductor,object/resistor,object/membrane"></span>

<div class="qlang-switch" data-default="it"></div>



Theory
Q3-1
Italian (Italy)
Fisica dei Sistemi Viventi (10 punti)
Dati: pressione atmosferica normale, P0 = 1.013 $\times$ 105 Pa = 760 mmHg
Part A. La fisica del flusso sanguigno (4.5 punti)
In questa parte analizzerai due modelli semplificati del flusso sanguigno nei vasi.
I vasi sanguigni sono approssimativamente di forma cilindrica, ed è noto che per un flusso stazionario,
non turbolento di un fluido incomprimibile in un cilindro rigido, la differenza di pressione del fluido alle
due estremità del cilindro è data da
$\Delta P=$ 8lη
πr4 Q,
(1)
dove le rsono la lunghezza e il raggio del cilindro, ηè la viscosità del fluido e Qè la portata volumetrica,
cioè il volume del fluido che attraversa la sezione trasversale del cilindro per unità di tempo.
Questa espressione è spesso sufficiente per fornire il corretto ordine di grandezza della differenza di
pressione nel vaso, anche senza prendere in considerazione le variazioni periodiche del flusso, la compressibilità del vaso e la sua forma irregolare, ed il fatto che il sangue non è semplicemente un fluido ma
una miscela di cellule e plasma. Inoltre, questa espressione ha la stessa forma della legge di Ohm, con
la portata volumetrica corrispondente alla corrente, la differenza di pressione alla tensione, e il fattore
R= 8lη
πr4 alla resistenza.
Considera per esempio la rete simmetrica di arteriole (piccole arterie) illustrata nella Figura 1 che porta
il sangue ad una distesa di capillari di un tessuto. In questa rete, ad ogni biforcazione un vaso è diviso
in due identici vasi. Tuttavia, i vasi di livello più alto sono più sottili e più corti: supponi che i raggi e le
lunghezze dei vasi in due livelli consecutivi, ie i+ 1 , siano collegati tra loro in modo che ri+1 = ri/21/3 e
che li+1 = li/21/3.
Figura 1. Rete di arteriole.

Theory
Q3-2
Italian (Italy)
A.1
Ricava un’espressione per la portata volumetrica, Qi, in un vaso del livello i, in
funzione del numero totale di livelli N, della viscosità η, del raggio r0 e lunghezza l0 del primo vaso, e della differenza $\Delta P=$ P0 $-Pcap$ tra la pressione delle
arteriole del livello 0, P0, e la pressione della distesa dei capillari Pcap.
1.3pt
A.2
Calcola il valore numerico della portata volumetrica Q0dell’arteriola al livello 0,
se il suo raggio è 6.0 $\times 10-5$ m e la sua lunghezza è 2.0 $\times 10-3$ m. Supponi che la
pressione all’entrata dell’arteriola sia 55 mmHg e che la rete di vasi abbia N=
6 livelli che collegano questa arteriola alla distesa di capillari alla pressione di
30 mmHg. Ipotizza che la viscosità del sangue sia η= 3.5 $\times 10-3$ kg $m-1 s-1$.
Esprimi il risultato in ml/h.
0.5pt
Un vaso sanguigno come circuito RLC
L’approssimazione di vaso rigido cilindrico è insufficiente per diverse ragioni. E’ di particolare importanza
includere la dipendenza dal tempo del flusso e considerare la variazione di diametro del vaso che avviene
quando la pressione varia durante il pompaggio ciclico del sangue prodotto dal cuore. Inoltre, è stato
osservato che nei vasi più grandi la pressione del sangue varia in modo significativo durante un ciclo,
mentre in quelli più piccoli l’ampiezza delle oscillazioni della pressione è molto inferiore, e che il flusso è
quasi indipendente dal tempo.
Quando la pressione aumenta all’interno di un singolo vaso elastico, avverrà un aumento del suo diametro, permettendo così di immagazzinare più fluido nel vaso, e di scaricarlo invece quando la pressione
diminuisce. Per questo motivo, il comportamento elastico di un vaso può essere simulato aggiungendo
un condensatore alla nostra descrizione iniziale. Inoltre, quando consideriamo la dipendenza dal tempo
della portata volumetrica, si deve tenere presente l’inerzia del fluido che è proporzionale alla sua densità ρ= 1.05 $\times$ 103 kg $m-3$. Questa inerzia può essere descritta come un’induttanza nel nostro modello.
Nella Figura 2 il modello di un singolo vaso è rappresentato da un circuito equivalente. La capacità e
l’induttanza equivalenti sono date da
C= 3lπr3
2Eh
and L= 9lρ
4πr2 ,
(2)
rispettivamente, dove hè lo spessore della parete del vaso ed Eil modulo di Young dell’arteria, un coefficiente che descrive la deformazione del tessuto del vaso quando una forza viene applicata. Il modulo
di Young ha la stessa unità di misura della pressione ed è dell’ordine di E= 0.06 MPa per le arteriole.
Figura 2. Circuito equivalente di un singolo vaso.

Theory
Q3-3
Italian (Italy)
A.3
Calcola, in regime stazionario, l’ampiezza della pressione in uscita dal vaso, Pout,
in funzione dell’ampiezza della pressione in ingresso, Pin, la resistenza equivalente, R, l’induttanza Le la capacità C, per un flusso di pulsazione ω. Stabilisci la condizione tra η, ρ, E, h, re laffinché, per valori bassi della pulsazione ,
l’ampiezza di oscillazione della pressione in uscita sia inferiore a quella di Pin.
2.0pt
A.4
Per la rete di vasi in A.2 stima lo spessore massimo hdella parete dell’arteriola in modo che la condizione stabilita in A.3 sia soddisfatta (ipotizza che hsia
indipendente dal livello).
0.7pt
Parte B. Crescita di un tumore (5.5 punti)
La crescita di un tumore è un processo molto complesso dove i meccanismi biologici di selezione naturale
e proliferazione delle cellule sono intrecciati con la fisica. In questo problema considereremo un modello
semplificato per la crescita di un tumore che descrive l’aumento della pressione comunemente osservata
nei tumori solidi.
Consideriamo un gruppo di cellule sane che formano un tessuto circondato da una membrana inestensibile, che costringe il tessuto a mantenere sempre la stessa forma: una sfera di raggio R (Figura
3).
Figure 3. Tumore semplificato.
Inizialmente il tessuto non presenta sforzi residui, cioè la pressione in ogni punto è uguale a quella
atmosferica.
All’istante t= 0, un tumore inizia a crescere nel centro di questa sfera e, man mano che cresce, la pressione all’interno del tessuto aumenta. Considera che entrambi i tessuti (sani cioè normali, N, e il tumore,
T) siano comprimibili in modo che le loro densità, ρN e ρT, crescano linearmente con la pressione:
ρN = ρ0 (1 + p
KN
) ,
ρT = ρ0 (1 + p
KT
) ,
(3)
dove ρ0 è la densità del tessuto a riposo, pè la differenza di pressione rispetto alla pressione atmosferica
e KN , KT i moduli di compressibilità (moduli di massa) dei tessuti normali e tumorali, rispettivamente. In
generale, i tumori sono più rigidi e quindi hanno un modulo di massa più elevato.

Theory
Q3-4
Italian (Italy)
B.1
La massa delle cellule sane non viene alterata dalla crescita del tumore. Calcola
il rapporto tra il volume del tumore e il volume totale del tessuto, v= VT/V, in
funzione del rapporto tra la massa del tumore (MT) e la massa del tessuto sano
(MN), μ= MT/MN e il rapporto tra i moduli di massa, κ= KN/KT.
1.0pt
L’ipertermia è talvolta impiegata assieme alla chemioterapia e alla radioterapia nel trattamento del cancro. Con l’ipertermia, le cellule cancerogene sono selettivamente riscaldate dalla normale temperatura
del corpo umano , 37 oC, fino ad una temperatura superiore a 43 oC, inducendo la loro morte. I ricercatori stanno attualmente sviluppando dei nanotubi di carbonio ricoperti con speciali proteine in grado di
legarsi alle cellule tumorali. Quando il tessuto è irradiato con radiazione nel vicino infrarosso, i nanotubi
la assorbono in misura molto maggiore rispetto ai tessuti circostanti e quindi possono essere riscaldati
selettivamente così come le cellule tumorali a cui sono attaccati.
Supponi che il tumore, le cellule sane e il tessuto circostante abbiano una conduttività termica costante
k, cioè nella geometria di questo problema, l’energia che attraversa una superficie sferica di raggio r
per unità di tempo e per unità di area sia uguale a kvolte la derivata della temperatura rispetto ad rI
nanotubi sono uniformemente distribuiti all’interno del volume del tumore e sono in grado di rilasciare
una potenza Pdi energia termica per unità di volume. Supponiamo che la temperatura sia uguale alla
normale temperatura corporea umana molto lontana da quella del tumore.
B.2

<!--fig:start-->
**p.1** — Rete di arteriole ad albero binario
![[_attachments/exam-theory-Q3-italian/exam-theory-Q3-italian_p1_f1.png]]
<!--fig:end-->

<!--fig:start-->
**p.2** — Circuito RLC equivalente di un vaso
![[_attachments/exam-theory-Q3-italian/exam-theory-Q3-italian_p2_f2.png]]
<!--fig:end-->

<!--fig:start-->
**p.3** — Tumore semplificato a cerchi concentrici
![[_attachments/exam-theory-Q3-italian/exam-theory-Q3-italian_p3_f3.png]]
<!--fig:end-->

**Topic:** [[Fluid Mechanics]], [[Circuits]], [[Elasticity & Materials]]
**Metodi:** [[Equivalent Circuit Reduction (metodo)|Equivalent Circuit Reduction]], [[Differential Equations (metodo)|Differential Equations]], [[Stress-Strain Analysis (metodo)|Stress-Strain Analysis]], [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Pipe-Tube (object)|Pipe/Tube]], [[Capacitor (object)|Capacitor]], [[Inductor (object)|Inductor]], [[Resistor (object)|Resistor]], [[Membrane (object)|Membrane]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1McQnuA40HwJW0-TuY1R67g1KRbAVRCQG/view)


<div class="qlang-split" data-lang="en"></div>

Theory Q3-1 Italian (Italy) Physics of Living Systems (10 points) Data: normal atmospheric pressure, P0 = 1.013 $\times$ 105 Pa = 760 mmHg Part A. The Physics of Blood Flow (4.5 points) In this part, you will analyze two simplified models of blood flow in vessels. Blood vessels are approximately cylindrical in shape, and it is known that for steady, non-turbulent flow of an incompressible fluid in a rigid cylinder, the pressure difference of the fluid across the two ends of the cylinder is given by $\Delta P=$ 8lη πr4 Q, (1), where l is the length and r is the radius of the cylinder, η is the viscosity of the fluid, and Q is the volumetric flow rate, that is, the volume of fluid passing through the cross-section of the cylinder per unit time. This expression is often sufficient to give the correct order of magnitude of the pressure difference in the vessel, even without taking into account the periodic variations in flow, the compressibility of the vessel and its irregular shape, and the fact that blood is not simply a fluid but a mixture of cells and plasma. Moreover, this expression has the same form as Ohm's law, with the volumetric flow rate corresponding to current, the pressure difference corresponding to voltage, and the factor R = 8lη πr4 corresponding to resistance. Consider, for example, the symmetric network of arterioles (small arteries) illustrated in Figure 1, which carries blood to an array of capillaries in a tissue. In this network, at each bifurcation, one vessel splits into two identical vessels. However, the vessels at the higher level are thinner and shorter: suppose that the radii and lengths of the vessels at two consecutive levels, i and i+1, are related such that ri+1 = ri/21/3 and li+1 = li/21/3. Figure 1. Arteriole network.

Theory Q3-2 Italian (Italy)
A.1
Derive an expression for the volumetric flow rate, Qi, in a vessel at level i, as a function of the total number of levels N, the viscosity η, the radius r0 and length l0 of the first vessel, and the difference $\Delta P=$ P0 $-Pcap$ between the arteriolar pressure at level 0, P0, and the capillary bed pressure Pcap. 1.3pt
A.2
Calculate the numerical value of the volumetric flow rate Q0 of the arteriole at level 0, if its radius is 6.0 $\times 10-5$ m and its length is 2.0 $\times 10-3$ m. Assume that the pressure at the inlet of the arteriole is 55 mmHg and that the vessel network has N = 6 levels connecting this arteriole to the capillary bed at a pressure of 30 mmHg. Assume that the viscosity of blood is η = 3.5 $\times 10-3$ kg $m-1 s-1$. Express the result in ml/h. 0.5pt A blood vessel as an RLC circuit The approximation of a rigid cylindrical vessel is insufficient for several reasons. It is particularly important to include the time dependence of flow and to consider the variation in vessel diameter that occurs when pressure changes during the cyclic pumping of blood by the heart. Furthermore, it has been observed that in larger vessels blood pressure varies significantly during a cycle, whereas in smaller vessels the amplitude of pressure oscillations is much lower and the flow is almost independent of time. When the pressure inside a single elastic vessel increases, the vessel's diameter will increase, thus allowing more fluid to be stored in the vessel and discharged when the pressure decreases. For this reason, the elastic behavior of a vessel can be simulated by adding a capacitor to our initial description. Moreover, when we consider the time dependence of the volumetric flow rate, we must take into account the inertia of the fluid, which is proportional to its density ρ = 1.05 $\times$ 103 kg $m-3$. This inertia can be described as an inductance in our model. In Figure 2, the model of a single vessel is represented by an equivalent circuit. The equivalent capacitance and inductance are given by C = 3lπr3 2Eh and L = 9lρ 4πr2, (2) respectively, where h is the thickness of the vessel wall and E is the Young's modulus of the artery, a coefficient that describes the deformation of the vessel tissue when a force is applied. Young's modulus has the same unit of measurement as pressure and is of the order of E = 0.06 MPa for arterioles. Figure 2. Equivalent circuit of a single vessel.

Theory Q3-3 Italian (Italy)
A.3
In steady state, calculate the amplitude of the pressure at the vessel outlet, Pout, as a function of the amplitude of the pressure at the inlet, Pin, the equivalent resistance R, the inductance Le, the capacitance C, and the pulsation frequency ω. Determine the condition relating η, ρ, E, h, and re such that, for low values of the pulsation frequency, the oscillation amplitude of the pressure at the outlet is less than that of Pin. 2.0pt
A.4
For the vessel network in A.2, estimate the maximum thickness h of the arteriole wall so that the condition specified in A.3 is satisfied (assume that h is independent of the level). 0.7 pt Part B. Tumor Growth (5.5 points) Tumor growth is a very complex process in which the biological mechanisms of natural selection and cell proliferation are intertwined with physics. In this problem, we will consider a simplified model of tumor growth that describes the increase in pressure commonly observed in solid tumors. Consider a group of healthy cells forming a tissue surrounded by an inextensible membrane that forces the tissue to always retain the same shape: a sphere of radius R (Figure 3). Figure 3. Simplified tumor. Initially, the tissue has no residual stresses; that is, the pressure at every point equals atmospheric pressure. At time t = 0, a tumor begins to grow at the center of this sphere, and as it grows, the pressure inside the tissue increases. Assume that both tissues (the healthy, i.e., normal, tissue N and the tumor T) are compressible such that their densities, ρN and ρT, increase linearly with pressure: ρN = ρ0 (1 + p/KN), ρT = ρ0 (1 + p/KT), (3), where ρ0 is the density of the tissue at rest, p is the pressure difference relative to atmospheric pressure, and KN and KT are the bulk moduli (mass moduli) of the normal and tumor tissues, respectively. In general, tumors are stiffer and therefore have a higher bulk modulus.

Theory Q3-4 Italian (Italy)
B.1
The mass of healthy cells is not altered by tumor growth. Calculate the ratio of the tumor volume to the total tissue volume, v = VT/V, as a function of the ratio of the tumor mass (MT) to the healthy tissue mass (MN), μ = MT/MN, and the ratio of the mass moduli, κ = KN/KT. 1.0pt Hyperthermia is sometimes used together with chemotherapy and radiotherapy in the treatment of cancer. With hyperthermia, cancer cells are selectively heated from the normal human body temperature of 37 °C to a temperature above 43 °C, inducing their death. Researchers are currently developing carbon nanotubes coated with special proteins capable of binding to tumor cells. When the tissue is irradiated with near-infrared radiation, the nanotubes absorb it to a much greater extent than the surrounding tissues and can therefore be selectively heated, as can the tumor cells to which they are attached. Suppose that the tumor, the healthy cells, and the surrounding tissue have a constant thermal conductivity k; that is, in the geometry of this problem, the energy that crosses a spherical surface of radius r per unit time and per unit area is equal to k times the derivative of the temperature with respect to r. The nanotubes are uniformly distributed within the tumor volume and are capable of releasing a power P of thermal energy per unit volume. Let us assume that the temperature far from the tumor is equal to the normal human body temperature.
B.2

<!--fig:start-->
**p.1** — Binary-tree arteriolar network
![[_attachments/exam-theory-Q3-italian/exam-theory-Q3-italian_p1_f1.png]]
<!--fig:end-->

<!--fig:start-->
**p.2** — Equivalent RLC circuit of a vessel
![[_attachments/exam-theory-Q3-italian/exam-theory-Q3-italian_p2_f2.png]]
<!--fig:end-->

<!--fig:start-->
**p.3** — Simplified concentric-circle tumor
![[_attachments/exam-theory-Q3-italian/exam-theory-Q3-italian_p3_f3.png]]
<!--fig:end-->

**Topic:** [[Fluid Mechanics]], [[Circuits]], [[Elasticity & Materials]]
**Metodi:** [[Equivalent Circuit Reduction (metodo)|Equivalent Circuit Reduction]], [[Differential Equations (metodo)|Differential Equations]], [[Stress-Strain Analysis (metodo)|Stress-Strain Analysis]], [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Pipe-Tube (object)|Pipe/Tube]], [[Capacitor (object)|Capacitor]], [[Inductor (object)|Inductor]], [[Resistor (object)|Resistor]], [[Membrane (object)|Membrane]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1McQnuA40HwJW0-TuY1R67g1KRbAVRCQG/view)
