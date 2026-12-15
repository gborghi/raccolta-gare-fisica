---
title: APhO 2017 — Teorica
tipo: prova
tags:
  - kg/prova
  - paese/asia
  - comp/APhO
description: >-
  APhO 2017 — Teorica: 3 quesiti (Asia, Internazionale). Argomenti principali:
  Astrophysics, Electromagnetic Induction, Fluid Mechanics.
---
<div class="atom-reader" data-prova="apho_2017_theory"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="APhO 2017 — Teorica — Quesito 1" data-tags="kg/prova,paese/Asia,comp/APhO,topic/fluid-mechanics,argomento/fluidi,difficolta/5,multidisciplina/multi,object/tank-container,object/electron,topic/modern-quantum-physics"></span>

<div class="qlang-switch" data-default="en"></div>



### Vortices in superfluid

#### Introduction

Superfluidity is a property of flowing without friction. Everyday experience tells us that motion of an ordinary fluid (say, water at room temperature) is always accompanied by viscous dissipation of energy, so that the flow gradually becomes slower unless it is maintained by external forces. In contrast, superfluid exhibits no loss of kinetic energy: once excited the motion of superfluid can continue indefinitely. Superfluidity was originally discovered experimentally in liquid helium.

We study properties of superfluid helium at zero temperature. It will be treated as an incompressible fluid with density $\rho$. Flow continuity (the fact that the mass flowing into and the mass flowing out of a given infinitesimal volume are equal) implies that the flux of helium velocity $\vec{v}$ through a closed surface is always zero. Superfluid velocity in this aspect is analogous to the magnetic field intensity. By analogy with the magnetic field lines, "streamlines" are tangential to the fluid velocity at each point and their density is proportional to its magnitude.

True superflow has an important property of being irrotational: circulation of superfluid velocity $\vec{v}$ along any closed path within helium is zero

$$
\oint_L \vec{v} \cdot d\vec{l} = 0 \tag{1}
$$

This statement must be amended if superfluidity is absent along a thin "vortex filament". The thickness of the filament itself is of approximately atomic dimensions $a$, but the vortex induces long range velocity field in surrounding superfluid: velocity circulation around such filament is the circulation quantum[^1]

$$
\left| \oint_L \vec{v} \cdot d\vec{l} \right| = 2\pi\kappa, \tag{2}
$$

and zero if the path can be contracted to a single point without crossing the vortex, see Fig. 1. This supports the analogy between superflow and the magnetic field created by wires carrying current: superposition of two valid velocity distributions is a valid velocity distribution and the velocity at any point is equal (up to a dimensional factor) to the magnetic field produced by the unit currents running through a system of wires representing vortex filaments.

[^1]: Circulation quantization is a macroscopic quantum effect and corresponds to the angular momentum quantization in Bohr model. The circulation quantum can be expressed as $\kappa = \hbar/m_{\text{He}}$, where $m_{\text{He}}$ is the mass of helium atom.

![[APhO_2017_theory_Q1_p2_f1.png]]
*Fig. 1: Vortex filament (red) in superfluid (light blue). Velocity circulations along paths $L_1$, $L_2$, $L_5$, and $L_6$ are all zero, but those for $L_3$ and $L_4$ are equal to $\pm 2\pi\kappa$. Note that circulations along $L_3$ and $L_4$ have opposite signs.*

#### Part A. Steady filament (0.75 points)

Consider a cylindrical beaker (radius $R_0 \gg a$) of superfluid helium and a straight vertical vortex filament in its center Fig. 2.

**A.1** *(0.25pt)* Plot the streamlines. Find out the velocity $v$ at a point $\vec{r}$.

**A.2** *(0.5pt)* Work out the free surface shape (height as a function of coordinate $z(\vec{r})$) around the vortex. Free fall acceleration is $g$. Surface tension can be neglected.

![[APhO_2017_theory_Q1_p2_f2.png]]
*Fig. 2: Straight vortex along the axis of a beaker.*

#### Part B. Vortex motion (1.4 points)

Free vortices move about in space with the flow[^2]. In other words each element of the filament moves with the velocity $\vec{v}$ of the fluid at the position of that element.

[^2]: This is a consequence of momentum conservation, see next section.

As an example, consider a pair of counter-rotating straight vortices placed initially at distance $r_0$ from each other, see Fig. 3. Each vortex produces velocity $v_0 = \kappa/r_0$ at the axis of another. As a result, the vortex pair moves rectilinearly with constant speed $v_0 = \kappa/r_0$ so that the distance between them remains unchanged.

![[APhO_2017_theory_Q1_p3_f3.png]]
*Fig. 3: Parallel vortex filaments with opposite circulations.*

**B.1** *(0.25pt)* Consider two identical straight vortices initially placed at distance $r_0$ from each other as shown in Fig. 4. Find initial velocities of the vortices and draw their trajectories.

![[APhO_2017_theory_Q1_p3_f4.png]]
*Fig. 4: Parallel vortex filaments with equal circulations.*

A beaker of helium (see Part A) is filled with triangular lattice ($u \ll R_0$) of identical vertical vortices, see Fig. 5.

![[APhO_2017_theory_Q1_p3_f5.png]]
*Fig. 5: Triangular lattice of vortices in a beaker. The view from above.*

**B.2** *(0.15pt)* Draw the trajectories of vortices A, B, and C (located in the center).

**B.3** *(0.4pt)* Find velocity $v(\vec{r})$ of a vortex positioned at $\vec{r}$.

**B.4** *(0.35pt)* Find the distance $AB(t)$ between the vortices A and B at time $t$. Treat $AB(0)$ as given.

**B.5** *(0.25pt)* Work out the "smoothed out" (omitting the lattice structure) free helium surface shape $z(\vec{r})$.

#### Part C. Momentum and energy (1.75 points)

The long range velocity field is the major contribution to the energy of a system of vortices, it is insensitive to exact structure of the filament. The filament itself can not be properly described by the macroscopic theory and apparent singularities (infinities) are insignificant. Real physical quantities, such as the energy, of the region inside a thin tube of radius $a$ around the filament should be neglected. Outside of this tube the density of superflow kinetic energy $\rho v^2/2$ (where $\rho = \text{const}$) is analogous to the energy density of the magnetic field $B^2/(2\mu_0)$ — they are both quadratic in respective variables. This analogy together with the correspondence between magnetic field and superfluid velocity generated by vortices (currents) facilitates calculation of the flow energy for a given system. For instance, given the inductance of a circular wire loop $L \approx \mu_0 R \log(R/a)$, where $R$ is the loop radius and $a$ is wire radius, we get the superfluid vortex loop energy[^3]

$$
U \approx 2R\rho\pi^2\kappa^2 \log(R/a) \tag{3}
$$

Total fluid momentum is also determined by the long range velocity distribution. It is obtained by integration of the momentum density $\rho\vec{v}$. Again, consider a flow generated by a circular vortex loop placed in $xy$ plane. It is obvious from the symmetry considerations, that total momentum has only $z$ component:

$$
P = \int \rho v_z \, dV = \rho \int\!\!\int \underbrace{\left( \int v_z \, dz \right)}_{q(x,y)} dx\, dy \tag{4}
$$

The innermost integration is in fact an integration along appropriate paths parallel to $z$-axis, see Fig. 6. From the circulation identity (2) it follows that

$$
q(x, y) = \int_{L(x,y)} \vec{v} \cdot d\vec{l} \tag{5}
$$

is piecewise constant. Particularly, it is zero for paths passing outside the ring and $2\pi\kappa$ for paths inside it. Total momentum is therefore

$$
P = \rho \cdot \pi R^2 \cdot 2\pi\kappa = 2\pi^2\rho R^2\kappa \tag{6}
$$

[^3]: This expression is also valid only if $\log R/a \gg 1$.

![[APhO_2017_theory_Q1_p5_f6.png]]
*Fig. 6: Velocity field of a circular vortex loop and integration paths (green) for $q(x, y)$ calculation.*

![[APhO_2017_theory_Q1_p5_f7.png]]
*Fig. 7: A nearly rectangular vortex loop, $b \ll d$.*

**C.1** *(0.3pt)* Consider a nearly rectangular vortex loop $b \times d$, $b \ll d$, Fig. 7. Indicate the direction of its momentum $\vec{P}$. Find out the momentum magnitude.

**C.2** *(0.7pt)* Calculate its energy $U$.

**C.3** *(0.75pt)* Suppose we shift a long straight vortex filament by a distance $b$ in $x$ direction, see Fig. 8. How much does the fluid momentum change? Indicate the momentum change direction. The filament length (constrained by the vessel walls) is $d$.

![[APhO_2017_theory_Q1_p6_f8.png]]
*Fig. 8: Momentum changes whenever the vortex shifts with respect to the fluid.*

#### Part D. Trapped charges (2.85 points)

Electrons, if injected in helium, get trapped in the vortex filaments. Here and below polarizability of helium can be neglected ($\epsilon = 1$).

![[APhO_2017_theory_Q1_p6_f9.png]]
*Fig. 9: Straight vortex in a uniform electric field.*

**D.1** *(0.5pt)* Consider a straight vortex charged with uniform linear density $\lambda < 0$ in a uniform electric field $\vec{E}$. Draw the vortex trajectory. Find its velocity as a function of time.

A circular vortex loop of radius $R_0$ initially charged with uniform linear density $\lambda < 0$ is placed in a uniform electric field $\vec{E}$ perpendicular to its plane, opposite to its momentum $\vec{P}_0$.

![[APhO_2017_theory_Q1_p6_f10.png]]
*Figure 10: (left) Vortex ring in a uniform electric field. (right) Cross section of the ring.*

**D.2** *(0.6pt)* Draw the trajectory of the loop center $C$. Find the radius of the loop as a function of time.

**D.3** *(1.5pt)* Find its velocity $v(t)$ as a function of time.

**D.4** *(0.25pt)* The field is switched off at a time $t^*$ when the velocity reaches the value $v^* = v(t^*)$. Find the loop velocity $v(t)$ at a later time $t > t^*$.

#### Part E. Influence of the boundaries (3.25 points)

Solid walls alter the velocity field created by a vortex filament, because the fluid cannot flow through them. Mathematically this means that the wall-normal velocity component vanishes at the wall surface.



