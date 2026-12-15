---
title: PLANCKS 2014 — Utrecht
tipo: prova
tags:
  - kg/prova
  - paese/international
  - comp/PLANCKS
description: >-
  PLANCKS 2014 — Utrecht: 10 quesiti (International, Universitario). Argomenti
  principali: Modern-Quantum Physics, Mathematics, Astrophysics.
---
<div class="atom-reader" data-prova="plancks_2014"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="PLANCKS 2014 — Utrecht — Quesito 1" data-tags="kg/prova,paese/International,comp/PLANCKS,topic/modern-quantum-physics,argomento/fisica-moderna,difficolta/5,multidisciplina/mono,object/electron,topic/electromagnetism"></span>

<div class="qlang-switch" data-default="en"></div>



**Graphene** — *Carlo Beenakker, Leiden University*

Graphene is a mono-atomic layer of carbon atoms, arranged in a honeycomb lattice. Conduction electrons move in the $(x, y)$-plane of the layer, with velocity $v = 10^6\ \mathrm{m/s}$ that is independent of their energy $E$.

**[1]** *2 points* Explain why the conduction electrons in graphene are called "massless particles".

Because the honeycomb lattice has two atoms in the unit cell, the wave function of the conduction electrons has two components $\Psi_1(x, y)$ and $\Psi_2(x, y)$. The two components satisfy a pair of coupled quantum mechanical wave equations,

$$
\begin{cases}
U(x,y)\Psi_1(x,y) + (vp_x - ivp_y)\Psi_2(x,y) = E\Psi_1(x,y), \\
U(x,y)\Psi_2(x,y) + (vp_x + ivp_y)\Psi_1(x,y) = E\Psi_2(x,y).
\end{cases}
$$

The electrical potential energy is indicated by $U(x, y)$ and $p_x = -i\hbar\,\partial/\partial x$, $p_y = -i\hbar\,\partial/\partial y$ are the two components of the momentum operator. For a uniform potential $U(x, y) \equiv U_0$ the solutions are proportional to the plane wave $\exp(ik_x x + ik_y y)$.

**[2]** *4 points* Derive, for this case of uniform potential $U_0$, the relation between the energy $E$ and the wave vector components $k_x, k_y$. Make a plot of $E$ as a function of $k \equiv \sqrt{k_x^2 + k_y^2}$. The singularity at $k = 0$ is called "conical point" or "Dirac point", and is a unique feature of graphene.

<!--fig:start-->
![[PLANCKS_2014_p6_f1.png]]
*Figure 1: Plot of potential $U(x)$.*
<!--fig:end-->

We introduce a potential barrier $U(x)$ (see Figure 1). An electron moves at energy $E$ along the $x$-axis towards the barrier and is reflected by it with some probability $R$.

**[3]** *4 points* Verify this ($y$-independent) solution of the wave equation:

