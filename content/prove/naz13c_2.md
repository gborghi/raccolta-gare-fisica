---
title: OII 2013 Nazionale Teorica
tipo: prova
tags:
  - graph/prova
description: >-
  OII 2013 Nazionale Teorica: 3 quesiti (Italia). Argomenti principali:
  Thermodynamics, Electromagnetism, Electrostatics.
---
<div class="atom-reader" data-prova="naz13c_2"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="OII 2013 Nazionale Teorica — Problema 1" data-tags="nazione/italia,tipo-gara/individuale,livello/nazionale,difficolta/4,multidisciplina/multi,topic/fluid-mechanics,topic/thermodynamics,topic/kinetic-theory"></span>

<div class="qlang-switch" data-default="it"></div>



**1 — Un «velo» viscoso** (Punti 100)

La viscosità è una proprietà che quantifica la resistenza dei fluidi allo scorrimento relativo di uno strato di fluido sull'altro. Il coefficiente di viscosità dinamico $\mu$ (nel seguito semplicemente «viscosità») è definito considerando la forza che occorre applicare ad uno strato di fluido per farlo scorrere ad una velocità diversa rispetto ad un altro strato, adiacente al primo, posto ad una distanza $\Delta x$, ovvero

$$\mu = \frac{F\,\Delta x}{S\,\Delta v}$$

dove $F$ è la forza applicata, $\Delta v$ la differenza di velocità tra i due strati e $S$ la porzione considerata di superficie di contatto tra i due strati.

Per un'ampia classe di liquidi, la viscosità è indipendente sia dal rapporto $F/S$ (chiamato *sforzo di taglio*) sia dal rapporto $\Delta v/\Delta x$ (*gradiente di velocità*): questi liquidi vengono chiamati **liquidi newtoniani**. In questi, la viscosità diminuisce all'aumentare della temperatura secondo la relazione di Arrhenius

$$\mu = \mu_0\, e^{E/(RT)}$$

dove $\mu_0$ è una costante legata al peso molecolare e al volume molare del liquido, $E$ è una costante caratteristica del liquido chiamata energia di attivazione ed è riferita a una mole, $R$ la costante dei gas e $T$ la temperatura assoluta.

I dati in tabella riportano l'andamento della viscosità del mercurio in funzione della temperatura:

| Temperatura $t$ (°C) | Viscosità $\mu$ ($10^{-3}$ Pa s) |
|---|---|
| 0 | 1.681 |
| 10 | 1.621 |
| 20 | 1.552 |
| 30 | 1.499 |
| 40 | 1.450 |
| 50 | 1.407 |
| 60 | 1.367 |
| 70 | 1.327 |
| 100 | 1.232 |

Si vuole studiare la velocità di un liquido newtoniano, di densità $\rho$, che sotto l'azione della forza di gravità scorre su una parete verticale, formando un cosiddetto *velo d'acqua* di piccolo spessore $s$. La natura del fluido è irrilevante. A tal fine si consideri una certa quantità di questo fluido, di altezza $h$ e larghezza $\ell$ (come mostrato in figura) molto minori dell'altezza e della larghezza della parete. Si supponga che la porzione considerata sia sufficientemente lontana dai bordi della parete.

In condizioni di regime, il flusso è stazionario e, se lo spessore $s$ è piccolo, anche laminare. Di conseguenza, il vettore velocità è in ogni punto del velo d'acqua sempre parallelo all'asse $y$. Per uniformità, la velocità del fluido non dipende dalla coordinata $z$. Inoltre, essendo la porzione di liquido considerata lontana dal bordo superiore della parete, la velocità risulta indipendente anche da $y$. La velocità dipende dalla distanza dalla parete: $v = v(x)$. A causa delle forze di adesione tra liquido e parete, si può assumere che la velocità dell'acqua a contatto con la parete sia nulla: $v(0) = 0$.

Si consideri un piano $\sigma$ parallelo alla parete, a distanza $x$ da essa, con $0 < x < s$.