<figure class="tikz-fig">
<!-- This file was generated by dvisvgm 3.2.2 -->
<svg version='1.1' xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' width='131.191796pt' height='90.649956pt' viewBox='-68.015691 -67.966366 131.191796 90.649956'>
<defs>
<path id='g0-104' d='M2.859278-6.804483C2.859278-6.814446 2.859278-6.914072 2.729763-6.914072C2.500623-6.914072 1.77335-6.834371 1.514321-6.814446C1.43462-6.804483 1.325031-6.794521 1.325031-6.615193C1.325031-6.495641 1.414695-6.495641 1.564134-6.495641C2.042341-6.495641 2.062267-6.425903 2.062267-6.326276L2.032379-6.127024L.587796-.388543C.547945-.249066 .547945-.229141 .547945-.169365C.547945 .059776 .747198 .109589 .836862 .109589C.996264 .109589 1.155666-.009963 1.205479-.14944L1.39477-.9066L1.613948-1.803238C1.673724-2.022416 1.733499-2.241594 1.783313-2.470735C1.803238-2.530511 1.882939-2.859278 1.892902-2.919054C1.92279-3.008717 2.231631-3.566625 2.570361-3.835616C2.789539-3.995019 3.098381-4.184309 3.526775-4.184309S4.064757-3.845579 4.064757-3.486924C4.064757-2.948941 3.686177-1.863014 3.447073-1.255293C3.367372-1.026152 3.317559-.9066 3.317559-.707347C3.317559-.239103 3.666252 .109589 4.134496 .109589C5.070984 .109589 5.439601-1.344956 5.439601-1.424658C5.439601-1.524284 5.349938-1.524284 5.32005-1.524284C5.220423-1.524284 5.220423-1.494396 5.17061-1.344956C5.021171-.816936 4.702366-.109589 4.154421-.109589C3.985056-.109589 3.915318-.209215 3.915318-.438356C3.915318-.687422 4.004981-.926526 4.094645-1.145704C4.254047-1.574097 4.702366-2.759651 4.702366-3.337484C4.702366-3.985056 4.303861-4.403487 3.556663-4.403487C2.929016-4.403487 2.450809-4.094645 2.082192-3.636364L2.859278-6.804483Z'/>
<path id='g1-48' d='M3.598506-2.224658C3.598506-2.991781 3.507846-3.542715 3.187049-4.030884C2.970859-4.351681 2.538481-4.630635 1.980573-4.630635C.36264-4.630635 .36264-2.726775 .36264-2.224658S.36264 .139477 1.980573 .139477S3.598506-1.72254 3.598506-2.224658ZM1.980573-.055791C1.659776-.055791 1.234371-.244085 1.094894-.81594C.99726-1.227397 .99726-1.799253 .99726-2.315318C.99726-2.824408 .99726-3.354421 1.101868-3.737983C1.248319-4.288917 1.694645-4.435367 1.980573-4.435367C2.357161-4.435367 2.719801-4.20523 2.84533-3.800747C2.956912-3.424159 2.963885-2.922042 2.963885-2.315318C2.963885-1.799253 2.963885-1.283188 2.873225-.843836C2.733748-.209215 2.259527-.055791 1.980573-.055791Z'/>
</defs>
<g id='page1'>
<path d='M-67.617186 22.68359V12.761718H62.7776V22.68359Z' fill='#c6c6c6'/>
<path d='M-67.617186 12.761718H62.7776' stroke='#000' fill='none' stroke-width='.79701' stroke-miterlimit='10'/>
<path d='M-29.3477-49.6016H18.8398' stroke='#000' fill='none' stroke-width='.3985' stroke-miterlimit='10' stroke-dasharray='2.98883 2.98883'/>
<path d='M-.1523-49.6016C-.1523-52.418-2.4375-54.7031-5.2539-54.7031S-10.3555-52.418-10.3555-49.6016C-10.3555-46.7812-8.0703-44.5-5.2539-44.5S-.1523-46.7812-.1523-49.6016Z' fill='#f00'/>
<path d='M-.1523-49.6016C-.1523-52.418-2.4375-54.7031-5.2539-54.7031S-10.3555-52.418-10.3555-49.6016C-10.3555-46.7812-8.0703-44.5-5.2539-44.5S-.1523-46.7812-.1523-49.6016Z' stroke='#000' fill='none' stroke-width='.3985' stroke-miterlimit='10'/>
<path d='M-18.0078-65.1914C-15.0664-57.1016-6.1172-52.9297 1.9727-55.875C5-56.9766 7.5547-58.9609 9.3594-61.5039' stroke='#000' fill='none' stroke-width='.3985' stroke-miterlimit='10'/>
<path d='M11.671873-67.062477C11.214841-66.44529 8.996092-63.832013 7.171876-62.38279L11.425775-60.5742C11.207028-62.890605 11.546876-66.30467 11.671873-67.062477Z'/>
<path d='M11.671873-67.062477C11.214841-66.44529 8.996092-63.832013 7.171876-62.38279L11.425775-60.5742C11.207028-62.890605 11.546876-66.30467 11.671873-67.062477Z' stroke='#000' fill='none' stroke-width='.398488' stroke-miterlimit='10'/>
<path d='M-5.2539 4.45703V-36.1953' stroke='#000' fill='none' stroke-width='.3985' stroke-miterlimit='10'/>
<path d='M-5.253905 11.94141C-5.031249 11.02344-3.77734 6.98047-2.41016 4.457031H-8.09375C-6.73047 6.98047-5.476562 11.02344-5.253905 11.94141Z'/>
<path d='M-5.253905 11.94141C-5.031249 11.02344-3.77734 6.98047-2.41016 4.457031H-8.09375C-6.73047 6.98047-5.476562 11.02344-5.253905 11.94141Z' stroke='#000' fill='none' stroke-width='.3985' stroke-miterlimit='10'/>
<path d='M-5.253905-43.67579C-5.476562-42.75782-6.73047-38.71876-8.09375-36.195321H-2.41016C-3.77734-38.71876-5.031249-42.75782-5.253905-43.67579Z'/>
<path d='M-5.253905-43.67579C-5.476562-42.75782-6.73047-38.71876-8.09375-36.195321H-2.41016C-3.77734-38.71876-5.031249-42.75782-5.253905-43.67579Z' stroke='#000' fill='none' stroke-width='.3985' stroke-miterlimit='10'/>
<g transform='matrix(1 0 0 1 68.597075 -27.0521)'>
<use x='-67.616449' y='12.762185' xlink:href='#g0-104'/>
<use x='-61.876379' y='14.256566' xlink:href='#g1-48'/>
</g>
</g>
</svg>
</figure>


*Fig. 11: Straight vortex filament near a flat wall.*

**E.1** *(0.5pt)* Draw the trajectory of a straight vortex, initially placed at a distance $h_0$ from a flat wall. Find its velocity as a function of time.

Consider a straight vortex placed in a corner at a distance $h_0$ from both walls.

![[APhO_2017_theory_Q1_p7_f12.png]]
*Fig. 12: Straight vortex filament in a corner.*

**E.2** *(0.75pt)* What is the initial velocity $v_0$ of the vortex?

**E.3** *(0.5pt)* Draw the trajectory of the vortex.

**E.4** *(1.5pt)* What is the velocity of the vortex $v_\infty$ after very long time?

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1tmuttisbMtgfiTqtSBvUgyX4U8daHNt1/view)

**Topic:** [[Fluid Mechanics]], [[Modern-Quantum Physics]]
**Metodi:** [[Continuity Equation (metodo)|Continuity Equation]], [[Symmetry Argument (metodo)|Symmetry Argument]], [[Superposition Principle (metodo)|Superposition Principle]], [[Calculus-Integration (metodo)|Calculus-Integration]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]]
**Objects:** [[Tank-Container (object)|Tank/Container]], [[Electron (object)|Electron]]


<div class="qlang-split" data-lang="it"></div>

### Vortici nel superfluido

#### Introduzione

La superfluidity è una proprietà del flusso senza attrito. L'esperienza quotidiana ci insegna che il moto di un fluido ordinario (ad esempio l'acqua a temperatura ambiente) è sempre accompagnato da dissipazione viscosa dell'energia, cosicché il flusso diventa gradualmente più lento a meno che non venga mantenuto da forze esterne. Al contrario, il superfluido non presenta alcuna perdita di energia cinetica: una volta eccitato, il moto del superfluido può proseguire indefinitamente. La superfluidity fu inizialmente scoperta sperimentalmente nell'elio liquido.

Studiamo le proprietà dell'elio superfluido a temperatura zero. Esso sarà trattato come un fluido incomprimibile con densità $\rho$. La continuità del flusso (il fatto che la massa che entra in un dato volume infinitesimale sia uguale alla massa che ne esce) implica che il flusso della velocità dell'elio $\vec{v}$ attraverso una superficie chiusa sia sempre nullo. Sotto questo aspetto, la velocità superfluida è analoga all'intensità del campo magnetico. Per analogia con le linee di campo magnetico, le "linee di corrente" sono tangenti alla velocità del fluido in ogni punto e la loro densità è proporzionale al modulo di tale velocità.

Il vero superflusso ha la proprietà importante di essere irrotazionale: la circolazione della velocità superfluida $\vec{v}$ lungo qualsiasi percorso chiuso all'interno dell'elio è nulla.

$$
\oint_L \vec{v} \cdot d\vec{l} = 0 \tag{1}
$$

Questa affermazione deve essere modificata se la superfluidità è assente lungo un sottile "filamento vorticoso". Lo spessore del filamento stesso è di circa le dimensioni atomiche $a$, ma il vortice induce un campo di velocità a lungo raggio nel superfluido circostante: la circolazione della velocità attorno a tale filamento è il quanto di circolazione[^1]

$$
\left| \oint_L \vec{v} \cdot d\vec{l} \right| = 2\pi\kappa, \tag{2}
$$

e zero se il percorso può essere contratto a un unico punto senza attraversare il vortice, vedi Fig. 1. Ciò supporta l'analogia tra superflusso e campo magnetico generato da fili percorsi da corrente: la sovrapposizione di due distribuzioni di velocità valide è una distribuzione di velocità valida, e la velocità in qualsiasi punto è uguale (a meno di un fattore dimensionale) al campo magnetico prodotto dalle correnti unitarie che attraversano un sistema di fili rappresentanti i filamenti vorticosi.

[^1]: La quantizzazione della circolazione è un effetto quantistico macroscopico e corrisponde alla quantizzazione del momento angolare nel modello di Bohr. Il quanto di circolazione può essere espresso come $\kappa = \hbar/m_{\text{He}}$, dove $m_{\text{He}}$ è la massa dell'atomo di elio.

![[APhO_2017_theory_Q1_p2_f1.png]]
*Fig. 1: Filamento vorticoso (rosso) in un superfluido (blu chiaro). Le circolazioni della velocità lungo i percorsi $L_1$, $L_2$, $L_5$ e $L_6$ sono tutte nulle, ma quelle relativi a $L_3$ e $L_4$ sono uguali a $\pm 2\pi\kappa$. Si noti che le circolazioni lungo $L_3$ e $L_4$ hanno segni opposti.*

#### Parte A. Filamento stazionario (0,75 punti)

Si consideri un bicchiere cilindrico (raggio $R_0 \gg a$) contenente elio superfluido e un filamento vorticoso verticale e rettilineo al suo centro, Fig. 2.

**A.1** *(0.25pt)* Traccia le linee di corrente. Determina la velocità $v$ in un punto $\vec{r}$.