$$
\begin{cases}
\Psi_1(x) = C \exp\!\left(\dfrac{i}{v\hbar}\displaystyle\int_0^x [E - U(x')]\,dx'\right) \\
\Psi_2(x) = s\,\Psi_1(x)
\end{cases}
$$

with $C$ an arbitrary constant and $s$ equal to $+1$ or $-1$.

**[4]** *3 points* Show that the reflection probability $R = 0$ at any energy no matter how high the potential barrier. This surprising result is known as the Klein paradox.

**Fonte:** [Testo (PDF) — p.6](https://drive.google.com/file/d/1aZAb9ZhPsTbiZ1Skf89dY7_iV13w1ukf/view)
**Topic:** [[Modern-Quantum Physics]], [[Electromagnetism]]
**Metodi:** [[Differential Equations (metodo)|Differential Equations]], [[de Broglie Relation (metodo)|de Broglie Relation]], [[Symmetry Argument (metodo)|Symmetry Argument]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Electron (object)|Electron]]


<div class="qlang-split" data-lang="it"></div>

**Grafene** — *Carlo Beenakker, Università di Leida*

Il grafene è uno strato monoatomico di atomi di carbonio disposti in una struttura reticolare a nido d'ape. Gli elettroni di conduzione si muovono nel piano $(x, y)$ dello strato, con una velocità $v = 10^6\ \mathrm{m/s}$ indipendente dalla loro energia $E$.

**[1]** *2 punti* Spiega perché gli elettroni di conduzione nel grafene sono chiamati "particelle prive di massa".

Poiché la rete esagonale a nido d'ape presenta due atomi nella cella unitaria, la funzione d'onda degli elettroni di conduzione ha due componenti $\Psi_1(x, y)$ e $\Psi_2(x, y)$. Le due componenti soddisfano una coppia di equazioni d'onda quantistiche accoppiate,

$$
\begin{cases}
U(x,y)\Psi_1(x,y) + (vp_x - ivp_y)\Psi_2(x,y) = E\Psi_1(x,y), \\ U(x,y)\Psi_2(x,y) + (vp_x + ivp_y)\Psi_1(x,y) = E\Psi_2(x,y).
\end{cases}
$$

L'energia potenziale elettrica è indicata da $U(x, y)$, e $p_x = -i\hbar\,\partial/\partial x$ e $p_y = -i\hbar\,\partial/\partial y$ sono le due componenti dell'operatore della quantità di moto. Per un potenziale uniforme $U(x, y) \equiv U_0$, le soluzioni sono proporzionali all'onda piana $\exp(ik_x x + ik_y y)$.

**[2]** *4 punti* Per questo caso di potenziale uniforme $U_0$, ricava la relazione tra l'energia $E$ e le componenti del vettore d'onda $k_x, k_y$. Traccia un grafico di $E$ in funzione di $k \equiv \sqrt{k_x^2 + k_y^2}$. La singolarità in $k = 0$ è chiamata "punto conico" o "punto di Dirac" ed è una caratteristica unica del grafene.

<!--fig:start-->
![[PLANCKS_2014_p6_f1.png]]
*Figura 1: Grafico del potenziale $U(x)$.*
<!--fig:end-->

Introduciamo una barriera di potenziale $U(x)$ (vedi Figura 1). Un elettrone si muove con energia $E$ lungo l'asse $x$ verso la barriera e viene riflesso da essa con una certa probabilità $R$.

**[3]** *4 punti* Verifica questa soluzione ($y$-indipendente) dell'equazione d'onda:

$$
\begin{cases}
\Psi_1(x) = C \exp\!\left(\dfrac{i}{v\hbar}\displaystyle\int_0^x [E - U(x')]\,dx'\right) \\ \Psi_2(x) = s\,\Psi_1(x)
\end{cases}
$$

con $C$ una costante arbitraria e $s$ uguale a $+1$ o a $-1$.

**[4]** *3 punti* Dimostrare che la probabilità di riflessione $R = 0$ è diversa da zero a qualsiasi energia, per quanto elevata sia la barriera di potenziale. Questo risultato sorprendente è noto come paradosso di Klein.

**Fonte:** [Testo (PDF) — p.6](https://drive.google.com/file/d/1aZAb9ZhPsTbiZ1Skf89dY7_iV13w1ukf/view)
**Topic:** [[Modern-Quantum Physics]], [[Electromagnetism]]
**Metodi:** [[Differential Equations (metodo)|Differential Equations]], [[de Broglie Relation (metodo)|de Broglie Relation]], [[Symmetry Argument (metodo)|Symmetry Argument]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Electron (object)|Electron]]



<span class="atom-split" id="q02" data-atom="q02" data-title="PLANCKS 2014 — Utrecht — Quesito 2" data-tags="kg/prova,paese/International,comp/PLANCKS,topic/conservation-of-momentum,argomento/meccanica,difficolta/5,multidisciplina/mono,object/ball,topic/conservation-of-energy"></span>

<div class="qlang-switch" data-default="en"></div>



**Newton's Cradle** — *Jan van Ruitenbeek, Leiden University*

<!--fig:start-->
![[PLANCKS_2014_p7_f1.png]]
*Figure 2: Newton's Cradle.*
<!--fig:end-->

Newton's cradle is a well-known gadget and physics demonstration. It is usually described as demonstrating the laws of conservation of energy and conservation of momentum. For simplicity we take the motion to be one-dimensional and the collisions to be elastic.

**[1]** *5 points* We launch a single ball onto the other balls that are at rest, and consider the situation just after the collision. For any number $N$ of balls (including the launched ball) in the cradle how many solutions do the laws of conservation of energy and momentum permit? For $N = 2$ and $N = 3$ describe the set of allowed solutions in $N$-dimensional velocity space.

**[2]** *5 points* When we perform the experiment for $N = 3$ we find that only one solution is realised. Which solution is this, and explain why.

**Fonte:** [Testo (PDF) — p.7](https://drive.google.com/file/d/1aZAb9ZhPsTbiZ1Skf89dY7_iV13w1ukf/view)
**Topic:** [[Conservation of Momentum]], [[Conservation of Energy]]
**Metodi:** [[Conservation of Momentum (metodo)|Conservation of Momentum]], [[Conservation of Energy (metodo)|Conservation of Energy]], [[Conservation Laws (metodo)|Conservation Laws]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Ball (object)|Ball]]


<div class="qlang-split" data-lang="it"></div>

**Catenella di Newton** — *Jan van Ruitenbeek, Università di Leiden*

<!--fig:start-->
![[PLANCKS_2014_p7_f1.png]]
*Figure 2: Newton's Cradle.*
<!--fig:end-->

La catenella di Newton è un noto oggetto e dimostrazione di fisica. Di solito viene descritta come un esempio che illustra le leggi di conservazione dell'energia e della quantità di moto. Per semplicità assumiamo il moto unidimensionale e le collisioni elastiche.

**[1]** *5 punti* Lanciamo una singola pallina verso le altre palline ferme, e consideriamo la situazione subito dopo l'urto. Per qualsiasi numero $N$ di palline (inclusa quella lanciata) nella catenella, quante soluzioni consentono le leggi di conservazione dell'energia e della quantità di moto? Per $N = 2$ e $N = 3$ descrivere l'insieme delle soluzioni ammesse nello spazio delle velocità a $N$ dimensioni.

**[2]** *5 punti* Quando effettuiamo l'esperimento per $N = 3$, osserviamo che si realizza soltanto una delle soluzioni. Quale è questa soluzione, e spiegare perché.
**Topic:** [[Conservation of Momentum]], [[Conservation of Energy]]
**Metodi:** [[Conservation of Momentum (metodo)|Conservation of Momentum]], [[Conservation of Energy (metodo)|Conservation of Energy]], [[Conservation Laws (metodo)|Conservation Laws]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Ball (object)|Ball]]



<span class="atom-split" id="q03" data-atom="q03" data-title="PLANCKS 2014 — Utrecht — Quesito 3" data-tags="kg/prova,paese/International,comp/PLANCKS,topic/modern-quantum-physics,argomento/fisica-moderna,difficolta/5,multidisciplina/mono,object/electron,topic/mathematics"></span>

<div class="qlang-switch" data-default="en"></div>



**2DEG at the AlGaAs-GaAs interface** — *Ingmar Swart, Utrecht University*

A 2-dimensional electron gas (2DEG) can exist at the interface between semiconductors. One example where this naturally occurs is at the AlGaAs-GaAs interface. Due to the bending of the energy bands, the potential energy landscape has the shape as shown by the dashed line in Figure 3. To first order, the area where the 2DEG forms, can be approximated by a triangular shaped potential well: $V(x < 0) = \infty$ and $V(x > 0) = Fx$, where $F$ is a proportionality constant which has dimensions of force. It will be of the order of $10\ \frac{\mathrm{meV}}{\mathrm{nm}}$, or $1\ \mathrm{pN}$. In this case, the problem can be solved analytically.

<!--fig:start-->
![[PLANCKS_2014_p8_f1.png]]
*Figure 3: Schematic illustration of the potential energy landscape of a AlGaAs-GaAs interface (black dashed line). The area where the 2DEG is formed can be approximated by a triangular barrier (gray solid line).*
<!--fig:end-->

For the wavefunction, use the ansatz where $k$ is the wave vector.

$$
\begin{cases}
\psi_k(x) = x\,e^{-kx/2} & \text{For } x \geq 0 \\
\psi_k(x) = 0 & \text{For } x < 0
\end{cases}
$$

**[1]** *10 points* Show that the expectation value of the ground state energy using this ansatz is given by:

$$
E_g = 2.48 \left(\frac{\hbar^2}{2m^*}\right)^{1/3} F^{2/3}
$$

with $m^*$ the effective mass. You may find the following integral helpful.

$$
\int_0^\infty x^n e^{kx}\,dx = (-1)^n \frac{d^n}{dk^n} \int_0^\infty e^{-kx}\,dx = \frac{n!}{k^{n+1}}
$$

**Fonte:** [Testo (PDF) — p.8](https://drive.google.com/file/d/1aZAb9ZhPsTbiZ1Skf89dY7_iV13w1ukf/view)
**Topic:** [[Modern-Quantum Physics]], [[Mathematics]]
**Metodi:** [[Calculus-Integration (metodo)|Calculus-Integration]], [[Energy Conservation Method (metodo)|Energy Conservation Method]], [[Dimensional Analysis (metodo)|Dimensional Analysis]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Electron (object)|Electron]]


<div class="qlang-split" data-lang="it"></div>

**2DEG all'interfaccia AlGaAs-GaAs** — *Ingmar Swart, Università di Utrecht*

Un gas di elettroni bidimensionale (2DEG) può esistere all'interfaccia tra semiconduttori. Un esempio in cui ciò si verifica naturalmente è all'interfaccia AlGaAs-GaAs. A causa della curvatura delle bande di energia, il paesaggio dell'energia potenziale ha la forma mostrata dalla linea tratteggiata nella Figura 3. Al primo ordine, l'area in cui si forma il 2DEG può essere approssimata da una buca di potenziale di forma triangolare: $V(x < 0) = \infty$ e $V(x > 0) = Fx$, dove $F$ è una costante di proporzionalità avente le dimensioni di una forza. Sarà dell'ordine di $10\ \frac{\mathrm{meV}}{\mathrm{nm}}$, oppure di $1\ \mathrm{pN}$. In questo caso, il problema può essere risolto analiticamente.

<!--fig:start-->
![[PLANCKS_2014_p8_f1.png]]
*Figura 3: Illustrazione schematica del paesaggio dell'energia potenziale di un'interfaccia AlGaAs-GaAs (linea tratteggiata nera). L'area in cui si forma il 2DEG può essere approssimata da una barriera triangolare (linea continua grigia).*
<!--fig:end-->

Per la funzione d'onda, si utilizzi l'ansatz in cui $k$ è il vettore d'onda.

$$
\begin{cases}
\psi_k(x) = x\,e^{-kx/2} & \text{Per } x \geq 0 \\ \psi_k(x) = 0 & \text{Per } x < 0
\end{cases}
$$

**[1]** *10 punti* Dimostrare che il valore atteso dell'energia dello stato fondamentale, utilizzando questa ansatz, è dato da:

$$ E_g = 2.48 \left(\frac{\hbar^2}{2m^*}\right)^{1/3} F^{2/3} $$

con $m^*$ la massa efficace. Potrebbe esserti utile il seguente integrale.

$$ \int_0^\infty x^n e^{kx}\,dx = (-1)^n \frac{d^n}{dk^n} \int_0^\infty e^{-kx}\,dx = \frac{n!}{k^{n+1}} $$

**Fonte:** [Testo (PDF) — p.8](https://drive.google.com/file/d/1aZAb9ZhPsTbiZ1Skf89dY7_iV13w1ukf/view)
**Topic:** [[Modern-Quantum Physics]], [[Mathematics]]
**Metodi:** [[Calculus-Integration (metodo)|Calculus-Integration]], [[Energy Conservation Method (metodo)|Energy Conservation Method]], [[Dimensional Analysis (metodo)|Dimensional Analysis]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Electron (object)|Electron]]



<span class="atom-split" id="q04" data-atom="q04" data-title="PLANCKS 2014 — Utrecht — Quesito 4" data-tags="kg/prova,paese/International,comp/PLANCKS,topic/nuclear-particle-physics,argomento/fisica-moderna,difficolta/5,multidisciplina/multi,object/particle-beam,object/magnet,object/nucleus,topic/nuclear-e-particle-physics,topic/special-relativity"></span>

<div class="qlang-switch" data-default="en"></div>



**Exercises on Particle Physics** — *André Mischke, Utrecht University*

<!--fig:start-->
![[PLANCKS_2014_p9_f1.png]]
*Figure 4: Tracks of particles from a collision of lead atomic nuclei, reconstructed by the ALICE experiment at the CERN Large Hadron Collider.*
<!--fig:end-->

### Charged particles in magnetic fields

**[1]** *2 points* A proton beam with a kinetic energy of $200\ \mathrm{GeV}$ passes through a $2\ \mathrm{m}$ long dipole magnet with a field strength of $2\ \mathrm{T}$. Calculate the deflection angle $\Theta$ of the beam using the relation $2\sin\frac{\Theta}{2} = L/R$ and the momentum $p = 0.3 \cdot q B R$, where $L$ is the length, $R$ the radius, $q$ the charge, and $B$ the magnetic field. The mass of the proton can be found in Table 1.
Note SI units!

**[2]** *2 points* In a high energy reaction a proton with a kinetic energy of $10\ \mathrm{MeV}$ is bended in a dipole magnet by $10^\circ$ on a length $L = 2\ \mathrm{m}$. Calculate the necessary field using the relation from part **[1]**.

### Particle identification

In particle collisions hundreds of new particles are produced (see Figure 4). Particle identification (PID) is necessary to answer particular physics questions. In the following, pions ($\pi$), kaons (K) and protons (p) are identified using a Time-of-Flight (ToF) detector. The momentum $p$ of the particles is measured by a tracking detector.

**[3]** *2 points* Find an expression for the mass $m$ as a function of the momentum $p$, the flight length $l$ and the flight time $t$. Given that the particles move on straight tracks.

**[4]** *2 points* The distance between the tracking detector and the ToF is $l = 30\ \mathrm{m}$. Identify the following particles using the equation obtained in **[3]** and the masses given in Table 1.

| particle | $p$ (GeV/$c$) | $t$ |
|---|---|---|
| particle 1 | $p = 3.41\ \mathrm{GeV}/c$ | $t = 103.71\ \mathrm{ns}$ |
| particle 2 | $p = 3.72\ \mathrm{GeV}/c$ | $t = 100.86\ \mathrm{ns}$ |
| particle 3 | $p = 5.48\ \mathrm{GeV}/c$ | $t = 100.39\ \mathrm{ns}$ |
| particle 4 | $p = 8.77\ \mathrm{GeV}/c$ | $t = 100.013\ \mathrm{ns}$ |

### Reconstruction of short-lived particles

A liquid hydrogen target is bombarded with a $|\vec{p}| = 12\ \mathrm{GeV}/c$ proton beam. The momentum of the reaction products are measured in wire chambers inside a magnetic field.
In one event six charged particle tracks are seen. Two of them go back to the interaction vertex. They belong to positively charged particles. The other tracks come from two pairs of oppositely charged particles. Each of these pairs appears a few centimetres away from the interaction point. Evidently two electrical neutral, and hence unobservable, particles were created, which later both decayed into pairs of charged particles.
The measured momenta of the decay pairs were:

$$
|\vec{p}_{+}| = 0.68\ \mathrm{GeV}/c \quad |\vec{p}_{-}| = 0.27\ \mathrm{GeV}/c \quad \angle(\vec{p}_+, \vec{p}_-) = 11^\circ
$$
$$
|\vec{p}_{+}| = 0.25\ \mathrm{GeV}/c \quad |\vec{p}_{-}| = 2.16\ \mathrm{GeV}/c \quad \angle(\vec{p}_+, \vec{p}_-) = 16^\circ
$$

**[5]** *2 points* Use the method of *invariant mass* to determine the neutral particles. Hint: Possible decay candidates are $\Lambda^0 \to \mathrm{p} + \pi^-$ and $\mathrm{K}_s^0 \to \pi^+ + \pi^-$. The mass of the proton p and pion $\pi^\pm$ are given in Table 1.

| name | Symbol | Mass (MeV/$c^2$) | Spin ($\hbar$) | Charge ($e$) | Antiparticle | Mean lifetime (s) | Typical decay products* |
|---|---|---|---|---|---|---|---|
| Nucleon | p (proton) or N$^+$ | 938.3 | 1/2 | +1 | $\bar{\mathrm{p}}$ | $> 10^{32}$ y | |
| | n (neutron) or N$^0$ | 938.6 | 1/2 | 0 | $\bar{\mathrm{n}}$ | 930 | $\mathrm{p} + e^- + \bar{\nu}_e$ |
| Lambda | $\Lambda^0$ | 1116 | 1/2 | 0 | $\bar{\Lambda}^0$ | $2.5 \times 10^{-10}$ | $\mathrm{p} + \pi^-$ |
| Sigma | $\Sigma^+$ | 1189 | 1/2 | +1 | $\bar{\Sigma}^-$ | $0.8 \times 10^{-10}$ | $\mathrm{n} + \pi^+$ |
| | $\Sigma^0$ | 1192 | 1/2 | 0 | $\bar{\Sigma}^0$ | $10^{-20}$ | $\Lambda^0 + \gamma$ |
| | $\Sigma^-$ | 1197 | 1/2 | −1 | $\bar{\Sigma}^+$ | $1.7 \times 10^{-10}$ | $\mathrm{n} + \pi^-$ |
| Xi† | $\Xi^0$ | 1315 | 1/2 | 0 | $\bar{\Xi}^0$ | $3.0 \times 10^{-10}$ | $\Lambda^0 + \pi^0$ |
| | $\Xi^-$ | 1321 | 1/2 | −1 | $\bar{\Xi}^+$ | $1.7 \times 10^{-10}$ | $\Lambda^0 + \pi^-$ |
| Omega | $\Omega^-$ | 1672 | 3/2 | −1 | $\Omega^+$ | $1.3 \times 10^{-10}$ | $\Xi^0 + \pi^-$ |
| Charmed lambda | $\Lambda_c^+$ | 2285 | 1/2 | +1 | $\bar{\Lambda}_c^-$ | $1.8 \times 10^{-13}$ | $\mathrm{p} + \mathrm{K}^- + \Lambda^+$ |
| Pion | $\pi^+$ | 139.6 | 0 | +1 | $\pi^-$ | $2.6 \times 10^{-8}$ | $\mu^+ + \nu_\mu$ |
| | $\pi^0$ | 135 | 0 | 0 | self | $0.8 \times 10^{-16}$ | $\gamma + \gamma$ |
| | $\pi^-$ | 139 | 0 | −1 | $\pi^+$ | $2.6 \times 10^{-8}$ | $\mu^- + \bar{\nu}_\mu$ |
| Kaon | $\mathrm{K}^+$ | 493.7 | 0 | +1 | $\mathrm{K}^-$ | $1.24 \times 10^{-8}$ | $\pi^+ + \pi^0$ |
| | $\mathrm{K}^0$ | 497.7 | 0 | 0 | $\bar{\mathrm{K}}^0$ | $0.88 \times 10^{-10}$ and $5.2 \times 10^{-8}$‡ | $\pi^+ + \pi^-$ and $\pi^+ + e^- + \bar{\nu}_e$ |
| Eta | $\eta^0$ | 549 | 0 | 0 | self | $2 \times 10^{-19}$ | $\gamma + \gamma$ |

*Table 1.* \* Other decay modes also occur for most particles. † The $\Xi$ particle is sometimes called the cascade. ‡ The $\mathrm{K}^0$ has two distinct lifetimes, sometimes referred to as $\mathrm{K}^0_\text{short}$ and $\mathrm{K}^0_\text{long}$. All other particles have a unique lifetime.

**Fonte:** [Testo (PDF) — p.9](https://drive.google.com/file/d/1aZAb9ZhPsTbiZ1Skf89dY7_iV13w1ukf/view)
**Topic:** [[Nuclear & Particle Physics]], [[Special Relativity]]
**Metodi:** [[Relativistic Energy-Momentum (metodo)|Relativistic Energy-Momentum]], [[Lorentz Force Analysis (metodo)|Lorentz Force Analysis]], [[Conservation of Momentum (metodo)|Conservation of Momentum]]
**Competenze:** [[Unit Conversion (competenza)|Unit Conversion]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Particle Beam (object)|Particle Beam]], [[Magnet (object)|Magnet]], [[Nucleus (object)|Nucleus]]


<div class="qlang-split" data-lang="it"></div>

**Esercizi di fisica delle particelle** — *André Mischke, Utrecht University*

<!--fig:start-->
![[PLANCKS_2014_p9_f1.png]]
*Figure 4: Tracks of particles from a collision of lead atomic nuclei, reconstructed by the ALICE experiment at the CERN Large Hadron Collider.*
<!--fig:end-->

### Particelle cariche in campi magnetici

**[1]** *2 punti* Un fascio di protoni con energia cinetica di $200\ \mathrm{GeV}$ attraversa un magnete di dipolo lungo $2\ \mathrm{m}$ con un'intensità di campo di $2\ \mathrm{T}$. Calcola l'angolo di deflessione $\Theta$ del fascio usando la relazione $2\sin\frac{\Theta}{2} = L/R$ e la quantità di moto $p = 0.3 \cdot q B R$, dove $L$ è la lunghezza, $R$ il raggio, $q$ la carica e $B$ il campo magnetico. La massa del protone si trova nella Tabella 1.
Attenzione alle unità SI!

**[2]** *2 punti* In una reazione ad alta energia un protone con energia cinetica di $10\ \mathrm{MeV}$ viene deflesso in un magnete di dipolo di $10^\circ$ su una lunghezza $L = 2\ \mathrm{m}$. Calcola il campo necessario usando la relazione della parte **[1]**.

### Identificazione delle particelle

Nelle collisioni tra particelle vengono prodotte centinaia di nuove particelle (vedi Figura 4). L'identificazione delle particelle (PID) è necessaria per rispondere a particolari domande di fisica. Nel seguito, i pioni ($\pi$), i kaoni (K) e i protoni (p) vengono identificati usando un rivelatore a tempo di volo (ToF). La quantità di moto $p$ delle particelle è misurata da un rivelatore di tracciamento.

**[3]** *2 punti* Trova un'espressione per la massa $m$ in funzione della quantità di moto $p$, della lunghezza di volo $l$ e del tempo di volo $t$. Si assuma che le particelle si muovano su tracce rettilinee.

**[4]** *2 punti* La distanza tra il rivelatore di tracciamento e il ToF è $l = 30\ \mathrm{m}$. Identifica le seguenti particelle usando l'equazione ottenuta in **[3]** e le masse date nella Tabella 1.

| particella | $p$ (GeV/$c$) | $t$ |
|---|---|---|
| particella 1 | $p = 3.41\ \mathrm{GeV}/c$ | $t = 103.71\ \mathrm{ns}$ |
| particella 2 | $p = 3.72\ \mathrm{GeV}/c$ | $t = 100.86\ \mathrm{ns}$ |
| particella 3 | $p = 5.48\ \mathrm{GeV}/c$ | $t = 100.39\ \mathrm{ns}$ |
| particella 4 | $p = 8.77\ \mathrm{GeV}/c$ | $t = 100.013\ \mathrm{ns}$ |

### Ricostruzione di particelle a vita breve

Un bersaglio di idrogeno liquido viene bombardato con un fascio di protoni con $|\vec{p}| = 12\ \mathrm{GeV}/c$. La quantità di moto dei prodotti di reazione viene misurata in camere a fili immerse in un campo magnetico.
In un evento si osservano sei tracce di particelle cariche. Due di esse risalgono al vertice di interazione. Appartengono a particelle cariche positivamente. Le altre tracce provengono da due coppie di particelle di carica opposta. Ciascuna di queste coppie compare a pochi centimetri di distanza dal punto di interazione. Evidentemente sono state create due particelle elettricamente neutre, e quindi non osservabili, che in seguito sono entrambe decadute in coppie di particelle cariche.
Le quantità di moto misurate delle coppie di decadimento erano:

$$
|\vec{p}_{+}| = 0.68\ \mathrm{GeV}/c \quad |\vec{p}_{-}| = 0.27\ \mathrm{GeV}/c \quad \angle(\vec{p}_+, \vec{p}_-) = 11^\circ
$$
$$
|\vec{p}_{+}| = 0.25\ \mathrm{GeV}/c \quad |\vec{p}_{-}| = 2.16\ \mathrm{GeV}/c \quad \angle(\vec{p}_+, \vec{p}_-) = 16^\circ
$$

**[5]** *2 punti* Usa il metodo della *massa invariante* per determinare le particelle neutre. Suggerimento: i possibili candidati al decadimento sono $\Lambda^0 \to \mathrm{p} + \pi^-$ e $\mathrm{K}_s^0 \to \pi^+ + \pi^-$. La massa del protone p e del pione $\pi^\pm$ sono date nella Tabella 1.

| nome | Simbolo | Massa (MeV/$c^2$) | Spin ($\hbar$) | Carica ($e$) | Antiparticella | Vita media (s) | Prodotti di decadimento tipici* |
|---|---|---|---|---|---|---|---|
| Nucleone | p (protone) o N$^+$ | 938.3 | 1/2 | +1 | $\bar{\mathrm{p}}$ | $> 10^{32}$ y | |
| | n (neutrone) o N$^0$ | 938.6 | 1/2 | 0 | $\bar{\mathrm{n}}$ | 930 | $\mathrm{p} + e^- + \bar{\nu}_e$ |
| Lambda | $\Lambda^0$ | 1116 | 1/2 | 0 | $\bar{\Lambda}^0$ | $2.5 \times 10^{-10}$ | $\mathrm{p} + \pi^-$ |
| Sigma | $\Sigma^+$ | 1189 | 1/2 | +1 | $\bar{\Sigma}^-$ | $0.8 \times 10^{-10}$ | $\mathrm{n} + \pi^+$ |
| | $\Sigma^0$ | 1192 | 1/2 | 0 | $\bar{\Sigma}^0$ | $10^{-20}$ | $\Lambda^0 + \gamma$ |
| | $\Sigma^-$ | 1197 | 1/2 | −1 | $\bar{\Sigma}^+$ | $1.7 \times 10^{-10}$ | $\mathrm{n} + \pi^-$ |
| Xi† | $\Xi^0$ | 1315 | 1/2 | 0 | $\bar{\Xi}^0$ | $3.0 \times 10^{-10}$ | $\Lambda^0 + \pi^0$ |
| | $\Xi^-$ | 1321 | 1/2 | −1 | $\bar{\Xi}^+$ | $1.7 \times 10^{-10}$ | $\Lambda^0 + \pi^-$ |
| Omega | $\Omega^-$ | 1672 | 3/2 | −1 | $\Omega^+$ | $1.3 \times 10^{-10}$ | $\Xi^0 + \pi^-$ |
| Lambda charmato | $\Lambda_c^+$ | 2285 | 1/2 | +1 | $\bar{\Lambda}_c^-$ | $1.8 \times 10^{-13}$ | $\mathrm{p} + \mathrm{K}^- + \Lambda^+$ |
| Pione | $\pi^+$ | 139.6 | 0 | +1 | $\pi^-$ | $2.6 \times 10^{-8}$ | $\mu^+ + \nu_\mu$ |
| | $\pi^0$ | 135 | 0 | 0 | se stessa | $0.8 \times 10^{-16}$ | $\gamma + \gamma$ |
| | $\pi^-$ | 139 | 0 | −1 | $\pi^+$ | $2.6 \times 10^{-8}$ | $\mu^- + \bar{\nu}_\mu$ |
| Kaone | $\mathrm{K}^+$ | 493.7 | 0 | +1 | $\mathrm{K}^-$ | $1.24 \times 10^{-8}$ | $\pi^+ + \pi^0$ |
| | $\mathrm{K}^0$ | 497.7 | 0 | 0 | $\bar{\mathrm{K}}^0$ | $0.88 \times 10^{-10}$ e $5.2 \times 10^{-8}$‡ | $\pi^+ + \pi^-$ e $\pi^+ + e^- + \bar{\nu}_e$ |
| Eta | $\eta^0$ | 549 | 0 | 0 | se stessa | $2 \times 10^{-19}$ | $\gamma + \gamma$ |

*Tabella 1.* \* Per la maggior parte delle particelle si verificano anche altri modi di decadimento. † La particella $\Xi$ è talvolta chiamata cascata. ‡ Il $\mathrm{K}^0$ ha due vite medie distinte, talvolta indicate come $\mathrm{K}^0_\text{short}$ e $\mathrm{K}^0_\text{long}$. Tutte le altre particelle hanno una vita media unica.

**Fonte:** [Testo (PDF) — p.9](https://drive.google.com/file/d/1aZAb9ZhPsTbiZ1Skf89dY7_iV13w1ukf/view)
**Topic:** [[Nuclear & Particle Physics]], [[Special Relativity]]
**Metodi:** [[Relativistic Energy-Momentum (metodo)|Relativistic Energy-Momentum]], [[Lorentz Force Analysis (metodo)|Lorentz Force Analysis]], [[Conservation of Momentum (metodo)|Conservation of Momentum]]
**Competenze:** [[Unit Conversion (competenza)|Unit Conversion]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Particle Beam (object)|Particle Beam]], [[Magnet (object)|Magnet]], [[Nucleus (object)|Nucleus]]



<span class="atom-split" id="q05" data-atom="q05" data-title="PLANCKS 2014 — Utrecht — Quesito 5" data-tags="kg/prova,paese/International,comp/PLANCKS,topic/modern-quantum-physics,argomento/fisica-moderna,difficolta/5,multidisciplina/mono,object/atom,object/photon,topic/oscillations-e-waves"></span>

<div class="qlang-switch" data-default="en"></div>



**Laser cooling** — *Dries van Oosten, Utrecht University*

An important technique in modern experimental physics is laser cooling and trapping. In this exercise, we will look at how laser cooling works.

We treat the atom as a two level system, with a groundstate $|g\rangle$ and an excited state $|e\rangle$. We write the energy difference between the ground- and excited state as $E_e - E_g = \hbar\omega_{eg}$ with $\omega_{eg}$ the transition frequency. We take the lifetime of the excited state to be $1/\gamma$. The laser beam has an intensity $I$ and a frequency $\omega$. We define the detuning of the laser with respect to the atomic transition frequency as $\delta = \omega_{eg} - \omega$. The intensity is often written in terms of the saturation parameter $s_0$ and the saturation intensity $I_s$, which is a property of the atom, as $I = s_0 I_s$. Using this notation, the propability of the atom being in the excited state with the laser on-resonance (i.e. $\delta = 0$) can be written as

$$
P_e = \frac{1}{2}\frac{s_0}{1 + s_0}
$$

In the case that the laser is off-resonance, we replace $s_0$ by $s = s_0/(1 + 4(\delta/\gamma)^2)$.

**[1]** *1 point* In the case that the laser is resonant, and in the limit that $s_0 \to \infty$, what is the rate by which the atom scatters photons?

**[2]** *1 point* In this case, what is the force exerted on the atom averages over many photon scattering events?

**[3]** *1 point* What is the force on the atom when $s_0 \ll 1$ and $\delta = 0$?

**[4]** *2 points* Now derive the force in the case that $\delta \neq 0$. Allow for the atom to have a velocity $\mathbf{v}$. Make a sketch of the force as a function of $\mathbf{v}$ for the case that $\delta < 0$ and the case that $\delta > 0$.

**[5]** *2 points* Now assume there is an identical laser beam counter propagating with the original laser beam. Derive the force. You may neglect the effects of interference between the two beams.
Again, make a sketch of the force as a function of $\mathbf{v}$ for the case that $\delta < 0$ and the case that $\delta > 0$.

**[6]** *2 points* Expand the expression you found in **[5]** for small $\mathbf{v}$, and for the case that there is linear in $\mathbf{v}$. What type of force is this?

**[7]** *1 point* Now, we plug in some numbers for Rubidium-87. The transition frequency for Rubidium is $\omega = 2\pi \cdot 384\ \mathrm{THz}$ and the linewidth $\gamma = 2\pi \cdot 6\ \mathrm{MHz}$. Calculate the force on the atom in the limit of exercise **[2]** and determine the resulting acceleration. Express the acceleration in terms of the earths gravitational acceleration $g$.

**Fonte:** [Testo (PDF) — p.12](https://drive.google.com/file/d/1aZAb9ZhPsTbiZ1Skf89dY7_iV13w1ukf/view)
**Topic:** [[Modern-Quantum Physics]], [[Oscillations & Waves]]
**Metodi:** [[Photon Energy Relation (metodo)|Photon Energy Relation]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]], [[Impulse-Momentum Theorem (metodo)|Impulse-Momentum Theorem]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Atom (object)|Atom]], [[Photon (object)|Photon]]


<div class="qlang-split" data-lang="it"></div>

**Rifrigio laser**  *Dries van Oosten, Università di Utrecht*

Una tecnica importante nella fisica sperimentale moderna è il raffreddamento e il blocco laser. In questo esercizio, vedremo come funziona il raffreddamento laser.

Trattiamo l'atomo come un sistema a due livelli, con uno stato di base $|g\rangle$ e uno stato eccitato $|e\rangle$. Scriviamo la differenza di energia tra lo stato di terra e quello di eccitazione come $E_e - E_g = \hbar\omega_{eg}$ con $\omega_{eg}$ la frequenza di transizione. Prendiamo la durata dello stato eccitato per essere $1/\gamma$. Il fascio laser ha un'intensità $I$ e una frequenza $\omega$. Definire la detunzione del laser rispetto alla frequenza di transizione atomica come $\delta = \omega_{eg} - \omega$. L'intensità è spesso scritta in termini di parametro di saturazione $s_0$ e di intensità di saturazione $I_s$, che è una proprietà dell'atomo, come $I = s_0 I_s$. Usando questa notazione, la propagabilità dell'atomo in stato eccitato con la risonanza laser (cioè $\delta = 0$) può essere scritto come

$$
P_e = \frac{1}{2}\frac{s_0}{1 + s_0}
$$

Nel caso in cui il laser sia off-resonance, sostituiremo $s_0$ con $s = s_0/(1 + 4(\delta/\gamma)^2)$.

**[1]** *1 punto* Nel caso in cui il laser sia risonante, e nel limite di $s_0 \to \infty$, qual è la velocità con cui l'atomo disperde i fotoni?

In questo caso, qual è la forza esercitata sulle medie atomiche su molti eventi di dispersione fotonica?

Qual è la forza sull'atomo quando $s_0 \ll 1$ e $\delta = 0$?

**[4]** *2 punti* Ora derivare la forza nel caso in cui $\delta \neq 0$. Permettere all'atomo di avere una velocità $\mathbf{v}$. Sviluppa un disegno della forza come funzione di $\mathbf{v}$ per il caso che $\delta < 0$ e il caso che $\delta > 0$.

**[5]** *2 punti* Ora supponiamo che ci sia un contatore di fascio laser identico che si propaga con il fascio laser originale. Deriva la forza. Potresti trascurare gli effetti dell'interferenza tra i due raggi.
Ancora una volta, fare uno schema della forza come funzione di $\mathbf{v}$ per il caso che $\delta < 0$ e il caso che $\delta > 0$.

**[6]** *2 punti* Espandi l'espressione trovata in **[5]** per il piccolo $\mathbf{v}$ e per il caso in cui ci sia un lineare in $\mathbf{v}$. Che tipo di forza è questa?

Ora, mettiamo in collegamento alcuni numeri per Rubidium-87. La frequenza di transizione per Rubidium è $\omega = 2\pi \cdot 384\ \mathrm{THz}$ e la larghezza di linea $\gamma = 2\pi \cdot 6\ \mathrm{MHz}$. Calcolare la forza sull'atomo nel limite di esercizio **[2]** e determinare l'accelerazione risultante. Esprimere l'accelerazione in termini di accelerazione gravitazionale della terra $g$.

**Fonte:** [Testo (PDF) — p.12](https://drive.google.com/file/d/1aZAb9ZhPsTbiZ1Skf89dY7_iV13w1ukf/view)
**Topic:** [[Modern-Quantum Physics]], [[Oscillations & Waves]]
**Metodi:** [[Photon Energy Relation (metodo)|Photon Energy Relation]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]], [[Impulse-Momentum Theorem (metodo)|Impulse-Momentum Theorem]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Atom (object)|Atom]], [[Photon (object)|Photon]]



<span class="atom-split" id="q06" data-atom="q06" data-title="PLANCKS 2014 — Utrecht — Quesito 6" data-tags="kg/prova,paese/International,comp/PLANCKS,topic/modern-quantum-physics,argomento/fisica-moderna,difficolta/5,multidisciplina/mono,topic/mathematics"></span>

<div class="qlang-switch" data-default="en"></div>



**No-cloning theorem** — *Lieven Vandersypen, Delft University of Technology*

It is possible to clone sheep, but can you clone an unknown quantum state?

Imagine a friend gives you a particle in the state $|\psi\rangle$ without telling what state she is giving you. You want to make a faithful copy of this state, i.e. you want to have another particle with the exact same state. The other particle is initially in a state $|s\rangle$ that is independent of $|\psi\rangle$.

First assume that you have a quantum copy machine described by a unitary time evolution $U$, which acts in the following way on the two particles:

$$
U(|\psi\rangle_1\,|s\rangle_2) = |\psi\rangle_1\,|\psi\rangle_2
$$

where the subscripts refer to particle 1 and 2 respectively. Similarly, if your friend gave you the state $|\phi\rangle$, the action of the copy machine would be

$$
U(|\phi\rangle_1\,|s\rangle_2) = |\phi\rangle_1\,|\phi\rangle_2
$$

Note: you can answer questions 5 and 6 without knowing the answer to questions 1-4.

**[1]** *1 point* What is the inner product of $|\psi\rangle_1 |s\rangle_2$ and $|\phi\rangle_1 |s\rangle_2$?

**[2]** *1 point* What is the inner product of $U(|\psi\rangle_1 |s\rangle_2)$ and $U(|\phi\rangle_1 |s\rangle_2)$?

From the equalities above, it is clear that the inner products of questions 1 and 2 must be the same.

**[3]** *2 points* What constraints does this impose on $|\psi\rangle$ and $|\phi\rangle$?

**[4]** *2 points* What are the implications for cloning unknown quantum states?

**[5]** *3 points* We can also try to clone states using non-unitary processes, including measurements. The first idea that comes to mind is to measure the state of the particle we want to clone, and then to prepare multiple other particles in that same state. Considering spin-1/2 particles, either show that this works, or argue why it doesn't work.

**[6]** *1 point* Show that if quantum cloning were possible, it would be possible to communicate faster than light.

Hint: consider a so-called Bell pair, with two spin-1/2 particles in the state $(|\!\uparrow\downarrow\rangle - |\!\downarrow\uparrow\rangle)/\sqrt{2}$. Alice (on earth) possesses one of the particles, and Bob (on a planet light years away) the other.

**Fonte:** [Testo (PDF) — p.13](https://drive.google.com/file/d/1aZAb9ZhPsTbiZ1Skf89dY7_iV13w1ukf/view)
**Topic:** [[Modern-Quantum Physics]], [[Mathematics]]
**Metodi:** [[Superposition Principle (metodo)|Superposition Principle]], [[Symmetry Argument (metodo)|Symmetry Argument]], [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** —


<div class="qlang-split" data-lang="it"></div>

**Teorema del divieto di clonazione** — *Lieven Vandersypen, Delft University of Technology*

È possibile clonare le pecore, ma si può clonare uno stato quantistico sconosciuto?

Immagina che un'amica ti dia una particella nello stato $|\psi\rangle$ senza dirti quale stato ti stia dando. Vuoi creare una copia fedele di questo stato, cioè vuoi avere un'altra particella con esattamente lo stesso stato. Inizialmente, l'altra particella si trova in uno stato $|s\rangle$ che è indipendente da $|\psi\rangle$.

Parti anzitutto dal presupposto di avere una macchina per la copia quantistica descritta da un'evoluzione temporale unitaria $U$, la quale agisce sulle due particelle nel modo seguente:

$$ U(|\psi\rangle_1\,|s\rangle_2) = |\psi\rangle_1\,|\psi\rangle_2 $$

dove gli indici pedice si riferiscono rispettivamente alla particella 1 e alla particella 2. Analogamente, se il tuo amico ti avesse dato lo stato $|\phi\rangle$, l'azione della fotocopiatrice sarebbe

$$ U(|\phi\rangle_1\,|s\rangle_2) = |\phi\rangle_1\,|\phi\rangle_2 $$

Nota: è possibile rispondere alle domande 5 e 6 senza conoscere la risposta alle domande da 1 a 4.

**[1]** *1 punto* Qual è il prodotto scalare di $|\psi\rangle_1 |s\rangle_2$ e $|\phi\rangle_1 |s\rangle_2$?

**[2]** *1 punto* Qual è il prodotto scalare di $U(|\psi\rangle_1 |s\rangle_2)$ e $U(|\phi\rangle_1 |s\rangle_2)$?

Dalle uguaglianze sopra riportate, è chiaro che i prodotti scalari delle domande 1 e 2 devono essere uguali.

**[3]** *2 punti* Quali vincoli impone questo su $|\psi\rangle$ e $|\phi\rangle$?

**[4]** *2 punti* Quali sono le implicazioni per il clonaggio di stati quantistici sconosciuti?

**[5]** *3 punti* Possiamo anche provare a clonare gli stati utilizzando processi non unitari, incluse le misurazioni. La prima idea che viene in mente è misurare lo stato della particella che vogliamo clonare e poi preparare molte altre particelle nello stesso stato. Considerando particelle a spin 1/2, dimostra che questo metodo funziona oppure argomenta perché non funziona.

**[6]** *1 punto* Dimostra che, se la clonazione quantistica fosse possibile, sarebbe possibile comunicare più velocemente della luce.

Suggerimento: si consideri una cosiddetta coppia di Bell, con due particelle di spin-1/2 nello stato $(|\!\uparrow\downarrow\rangle - |\!\downarrow\uparrow\rangle)/\sqrt{2}$. Alice (sulla Terra) possiede una delle particelle, e Bob (su un pianeta distante anni luce) l'altra.

**Fonte:** [Testo (PDF) — p.13](https://drive.google.com/file/d/1aZAb9ZhPsTbiZ1Skf89dY7_iV13w1ukf/view)
**Topic:** [[Modern-Quantum Physics]], [[Mathematics]]
**Metodi:** [[Superposition Principle (metodo)|Superposition Principle]], [[Symmetry Argument (metodo)|Symmetry Argument]], [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** —



<span class="atom-split" id="q07" data-atom="q07" data-title="PLANCKS 2014 — Utrecht — Quesito 7" data-tags="kg/prova,paese/International,comp/PLANCKS,topic/mathematics,argomento/metodi-trasversali,difficolta/5,multidisciplina/multi,topic/thermodynamics"></span>

<div class="qlang-switch" data-default="en"></div>



**Connecting the dots** — *Henk Blöte, Leiden University*

Some two-dimensional problems in statistical physics, such as a system of polymers, and the Ising, XY and Heisenberg models, can be formulated in terms of a sum on all configurations of non-intersecting loops in a plane. In the study of these loop models, the following problem occurs.

<!--fig:start-->
![[PLANCKS_2014_p14_f1.png]]
*Figure 5: An example of non-intersecting loops in a plane.*
<!--fig:end-->

Consider a circle, with $2n$ points on its circumference. These points are connected by $n$ non-intersecting lines *within* the circle. Each point is connected to precisely one other point. See an example in the Figure 5.

The problem is now to derive the number of ways these $2n$ points can be pairwise connected. Obviously, for $n = 1$ we have 2 points, which can only be connected to one another, so $c_1 = 1$. For $n = 2$ one has 4 points, and $c_2 = 2$. Namely, point 1 can be connected to point 2 or to point 4. Connection of point 1 to point 3 is not allowed, because it intersects the line between points 2 and 4. The points are numbered clockwise. We use the notation $c_0 = 1$.

**[1]** *2 points* Let there be a line connecting point 1 to point $2n$. The remaining points are divided into two groups by this line. On this basis, write down a recursion formula for $c_n$ for general $n$.

**[2]** *2 points* Use the definition of the so-called generating function

$$
P(x) = \sum_{k=0}^{\infty} c_k x^k
$$

and the recursion found under part **[1]** to derive an equation that $P(x)$ must satisfy. Solve this equation, which yields $P(x)$ as an explicit function of $x$.

**[3]** *2 points* Using this solution, obtain the first few terms in the Taylor expansion of $xP(x) = \sum_k a_k x^k$. Derive the ratio $a_k/a_{k-1}$ for general $k$. Write the similar ratio $c_n/c_{n-1}$ as a function of $n$.

**[4]** *2 points* Give $c_n$ as an explicit function of $n$.

**[5]** *2 points* The corresponding contribution $\Delta S$ to the entropy of a system is $\Delta S = k_B \ln(c_n)$ where $k_B$ is Boltzmann's constant. How does $\Delta S$, in leading order, depend on $n$ in the limit of large $n$?

**Fonte:** [Testo (PDF) — p.14](https://drive.google.com/file/d/1aZAb9ZhPsTbiZ1Skf89dY7_iV13w1ukf/view)
**Topic:** [[Mathematics]], [[Thermodynamics]]
**Metodi:** [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]], [[Statistical Averaging (metodo)|Statistical Averaging]], [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** —


<div class="qlang-split" data-lang="it"></div>

**Collegare i puntini** — *Henk Blöte, Università di Leida*

Alcuni problemi bidimensionali della fisica statistica, come un sistema di polimeri e i modelli di Ising, XY e Heisenberg, possono essere formulati in termini di una somma su tutte le configurazioni di loop non intersecanti nel piano. Nello studio di questi modelli a loop, sorge il seguente problema.

<!--fig:start-->
![[PLANCKS_2014_p14_f1.png]]
*Figura 5: Un esempio di cicli non incidenti in un piano.*
<!--fig:end-->

Si consideri un cerchio, con $2n$ punti sulla sua circonferenza. Questi punti sono collegati da $n$ segmenti non incidenti *all'interno* del cerchio. Ogni punto è collegato a esattamente un altro punto. Si veda un esempio nella Figura 5.

Ora il problema consiste nel ricavare il numero di modi in cui questi $2n$ punti possono essere collegati a coppie. Ovviamente, per $n = 1$ abbiamo 2 punti, che possono essere collegati tra loro solo in un modo, quindi $c_1 = 1$. Per $n = 2$ si hanno 4 punti, e $c_2 = 2$. Nello specifico, il punto 1 può essere collegato al punto 2 o al punto 4. Il collegamento del punto 1 al punto 3 non è consentito, poiché interseca la retta che congiunge i punti 2 e 4. I punti sono numerati in senso orario. Utilizziamo la notazione $c_0 = 1$.

**[1]** *2 punti* Sia data una retta che congiunge il punto 1 al punto $2n$. I punti rimanenti vengono suddivisi in due gruppi da questa retta. Sulla base di ciò, scrivi una formula di ricorrenza per $c_n$ nel caso generale di $n$.

**[2]** *2 punti* Utilizzare la definizione della cosiddetta funzione generatrice

$$ P(x) = \sum_{k=0}^{\infty} c_k x^k $$

e la ricorsione trovata nella parte **[1]** per ricavare un'equazione che $P(x)$ deve soddisfare. Risolvi questa equazione, che fornisce $P(x)$ come funzione esplicita di $x$.

**[3]** *2 punti* Utilizzando questa soluzione, si ottengano i primi termini dello sviluppo di Taylor di $xP(x) = \sum_k a_k x^k$. Si ricavi il rapporto $a_k/a_{k-1}$ per un generico $k$. Si scriva il rapporto analogo $c_n/c_{n-1}$ come funzione di $n$.

**[4]** *2 punti* Esprimi $c_n$ come funzione esplicita di $n$.

**[5]** *2 punti* Il contributo corrispondente $\Delta S$ all'entropia di un sistema è $\Delta S = k_B \ln(c_n)$, dove $k_B$ è la costante di Boltzmann. Come dipende, all'ordine principale, $\Delta S$ da $n$ nel limite di grandi $n$?

**Fonte:** [Testo (PDF) — p.14](https://drive.google.com/file/d/1aZAb9ZhPsTbiZ1Skf89dY7_iV13w1ukf/view)
**Topic:** [[Mathematics]], [[Thermodynamics]]
**Metodi:** [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]], [[Statistical Averaging (metodo)|Statistical Averaging]], [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** —



<span class="atom-split" id="q08" data-atom="q08" data-title="PLANCKS 2014 — Utrecht — Quesito 8" data-tags="kg/prova,paese/International,comp/PLANCKS,topic/earth-and-environmental-science,argomento/scienze-della-terra,difficolta/5,multidisciplina/multi,topic/earth-e-environmental-science,topic/fluid-mechanics"></span>

<div class="qlang-switch" data-default="en"></div>



**Glaciers and climate change** — *Michiel Helsen, Utrecht University*

As a consequence of climate fluctuations, glaciers vary in length. We can study the sensitivity of glaciers to climate change with a simple model.

<!--fig:start-->
![[PLANCKS_2014_p16_f1.png]]
*Figure 6: A sketch of a glacier with constant slope.*
<!--fig:end-->

Figure 6 considers a glacier with length $L$, constant thickness $H$ and flowing on a bed $b(x)$ with a small constant slope $s$: $b = b_0 - sx$ with $x = 0$ the top of the glacier. The height of the bed $h$ is expressed with respect to sea level.
We assume that the glacier has a constant width. Water and ice density are denoted by $\rho_\text{water}$ and $\rho_\text{ice}$, respectively.
When the glacier reaches the ocean, calving occurs as the ice reaches flotation, i.e. there is no floating ice tongue.

**[1]** *2 points* Find the length of the part of the glacier extending into the ocean, note that $L$ is the glacier length in $x$-direction (not along the bed).

Besides floatation the calving rate at the glacier front is proportional to the water depth, which we write as: $c\,b_L$. Apart from ice loss at the calving front, the glacier gains or loses mass at its surface, which is called the Specific Mass Balance SMB.
It is defined as the mass of ice that accumulates or is removed per year at a specific point on the glacier surface. As such, it is the resultant of many meteorological processes that determine the exchange of mass between atmosphere and glacier surface (snowfall, rime, melt, sublimation, etc).
We assume that the specific balance varies as: $SMB(h) = \beta(h - E)$, where $h$ is the height above sea level, $\beta$ is the balance gradient (a constant) and $E$ is the equilibrium line altitude, which separates the accumulation area from the ablation area.

**[2]** *3 points* Find the solution(s) for the equilibrium length of the glacier, as a function of $E$.

**[3]** *1 point* Ice flows under the influence of gravity.
Considering that the glacier geometry is in equilibrium, at which point do we find the highest ice velocity?

Assume for part **[4]** the simple case that the glacier terminus does not reach the ocean.

**[4]** *3 points* The mean temperature of the atmosphere decreases with height. Assume that $E$ coincides with an isotherm in the atmosphere. Find an expression for the sensitivity of the glacier for a temperature change, i.e. $\frac{dL}{dT}$. The atmospheric temperature gradient is a constant $\gamma$.

**[5]** *1 point* How does this sensitivity changes when temperatures drop and the glacier front reaches the ocean? Show this qualitatively in a sketch.

**Fonte:** [Testo (PDF) — p.16](https://drive.google.com/file/d/1aZAb9ZhPsTbiZ1Skf89dY7_iV13w1ukf/view)
**Topic:** [[Earth & Environmental Science]], [[Fluid Mechanics]]
**Metodi:** [[Hydrostatic Equilibrium (metodo)|Hydrostatic Equilibrium]], [[Physical Modeling (metodo)|Physical Modeling]], [[Differential Equations (metodo)|Differential Equations]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** —


<div class="qlang-split" data-lang="it"></div>

**Glicieri e cambiamenti climatici**  *Michiel Helsen, Università di Utrecht*

A causa delle fluttuazioni climatiche, i ghiacciai variano di lunghezza. Possiamo studiare la sensibilità dei ghiacciai ai cambiamenti climatici con un modello semplice.

<!--fig:start-->
![[PLANCKS_2014_p16_f1.png]]
*Figura 6: Sketta di un ghiacciaio con pendenza costante.*
<!--fig:end-->

La figura 6 considera un ghiacciaio di lunghezza $L$, spessore costante $H$ e che scorre su un letto $b(x)$ con una piccola pendenza costante $s$: $b = b_0 - sx$ con $x = 0$ la parte superiore del ghiacciaio. L'altezza del letto $h$ è espressa rispetto al livello del mare.
Supponiamo che il ghiacciaio abbia una larghezza costante. La densità dell'acqua e del ghiaccio sono indicati rispettivamente da $\rho_\text{water}$ e $\rho_\text{ice}$.
Quando il ghiacciaio raggiunge l'oceano, il calvamento si verifica quando il ghiaccio raggiunge la flottazione, cioè Non c'è una lingua di ghiaccio galleggiante.

**[1]** *2 punti* Trova la lunghezza della parte del ghiacciaio che si estende nell'oceano, nota che $L$ è la lunghezza del ghiacciaio nella direzione $x$ (non lungo il letto).

Oltre alla fluttuazione, la velocità di calvamento al fronte del ghiacciaio è proporzionale alla profondità dell'acqua, che scriviamo come: $c\,b_L$. Oltre alla perdita di ghiaccio al fronte di calvamento, il ghiacciaio guadagna o perde massa sulla sua superficie, che viene chiamata SMB di bilanci di massa specifici.
Si definisce come la massa di ghiaccio che si accumula o si rimuove ogni anno in un punto specifico sulla superficie del ghiacciaio. Come tale, è il risultato di molti processi meteorologici che determinano lo scambio di massa tra l'atmosfera e la superficie dei ghiacciai (neve caduta, rime, fusione, sublimazione, ecc.).
Supponiamo che il saldo specifico varia come: $SMB(h) = \beta(h - E)$, dove $h$ è l'altezza sopra il livello del mare, $\beta$ è il gradiente di equilibrio (una costante) e $E$ è l'altitudine della linea di equilibrio, che separa la superficie di accumulazione dalla superficie di ablazione.

**[2]** *3 punti* Trova la soluzione(s) per la lunghezza di equilibrio del ghiacciaio, come funzione di $E$.

**[3]** *1 punto* I ghiacci fluiscono sotto l'influenza della gravità.
Considerando che la geometria del ghiacciaio è in equilibrio, a quale punto troviamo la velocità di ghiaccio più alta?

Supponiamo per parte **[4]** il caso semplice che il terminale del ghiacciaio non raggiunga l'oceano.

**[4]** *3 punti* La temperatura media dell'atmosfera diminuisce con l'altezza. Supponiamo che $E$ coincida con un isotermo nell'atmosfera. Trovare un'espressione per la sensibilità del ghiacciaio a un cambiamento di temperatura, cioè $\frac{dL}{dT}$. Il gradiente di temperatura atmosferica è costante $\gamma$.

Come cambia questa sensibilità quando le temperature scendono e il fronte del ghiacciaio raggiunge l'oceano? Mostra questo in modo qualitativo in uno sketch.

**Fonte:** [Testo (PDF) — p.16](https://drive.google.com/file/d/1aZAb9ZhPsTbiZ1Skf89dY7_iV13w1ukf/view)
**Topic:** [[Earth & Environmental Science]], [[Fluid Mechanics]]
**Metodi:** [[Hydrostatic Equilibrium (metodo)|Hydrostatic Equilibrium]], [[Physical Modeling (metodo)|Physical Modeling]], [[Differential Equations (metodo)|Differential Equations]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** —



<span class="atom-split" id="q09" data-atom="q09" data-title="PLANCKS 2014 — Utrecht — Quesito 9" data-tags="kg/prova,paese/International,comp/PLANCKS,topic/astrophysics,argomento/gravitazione-e-astrofisica,difficolta/5,multidisciplina/mono,object/planet,object/star,topic/gravitation"></span>

<div class="qlang-switch" data-default="en"></div>



**24 Hours in a Day – are there?** — *Gerhard Blab, Utrecht University*

We all know that there are 24 hours in a day. If we look more closely, it turns out, this is not quite correct: a true solar day in late December is up to half a minute longer than the expected 24 hours, while in mid-September we are all shortchanged 20 seconds! Only averaged over a year, a "mean" solar day measures the regulation 24 hours.

<!--fig:start-->
![[PLANCKS_2014_p18_f1.png]]
*Figure 7: Position of the sun at 12:00 noon GMT as seen at the Royal Observatory, Greenwich, UK (lat $51.5^\circ$N, long $0^\circ$W); Earth's last perihelion (147 Gm) occurred on January 4th, 2014, and its next aphelion (152 Gm) will be on July 4th.*
<!--fig:end-->

To tackle this problem, I need to tell you what I mean by a "true" solar day: it is the time between two local noons, that is times at which your shadow will point exactly north (or south, if you are in Australia).

**[1]** *3 points* Argue and sketch how the orbital motion of Earth around the sun leads to a mean solar day that is longer than the rotation of the Earth, and show that this difference should indeed be on the order of 4 minutes. Make sure to clearly indicate directions of rotation!

**[2]** *3 points* Figure 7 shows an "Analemma", a figure obtained by plotting the position of the sun every 24 hours over the course of a year. In it you can find back the seasonal change of altitude, as well as offset between our 24 hour "mean solar day" and the true solar time. Use the figure to estimate the four times during a year at which a day is actually close to 24 hours long, and plot the offset as a function of date (y axis: offset in minutes; x axis: months). This representation is also called the "equation of time".

**[3]** *4 points* The equation of time is caused by two different effects, both comparable in magnitude: the eccentricity of Earth's orbit and the obliquity ("tilt") of its axis. Explain how those two effects influence the length of a true solar day during a year, and sketch their independent contributions to the equation of time.

<!--fig:start-->
![[PLANCKS_2014_p19_f1.png]]
*Figure 8: Axis Tilt (Obliquity) of Earth.*
<!--fig:end-->

**Fonte:** [Testo (PDF) — p.18](https://drive.google.com/file/d/1aZAb9ZhPsTbiZ1Skf89dY7_iV13w1ukf/view)
**Topic:** [[Astrophysics]], [[Gravitation]]
**Metodi:** [[Kepler's Laws (metodo)|Kepler's Laws]], [[Physical Modeling (metodo)|Physical Modeling]], [[Order-of-Magnitude Estimation (metodo)|Order-of-Magnitude Estimation]]
**Competenze:** [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Planet (object)|Planet]], [[Star (object)|Star]]


<div class="qlang-split" data-lang="it"></div>

**24 ore in un giorno – esistono?** — *Gerhard Blab, Università di Utrecht*

Sappiamo tutti che in un giorno ci sono 24 ore. Se osserviamo più da vicino, scopriamo che non è del tutto corretto: un vero giorno solare alla fine di dicembre può essere lungo fino a mezzo minuto in più rispetto alle attese 24 ore, mentre a metà settembre siamo tutti svantaggiati di 20 secondi! Solo facendo la media su un anno, un giorno solare "medio" misura le consuete 24 ore.

<!--fig:start-->
![[PLANCKS_2014_p18_f1.png]]
*Figura 7: Posizione del Sole alle 12:00 di mezzogiorno GMT, così come appare all'Osservatorio Reale di Greenwich, nel Regno Unito (latitudine $51.5^\circ$N, longitudine $0^\circ$W); l'ultimo perielio della Terra (147 Gm) si è verificato il 4 gennaio 2014, e il suo prossimo afelio (152 Gm) avverrà il 4 luglio.*
<!--fig:end-->

Per affrontare questo problema, devo spiegarti cosa intendo per "giorno solare" vero: è l'intervallo di tempo tra due mezzogiorni locali, cioè i momenti in cui la tua ombra punterà esattamente a nord (o a sud, se ti trovi in Australia).

**[1]** *3 punti* Argomenta e schizza come il moto orbitale della Terra attorno al Sole porti a un giorno solare medio più lungo della rotazione terrestre, e dimostra che questa differenza dovrebbe effettivamente essere dell'ordine dei 4 minuti. Assicurati di indicare chiaramente le direzioni di rotazione!

**[2]** *3 punti* La Figura 7 mostra un "analemma", una figura ottenuta tracciando la posizione del Sole ogni 24 ore nel corso di un anno. In essa si può riscontrare il cambiamento stagionale dell'altitudine, nonché lo scostamento tra il nostro "giorno solare medio" di 24 ore e il tempo solare vero. Utilizzare la figura per stimare i quattro momenti dell'anno in cui un giorno è effettivamente prossimo alle 24 ore, e tracciare lo scostamento in funzione della data (asse y: scostamento in minuti; asse x: mesi). Questa rappresentazione è anche detta "equazione del tempo".

**[3]** *4 punti* L'equazione del tempo è causata da due effetti diversi, entrambi comparabili per entità: l'eccentricità dell'orbita terrestre e l'inclinazione ("tilt") del suo asse. Spiega in che modo questi due effetti influenzano la durata di un giorno solare vero nel corso di un anno, e traccia uno schizzo dei loro contributi indipendenti all'equazione del tempo.

<!--fig:start-->
![[PLANCKS_2014_p19_f1.png]]
*Figura 8: Inclinazione dell'asse terrestre (obliquità).*
<!--fig:end-->

**Fonte:** [Testo (PDF) — p.18](https://drive.google.com/file/d/1aZAb9ZhPsTbiZ1Skf89dY7_iV13w1ukf/view)
**Topic:** [[Astrophysics]], [[Gravitation]]
**Metodi:** [[Kepler's Laws (metodo)|Kepler's Laws]], [[Physical Modeling (metodo)|Physical Modeling]], [[Order-of-Magnitude Estimation (metodo)|Order-of-Magnitude Estimation]]
**Competenze:** [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Planet (object)|Planet]], [[Star (object)|Star]]



<span class="atom-split" id="q10" data-atom="q10" data-title="PLANCKS 2014 — Utrecht — Quesito 10" data-tags="kg/prova,paese/International,comp/PLANCKS,topic/magnetism,argomento/elettromagnetismo,difficolta/5,multidisciplina/multi,topic/modern-quantum-physics"></span>

<div class="qlang-switch" data-default="en"></div>



**Dzyaloshinskii-Moriya interactions and skyrmions** — *Rembert Duine, Utrecht University*

<!--fig:start-->
![[PLANCKS_2014_p20_f1.png]]
*Figure 9: Example of a magnetic skyrmion. The magnetization points up at the skyrmion core and down away from the core.*
<!--fig:end-->

A ferromagnetic material far below its critical temperature is characterized by a direction of magnetization $\mathbf{m}(\mathbf{x})$ (a unit vector) that can, in general, be a function of the three-dimensional position $\mathbf{x}$. For ordinary ferromagnets, the energy is given by

$$
E[\,\mathbf{m}] = \int d\mathbf{x}\left[-\frac{J}{2}\mathbf{m}(\mathbf{x}) \cdot \nabla^2 \mathbf{m}(\mathbf{x})\right]
$$

where $J > 0$ is the so-called spin stiffness.

**[1]** *2 points* Give the configuration of $\mathbf{m}(\mathbf{x})$ with the lowest energy.

In certain ferromagnets (to be more precise, in ferromagnets without inversion symmetry) there are additional terms in the energy, called Dzyaloshinskii-Moriya interactions. One possibility is a term of the form $\mathbf{m} \cdot \nabla \times \mathbf{m}$, so that the energy now reads

$$
E[\mathbf{m}] = \int d\mathbf{x}\left[-\frac{J}{2}\mathbf{m}(\mathbf{x}) \cdot \nabla^2 \mathbf{m}(\mathbf{x}) + \frac{D}{2}\mathbf{m}(\mathbf{x}) \cdot (\nabla \times \mathbf{m}(\mathbf{x}))\right]
$$

with $D > 0$ a constant.

**[2]** *2 points* Derive the Euler-Lagrange equations for $\mathbf{m}(\mathbf{x})$ by minimizing this energy functional, and show that you obtain

$$
J\nabla^2 \mathbf{m}(\mathbf{x}) = D\nabla \times \mathbf{m}(\mathbf{x})
$$

Show that a possible solution of this equation is a so-called spin spiral:

$$
\mathbf{m}(\mathbf{x}) = \cos(qx)\hat{y} + \sin(qx)\hat{z}
$$

and determine $q$.

Other examples of low-energy configurations are so-called skyrmions (see Figure 9) for which the magnetization depends only on the coordinates in the $x - y - $plane, i.e., $\mathbf{m}(\mathbf{x}) = \mathbf{m}(x, y)$. Skyrmions correspond to excitations where the magnetization is up (or down) at a certain position (the position of the skyrmion), whereas it is down (or up) away from this position. For skyrmions the so-called winding number $W$ is equal to $+1$ (or $-1$ for anti-skyrmions). This winding number is defined by

$$
W = \int \frac{dx\,dy}{(4\pi)} \mathbf{m} \cdot \left(\frac{\partial \mathbf{m}}{\partial x} \times \frac{\partial \mathbf{m}}{\partial y}\right)
$$

**[3]** *3 points* Show that this winding number is an integer.
(This means that smooth evolutions of the magnetization cannot lead to changes in the winding number, so that skyrmions are what is called "topologically protected").

Hint: one approach is to parameterize the unit vector $\mathbf{m}$ in terms of angles $\theta(\rho, \phi)$ and $\varphi(\rho, \phi)$ according to $\mathbf{m} = (\sin(\theta)\cos(\varphi), \sin(\theta)\sin(\varphi), \cos(\theta))$. These angles depend polar coordinates $(\rho, \phi)$ in the plane. Rewrite the winding number in terms of $\rho$ and $\phi$. Evaluate this for skyrmions for which $\rho$ depends on $\phi$ only.

A possible ansatz for the description of a skyrmion is to assume

$$
\mathbf{m} = \sin\theta(\rho)\hat{\rho} + \cos\theta(\rho)\hat{z}
$$

where $(\rho, \phi, z)$ are cylindrical coordinates.

**[4]** *3 points* Derive the equation of motion for $\theta(\rho)$, starting from the energy that includes a field in the $z$-direction, i.e., starting from

$$
E[\mathbf{m}] = \int d\mathbf{x}\left[-\frac{J}{2}\mathbf{m}(\mathbf{x}) \cdot \nabla^2 \mathbf{m}(\mathbf{x}) + \frac{D}{2}\mathbf{m}(\mathbf{x}) \cdot (\nabla \times \mathbf{m}(\mathbf{x})) - B\mathbf{m}(\mathbf{x}) \cdot \hat{z}\right]
$$

where $B$ is the magnitude of the field in appropriate units.

You might find the cylindrical Laplacian useful

$$
\nabla^2 = \frac{\partial^2 f}{\partial r^2} + \frac{1}{r}\frac{\partial f}{\partial r} + \frac{1}{r^2}\frac{\partial^2 f}{\partial \theta^2} + \frac{\partial^2 f}{\partial z^2}
$$

**Fonte:** [Testo (PDF) — p.20](https://drive.google.com/file/d/1aZAb9ZhPsTbiZ1Skf89dY7_iV13w1ukf/view)
**Topic:** [[Magnetism]], [[Modern-Quantum Physics]]
**Metodi:** [[Differential Equations (metodo)|Differential Equations]], [[Calculus-Integration (metodo)|Calculus-Integration]], [[Energy Conservation Method (metodo)|Energy Conservation Method]], [[Symmetry Argument (metodo)|Symmetry Argument]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** —


<div class="qlang-split" data-lang="it"></div>

**Interazioni di Dzyaloshinskii-Moriya e skyrmioni** — *Rembert Duine, Università di Utrecht*

<!--fig:start-->
![[PLANCKS_2014_p20_f1.png]]
*Figura 9: Esempio di skyrmion magnetico. La magnetizzazione punta verso l'alto nel nucleo dello skyrmion e verso il basso allontanandosi dal nucleo.*
<!--fig:end-->

Un materiale ferromagnetico ben al di sotto della sua temperatura critica è caratterizzato da una direzione di magnetizzazione $\mathbf{m}(\mathbf{x})$ (un vettore unitario) che, in generale, può essere funzione della posizione tridimensionale $\mathbf{x}$. Per i ferromagneti ordinari, l'energia è data da

$$ E[\,\mathbf{m}] = \int d\mathbf{x}\left[-\frac{J}{2}\mathbf{m}(\mathbf{x}) \cdot \nabla^2 \mathbf{m}(\mathbf{x})\right] $$

dove $J > 0$ è la cosiddetta rigidità di torsione.

**[1]** *2 punti* Indica la configurazione di $\mathbf{m}(\mathbf{x})$ con l'energia più bassa.

In alcuni ferromagneti (per essere più precisi, nei ferromagneti privi di simmetria di inversione) compaiono termini aggiuntivi nell'energia, detti interazioni di Dzyaloshinskii-Moriya. Una possibilità è un termine della forma $\mathbf{m} \cdot \nabla \times \mathbf{m}$, cosicché l'energia ora risulti

$$ E[\mathbf{m}] = \int d\mathbf{x}\left[-\frac{J}{2}\mathbf{m}(\mathbf{x}) \cdot \nabla^2 \mathbf{m}(\mathbf{x}) + \frac{D}{2}\mathbf{m}(\mathbf{x}) \cdot (\nabla \times \mathbf{m}(\mathbf{x}))\right] $$

con $D > 0$ costante.

**[2]** *2 punti* Deriva le equazioni di Euler-Lagrange per $\mathbf{m}(\mathbf{x})$ minimizzando questo funzionale di energia, e dimostra di ottenere

$$ J\nabla^2 \mathbf{m}(\mathbf{x}) = D\nabla \times \mathbf{m}(\mathbf{x}) $$

Dimostrare che una possibile soluzione di questa equazione è una cosiddetta spirale di spin:

$$ \mathbf{m}(\mathbf{x}) = \cos(qx)\hat{y} + \sin(qx)\hat{z} $$

e determina $q$.

Altri esempi di configurazioni a bassa energia sono i cosiddetti skyrmioni (vedi Figura 9), per i quali la magnetizzazione dipende solo dalle coordinate nel piano $x - y - $, cioè $\mathbf{m}(\mathbf{x}) = \mathbf{m}(x, y)$. Gli skyrmioni corrispondono a eccitazioni in cui la magnetizzazione è rivolta verso l'alto (o verso il basso) in una certa posizione (la posizione dello skyrmione), mentre è rivolta verso il basso (o verso l'alto) al di fuori di tale posizione. Per gli skyrmioni, il cosiddetto numero di avvolgimento $W$ è uguale a $+1$ (o a $-1$ per gli anti-skyrmioni). Questo numero di avvolgimento è definito da

$$ W = \int \frac{dx\,dy}{(4\pi)} \mathbf{m} \cdot \left(\frac{\partial \mathbf{m}}{\partial x} \times \frac{\partial \mathbf{m}}{\partial y}\right) $$

**[3]** *3 punti* Dimostra che questo numero di avvolgimento è un numero intero. (Ciò significa che le evoluzioni lisce della magnetizzazione non possono portare a variazioni del numero di avvolgimento, cosicché gli skyrmioni sono ciò che viene definito "protetto topologicamente").

Suggerimento: un approccio consiste nel parametrizzare il vettore unitario $\mathbf{m}$ in funzione degli angoli $\theta(\rho, \phi)$ e $\varphi(\rho, \phi)$ secondo $\mathbf{m} = (\sin(\theta)\cos(\varphi), \sin(\theta)\sin(\varphi), \cos(\theta))$. Questi angoli dipendono dalle coordinate polari $(\rho, \phi)$ nel piano. Riscrivi il numero di avvolgimento in termini di $\rho$ e $\phi$. Valuta questo per gli skyrmion per cui $\rho$ dipende solo da $\phi$.

Un possibile approccio per la descrizione di uno skyrmion è supporre

$$ \mathbf{m} = \sin\theta(\rho)\hat{\rho} + \cos\theta(\rho)\hat{z} $$

dove $(\rho, \phi, z)$ sono coordinate cilindriche.

**[4]** *3 punti* Deriva l'equazione del moto per $\theta(\rho)$, partendo dall'energia che include un campo nella direzione $z$, cioè partendo da

$$ E[\mathbf{m}] = \int d\mathbf{x}\left[-\frac{J}{2}\mathbf{m}(\mathbf{x}) \cdot \nabla^2 \mathbf{m}(\mathbf{x}) + \frac{D}{2}\mathbf{m}(\mathbf{x}) \cdot (\nabla \times \mathbf{m}(\mathbf{x})) - B\mathbf{m}(\mathbf{x}) \cdot \hat{z}\right] $$

dove $B$ è l'ampiezza del campo nelle unità appropriate.

Potresti trovare utile il laplaciano cilindrico.

$$ \nabla^2 = \frac{\partial^2 f}{\partial r^2} + \frac{1}{r}\frac{\partial f}{\partial r} + \frac{1}{r^2}\frac{\partial^2 f}{\partial \theta^2} + \frac{\partial^2 f}{\partial z^2} $$

**Fonte:** [Testo (PDF) — p.20](https://drive.google.com/file/d/1aZAb9ZhPsTbiZ1Skf89dY7_iV13w1ukf/view)
**Topic:** [[Magnetism]], [[Modern-Quantum Physics]]
**Metodi:** [[Differential Equations (metodo)|Differential Equations]], [[Calculus-Integration (metodo)|Calculus-Integration]], [[Energy Conservation Method (metodo)|Energy Conservation Method]], [[Symmetry Argument (metodo)|Symmetry Argument]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** —