1. Si vogliono determinare i valori delle costanti $\mu_0$ ed $E$ per il mercurio. A tale scopo, sul foglio di carta millimetrata, si tracci un grafico utilizzando i dati riportati nella tabella, dopo aver scelto nel modo più opportuno le grandezze da riportare sui due assi. Da tale grafico si ricavino i valori richiesti.
2. Si ricavi la forza peso agente sulla porzione del velo d'acqua compresa tra $x$ e $s$.
3. Si ricavi la forza d'attrito viscoso agente lungo il piano $\sigma$ sulla porzione del velo d'acqua compresa tra $x$ e $s$.
4. Dalla considerazione che ci si trova in condizione di regime, si determini la dipendenza del modulo della velocità $v$ dalla distanza $x$ dalla parete.
5. Si ricavi la portata volumetrica del velo d'acqua, relativamente alla porzione considerata.

**Topic:** [[Fluid Mechanics]], [[Thermodynamics]], [[Kinetic Theory]]
**Metodi:** [[Differential Equations (metodo)|Differential Equations]], [[Graph Linearization (metodo)|Graph Linearization]], [[Free-Body Diagram (metodo)|Free-Body Diagram]]
**Competenze:** [[Graph Linearization (competenza)|Graph Linearization]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** —
**Fonte:** [Testo (PDF) — p.3](https://drive.google.com/file/d/1v41jP5F22XWBHF5b4LxwmwM0uHHwpeRl/view)
**Risposta:** **1) dal grafico di ln µ in funzione di 1/T: µ₀ ≈ 0.53 mPa s, E ≈ 2.66 × 10³ J/mol · 2) P = ρgℓh(s − x) · 3) F = µℓh dv/dx · 4) v(x) = (ρg/µ)(sx − x²/2) · 5) Q = ρgℓs³/(3µ)**
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/18Cy4mmNLddGLALeu-RcWUBqaEOWUkEY2/view)


<div class="qlang-split" data-lang="en"></div>

**1 — A Viscous "Veil"** (100 Points)

Viscosity is a property that quantifies the resistance of fluids to the relative sliding of one fluid layer over another. The dynamic viscosity coefficient $\mu$ (hereinafter simply "viscosity") is defined by considering the force that must be applied to a fluid layer to make it slide at a different velocity than another layer adjacent to the first, situated at a distance $\Delta x$, namely

$$\mu = \frac{F\,\Delta x}{S\,\Delta v}$$

where $F$ is the applied force, $\Delta v$ is the velocity difference between the two layers, and $S$ is the considered portion of the contact surface between the two layers.

For a broad class of liquids, viscosity is independent of both the ratio $F/S$ (called *shear stress*) and the ratio $\Delta v/\Delta x$ (*velocity gradient*): these liquids are called **Newtonian liquids**. In these liquids, viscosity decreases as temperature increases according to the Arrhenius relation.

$$\mu = \mu_0\, e^{E/(RT)}$$

where $\mu_0$ is a constant related to the molecular weight and molar volume of the liquid, $E$ is a constant characteristic of the liquid called activation energy and is referenced per mole, $R$ is the gas constant, and $T$ is the absolute temperature.

The data in the table show how the viscosity of mercury varies with temperature:

| Temperature $t$ (°C) | Viscosity $\mu$ ($10^{-3}$ Pa s) |
|---|---|
| 0 | 1.681 |
| 10 | 1.621 |
| 20 | 1.552 |
| 30 | 1.499 |
| 40 | 1.450 |
| 50 | 1.407 |
| 60 | 1.367 |
| 70 | 1.327 |
| 100 | 1.232 |

One wishes to study the velocity of a Newtonian liquid with density $\rho$, which, under the action of gravity, flows over a vertical wall, forming a so-called *water film* of small thickness $s$. The nature of the fluid is irrelevant. To this end, consider a certain quantity of this fluid, with height $h$ and width $\ell$ (as shown in the figure), both much smaller than the height and width of the wall. Suppose that the portion under consideration is sufficiently far from the edges of the wall.

Under steady-state conditions, the flow is stationary and, if the thickness $s$ is small, also laminar. Consequently, at every point in the water film, the velocity vector is always parallel to the $y$ axis. For uniformity, the fluid velocity does not depend on the $z$ coordinate. Moreover, since the considered portion of liquid is far from the upper edge of the wall, the velocity is also independent of $y$. The velocity depends on the distance from the wall: $v = v(x)$. Due to the adhesive forces between the liquid and the wall, it can be assumed that the velocity of the water in contact with the wall is zero: $v(0) = 0$.