**A.2** *(0.5 pt)* Determina la forma della superficie libera (l'altezza in funzione della coordinata $z(\vec{r})$) attorno al vortice. L'accelerazione di caduta libera è $g$. La tensione superficiale può essere trascurata.

![[APhO_2017_theory_Q1_p2_f2.png]]
*Fig. 2: Vortice rettilineo lungo l'asse di un becher.*

#### Parte B. Moto vorticoso (1,4 punti)

I vortici liberi si muovono nello spazio insieme al flusso[^2]. In altre parole, ciascun elemento del filamento si muove con la velocità $\vec{v}$ del fluido nella posizione di quell'elemento.

[^2]: Questa è una conseguenza della conservazione della quantità di moto; si veda la sezione seguente.

A titolo di esempio, si consideri una coppia di vortici rettilinei che ruotano in verso opposto, inizialmente posti a una distanza di $r_0$ l'uno dall'altro, vedi Fig. 3. Ciascun vortice genera una velocità di $v_0 = \kappa/r_0$ sull'asse dell'altro. Di conseguenza, la coppia di vortici si muove di moto rettilineo con velocità costante di $v_0 = \kappa/r_0$, cosicché la distanza tra i due vortici rimane invariata.

![[APhO_2017_theory_Q1_p3_f3.png]]
*Fig. 3: Filamenti vorticosi paralleli con circolazioni opposte.*

**B.1** *(0.25 pt)* Si considerino due vortici rettilinei identici inizialmente posti a una distanza di $r_0$ l'uno dall'altro, come mostrato nella Fig. 4. Determinare le velocità iniziali dei vortici e tracciare le loro traiettorie.

![[APhO_2017_theory_Q1_p3_f4.png]]
*Fig. 4: Filamenti vorticosi paralleli con circolazioni uguali.*

Un becher contenente elio (vedi Parte A) è riempito con una rete triangolare ($u \ll R_0$) di vortici verticali identici, vedi Fig. 5.

![[APhO_2017_theory_Q1_p3_f5.png]]
*Fig. 5: Rete triangolare di vortici in un becher. Vista dall'alto.*

**B.2** *(0,15 pt)* Disegna le traiettorie dei vortici A, B e C (situati al centro).

**B.3** *(0.4pt)* Determina la velocità $v(\vec{r})$ di un vortice posizionato in $\vec{r}$.

**B.4** *(0.35pt)* Determina la distanza $AB(t)$ tra i vortici A e B al tempo $t$. Considera $AB(0)$ come dato.

**B.5** *(0.25pt)* Determina la forma della superficie libera dell'elio "smussata" (omettendo la struttura reticolare) $z(\vec{r})$.

#### Parte C. Quantità di moto ed energia (1,75 punti)

Il campo di velocità a lunga portata rappresenta il contributo principale all'energia di un sistema di vortici ed è insensibile alla struttura esatta del filamento. Il filamento stesso non può essere descritto adeguatamente dalla teoria macroscopica, e le singolarità apparenti (infiniti) sono trascurabili. Le grandezze fisiche reali, come l'energia, della regione all'interno di un tubo sottile di raggio $a$ attorno al filamento dovrebbero essere trascurate. All'esterno di questo tubo, la densità di energia cinetica del superflusso $\rho v^2/2$ (dove $\rho = \text{const}$) è analoga alla densità di energia del campo magnetico $B^2/(2\mu_0)$: entrambe sono quadratiche rispetto alle rispettive variabili. Questa analogia, insieme alla corrispondenza tra il campo magnetico e la velocità del superfluido generata dai vortici (dalle correnti), facilita il calcolo dell'energia del flusso per un dato sistema. Ad esempio, dato l'induttanza di un anello di filo circolare $L \approx \mu_0 R \log(R/a)$, dove $R$ è il raggio dell'anello e $a$ è il raggio del filo, si ottiene l'energia dell'anello di vortici superfluidi[^3]

$$
U \approx 2R\rho\pi^2\kappa^2 \log(R/a) \tag{3}
$$

La quantità di moto totale del fluido è determinata anche dalla distribuzione della velocità a lunga portata. Si ottiene mediante l'integrazione della densità di quantità di moto $\rho\vec{v}$. Ancora una volta, si consideri un flusso generato da un anello vorticoso circolare collocato nel piano $xy$. Dalle considerazioni di simmetria risulta evidente che la quantità di moto totale ha solo la componente $z$:

$$
P = \int \rho v_z \, dV = \rho \int\!\!\int \underbrace{\left( \int v_z \, dz \right)}_{q(x,y)} dx\, dy \tag{4}
$$

L'integrazione più interna è in effetti un'integrazione lungo percorsi appropriati paralleli all'asse $z$, vedi Fig. 6. Dall'identità della circolazione (2) segue che

$$
q(x, y) = \int_{L(x,y)} \vec{v} \cdot d\vec{l} \tag{5}
$$

è costante a tratti. In particolare, è nullo per i percorsi che passano all'esterno dell'anello e vale $2\pi\kappa$ per i percorsi all'interno di esso. Pertanto, la quantità di moto totale è

$$
P = \rho \cdot \pi R^2 \cdot 2\pi\kappa = 2\pi^2\rho R^2\kappa \tag{6}
$$

[^3]: Anche questa espressione è valida solo se $\log R/a \gg 1$.

![[APhO_2017_theory_Q1_p5_f6.png]]
*Fig. 6: Campo di velocità di un anello vorticoso circolare e percorsi di integrazione (verdi) per il calcolo di $q(x, y)$.*

![[APhO_2017_theory_Q1_p5_f7.png]]
*Fig. 7: Un anello vorticoso quasi rettangolare, $b \ll d$.*

**C.1** *(0.3pt)* Si consideri un anello vorticoso quasi rettangolare $b \times d$, $b \ll d$, Fig. 7. Indicare la direzione della sua quantità di moto $\vec{P}$. Determinare il modulo della quantità di moto.

**C.2** *(0.7 pt)* Calcola la sua energia $U$.

**C.3** *(0,75 pt)* Supponiamo di spostare un lungo filamento vorticoso rettilineo di una distanza $b$ nella direzione $x$, vedi Fig. 8. Di quanto varia la quantità di moto del fluido? Indica la direzione della variazione di quantità di moto. La lunghezza del filamento (vincolata dalle pareti del recipiente) è $d$.

![[APhO_2017_theory_Q1_p6_f8.png]]
*Fig. 8: La quantità di moto cambia ogni volta che il vortice si sposta rispetto al fluido.*

#### Parte D. Cariche intrappolate (2,85 punti)

Gli elettroni, se iniettati nell'elio, rimangono intrappolati nei filamenti vorticosi. Qui e di seguito, la polarizzabilità dell'elio può essere trascurata ($\epsilon = 1$).

![[APhO_2017_theory_Q1_p6_f9.png]]
*Fig. 9: Vortice rettilineo in un campo elettrico uniforme.*

**D.1** *(0.5 pt)* Si consideri un vortice rettilineo carico con densità lineare uniforme $\lambda < 0$ in un campo elettrico uniforme $\vec{E}$. Disegnare la traiettoria del vortice. Determinare la sua velocità in funzione del tempo.

Una spira vorticosa circolare di raggio $R_0$, inizialmente caricata con densità lineare uniforme $\lambda < 0$, viene collocata in un campo elettrico uniforme $\vec{E}$ perpendicolare al suo piano, opposto alla sua quantità di moto $\vec{P}_0$.

![[APhO_2017_theory_Q1_p6_f10.png]]
*Figura 10: (a sinistra) Anello vorticoso in un campo elettrico uniforme. (a destra) Sezione trasversale dell'anello.*

**D.2** *(0.6 pt)* Traccia la traiettoria del centro dell'ansa $C$. Determina il raggio dell'ansa in funzione del tempo.

**D.3** *(1,5 pt)* Determina la sua velocità $v(t)$ in funzione del tempo.

**D.4** *(0.25 pt)* Il campo viene disattivato al tempo $t^*$ quando la velocità raggiunge il valore $v^* = v(t^*)$. Determina la velocità dell'anello $v(t)$ a un tempo successivo $t > t^*$.

#### Parte E. Influenza dei confini (3,25 punti)

I muri solidi modificano il campo di velocità generato da un filamento vorticoso, poiché il fluido non può fluire attraverso di essi. Dal punto di vista matematico, ciò significa che la componente della velocità normale al muro si annulla sulla superficie del muro.



<figure class="tikz-fig">
<!-- This file was generated by dvisvgm 3.2.2 -->
<svg version='1.1' xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' width='131.191796pt' height='90.649956pt' viewBox='-68.015691 -67.966366 131.191796 90.649956'>
<defs>
<path id='g0-104' d='M2.859278-6.804483C2.859278-6.814446 2.859278-6.914072 2.729763-6.914072C2.500623-6.914072 1.77335-6.834371 1.514321-6.814446C1.43462-6.804483 1.325031-6.794521 1.325031-6.615193C1.325031-6.495641 1.414695-6.495641 1.564134-6.495641C2.042341-6.495641 2.062267-6.425903 2.062267-6.326276L2.032379-6.127024L.587796-.388543C.547945-.249066 .547945-.229141 .547945-.169365C.547945 .059776 .747198 .109589 .836862 .109589C.996264 .109589 1.155666-.009963 1.205479-.14944L1.39477-.9066L1.613948-1.803238C1.673724-2.022416 1.733499-2.241594 1.783313-2.470735C1.803238-2.530511 1.882939-2.859278 1.892902-2.919054C1.92279-3.008717 2.231631-3.566625 2.570361-3.835616C2.789539-3.995019 3.098381-4.184309 3.526775-4.184309S4.064757-3.845579 4.064757-3.486924C4.064757-2.948941 3.686177-1.863014 3.447073-1.255293C3.367372-1.026152 3.317559-.9066 3.317559-.707347C3.317559-.239103 3.666252 .109589 4.134496 .109589C5.070984 .109589 5.439601-1.344956 5.439601-1.424658C5.439601-1.524284 5.349938-1.524284 5.32005-1.524284C5.220423-1.524284 5.220423-1.494396 5.17061-1.344956C5.021171-.816936 4.702366-.109589 4.154421-.109589C3.985056-.109589 3.915318-.209215 3.915318-.438356C3.915318-.687422 4.004981-.926526 4.094645-1.145704C4.254047-1.574097 4.702366-2.759651 4.702366-3.337484C4.702366-3.985056 4.303861-4.403487 3.556663-4.403487C2.929016-4.403487 2.450809-4.094645 2.082192-3.636364L2.859278-6.804483Z'/>
<path id='g1-48' d='M3.598506-2.224658C3.598506-2.991781 3.507846-3.542715 3.187049-4.030884C2.970859-4.351681 2.538481-4.630635 1.980573-4.630635C.36264-4.630635 .36264-2.726775 .36264-2.224658S.36264 .139477 1.980573 .139477S3.598506-1.72254 3.598506-2.224658ZM1.980573-.055791C1.659776-.055791 1.234371-.244085 1.094894-.81594C.99726-1.227397 .99726-1.799253 .99726-2.315318C.99726-2.824408 .99726-3.354421 1.101868-3.737983C1.248319-4.288917 1.694645-4.435367 1.980573-4.435367C2.357161-4.435367 2.719801-4.20523 2.84533-3.800747C2.956912-3.424159 2.963885-2.922042 2.963885-2.315318C2.963885-1.799253 2.963885-1.283188 2.873225-.843836C2.733748-.209215 2.259527-.055791 1.980573-.055791Z'/>
</defs>
<g id='page1'>
<path d='M-67.617186 22.68359V12.761718H62.7776V22.68359Z' fill='#c6c6c6'/>
<path d='M-67.617186 12.761718H62.7776' stroke='#000' fill='none' stroke-width='.79701' stroke-miterlimit='10'/>
<path d='M-29.3477-49.6016H18.8398' stroke='#000' fill='none' stroke-width='.3985' stroke-miterlimit='10' stroke-dasharray='2.98883 2.98883'/>
<path d='M-.1523-49.6016C-.1523-52.418-2.4375-54.7031-5.2539-54.7031S-10.3555-52.418-10.3555-49.6016C-10.3555-46.7812-8.0703-44.5-5.2539-44.5S-.1523-46.7812-.1523-49.6016Z' fill='#f00'/>
<path d='M-.1523-49.6016C-.1523-52.418-2.4375-54.7031-5.2539-54.7031S-10.3555-52.418-10.3555-49.6016C-10.3555-46.7812-8.0703-44.5-5.2539-44.5S-.1523-46.7812-.1523-49.6016Z' stroke='#000' fill='none' stroke-width='.3985' stroke-miterlimit='10'/>
<path d='M-18.0078-65.1914C-15.0664-57.1016-6.1172-52.9297 1.9727-55.875C5-56.9766 7.5547-58.9609 9.3594-61.5039' stroke='#000' fill='none' stroke-width='.3985' stroke-miterlimit='10'/>
<path d='M11.671873-67.062477C11.214841-66.44529 8.996092-63.832013 7.171876-62.38279L11.425775-60.5742C11.207028-62.890605 11.546876-66.30467 11.671873-67.062477Z'/>
<path d='M11.671873-67.062477C11.214841-66.44529 8.996092-63.832013 7.171876-62.38279L11.425775-60.5742C11.207028-62.890605 11.546876-66.30467 11.671873-67.062477Z' stroke='#000' fill='none' stroke-width='.398488' stroke-miterlimit='10'/>
<path d='M-5.2539 4.45703V-36.1953' stroke='#000' fill='none' stroke-width='.3985' stroke-miterlimit='10'/>
<path d='M-5.253905 11.94141C-5.031249 11.02344-3.77734 6.98047-2.41016 4.457031H-8.09375C-6.73047 6.98047-5.476562 11.02344-5.253905 11.94141Z'/>
<path d='M-5.253905 11.94141C-5.031249 11.02344-3.77734 6.98047-2.41016 4.457031H-8.09375C-6.73047 6.98047-5.476562 11.02344-5.253905 11.94141Z' stroke='#000' fill='none' stroke-width='.3985' stroke-miterlimit='10'/>
<path d='M-5.253905-43.67579C-5.476562-42.75782-6.73047-38.71876-8.09375-36.195321H-2.41016C-3.77734-38.71876-5.031249-42.75782-5.253905-43.67579Z'/>
<path d='M-5.253905-43.67579C-5.476562-42.75782-6.73047-38.71876-8.09375-36.195321H-2.41016C-3.77734-38.71876-5.031249-42.75782-5.253905-43.67579Z' stroke='#000' fill='none' stroke-width='.3985' stroke-miterlimit='10'/>
<g transform='matrix(1 0 0 1 68.597075 -27.0521)'>
<use x='-67.616449' y='12.762185' xlink:href='#g0-104'/>
<use x='-61.876379' y='14.256566' xlink:href='#g1-48'/>
</g>
</g>
</svg>
</figure>


*Fig. 11: Filamento vorticoso rettilineo vicino a una parete piana.*

**E.1** *(0.5 pt)* Traccia la traiettoria di un vortice rettilineo, inizialmente collocato a una distanza $h_0$ da una parete piana. Determina la sua velocità in funzione del tempo.

Si consideri un vortice rettilineo collocato in un angolo, a una distanza $h_0$ da entrambe le pareti.

![[APhO_2017_theory_Q1_p7_f12.png]]
*Fig. 12: Filamento vorticoso rettilineo in un angolo.*

**E.2** *(0.75 pt)* Qual è la velocità iniziale $v_0$ del vortice?

**E.3** *(0.5 pt)* Traccia la traiettoria del vortice.

**E.4** *(1,5 pt)* Qual è la velocità del vortice $v_\infty$ dopo un tempo molto lungo?

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1tmuttisbMtgfiTqtSBvUgyX4U8daHNt1/view)