Consider a plane $\sigma$ parallel to the wall, at a distance $x$ from it, with $0 < x < s$.

1. The values of the constants $\mu_0$ and $E$ for mercury are to be determined. To this end, on the graph paper, plot a graph using the data given in the table, after choosing in the most appropriate way the quantities to be plotted on the two axes. From this graph, obtain the required values.
2. Derive the weight force acting on the portion of the water film between $x$ and $s$.
3. Determine the viscous friction force acting along the plane $\sigma$ on the portion of the water film bounded by $x$ and $s$.
4. By considering that the system is in a steady-state condition, determine the dependence of the magnitude of the velocity $v$ on the distance $x$ from the wall.
5. Derive the volumetric flow rate of the water film for the portion under consideration.

**Topic:** [[Fluid Mechanics]], [[Thermodynamics]], [[Kinetic Theory]]
**Metodi:** [[Differential Equations (metodo)|Differential Equations]], [[Graph Linearization (metodo)|Graph Linearization]], [[Free-Body Diagram (metodo)|Free-Body Diagram]]
**Competenze:** [[Graph Linearization (competenza)|Graph Linearization]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** —
**Fonte:** [Testo (PDF) — p.3](https://drive.google.com/file/d/1v41jP5F22XWBHF5b4LxwmwM0uHHwpeRl/view)
**Answer:** **1) from the plot of ln µ against 1/T: µ₀ ≈ 0.53 mPa s, E ≈ 2.66 × 10³ J/mol · 2) P = ρgℓh(s − x) · 3) F = µℓh dv/dx · 4) v(x) = (ρg/µ)(sx − x²/2) · 5) Q = ρgℓs³/(3µ)**
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/18Cy4mmNLddGLALeu-RcWUBqaEOWUkEY2/view)



<span class="atom-split" id="q02" data-atom="q02" data-title="OII 2013 Nazionale Teorica — Problema 2" data-tags="nazione/italia,tipo-gara/individuale,livello/nazionale,difficolta/4,multidisciplina/bi,topic/electrostatics,topic/electromagnetism,object/point-charge,object/rope-string"></span>

<div class="qlang-switch" data-default="it"></div>



**2 — L'attrazione dell'induzione elettrostatica** (Punti 100)

Una sferetta di massa $m$ possiede una carica $q$ ed è appesa ad un lungo filo. Se si dispone la sferetta vicino ad una lastra conduttrice scarica, si osserva che la sferetta viene attratta dalla lastra; questo accade perché, per induzione, sulla superficie della lastra si forma una distribuzione di cariche di segno opposto a $q$. Si supponga che, all'equilibrio, la sferetta si trovi ad una distanza $a$ dalla lastra e che il filo formi un angolo $\alpha$ con la verticale.

Rispetto alla distanza $a$ tra carica e lastra le dimensioni della sferetta sono molto piccole cosicché la carica $q$ può essere sempre considerata puntiforme; inoltre le dimensioni della lastra, molto maggiori di $a$, possono essere considerate infinite. Si può quindi considerare un piano (di equazione $x = 0$) come superficie di separazione tra un mezzo conduttore nel semispazio $x < 0$ e il vuoto nel semispazio $x > 0$, entro cui si trova la sferetta. Nella figura è indicato anche il sistema di coordinate consigliato, in modo che la sferetta si trovi sull'asse $x$, quindi nel punto di coordinate $(a, 0, 0)$, che l'asse $y$ sia verticale e orientato verso l'alto e l'asse $z$ perpendicolare al piano della figura ed uscente.

Relativamente alla distribuzione delle cariche indotte, sarà sufficiente studiare la situazione lungo l'asse $y > 0$. Infatti, per simmetria, la densità di carica, $\sigma$, dipenderà solo dalla distanza $r$ del punto considerato dall'origine ($r^2 = y^2 + z^2$).