**Topic:** [[Fluid Mechanics]], [[Modern-Quantum Physics]]
**Metodi:** [[Continuity Equation (metodo)|Continuity Equation]], [[Symmetry Argument (metodo)|Symmetry Argument]], [[Superposition Principle (metodo)|Superposition Principle]], [[Calculus-Integration (metodo)|Calculus-Integration]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]]
**Objects:** [[Tank-Container (object)|Tank/Container]], [[Electron (object)|Electron]]



<span class="atom-split" id="q02" data-atom="q02" data-title="APhO 2017 — Teorica — Quesito 2" data-tags="kg/prova,paese/Asia,comp/APhO,topic/astrophysics,argomento/gravitazione-e-astrofisica,difficolta/5,multidisciplina/multi,object/black-hole,object/star,topic/gravitation"></span>

<div class="qlang-switch" data-default="en"></div>



### Evolution of Supermassive Black Holes Binary

#### Introduction

The concept of gravitational waves is one of the most impressive predictions of Einstein's Theory of General Relativity. Gravitational waves are the space-time ripples propagating with the speed of light similarly to electromagnetic waves. Direct detection of gravitational waves is incredibly difficult, however, the first signal was detected on September 14, 2015, by LIGO and VIRGO collaborations.

Gravitational waves are emitted during the rapid motion of massive objects. The most powerful source of gravitational waves is the merging of two Supermassive Black Holes (SBH). Black holes predicted by Theory of General Relativity represent extremely compact objects which might have very large masses. Other specific properties of black holes will not be needed in the solution of this problem.

In the generally accepted theory of galaxies' evolution, it is supposed that there is SBH with the mass ranging from $10^5 - 10^9$ of Solar masses in the galaxy's center. Galaxies are huge stellar systems containing $10^{10} - 10^{11}$ stars. During their evolution, two galaxies can collide and merge into one. What happens to two SBHs initially located in their centers? The evolution of the SBH binary system can be divided into three main stages. At each stage SBHs approach each other, although the underlying physical phenomena differ. We will examine these phenomena separately in the first three parts of the problem. In the fourth part, we will use the obtained relations to calculate the total time of the SBH binary system evolution.

At the end of their evolution, two SBHs will eventually approach each other and merge into a single black hole. The merging process lasts about an hour and is accompanied by an intense burst of gravitational radiation. Future observatories like LISA will be able to detect this gravitational radiation. Still, the research on the SBH evolution is under way now, at the dawn of gravitational-wave astronomy.

#### General information

1. Express all your numerical answers in parsecs (pc) for the distances and giga-years (Gy) for the time intervals. We will use Solar mass ($M_S$) as a reference mass. You might need these values:

$$1 \text{ pc} = 3.1 \times 10^{16} \text{ m},$$
$$M_s = 2.0 \times 10^{30} \text{ kg},$$
$$t_H = 13.7 \text{ Gy}, \text{ age of the Universe},$$
$$G = 6.67 \times 10^{-11} \text{ N} \times \text{m}^2/\text{kg}^2,$$
$$c = 3.0 \times 10^8 \text{ m/s}.$$

2. When you encounter the word "estimate", you are not demanded the exact answer. It is sufficient to obtain a result that differs from the accurate one, not more than by a factor of 10. On the contrary, when you encounter the word "find", you are supposed to achieve the exact answer. The word "calculate" asks you to bring the numerical answer.

3. Throughout the problem, assume every star in the galaxy to have the same mass $m = M_S$.

4. Throughout the problem we will not take into account the effects of the Theory of General Relativity except gravitational waves emission. All stars and black holes are considered as point masses governed by Newton's gravitation law.

#### Part A. Dynamic Friction (1.6 points)

In this part we shall study the simplified model of the galaxy. You can ignore the velocities of the stars in the galaxy and assume the constant stellar concentration $n$. The characteristic size of the galaxy is $R$. The stellar concentration is small enough, so the stellar collisions are extremely rare and negligible. Let us consider a SBH with the mass $M \gg m$ moving with the velocity $v$ through the galaxy. Surprisingly, the SBH experiences nonzero average force from the stars. This force slows the motion of the SBH and is called the force of dynamical friction for this reason. This part is devoted to the determination of this force.

**A.1** *(0.75pt)* Let us work in the SBH's reference frame and consider the transit of one star with impact parameter $b$ (fig. 1). Assume that

$$
b \gg b_1 = \frac{GM}{v^2}. \tag{1}
$$

The angular deflection of the star $\alpha = k b_1/b$, where $k$ is some coefficient. Find the value of $k$. If you cannot find $k$, assume $k = 1$ hereafter.

![[APhO_2017_theory_Q2_p2_f1.png]]
*Fig. 1: The deflection of a star by the SBH with mass $M$. The impact parameter is $b$, the minimal distance between the star and the SBH is $r_m$.*

**A.2** *(0.25pt)* Let $Ox$ axis be directed along the SBH's velocity. Find the momentum component $\Delta p_x$ transferred from the star to the SBH.

**A.3** *(0.4pt)* Estimate the average force $F_{DF}$ acting on the SBH by taking the average over impact parameter $b$. Neglect the contribution of the stars with impact parameters $b < b_1$. Assume the SBH to reside in the central part of a galaxy. Express $F_{DF}$ in terms of $M$, $v$, $R$, $G$ and stellar density $\rho = mn$.

**A.4** *(0.2pt)* As you obtained in the previous task, the expression for $F_{DF}$ includes the factor $\log R/b_1$, which we will denote further as $\log \Lambda$. Calculate the value of $\log \Lambda$ for $M = 10^8 M_S$, $R = 20 \text{ kpc} = 20 \times 10^3 \, pc$ and velocity $v = 200$ km/s.

#### Part B. Gravitational slingshot (3.0 points)

In this part, we will consider the system of two SBHs with equal masses $M \gg m$ located in the center of the galaxy. Let's call this system a SBH binary. We will assume that there are no stars near the SBH binary, each SBH has a circular orbit of radius $a$ in the gravitational field of another SBH.

**B.1** *(0.25pt)* Find the orbital velocity $v_{bin}$ of each SBH. Find the total energy $E$ of the SBH binary. Express it in terms of $a$, $G$ and $M$.

There are a lot of stars at distances much larger than $a$ from the binary. Stars travel along complex and diverse trajectories in the gravitational field of the whole galaxy. The motion of the stars can be considered chaotic, like the motion of the molecules in an ideal gas. Let us assume that stars' velocities have equal magnitudes $\sigma \ll v_{bin}$ and their average mass density is $\rho$. In this case dynamical friction is no longer affecting the SBH binary and energy losses are caused by other phenomenon.

**B.2** *(0.5pt)* Let us solve a related problem. Let a star of mass $m$ transit by a point mass $M_2 \gg m$ being at rest. The minimal distance between the star and the point during the transit is $r_m$. The velocity of the star at large distance is $\sigma$. Find the exact value of impact parameter $b$.

If a star approaches the SBH binary for a distance about $a$, it participates in a complex 3-body interaction with the binary that almost always results in a star being shot out with the velocity about $v_{bin}$ (the velocity of the star at the large distance after interaction). We will call such a strong interaction a collision of a star with the SBH binary. Acceleration and the shot of the star after the collision is called "gravitational slingshot".

**B.3** *(1.0pt)* Estimate the characteristic time $\Delta t$ between two successive collisions of the SBH binary with stars. Take into account that $\sigma \ll v_{bin}$.

**B.4** *(0.25pt)* Estimate the SBH binary energy loss rate $dE/dt$. Estimate the radius variation rate $da/dt$. Express it in terms of $a$, $\rho$, $\sigma$, $G$.

**B.5** *(1.0pt)* Let us denote the initial radius of the system as $a_1$. Estimate the time $T_{SS}$ for the radius to decrease by a factor of 2 due to "gravitational slingshot". Calculate $T_{SS}$ for $\sigma = 200$ km/s, $a_1 = 1$ pc, $\rho = 10^4 M_S/\text{pc}^3$.

#### Part C. Emission of gravitational waves (1.0 points)

In this part we shall study the SBH binary with equal masses which doesn't interact with the stars. Even in this case the system loses the energy due to gravitational waves emission. The energy loss rate due to gravitational waves is

$$
\frac{dE}{dt} = -\frac{1024}{5} \frac{G}{c^5} (\omega^3 I)^2, \tag{2}
$$

where $\omega$ is angular velocity of the binary, and $I = 2Ma^2$ is quadrupole moment of the system.

**C.1** *(0.2pt)* Find the SBH binary radius variation rate $da/dt$ due to the emission of gravitational waves.

When the orbit radius of the SBH binary $a$ becomes close to the gravitational radius of the black hole:

$$
r_g = \frac{2GM}{c^2}, \tag{3}
$$

two SBHs quickly merge.

**C.2** *(0.7pt)* Let us denote the initial radius of the system as $a_2 \gg r_g$. Estimate the time $T_{GW}$ it takes for the SBH binary to shrink to the radius about $r_g$ due to the emission of gravitational waves. Express $T_{GW}$ as a function of $a_2$, $M$, $c$ and $G$.

**C.3** *(0.1pt)* Calculate the initial radius $a_H$ of the binary of SBHs with equal masses $M = 10^8 M_S$ if it takes it the age of the Universe to merge: $T_{GW} = t_H$.

#### Part D. Full evolution (4.4 points)

In this part we will use the results obtained above. Let us consider the real astrophysical situation. Two galaxies having SBH of mass $M = 10^8 M_S$ in their centers merged into a new stellar system. Let the new galaxy be spherically symmetrical with radius $R = 20 \text{ kpc} = 20 \times 10^3$ pc. Let us assume that stellar density varies with radius $r$ to the galaxy center as

$$
\rho(r) = \frac{\sigma^2}{4\pi G r^2}, \tag{4}
$$

where $\sigma = 200$ km/s.

**D.1** *(0.25pt)* Let the body move in circular orbit of radius $a < R$ in gravitational field of the stars. Neglect the force of dynamical friction and find the velocity $v$ of the body.

Immediately after the merging of galaxies two SBHs have arbitrary positions inside the new galaxy and do not affect each other. Let's consider one SBH. We assume it moves in a circular orbit of radius $a < R$ around the galaxy center and slowly loses energy due to the dynamical friction.

**D.2** *(0.75pt)* Estimate the orbit radius variation rate $da/dt$. In part A we ignored the velocities of the stars. Although stars are moving in the real galaxy, not all of them have exactly the same speed $\sigma$. Instead, the speed of the stars is only of the order of $\sigma$, and so is the relative speed of SBH with respect to the stars, hence you can use the result obtained in A.3 for estimation. You should use the density $\rho(r)$ from equation (4). Assume $\log \Lambda$ to be a constant calculated in A.4.

After a certain time, two SBH will approach the center of the galaxy. Let two SBH move in a circular orbit of radius $a$ around the center galaxy in the gravitational field of the stars.

**D.3** *(0.3pt)* Estimate the critical radius $a_1$ at which gravitational interaction between two SBHs is no longer negligible and calculate it. We will say that at this moment two SBHs form a binary system (fig. 2).

![[APhO_2017_theory_Q2_p5_f2.png]]
*Fig. 2: The evolution of SBHs before and after the formation of the binary system*

**D.4** *(0.75pt)* Let us assume that after the merging of galaxies two SBHs were at distances $a_0 = 2 \text{ kpc} = 2 \times 10^3$ pc from the galaxy center. Calculate the time $T_1$ it takes for two SBH to form a binary due to dynamical friction.

After forming the binary, two SBHs shoot away all the stars from the center of the galaxy and stay there alone. Since this moment, dynamical friction becomes ineffective and the binary starts to lose the energy because of the slingshot effect. You can assume that the velocities of the stars around the binary are $\sigma$ and the stellar density is $\rho_1 = \rho(a_1)$ from the equation (4). Slingshot effect shrinks the radius of the system drastically and after some time the system starts to lose energy mostly due to the radiation of gravitational waves.

**D.5** *(0.3pt)* When the binary radius is less than some value $a < a_2$ the energy loss is caused by gravitational waves emission. Estimate the $a_2$ value and calculate it.

**D.6** *(1.75pt)* Estimate the time $T_2$ of the binary radius reduction from $a_1$ to $a_2$ (the slingshot stage). Estimate the time $T_3$ of binary radius reduction from $a_2$ to almost zero (the stage of gravitational waves emission).

**D.7** *(0.3pt)* For the parameters given above, calculate the total time $T_{ev}$ of two SBH evolution from galaxies merging to SBH merging.

*Historical remark.* For a long time astrophysicists have been thinking the SBH binary evolution stops at the slingshot stage, since the binary has shot out all the stars with small impact parameters which might collide with it. It appeared that two SBH would never merge. This fact was called the final parsec problem.

Real galaxies have complicated asymmetric shapes. Few years ago it was found that in galaxies of complex shapes the stars with small impact parameters appear again and again. The SBH binary continues to lose energy, but slower than our estimation gives. The final parsec problem was successfully solved.

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1hEYywHZB-hbXpfXTpRAV_6RFlSUrJQuI/view)

**Topic:** [[Astrophysics]], [[Gravitation]]
**Metodi:** [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Kepler's Laws (metodo)|Kepler's Laws]], [[Order-of-Magnitude Estimation (metodo)|Order-of-Magnitude Estimation]], [[Energy Conservation Method (metodo)|Energy Conservation Method]]
**Competenze:** [[Estimation & Approximation (competenza)|Estimation & Approximation]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Black Hole (object)|Black Hole]], [[Star (object)|Star]]


<div class="qlang-split" data-lang="it"></div>

### Evoluzione della binaria di buchi neri supermassicci

#### Introduzione

Il concetto di onde gravitazionali è una delle previsioni più impressionanti della teoria della relatività generale di Einstein. Le onde gravitazionali sono increspature dello spaziotempo che si propagano alla velocità della luce, in modo analogo alle onde elettromagnetiche. La rilevazione diretta delle onde gravitazionali è incredibilmente difficile; tuttavia, il primo segnale è stato rilevato il 14 settembre 2015 dalle collaborazioni LIGO e VIRGO.

Le onde gravitazionali vengono emesse durante il rapido moto di oggetti massicci. La fonte più potente di onde gravitazionali è la fusione di due buchi neri supermassicci (SBH). I buchi neri previsti dalla teoria della relatività generale rappresentano oggetti estremamente compatti che potrebbero avere masse molto grandi. Altre proprietà specifiche dei buchi neri non saranno necessarie per la soluzione di questo problema.

Nella teoria generalmente accettata dell'evoluzione delle galassie, si presume che al centro della galassia vi sia un SBH la cui massa varia da $10^5 - 10^9$ masse solari. Le galassie sono enormi sistemi stellari che contengono $10^{10} - 10^{11}$ stelle. Durante la loro evoluzione, due galassie possono collidere e fondersi in una sola. Che cosa accade a due SBH inizialmente situati nei loro centri? L'evoluzione del sistema binario di SBH può essere suddivisa in tre fasi principali. In ciascuna fase, gli SBH si avvicinano l'uno all'altro, sebbene i fenomeni fisici sottostanti siano diversi. Esamineremo questi fenomeni separatamente nelle prime tre parti del problema. Nella quarta parte, utilizzeremo le relazioni ottenute per calcolare il tempo totale dell'evoluzione del sistema binario di SBH.

Al termine della loro evoluzione, due SBH finiranno per avvicinarsi e fondersi in un unico buco nero. Il processo di fusione dura circa un'ora e è accompagnato da un'intensa emissione di radiazione gravitazionale. Futuri osservatori come LISA saranno in grado di rilevare questa radiazione gravitazionale. Tuttavia, la ricerca sull'evoluzione degli SBH è attualmente in corso, all'alba dell'astronomia delle onde gravitazionali.

#### Informazioni generali

1. Esprimi tutte le tue risposte numeriche in parsec (pc) per le distanze e in giga-anni (Gy) per gli intervalli di tempo. Utilizzeremo la massa solare ($M_S$) come massa di riferimento. Potresti aver bisogno di questi valori:

$$1 \text{ pc} = 3.1 \times 10^{16} \text{ m},$$ $$M_s = 2.0 \times 10^{30} \text{ kg},$$ $$t_H = 13.7 \text{ Gy}, \text{ age of the Universe},$$ $$G = 6.67 \times 10^{-11} \text{ N} \times \text{m}^2/\text{kg}^2,$$ $$c = 3.0 \times 10^8 \text{ m/s}.$$

2. Quando incontri la parola "estimate", non ti si richiede la risposta esatta. È sufficiente ottenere un risultato che differisca da quello preciso di non più di un fattore 10. Al contrario, quando incontri la parola "find", si presume che tu raggiunga la risposta esatta. La parola "calculate" ti chiede di fornire la risposta numerica.

3. Nell'ambito dell'intero problema, si assuma che ogni stella della galassia abbia la stessa massa $m = M_S$.

4. Nel corso dell'intero problema, non terremo conto degli effetti della teoria della relatività generale, ad eccezione dell'emissione di onde gravitazionali. Tutte le stelle e i buchi neri sono considerati masse puntiformi soggette alla legge di gravitazione di Newton.

#### Parte A. Attrito dinamico (1,6 punti)

In questa parte studieremo il modello semplificato della galassia. Si possono trascurare le velocità delle stelle nella galassia e si può assumere la concentrazione stellare costante $n$. La dimensione caratteristica della galassia è $R$. La concentrazione stellare è abbastanza bassa, perciò le collisioni stellari sono estremamente rare e trascurabili. Consideriamo un SBH di massa $M \gg m$ che si muove con velocità $v$ attraverso la galassia. Sorprendentemente, l'SBH subisce una forza media non nulla da parte delle stelle. Questa forza rallenta il moto dell'SBH e per questo motivo viene chiamata forza di attrito dinamico. Questa parte è dedicata alla determinazione di questa forza.

**A.1** *(0.75pt)* Lavoriamo nel sistema di riferimento dell'SBH e consideriamo il transito di una stella con parametro d'impatto $b$ (fig. 1). Si supponga che

$$
b \gg b_1 = \frac{GM}{v^2}. \tag{1}
$$

La deviazione angolare della stella $\alpha = k b_1/b$, dove $k$ è un certo coefficiente. Determina il valore di $k$. Se non riesci a trovare $k$, d'ora in poi supponi $k = 1$.

![[APhO_2017_theory_Q2_p2_f1.png]]
*Fig. 1: La deviazione di una stella causata dal SBH di massa $M$. Il parametro d'impatto è $b$, la distanza minima tra la stella e il SBH è $r_m$.*

**A.2** *(0.25 pt)* Sia l'asse $Ox$ orientato lungo la velocità del SBH. Determinare la componente $\Delta p_x$ della quantità di moto trasferita dalla stella al SBH.