1. Per determinare il campo elettrostatico in un generico punto $P = (x, y, 0)$ nel semispazio vuoto $x > 0$ si consideri inizialmente il punto $Q = (-x, y, 0)$ all'interno del materiale conduttore e simmetrico di $P$ rispetto al piano di separazione tra i due mezzi. Si scrivano il vettore campo e.s. $\vec{E}(Q)$ prodotto da tutte le cariche presenti e il vettore $\vec{E}_1(Q)$ prodotto dalle sole cariche indotte che si formano sulla superficie della lastra (piano $x = 0$). Qui – e nel seguito – si esprimano i vettori usando la notazione coi versori o per componenti.
2. Si scriva adesso il campo e.s. $\vec{E}_1$ (prodotto dalle sole cariche indotte presenti sulla superficie della lastra) nel punto $P$ nel semispazio $x > 0$, mostrando che, limitatamente a questo semispazio, il campo $\vec{E}_1$ è identico a quello generato da una singola carica puntiforme $q'$ di cui si chiede il valore e la posizione.
3. A titolo d'esempio, si scriva il campo e.s. (totale) $\vec{E}$, nel punto $A = (a, a, 0)$.
4. Si scriva il campo e.s. (totale) $\vec{E}$, in prossimità del punto $S = (0, r, 0)$ nel semispazio vuoto, cioè in un punto vicinissimo alla superficie della lastra, a distanza $r$ dall'origine $O$; in altri termini, il limite dell'espressione del campo per $x \to 0^+$, $y = r$, $z = 0$.
5. Si calcoli la densità di carica indotta $\sigma(r)$ nel punto $S$ e si dica quanto vale nel punto della superficie della lastra dove il suo modulo è massimo.
6. Si calcoli il valore della carica $q$ in funzione di $m$, $a$ ed $\alpha$.
7. Si calcoli la quantità totale di carica indotta sul piano conduttore.

**Topic:** [[Electrostatics]], [[Electromagnetism]]
**Metodi:** [[Coulomb's Law (metodo)|Coulomb's Law]], [[Gauss's Law (metodo)|Gauss's Law]], [[Symmetry Argument (metodo)|Symmetry Argument]]
**Competenze:** [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Point Charge (object)|Point Charge]], [[Rope-String (object)|Rope/String]]
**Fonte:** [Testo (PDF) — p.4](https://drive.google.com/file/d/1v41jP5F22XWBHF5b4LxwmwM0uHHwpeRl/view)
**Risposta:** **1) nel conduttore E = 0: il campo delle cariche indotte annulla quello di q · 2) E₁ è il campo di una carica puntiforme −q posta in (−a, 0, 0) · 3) E(A) = kq(−2 î + (5√5 − 1) ĵ)/(5√5 a²) · 4) E = −2kqa î/(a² + r²)^(3/2) · 5) σ(r) = −qa/(2π(a² + r²)^(3/2)); massimo in modulo per r = 0: σ₀ = −q/(2πa²) · 6) q = ±2a√(mg tg α/k) · 7) Q_ind = −q**
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/18Cy4mmNLddGLALeu-RcWUBqaEOWUkEY2/view)


<div class="qlang-split" data-lang="en"></div>

The following is the list of the main components of the test:

A sphere of mass $m$ has a charge $q$ and is suspended from a long string. If the sphere is placed near a discharged conductive plate, it is observed that the sphere is attracted by the plate; this happens because, by induction, a distribution of sign loads opposite to $q$ is formed on the surface of the plate. Assume that, in equilibrium, the sphere is $a$ from the plate and that the wire forms an angle $\alpha$ with the vertical.

Compared to the $a$ distance between charge and plate the dimensions of the sphere are very small so that the charge $q$ can always be considered pointed; furthermore, the dimensions of the plate, much larger than $a$, can be considered infinite. A plane (of equation $x = 0$) can therefore be considered as the separation surface between a conductive medium in the semispace $x < 0$ and the vacuum in the semispace $x > 0$ within which the sphere is located. The figure also indicates the recommended coordinate system, so that the sphere is on the $x$ axis, and then at the $(a, 0, 0)$ coordinate point, so that the $y$ axis is vertical and upward oriented and the $z$ axis perpendicular to the plane of the figure and outward.

For the distribution of induced loads, it will suffice to study the situation along the $y > 0$ axis. In fact, by symmetry, the load density, $\sigma$, will depend only on the distance $r$ from the point considered from the source ($r^2 = y^2 + z^2$).

1. To determine the electrostatic field at a generic point $P = (x, y, 0)$ in the empty semispace $x > 0$, consider first the point $Q = (-x, y, 0)$ within the conductive material and symmetrical $P$ with respect to the separation plane between the two means. They write the field vector e.s. $\vec{E}(Q)$ produced by all the loads present and the carrier $\vec{E}_1(Q)$ produced by the only induced loads forming on the plate surface (plan $x = 0$). Here  and in the following  the vectors are expressed using the notation with vertices or for components.
2. Now write the field e.s. $\vec{E}_1$ (produced by the induced charge alone on the surface of the plate) at $P$ in the $x > 0$ semispace, showing that, only at this semispace, the $\vec{E}_1$ field is identical to that generated by a single point-shaped charge $q'$ of which the value and position are requested.
3. For example, write the field e.s. (total) $\vec{E}$, in the $A = (a, a, 0)$ heading.
4. Write the field e.s. (total) $\vec{E}$, in the vicinity of the point $S = (0, r, 0)$ in the half-space, i.e. at a point very close to the surface of the plate, at a distance $r$ from the source $O$; in other words, the field expression limit for $x \to 0^+$, $y = r$, $z = 0$.
5. The induced charge density $\sigma(r)$ is calculated at $S$ and the value is stated at the point on the surface of the plate where its modulus is maximum.
6. The value of the load $q$ shall be calculated as a function of $m$, $a$ and $\alpha$.
7. The total amount of induced charge on the conductive plane shall be calculated.

**Topic:** [[Electrostatics]], [[Electromagnetism]]
**Metodi:** [[Coulomb's Law (metodo)|Coulomb's Law]], [[Gauss's Law (metodo)|Gauss's Law]], [[Symmetry Argument (metodo)|Symmetry Argument]]
**Competenze:** [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Point Charge (object)|Point Charge]], [[Rope-String (object)|Rope/String]]
**Fonte:** [Testo (PDF) — p.4](https://drive.google.com/file/d/1v41jP5F22XWBHF5b4LxwmwM0uHHwpeRl/view)
**Answer:** **1) inside the conductor E = 0: the field of the induced charges cancels that of q · 2) E₁ is the field of a point charge −q at (−a, 0, 0) · 3) E(A) = kq(−2 î + (5√5 − 1) ĵ)/(5√5 a²) · 4) E = −2kqa î/(a² + r²)^(3/2) · 5) σ(r) = −qa/(2π(a² + r²)^(3/2)); maximum magnitude at r = 0: σ₀ = −q/(2πa²) · 6) q = ±2a√(mg tan α/k) · 7) Q_ind = −q**
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/18Cy4mmNLddGLALeu-RcWUBqaEOWUkEY2/view)



<span class="atom-split" id="q03" data-atom="q03" data-title="OII 2013 Nazionale Teorica — Problema 3" data-tags="nazione/italia,tipo-gara/individuale,livello/nazionale,difficolta/4,multidisciplina/multi,topic/modern-quantum-physics,topic/thermodynamics,topic/newtonian-mechanics,object/sphere,object/photon,object/particle-beam"></span>

<div class="qlang-switch" data-default="it"></div>



**3 — Pressione di radiazione con moto elicoidale** (Punti 100)

In questo problema si studiano, in modo molto semplificato, gli effetti meccanici dell'interazione fra radiazione e materia.

Una sferetta microscopica omogenea di raggio $r = 50.0\,\mu\text{m}$ e massa $m = 4.68 \times 10^{-6}\,\text{g}$ è costituita di un materiale perfettamente assorbente (corpo nero) e con un'alta conducibilità termica. Essa ha la stessa temperatura dell'ambiente circostante, pari a $T_0 = 20.0\,°\text{C}$, e la sua capacità termica è $C = 1.8 \times 10^{-6}\,\text{J/K}$. La sferetta è circondata dal vuoto, è libera di muoversi ma all'istante iniziale si trova in quiete istantanea nel sistema di riferimento del laboratorio, cioè ha velocità e velocità angolare nulle. A partire dall'istante iniziale essa è illuminata da un fascio di radiazione proveniente da un laser a CO$_2$, collimato (cioè parallelo e di intensità uniforme) e di sezione circolare di diametro $d = 1.0\,\text{mm}$, in modo da investire tutta la sferetta. Il fascio di radiazione è rivolto verticalmente dal basso verso l'alto e quindi la pressione di radiazione esercita sulla sferetta una forza che si oppone al suo peso. La radiazione emessa ha potenza costante (a partire dall'istante iniziale) $P = 8.0\,\text{kW}$ ed ha lunghezza d'onda $\lambda = 10.59\,\mu\text{m}$. Assorbendo la radiazione la sferetta subisce una spinta verso l'alto e per effetto del suo peso e di questa spinta essa inizia a muoversi in verticale.