**A.3** *(0.4 pt)* Stimare la forza media $F_{DF}$ che agisce sul SBH prendendo la media rispetto al parametro d'impatto $b$. Trascurare il contributo delle stelle con parametri d'impatto $b < b_1$. Si assuma che il SBH si trovi nella parte centrale di una galassia. Esprimere $F_{DF}$ in funzione di $M$, $v$, $R$, $G$ e della densità stellare $\rho = mn$.

**A.4** *(0.2 pt)* Come hai ottenuto nel compito precedente, l'espressione per $F_{DF}$ include il fattore $\log R/b_1$, che d'ora in poi indicheremo con $\log \Lambda$. Calcola il valore di $\log \Lambda$ per $M = 10^8 M_S$, $R = 20 \text{ kpc} = 20 \times 10^3 \, pc$ e una velocità di $v = 200$ km/s.

#### Parte B. Fionda gravitazionale (3,0 punti)

In questa parte considereremo il sistema di due SBH di massa uguale $M \gg m$ situati al centro della galassia. Chiamiamo questo sistema una binaria di SBH. Supporremo che non vi siano stelle vicino alla binaria di SBH e che ciascun SBH abbia un'orbita circolare di raggio $a$ nel campo gravitazionale dell'altro SBH.

**B.1** *(0.25pt)* Determina la velocità orbitale $v_{bin}$ di ciascun SBH. Determina l'energia totale $E$ del sistema binario di SBH. Esprimi tale energia in funzione di $a$, $G$ e $M$.

Ci sono molte stelle a distanze molto maggiori di $a$ dalla binaria. Le stelle percorrono traiettorie complesse e diverse nel campo gravitazionale dell'intera galassia. Il moto delle stelle può essere considerato caotico, come il moto delle molecole in un gas ideale. Supponiamo che le velocità delle stelle abbiano la stessa intensità $\sigma \ll v_{bin}$ e che la loro densità media di massa sia $\rho$. In questo caso, l'attrito dinamico non influisce più sulla binaria di buchi neri supermassicci e le perdite di energia sono causate da altri fenomeni.

**B.2** *(0.5 pt)* Risolviamo un problema correlato. Sia data una stella di massa $m$ che transita accanto a una massa puntiforme $M_2 \gg m$ in quiete. La distanza minima tra la stella e la massa puntiforme durante il transito è $r_m$. La velocità della stella a grande distanza è $\sigma$. Determina il valore esatto del parametro d'impatto $b$.

Se una stella si avvicina al sistema binario di SBH fino a una distanza di circa $a$, partecipa a una complessa interazione a tre corpi con il sistema binario, interazione che quasi sempre porta all'espulsione di una stella con una velocità di circa $v_{bin}$ (la velocità della stella a grande distanza dopo l'interazione). Chiameremo tale forte interazione collisione di una stella con il sistema binario di SBH. L'accelerazione e l'espulsione della stella dopo la collisione sono chiamate "fionda gravitazionale".

**B.3** *(1.0pt)* Stimare il tempo caratteristico $\Delta t$ tra due collisioni successive della binaria di SBH con le stelle. Tenere conto del fatto che $\sigma \ll v_{bin}$.

**B.4** *(0.25pt)* Stimare il tasso di perdita di energia binaria SBH $dE/dt$. Stimare il tasso di variazione del raggio $da/dt$. Esprimerlo in termini di $a$, $\rho$, $\sigma$, $G$.

**B.5** *(1.0pt)* Indichiamo con $a_1$ il raggio iniziale del sistema. Stimiamo il tempo $T_{SS}$ necessario affinché il raggio si riduca di un fattore 2 a causa del "fionda gravitazionale". Calcoliamo $T_{SS}$ per $\sigma = 200$ km/s, $a_1 = 1$ pc, $\rho = 10^4 M_S/\text{pc}^3$.

#### Parte C. Emissione di onde gravitazionali (1,0 punti)

In questa parte studieremo il sistema binario SBH con masse uguali che non interagisce con le stelle. Anche in questo caso, il sistema perde energia a causa dell'emissione di onde gravitazionali. Il tasso di perdita di energia dovuto alle onde gravitazionali è

$$
\frac{dE}{dt} = -\frac{1024}{5} \frac{G}{c^5} (\omega^3 I)^2, \tag{2}
$$

dove $\omega$ è la velocità angolare del sistema binario, e $I = 2Ma^2$ è il momento quadrupolare del sistema.

**C.1** *(0.2pt)* Determina la velocità di variazione del raggio binario SBH $da/dt$ dovuta all'emissione di onde gravitazionali.

Quando il raggio orbitale del binario di SBH $a$ diventa prossimo al raggio gravitazionale del buco nero:

$$
r_g = \frac{2GM}{c^2}, \tag{3}
$$

Due SBH si fondono rapidamente.

**C.2** *(0.7 pt)* Indichiamo con $a_2 \gg r_g$ il raggio iniziale del sistema. Stima il tempo $T_{GW}$ necessario affinché la binaria di buchi neri supermassicci si contragga fino a un raggio di circa $r_g$ a causa dell'emissione di onde gravitazionali. Esprimi $T_{GW}$ in funzione di $a_2$, $M$, $c$ e $G$.

**C.3** *(0.1 pt)* Calcola il raggio iniziale $a_H$ del binario di buchi neri supermassicci con masse uguali $M = 10^8 M_S$ se occorre l'età dell'Universo perché si uniscano: $T_{GW} = t_H$.

#### Parte D. Evoluzione completa (4,4 punti)

In questa parte utilizzeremo i risultati ottenuti sopra. Consideriamo la situazione astrofisica reale. Due galassie aventi un SBH di massa $M = 10^8 M_S$ nei loro centri si sono fuse in un nuovo sistema stellare. Supponiamo che la nuova galassia sia sfericamente simmetrica e abbia raggio $R = 20 \text{ kpc} = 20 \times 10^3$ pc. Supponiamo che la densità stellare vari con il raggio $r$ verso il centro della galassia come

$$
\rho(r) = \frac{\sigma^2}{4\pi G r^2}, \tag{4}
$$

dove $\sigma = 200$ km/s.

**D.1** *(0.25pt)* Si supponga che il corpo si muova in un'orbita circolare di raggio $a < R$ nel campo gravitazionale delle stelle. Si trascuri la forza di attrito dinamico e si determini la velocità $v$ del corpo.

Subito dopo la fusione delle galassie, due SBH hanno posizioni arbitrarie all'interno della nuova galassia e non si influenzano a vicenda. Consideriamo un SBH. Supponiamo che si muova su un'orbita circolare di raggio $a < R$ attorno al centro della galassia e che perda lentamente energia a causa dell'attrito dinamico.

**D.2** *(0.75 pt)* Stimare la velocità di variazione del raggio orbitale $da/dt$. Nella parte A abbiamo trascurato le velocità delle stelle. Sebbene le stelle si muovano nella galassia reale, non tutte hanno esattamente la stessa velocità $\sigma$. Invece, la velocità delle stelle è solo dell'ordine di $\sigma$, e lo stesso vale per la velocità relativa del SBH rispetto alle stelle; pertanto, per la stima si può utilizzare il risultato ottenuto in A.3. Si deve utilizzare la densità $\rho(r)$ dell'equazione (4). Si assuma che $\log \Lambda$ sia una costante calcolata in A.4.

Dopo un certo periodo di tempo, due SBH si avvicineranno al centro della galassia. Si considerino due SBH che si muovono su un'orbita circolare di raggio $a$ attorno al centro della galassia, nel campo gravitazionale delle stelle.

**D.3** *(0.3pt)* Si stimi il raggio critico $a_1$ al quale l'interazione gravitazionale tra due SBH non è più trascurabile, e lo si calcoli. Si dirà che, in questo istante, due SBH formano un sistema binario (fig. 2).

![[APhO_2017_theory_Q2_p5_f2.png]]
*Fig. 2: L'evoluzione degli SBH prima e dopo la formazione del sistema binario*

**D.4** *(0,75 pt)* Supponiamo che, dopo la fusione delle galassie, due SBH si trovassero a una distanza di $a_0 = 2 \text{ kpc} = 2 \times 10^3$ pc dal centro della galassia. Calcola il tempo $T_1$ necessario affinché due SBH formino un sistema binario a causa dell'attrito dinamico.

Dopo la formazione del sistema binario, due SBH sparano via tutte le stelle dal centro della galassia e restano lì da soli. Da questo momento, l'attrito dinamico diventa inefficace e il sistema binario inizia a perdere energia a causa dell'effetto fionda. Si può supporre che le velocità delle stelle intorno al sistema binario siano $\sigma$ e che la densità stellare sia $\rho_1 = \rho(a_1)$, secondo l'equazione (4). L'effetto fionda riduce drasticamente il raggio del sistema e, dopo un po' di tempo, il sistema inizia a perdere energia soprattutto a causa della radiazione gravitazionale.

**D.5** *(0.3pt)* Quando il raggio binario è inferiore a un certo valore $a < a_2$, la perdita di energia è causata dall'emissione di onde gravitazionali. Stimare il valore di $a_2$ e calolarlo.

**D.6** *(1.75pt)* Stimare il tempo $T_2$ della riduzione del raggio binario da $a_1$ a $a_2$ (la fase della fionda). Stimare il tempo $T_3$ della riduzione del raggio binario da $a_2$ a quasi zero (la fase di emissione delle onde gravitazionali).

**D.7** *(0.3 pt)* Per i parametri indicati sopra, calcolare il tempo totale $T_{ev}$ di due evoluzioni di SBH, dalla fusione delle galassie alla fusione delle SBH.

*Osservazione storica.* Per lungo tempo, gli astrofisici hanno ritenuto che l'evoluzione delle binarie di buchi neri supermassicci si arrestasse alla fase dello "slingshot", poiché la binaria aveva espulso tutte le stelle con piccoli parametri d'impatto che avrebbero potuto collidere con essa. Sembrava che due buchi neri supermassicci non si sarebbero mai fusi. Questo fatto è stato definito il problema del parsec finale.

Le galassie reali hanno forme asimmetriche complesse. Alcuni anni fa si è scoperto che nelle galassie dalle forme complesse le stelle con piccoli parametri d'impatto ricompaiono ripetutamente. Il sistema binario di buchi neri supermassicci continua a perdere energia, ma più lentamente di quanto indichi la nostra stima. Il problema del parsec finale è stato risolto con successo.

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1hEYywHZB-hbXpfXTpRAV_6RFlSUrJQuI/view)

**Topic:** [[Astrophysics]], [[Gravitation]]
**Metodi:** [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Kepler's Laws (metodo)|Kepler's Laws]], [[Order-of-Magnitude Estimation (metodo)|Order-of-Magnitude Estimation]], [[Energy Conservation Method (metodo)|Energy Conservation Method]]
**Competenze:** [[Estimation & Approximation (competenza)|Estimation & Approximation]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Black Hole (object)|Black Hole]], [[Star (object)|Star]]



<span class="atom-split" id="q03" data-atom="q03" data-title="APhO 2017 — Teorica — Quesito 3" data-tags="kg/prova,paese/Asia,comp/APhO,topic/rotational-dynamics,argomento/meccanica,difficolta/5,multidisciplina/multi,object/satellite,object/magnetic-dipole,topic/electromagnetic-induction"></span>