Si trovi:

1. la potenza irradiata dalla sferetta verso l'ambiente e quella proveniente dall'ambiente assorbita dalla sferetta prima dell'inizio dell'irraggiamento;
2. la potenza assorbita dalla sferetta da parte del fascio laser; si calcoli il rapporto fra questa potenza e quella irradiata, immediatamente dopo l'inizio dell'irraggiamento;
3. dopo quanto tempo, $t_{100}$, la sferetta raggiunge la temperatura di $100.0\,°\text{C}$; si tenga presente che l'energia associata al moto della sferetta è completamente trascurabile rispetto a quella assorbita dal fascio;
4. l'accelerazione della sferetta lungo la direzione verticale dopo l'inizio dell'irraggiamento, specificando se essa è rivolta verso l'alto o verso il basso.

La radiazione inoltre è completamente polarizzata circolarmente in verso destrorso, il che significa che il momento angolare di tutti i fotoni (detto «di spin», il cui modulo è $h/(2\pi)$, dove $h$ è la costante di Planck) è rivolto nella stessa direzione e nello stesso verso della loro velocità. Assorbendo i fotoni la sferetta acquista un momento angolare pari alla somma dei momenti angolari di spin dei fotoni assorbiti. Poiché questi sono tutti allineati, tale momento angolare non è nullo e la sfera inizia quindi a ruotare: pertanto i suoi punti (esclusi quelli sull'asse) descrivono traiettorie elicoidali.

5. Si trovi l'accelerazione angolare della sferetta dopo l'inizio dell'irraggiamento.
6. Si dimostri che l'elica descritta da ogni punto della sferetta (esclusi quelli sull'asse) è a passo costante e se ne determini il passo.
7. Si calcolino la velocità e la velocità angolare della sferetta al tempo $t_{100}$.

*Suggerimento:* Può essere utile ricordare che il momento di inerzia di una sfera omogenea rispetto ad un asse passante per il centro è $I = \tfrac{2}{5}mr^2$, dove $m$ e $r$ sono rispettivamente la massa e il raggio della sfera.

**Topic:** [[Modern-Quantum Physics]], [[Thermodynamics]], [[Newtonian Mechanics]]
**Metodi:** [[Photon Energy Relation (metodo)|Photon Energy Relation]], [[Conservation of Momentum (metodo)|Conservation of Momentum]], [[de Broglie Relation (metodo)|de Broglie Relation]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Sphere (object)|Sphere]], [[Photon (object)|Photon]], [[Particle Beam (object)|Particle Beam]]
**Fonte:** [Testo (PDF) — p.5](https://drive.google.com/file/d/1v41jP5F22XWBHF5b4LxwmwM0uHHwpeRl/view)
**Risposta:** **1) P_rad = 4πr²σT₀⁴ = 13.2 µW, uguale a quella assorbita dall'ambiente · 2) P_ass = 4Pr²/d² = 80.0 W; P_ass/P_rad = 6.08 × 10⁶ · 3) t₁₀₀ = CΔT d²/(4Pr²) = 1.80 µs · 4) a = 47.2 m s⁻², verso l'alto · 5) α = 9.60 × 10⁴ rad s⁻² · 6) passo costante H = 2πa/α = 3.09 mm · 7) v = 84.9 µm/s, ω = 0.173 rad/s**
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/18Cy4mmNLddGLALeu-RcWUBqaEOWUkEY2/view)


<div class="qlang-split" data-lang="en"></div>

**3 — Radiation pressure with helical motion** (100 points)

In this problem, the mechanical effects of the interaction between radiation and matter are studied in a highly simplified manner.

A homogeneous microscopic sphere with radius $r = 50.0\,\mu\text{m}$ and mass $m = 4.68 \times 10^{-6}\,\text{g}$ is made of a perfectly absorbing material (a black body) with high thermal conductivity. It has the same temperature as its surroundings, namely $T_0 = 20.0\,°\text{C}$, and its heat capacity is $C = 1.8 \times 10^{-6}\,\text{J/K}$. The sphere is surrounded by a vacuum, is free to move, but at the initial instant it is instantaneously at rest in the laboratory reference frame—that is, it has zero velocity and zero angular velocity. Starting from the initial instant, it is illuminated by a beam of radiation from a CO$_2$ laser; the beam is collimated (that is, parallel and of uniform intensity) and has a circular cross-section with diameter $d = 1.0\,\text{mm}$, so that it strikes the entire sphere. The radiation beam is directed vertically from bottom to top; therefore, the radiation pressure exerts on the sphere a force that opposes its weight. The emitted radiation has a constant power (starting from the initial instant) of $P = 8.0\,\text{kW}$ and a wavelength of $\lambda = 10.59\,\mu\text{m}$. By absorbing the radiation, the sphere experiences an upward push, and owing to its weight and this push, it begins to move vertically.

Locate:

1. the power radiated by the small sphere toward the surroundings and the power coming from the surroundings and absorbed by the small sphere before the start of radiation;
2. the power absorbed by the small sphere from the laser beam; calculate the ratio of this power to the irradiated power immediately after the start of irradiation;
3. After how much time, $t_{100}$, does the small sphere reach the temperature of $100.0\,°\text{C}$? Note that the energy associated with the motion of the small sphere is completely negligible compared with the energy absorbed by the beam.
4. The acceleration of the small sphere along the vertical direction after the onset of radiation, specifying whether it is directed upward or downward.

Moreover, the radiation is completely right-handed circularly polarized, which means that the angular momentum of all the photons—called "spin" angular momentum, with magnitude $h/(2\pi)$, where $h$ is Planck's constant—is directed in the same direction and the same sense as their velocity. By absorbing the photons, the small sphere acquires an angular momentum equal to the sum of the spin angular momenta of the absorbed photons. Since these are all aligned, this angular momentum is nonzero, and the sphere therefore begins to rotate: consequently, its points (excluding those on the axis) trace helical paths.

5. Find the angular acceleration of the small sphere after the start of radiation.
6. Prove that the helix described by each point of the small sphere (excluding those on the axis) has a constant pitch, and determine the pitch.
7. Calculate the velocity and the angular velocity of the small sphere at time $t_{100}$.

*Suggestion:* It may be helpful to recall that the moment of inertia of a homogeneous sphere about an axis passing through its center is $I = \tfrac{2}{5}mr^2$, where $m$ and $r$ are respectively the mass and the radius of the sphere.

**Topic:** [[Modern-Quantum Physics]], [[Thermodynamics]], [[Newtonian Mechanics]]
**Metodi:** [[Photon Energy Relation (metodo)|Photon Energy Relation]], [[Conservation of Momentum (metodo)|Conservation of Momentum]], [[de Broglie Relation (metodo)|de Broglie Relation]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Sphere (object)|Sphere]], [[Photon (object)|Photon]], [[Particle Beam (object)|Particle Beam]]
**Fonte:** [Testo (PDF) — p.5](https://drive.google.com/file/d/1v41jP5F22XWBHF5b4LxwmwM0uHHwpeRl/view)
**Answer:** **1) P_rad = 4πr²σT₀⁴ = 13.2 µW, equal to the power absorbed from the surroundings · 2) P_abs = 4Pr²/d² = 80.0 W; P_abs/P_rad = 6.08 × 10⁶ · 3) t₁₀₀ = CΔT d²/(4Pr²) = 1.80 µs · 4) a = 47.2 m s⁻², upwards · 5) α = 9.60 × 10⁴ rad s⁻² · 6) constant pitch H = 2πa/α = 3.09 mm · 7) v = 84.9 µm/s, ω = 0.173 rad/s**
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/18Cy4mmNLddGLALeu-RcWUBqaEOWUkEY2/view)