<div class="qlang-switch" data-default="en"></div>



### Space Debris

#### Introduction

In more than half a century of space operations quite a large number of man-made objects have been amassed near Earth. The objects that do not serve any particular purpose are called space debris. The most attention is usually paid to the larger debris objects, i.e. defunct satellites and spent rocket upper stages, which stay in orbit after delivering their payload. Collisions of such objects with each other may result in thousands of fragments endangering all current space missions.

There is a well-known hypothetical scenario, according to which certain collisions may cause a cascade where each subsequent collision generates more space debris that increase the likelihood of new collisions. Such a chain reaction, resulting in the loss of all near-Earth satellites and making impossible further space programs, is called the Kessler syndrome.

To prevent such undesirable outcome special missions are planned to remove large debris object from their present orbits either by tugging them to the Earth's atmosphere or to graveyard orbits. To this end a specially designed spacecraft – a space tug – must capture a debris object. However, before capturing an uncontrolled object it is important to understand its rotational dynamics.

We suggest you to take part in planning of such a mission and find out how the rotational dynamics of a debris object changes in time under the influence of different factors.

#### Rocket Stage Schematic

The debris object to be considered is a "Kerbodyne 42" rocket upper stage, whose schematic is shown in Fig. 1. The circle line in Fig. 1 marks the outline of a spherical fuel tank.

![[APhO_2017_theory_Q3_p1_f1.png]]
*Fig. 1: "Kerbodyne 42" upper stage*

We introduce a body-fixed reference frame $Cxy$ with the origin in the center of mass $C$, $x$ being the symmetry axis of the stage, and $y$ perpendicular to $x$. The inertia moments with respect to $x$ and $y$ axes are $J_x$ and $J_y$ ($J_x < J_y$).

#### Part A. Rotation (3.8 points)

Consider an arbitrary initial rotation of the stage with angular momentum $L$ (Fig. 2), where $\theta$ is the angle between the symmetry axis and the direction of angular momentum. Fuel tank at this point is assumed to be empty. No forces or torques act upon the stage.

![[APhO_2017_theory_Q3_p2_f2.png]]
*Fig. 2: Rocket stage rotation*

**A.1** *(0.2pt)* Find the projections of angular velocity $\vec{\omega}$ on $x$ and $y$, given that $\vec{L} = J_x \omega_x \vec{e}_x + J_y \omega_y \vec{e}_y$ for material symmetry axes $x$ and $y$ with unit vectors $\vec{e}_x$ and $\vec{e}_y$. Provide the answer in terms of $L = |\vec{L}|$, angle $\theta$, and inertia moments $J_x$, $J_y$.

**A.2** *(0.4pt)* Find the rotational energy $E_x$ associated with rotation $\omega_x$ and $E_y$ associated with rotation $\omega_y$. Find total rotational kinetic energy $E = E_x + E_y$ of the stage as a function of the angular momentum $L$ and $\cos\theta$.

In the following questions of Section A consider the stage's free rotation with the initial angular momentum $L$ and $\theta(0) = \theta_0$.

**A.3** *(1.2pt)* Let us denote by $x_0$ the initial orientation of the stage's symmetry axis $Cx$ with respect to inertial reference frame. Using conservation laws find the maximum angle $\psi$, which the stage's symmetry axis $Cx$ makes with $x_0$ during the stage's free rotation.

*Note: Since there are no external torques acting upon the stage, the angular momentum vector remains constant.*

![[APhO_2017_theory_Q3_p2_f3.png]]
*Fig. 3: Precession*

Let us now introduce the reference frame $Cx_1y_1z_1$ with $y_1$ along the constant angular momentum vector $\vec{L}$ (Fig. 3). This reference frame rotates about $y_1$ in such a way, that the stage's symmetry axis always belongs to the $Cx_1y_1$ plane.

**A.4** *(2.0pt)* Given $L$, $\theta(0) = \theta_0$, and inertia moments $J_x$, $J_y$, find the angular velocity $\Omega(t)$ of the reference frame $Cx_1y_1$ about $y_1$ and direction and absolute value of angular velocity of the stage $\vec{\omega}_s(t)$ relative to the reference frame $Cx_1y_1$ as functions of time. Provide the answer for $\vec{\omega}_s(t)$ direction in terms of angle $\gamma_s(t)$ it makes with the symmetry axis $Cx$.

*Note: angular velocity vectors are additive $\vec{\omega} = \vec{\omega}_x + \vec{\omega}_y = \vec{\Omega} + \vec{\omega}_s$.*

#### Part B. Transient Process (1.6 points)

Most of the propellant is used during the ascent, however, after the payload has been separated from the stage, there still remains some fuel in its tank. Mass $m$ of residual fuel is negligible in comparison to the stage's mass $M$. Sloshing of the liquid fuel and viscous friction forces in the fuel tank result in energy losses, and after a transient process of irregular dynamics the energy reaches its minimum.

**B.1** *(0.6pt)* Find the value $\theta_2$ of angle $\theta$ after the transient process for arbitrary initial values of $L$ and $\theta(0) = \theta_1 \in (0, \pi/2)$.

Angle between the stage's angular velocity and the symmetry axis

**B.2** *(0.6pt)* Calculate the value $\omega_2$ of angular velocity $\omega$ after the transient process, given that initial angular velocity $\omega(0) = \omega_1 = 1 \, rad/s$ makes an angle of $\gamma(0) = \gamma_1 = 30^\circ$ with the stage's symmetry axis. The moments of inertia are $J_x = 4200 \, kg \cdot m^2$ and $J_y = 15\,000 \, kg \cdot m^2$.

#### Part C. Magnetic Field (4.6 points)

Another important factor in rotational dynamics of a debris rocket stage, which is orbiting the Earth, is its interaction with the Earth's magnetic field. Let us first consider an auxiliary problem.

##### Torque due to Eddy Currents

Let us place a thin-walled nonmagnetic spherical shell with wall thickness $D$ and radius $R$ in a uniform magnetic field $\vec{B}$, which slowly changes so that its derivative $\dot{\vec{B}}$ is a constant vector making angle $\alpha$ with the direction of $\vec{B}$ (Fig. 4). Electrical resistivity of the shell's material is $\rho$.

![[APhO_2017_theory_Q3_p4_f4.png]]
*Fig. 4: Spherical shell in magnetic field*

**C.1** *(1.0pt)* Find the induced magnetic moment $\vec{\mu}$ of the shell, neglecting its self-inductance. Provide the answer for $\vec{\mu}$ in the form of projections on $xyz$ (see Fig. 4).

**C.2** *(0.3pt)* Find the torque $\vec{M}$ acting on the spherical shell. Provide the answer for $\vec{M}$ in the form of projections on $xyz$ (see Fig. 4).

##### Attitude Motion Evolution in the Earth's Magnetic Field

Let us find out how the rotation changes for a rocket stage, which moves in a circular polar orbit with orbital period $T = 100 \, min$ (Fig. 5). It transpires that the characteristic times of dynamics due to interaction with the geomagnetic field are much greater than the duration of the transient process. We will now study what happens to the rocket stage after the transient process has completed. To start our analysis consider the stage rotating with angular velocity $\omega_2$ about the axis perpendicular to the orbital plane.

![[APhO_2017_theory_Q3_p5_f5.png]]
*Fig. 5: The orbit*

**C.3** *(0.4pt)* The Earth's magnetic field $\vec{B}_E$ can be modeled as the magnetic field of a point dipole in the Earth's center. Its dipole moment $\vec{\mu}_E$ is directed opposite to $Y$ axis. The absolute value of the Earth's magnetic field $B$ at the point where the orbit crosses the equatorial plane $XZ$ is $B_0 = 20 \, \mu T$. Find $\vec{B}_E(u)$ at a current position of the stage in the orbit defined by the angle $u$ as shown in Fig. 5. The positive direction of $u$ is along with the orbital motion. Provide the answer in the form of the projections of $\vec{B}_E(u)$ on $XYZ$.

*Note: It may facilitate subsequent calculations if projections of $\vec{B}_E(u)$ are given as functions of $2u$ instead of $u$.*

*Note: Magnetic field of a dipole at point $\vec{r}$ is given by*

$$
\vec{B} = \frac{\mu_0}{4\pi} \left( \frac{3(\vec{\mu} \cdot \vec{r})\vec{r}}{r^5} - \frac{\vec{\mu}}{r^3} \right). \tag{1}
$$

The "Kerbodyne 42" rocket upper stage is mostly made of wood, and the only conductive material is used for its cryogenic fuel tank. We, therefore, consider the stage's interaction with the geomagnetic field as that of the spherical shell with wall thickness $D = 2$ mm, radius $R = 4$ m and resistivity $\rho = 2.7 \cdot 10^{-8} \, \Omega \cdot \text{m}$.

**C.4** *(1.3pt)* Find the torque $\vec{M}(u)$ acting on the stage, as it rotates about the axis perpendicular to the orbital plane with angular velocity $\omega$ collinear to $Z$. Provide the answer in the form of the projections of $\vec{M}(u)$ on $XYZ$.

**C.5** *(1.0pt)* Find the absolute value of angular velocity $\omega(t)$ as a function of time, given that the change in the stage's angular velocity over one orbital period is negligibly small.

**C.6** *(1.0pt)* Find the ratio of the orbital period $T$ and the rocket stage's rotation period $T_s$ in the steady-state regime, which sets in after a long time.

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1KSAn-eQFZTv8AVEUfPmRHxUGvk5jbl1l/view)

**Topic:** [[Rotational Dynamics]], [[Electromagnetic Induction]]
**Metodi:** [[Torque & Angular Momentum Analysis (metodo)|Torque & Angular Momentum Analysis]], [[Conservation Laws (metodo)|Conservation Laws]], [[Faraday's Law of Induction (metodo)|Faraday's Law of Induction]], [[Lorentz Force Analysis (metodo)|Lorentz Force Analysis]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Satellite (object)|Satellite]], [[Magnetic Dipole (object)|Magnetic Dipole]]


<div class="qlang-split" data-lang="it"></div>

### Detriti spaziali

#### Introduzione

In oltre mezzo secolo di attività spaziali, nei pressi della Terra si è accumerato un numero piuttosto elevato di oggetti di origine umana. Gli oggetti che non svolgono alcuna funzione specifica sono chiamati detriti spaziali. Di solito si presta maggiore attenzione ai detriti di maggiori dimensioni, vale a dire i satelliti fuori servizio e gli stadi superiori dei razzi esauriti, che rimangono in orbita dopo aver consegnato il proprio carico utile. Le collisioni tra tali oggetti possono generare migliaia di frammenti che mettono in pericolo tutte le missioni spaziali attuali.

Esiste uno scenario ipotetico ben noto, secondo cui alcune collisioni potrebbero provocare una cascata in cui ogni collisione successiva genererebbe ulteriore detriti spaziali, i quali aumenterebbero la probabilità di nuove collisioni. Una tale reazione a catena, che comporterebbe la perdita di tutti i satelliti vicini alla Terra e renderebbe impossibili ulteriori programmi spaziali, è chiamata sindrome di Kessler.

Per prevenire un esito così indesiderato, sono previste missioni speciali volte a rimuovere grandi oggetti detritici dalle loro orbite attuali, trascinandoli verso l'atmosfera terrestre oppure verso orbite cimitero. A tal fine, un veicolo spaziale appositamente progettato – un rimorchiatore spaziale – deve catturare un oggetto detritico. Tuttavia, prima di catturare un oggetto non controllato, è importante comprendere la sua dinamica rotazionale.

Ti suggeriamo di prendere parte alla pianificazione di una missione di questo tipo e di scoprire come la dinamica rotazionale di un oggetto detritico cambia nel tempo sotto l'influenza di diversi fattori.

#### Schema delle fasi del razzo

L'oggetto detritico da considerare è uno stadio superiore di razzo "Kerbodyne 42", il cui schema è mostrato nella Fig. 1. La linea circolare nella Fig. 1 delimita il contorno di un serbatoio di carburante sferico.

![[APhO_2017_theory_Q3_p1_f1.png]]
*Fig. 1: stadio superiore "Kerbodyne 42"*

Introduciamo un sistema di riferimento solidale al corpo $Cxy$, con l'origine nel centro di massa $C$, $x$ essendo l'asse di simmetria della piattaforma, e $y$ perpendicolare a $x$. I momenti d'inerzia rispetto agli assi $x$ e $y$ sono $J_x$ e $J_y$ ($J_x < J_y$).

#### Parte A. Rotazione (3,8 punti)

Si consideri una rotazione iniziale arbitraria dello stadio con momento angolare $L$ (Fig. 2), dove $\theta$ è l'angolo tra l'asse di simmetria e la direzione del momento angolare. In questo istante, si assume che il serbatoio del carburante sia vuoto. Sullo stadio non agiscono forze né coppie di forze.

![[APhO_2017_theory_Q3_p2_f2.png]]
*Fig. 2: Rotazione dello stadio del razzo*

**A.1** *(0.2 pt)* Determina le proiezioni della velocità angolare $\vec{\omega}$ su $x$ e $y$, sapendo che $\vec{L} = J_x \omega_x \vec{e}_x + J_y \omega_y \vec{e}_y$ per gli assi di simmetria materiale $x$ e $y$ con vettori unitari $\vec{e}_x$ e $\vec{e}_y$. Esprimi la risposta in termini di $L = |\vec{L}|$, dell'angolo $\theta$ e dei momenti d'inerzia $J_x$, $J_y$.

**A.2** *(0.4pt)* Determina l'energia rotazionale $E_x$ associata alla rotazione $\omega_x$ e $E_y$ associata alla rotazione $\omega_y$. Determina l'energia cinetica rotazionale totale $E = E_x + E_y$ dello stadio in funzione del momento angolare $L$ e $\cos\theta$.

Nelle seguenti domande della Sezione A, si consideri la rotazione libera dello stadio con la quantità di moto angolare iniziale $L$ e $\theta(0) = \theta_0$.

**A.3** *(1.2pt)* Indichiamo con $x_0$ l'orientamento iniziale dell'asse di simmetria dello stadio $Cx$ rispetto al sistema di riferimento inerziale. Utilizzando le leggi di conservazione, determiniamo l'angolo massimo $\psi$ che l'asse di simmetria dello stadio $Cx$ forma con $x_0$ durante la rotazione libera dello stadio.

*Nota: poiché non agiscono coppie di torsione esterne sulla piattaforma, il vettore della quantità di moto angolare rimane costante.*

![[APhO_2017_theory_Q3_p2_f3.png]]
*Fig. 3: Precessione*

Introduciamo ora il sistema di riferimento $Cx_1y_1z_1$ con $y_1$ lungo il vettore della quantità di moto angolare costante $\vec{L}$ (Fig. 3). Questo sistema di riferimento ruota attorno a $y_1$ in modo tale che l'asse di simmetria della piattaforma appartenga sempre al piano $Cx_1y_1$.

**A.4** *(2.0pt)* Dati $L$, $\theta(0) = \theta_0$ e i momenti d'inerzia $J_x$, $J_y$, determinare la velocità angolare $\Omega(t)$ del sistema di riferimento $Cx_1y_1$ attorno a $y_1$, nonché la direzione e il valore assoluto della velocità angolare della piattaforma $\vec{\omega}_s(t)$ rispetto al sistema di riferimento $Cx_1y_1$, in funzione del tempo. Fornire la risposta per la direzione di $\vec{\omega}_s(t)$ in termini dell'angolo $\gamma_s(t)$ che essa forma con l'asse di simmetria $Cx$.

*Nota: i vettori di velocità angolare sono additivi $\vec{\omega} = \vec{\omega}_x + \vec{\omega}_y = \vec{\Omega} + \vec{\omega}_s$.*

#### Parte B. Processo transitorio (1,6 punti)

La maggior parte del propellente viene utilizzata durante la salita; tuttavia, dopo che il carico utile è stato separato dallo stadio, nel serbatoio di quest'ultimo rimane ancora un po' di carburante. La massa $m$ del carburante residuo è trascurabile rispetto alla massa $M$ dello stadio. Il sloshing del carburante liquido e le forze di attrito viscoso all'interno del serbatoio del carburante causano perdite di energia e, dopo un processo transitorio caratterizzato da dinamiche irregolari, l'energia raggiunge il suo valore minimo.

**B.1** *(0.6pt)* Determinare il valore $\theta_2$ dell'angolo $\theta$ dopo il processo transitorio, per valori iniziali arbitrari di $L$ e $\theta(0) = \theta_1 \in (0, \pi/2)$.

Angolo tra la velocità angolare della piattaforma e l'asse di simmetria

**B.2** *(0.6pt)* Calcolare il valore $\omega_2$ della velocità angolare $\omega$ dopo il processo transitorio, sapendo che la velocità angolare iniziale $\omega(0) = \omega_1 = 1 \, rad/s$ forma un angolo di $\gamma(0) = \gamma_1 = 30^\circ$ con l'asse di simmetria della piattaforma. I momenti d'inerzia sono $J_x = 4200 \, kg \cdot m^2$ e $J_y = 15\,000 \, kg \cdot m^2$.

#### Parte C. Campo magnetico (4,6 punti)

Un altro fattore importante nella dinamica rotazionale di uno stadio di razzo dei detriti in orbita attorno alla Terra è la sua interazione con il campo magnetico terrestre. Consideriamo innanzitutto un problema ausiliario.

##### Coppia dovuta alle correnti parassite

Collociamo un guscio sferica a pareti sottili e non magnetica, con spessore della parete $D$ e raggio $R$, in un campo magnetico uniforme $\vec{B}$ che varia lentamente in modo che la sua derivata $\dot{\vec{B}}$ sia un vettore costante che forma un angolo $\alpha$ con la direzione di $\vec{B}$ (Fig. 4). La resistenza elettrica del materiale del guscio è $\rho$.

![[APhO_2017_theory_Q3_p4_f4.png]]
*Fig. 4: Guscio sferico in un campo magnetico*

**C.1** *(1.0pt)* Determinare il momento magnetico indotto $\vec{\mu}$ della calotta, trascurando la sua autoinduttanza. Fornire la risposta per $\vec{\mu}$ sotto forma di proiezioni su $xyz$ (vedi Fig. 4).

**C.2** *(0,3 pt)* Determina la coppia $\vec{M}$ che agisce sull'involucro sferico. Esprimi la risposta per $\vec{M}$ sotto forma di proiezioni su $xyz$ (vedi Fig. 4).

##### Evoluzione del moto dell'assetto nel campo magnetico terrestre

Scopriamo come varia la rotazione per uno stadio di razzo che si muove in un'orbita polare circolare con periodo orbitale $T = 100 \, min$ (Fig. 5). Risulta che i tempi caratteristici della dinamica dovuta all'interazione con il campo geomagnetico sono molto maggiori della durata del processo transitorio. Ora studieremo cosa accade allo stadio di razzo dopo che il processo transitorio è terminato. Per iniziare la nostra analisi, consideriamo lo stadio che ruota con velocità angolare $\omega_2$ attorno all'asse perpendicolare al piano orbitale.

![[APhO_2017_theory_Q3_p5_f5.png]]
*Fig. 5: L'orbita*

**C.3** *(0.4 pt)* Il campo magnetico terrestre $\vec{B}_E$ può essere modellato come il campo magnetico di un dipolo puntiforme situato al centro della Terra. Il suo momento di dipolo $\vec{\mu}_E$ è diretto in verso opposto all'asse $Y$. Il valore assoluto del campo magnetico terrestre $B$ nel punto in cui l'orbita interseca il piano equatoriale $XZ$ è $B_0 = 20 \, \mu T$. Determinare $\vec{B}_E(u)$ nella posizione attuale dello stadio nell'orbita definita dall'angolo $u$, come mostrato nella Fig. 5. Il verso positivo di $u$ coincide con il moto orbitale. Fornire la risposta sotto forma delle proiezioni di $\vec{B}_E(u)$ su $XYZ$.

*Nota: Potrebbe facilitare i calcoli successivi se le proiezioni di $\vec{B}_E(u)$ fossero espresse come funzioni di $2u$ anziché di $u$.*

*Nota: Il campo magnetico di un dipolo nel punto $\vec{r}$ è dato da*

$$
\vec{B} = \frac{\mu_0}{4\pi} \left( \frac{3(\vec{\mu} \cdot \vec{r})\vec{r}}{r^5} - \frac{\vec{\mu}}{r^3} \right). \tag{1}
$$

Lo stadio superiore del razzo "Kerbodyne 42" è per lo più costituito da legno, e l'unico materiale conduttivo è impiegato per il suo serbatoio di carburante criogenico. Pertanto, consideriamo l'interazione di tale stadio con il campo geomagnetico come quella di una calotta sferica avente spessore della parete $D = 2$ mm, raggio $R = 4$ m e resistività $\rho = 2.7 \cdot 10^{-8} \, \Omega \cdot \text{m}$.

**C.4** *(1,3 pt)* Determina la coppia $\vec{M}(u)$ che agisce sullo stadio, mentre questo ruota attorno all'asse perpendicolare al piano orbitale con velocità angolare $\omega$ collineare con $Z$. Esprimi il risultato sotto forma delle proiezioni di $\vec{M}(u)$ su $XYZ$.

**C.5** *(1.0 pt)* Determinare il valore assoluto della velocità angolare $\omega(t)$ in funzione del tempo, sapendo che la variazione della velocità angolare dello stadio nell'arco di un periodo orbitale è trascurabilmente piccola.

**C.6** *(1,0 pt)* Determina il rapporto tra il periodo orbitale $T$ e il periodo di rotazione dello stadio del razzo $T_s$ nel regime stazionario che si instaura dopo un lungo intervallo di tempo.

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1KSAn-eQFZTv8AVEUfPmRHxUGvk5jbl1l/view)

**Topic:** [[Rotational Dynamics]], [[Electromagnetic Induction]]
**Metodi:** [[Torque & Angular Momentum Analysis (metodo)|Torque & Angular Momentum Analysis]], [[Conservation Laws (metodo)|Conservation Laws]], [[Faraday's Law of Induction (metodo)|Faraday's Law of Induction]], [[Lorentz Force Analysis (metodo)|Lorentz Force Analysis]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Satellite (object)|Satellite]], [[Magnetic Dipole (object)|Magnetic Dipole]]
