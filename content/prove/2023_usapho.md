---
title: USAPhO 2023
tipo: prova
tags:
  - kg/prova
  - anno/2023
  - paese/USA
  - comp/USAPhO
  - cluster/Meccanica
description: >-
  USAPhO 2023: 2 quesiti. Argomenti principali: Thermodynamics, Electromagnetic
  Induction, Electrostatics.
---
<div class="atom-reader" data-prova="2023_usapho"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="USAPhO 2023 — Quesito 1" data-tags="kg/prova,paese/USA,comp/USAPhO,cluster/Meccanica,object/ball,object/inclined-plane,object/point-charge,object/gas,object/piston,topic/newtonian-mechanics,topic/electrostatics,topic/thermodynamics"></span>

<div class="qlang-switch" data-default="en"></div>



You may use this sheet for both parts of the exam.

$$\int \frac{dx}{\sqrt{1-x^2}} = \sin^{-1}(x) + C$$

$$\int \frac{dx}{1-x^2} = \tanh^{-1}(x) + C$$

$$\int \frac{dx}{(1-x^2)^{3/2}} = \frac{x}{\sqrt{1-x^2}} + C$$

$$\int \frac{dx}{\sqrt{1+x^2}} = \sinh^{-1}(x) + C$$

$$\int \frac{dx}{1+x^2} = \tan^{-1}(x) + C$$

$$\int \frac{dx}{(1+x^2)^{3/2}} = \frac{x}{\sqrt{1+x^2}} + C$$

$$\int \sqrt{\frac{1+x}{1-x}}\, dx = -\sqrt{1-x^2} - 2\sin^{-1}\left(\sqrt{\frac{1-x}{2}}\right) + C$$

$$\int \frac{\sqrt{1+x}}{(1-x)^{3/2}}\, dx = 2\sqrt{\frac{1+x}{1-x}} + 2\sin^{-1}\left(\sqrt{\frac{1-x}{2}}\right) + C$$

$$\int \frac{dx}{(1-x)^{3/2}(1+x)^{1/2}} = \sqrt{\frac{1+x}{1-x}} + C$$

$$\int \frac{dx}{(1-x)^{3/2}(1+x)^{3/2}} = \frac{x}{\sqrt{1-x^2}} + C$$

$$\int \frac{dx}{(1-x)^{5/2}(1+x)^{1/2}} = \frac{(2-x)\sqrt{1+x}}{3(1-x)^{3/2}} + C$$

$$\int \frac{dx}{(1-x)^{5/2}(1+x)^{3/2}} = \frac{1+2x-2x^2}{3(1-x)^{3/2}(1+x)^{1/2}} + C$$

### Part A

**Question A1 — Circus Act**

In this problem we consider a small ball bouncing back and forth between two points. In all parts
below, the acceleration of gravity is $g$, collisions are perfectly elastic, air resistance is negligible, and
the impact points are at the same height. The diagrams are not drawn to scale.

a. Consider a ball bouncing between two inclined planes, which each make an angle $\theta < 90^\circ$ to the
horizontal. The ball has speed $v_0$ at the impact points, which are separated by a distance $D$.

  i. The ball can bounce back and forth along the same path, as shown.

  For what values of $\theta$ is this motion possible? For these values, what is $v_0$?

  ii. The ball can also take one trajectory while traveling to the right, and a separate trajectory
  when traveling back. Let $\phi \neq 0$ be the angle between the paths at the impact points.

  For what values of $\theta$ and $\phi$ is this motion possible? For these values, what is $v_0$?

b. Now suppose the ball bounces within a hemispherical well of radius of curvature $R$. As in part
a.ii, it alternates between two distinct paths, with flight times $t_1$ and $t_2 \neq t_1$.

  Find all of the possible values of $R$, in terms of $t_1$ and $t_2$.

c. Finally, suppose the well has a sinusoidal shape, described by $y(x) = -L\sin(2x/L)$. The ball
takes two distinct paths with flight times $t_1$ and $t_2 \neq t_1$, and the horizontal distance between the
impact points is less than $\pi L$. Find all of the possible values of $L$, in terms of $t_1$ and $t_2$.

**Question A2 — Time is a Flat Circle**

A particle of mass $m$ and negative charge $-q$ is constrained to move in a horizontal plane. In the
situations described below, this particle can either oscillate back and forth in a straight line or move
in a circle. (These two modes of motion are interesting because they generate linearly and circularly
polarized radiation, respectively, but in this problem you may ignore any energy lost to radiation.)

a. A large positive charge $Q \gg q$ is fixed in place a distance $R$ directly below the origin of the plane.

  i. When the particle is a distance $r \ll R$ from the origin, find an approximate expression for its
  potential energy due to the charge $Q$ to second order in $r/R$, up to an arbitrary constant.
  You may use this result for the rest of the problem.

  ii. If the particle oscillates linearly with amplitude $a \ll R$, what is its angular frequency $\omega_\ell$?

  iii. If the particle performs circular motion with radius $r \ll R$, what is its angular frequency $\omega_c$?

b. Now an additional negative charge $-q$ is fixed in place at the origin of the plane.

  i. What is the equilibrium distance $r_0$ of the particle from the origin?

  ii. If the particle oscillates linearly with amplitude $a \ll r_0$, what is its angular frequency $\Omega_\ell$? Is
  it higher or lower than $\omega_\ell$?

  iii. Now suppose the particle performs circular motion with radius $r = r_0 + \delta r$, where $\delta r \ll r_0$.
  What is its angular frequency $\Omega_c$, in terms of $\omega_c$, $r$, and $\delta r$? Is it higher or lower than $\omega_c$?

**Question A3 — The Motive Power of Ice**

In the Carnot cycle, a gas is heated at constant temperature $T_H$ and cooled at constant temperature
$T_C$. Furthermore, no other heat transfer occurs, and all other steps of the cycle are reversible. The
laws of thermodynamics state that any such cycle must have efficiency $\eta = W/Q_\text{in} = 1 - (T_C/T_H)$.
Below we will explore two other heat engines, which recover this efficiency in certain limits.

a. Consider the following heat engine involving one mole of ideal monatomic gas. The gas begins at
temperature $T_0$, pressure $P_0$, and volume $V_0$, and undergoes four reversible steps.

  1. The gas is expanded at constant pressure until its temperature rises to $(1 + \beta)T_0$.
  2. The gas is expanded at constant temperature until its pressure falls to $P_0/\alpha$.
  3. The gas is contracted at constant pressure until its temperature falls back to $T_0$.
  4. The gas is contracted at constant temperature until its pressure rises back to $P_0$.

  i. Which steps require heat to be transferred to the gas? For each such step, give the total heat
  input in terms of $P_0$, $V_0$, $\alpha$, and $\beta$.

  ii. Under what conditions on $\alpha$ and $\beta$ would we expect the efficiency of this heat engine to approach
  that of a Carnot cycle working between the same maximum and minimum temperatures?

  iii. Find the efficiency of this heat engine for general $\alpha$ and $\beta$.

The second half of the problem is on the next page.

b. Now consider a heat engine built around the freezing and melting of water, which occurs at a
pressure-dependent temperature $T_c(P)$. Initially, a volume of $V$ of water is squeezed underneath
a piston, so that it experiences a total pressure $P_1$, and the water is on the edge of freezing, with
temperature $T_c(P_1)$. The engine then undergoes four reversible steps.

<!--fig:start-->
![[_attachments/2023_USAPhO/2023_USAPhO_p4_f1.png]]
*Palla rimbalzante tra piani inclinati*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2023_USAPhO/2023_USAPhO_p4_f2.png]]
*Due traiettorie palla piani inclinati*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2023_USAPhO/2023_USAPhO_p4_f3.png]]
*Palla in pozzo emisferico raggio R*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2023_USAPhO/2023_USAPhO_p6_f4.png]]
*Diagramma P-V ciclo termodinamico*
<!--fig:end-->

**Topic:** [[Newtonian Mechanics]], [[Electrostatics]], [[Thermodynamics]]
**Metodi:** [[Kinematic Equations (metodo)|Kinematic Equations]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]], [[Electric Potential Method (metodo)|Electric Potential Method]], [[Thermodynamic Cycle Analysis (metodo)|Thermodynamic Cycle Analysis]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]]
**Objects:** [[Ball (object)|Ball]], [[Inclined Plane (object)|Inclined Plane]], [[Point Charge (object)|Point Charge]], [[Gas (object)|Gas]], [[Piston (object)|Piston]]
**Fonte:** [Testo (PDF) — p.3](https://drive.google.com/file/d/17OfaUoJBcoQSEHOoGVNgNYaDPAqtmtnP/view)


<div class="qlang-split" data-lang="it"></div>

Puoi utilizzare questo foglio per entrambe le parti dell'esame.

$$\int \frac{dx}{\sqrt{1-x^2}} = \sin^{-1}(x) + C$$

$$\int \frac{dx}{1-x^2} = \tanh^{-1}(x) + C$$

$$\int \frac{dx}{(1-x^2)^{3/2}} = \frac{x}{\sqrt{1-x^2}} + C$$

$$\int \frac{dx}{\sqrt{1+x^2}} = \sinh^{-1}(x) + C$$

$$\int \frac{dx}{1+x^2} = \tan^{-1}(x) + C$$

$$\int \frac{dx}{(1+x^2)^{3/2}} = \frac{x}{\sqrt{1+x^2}} + C$$

$$\int \sqrt{\frac{1+x}{1-x}}\, dx = -\sqrt{1-x^2} - 2\sin^{-1}\left(\sqrt{\frac{1-x}{2}}\right) + C$$

$$\int \frac{\sqrt{1+x}}{(1-x)^{3/2}}\, dx = 2\sqrt{\frac{1+x}{1-x}} + 2\sin^{-1}\left(\sqrt{\frac{1-x}{2}}\right) + C$$

$$\int \frac{dx}{(1-x)^{3/2}(1+x)^{1/2}} = \sqrt{\frac{1+x}{1-x}} + C$$

$$\int \frac{dx}{(1-x)^{3/2}(1+x)^{3/2}} = \frac{x}{\sqrt{1-x^2}} + C$$

$$\int \frac{dx}{(1-x)^{5/2}(1+x)^{1/2}} = \frac{(2-x)\sqrt{1+x}}{3(1-x)^{3/2}} + C$$

$$\int \frac{dx}{(1-x)^{5/2}(1+x)^{3/2}} = \frac{1+2x-2x^2}{3(1-x)^{3/2}(1+x)^{1/2}} + C$$

### Parte A

**Domanda A1 — Numero da circo**

In questo problema consideriamo una piccola palla che rimbalza avanti e indietro tra due punti. In tutte le parti seguenti, l'accelerazione di gravità è $g$, gli urti sono perfettamente elastici, la resistenza dell'aria è trascurabile e i punti di impatto si trovano alla stessa altezza. I diagrammi non sono disegnati in scala.

a. Si consideri una palla che rimbalza tra due piani inclinati, ciascuno dei quali forma un angolo $\theta < 90^\circ$ con il
Orizzontale. La palla ha una velocità di $v_0$ nei punti d'impatto, che sono separati da una distanza di $D$.

i. La palla può rimbalzare avanti e indietro lungo lo stesso percorso, come mostrato.

Per quali valori di $\theta$ questo moto è possibile? Per questi valori, qual è $v_0$?

ii. La palla può seguire anche una traiettoria mentre si muove verso destra, e una traiettoria distinta quando torna indietro. Sia $\phi \neq 0$ l'angolo tra i percorsi nei punti di impatto.

Per quali valori di $\theta$ e $\phi$ questo moto è possibile? Per questi valori, qual è $v_0$?

b. Ora supponiamo che la palla rimbalzi all'interno di una cavità emisferica con raggio di curvatura $R$. Come nella parte
a.ii, alterna tra due percorsi distinti, con tempi di volo $t_1$ e $t_2 \neq t_1$.

Trova tutti i valori possibili di $R$ in funzione di $t_1$ e $t_2$.

c. Infine, supponiamo che il pozzo abbia una forma sinusoidale, descritta da $y(x) = -L\sin(2x/L)$. La palla
Segue due percorsi distinti con tempi di volo $t_1$ e $t_2 \neq t_1$, e la distanza orizzontale tra i punti d'impatto è inferiore a $\pi L$. Determina tutti i valori possibili di $L$ in funzione di $t_1$ e $t_2$.

**Domanda A2 — Il tempo è un cerchio piatto**

Una particella di massa $m$ e carica negativa $-q$ è vincolata a muoversi in un piano orizzontale. Nelle situazioni descritte di seguito, questa particella può oscillare avanti e indietro lungo una linea retta oppure muoversi in cerchio. (Questi due modi di moto sono interessanti perché generano rispettivamente radiazione polarizzata linearmente e circolarmente, ma in questo problema si può trascurare qualsiasi energia persa sotto forma di radiazione.)

a. Una grande carica positiva $Q \gg q$ è fissata in posizione a una distanza $R$ direttamente al di sotto dell'origine del piano.

i. Quando la particella si trova a una distanza $r \ll R$ dall'origine, determina un'espressione approssimata per la sua energia potenziale dovuta alla carica $Q$, fino al secondo ordine in $r/R$, a meno di una costante arbitraria. Puoi utilizzare questo risultato per il resto del problema.

ii. Se la particella oscilla linearmente con ampiezza $a \ll R$, qual è la sua frequenza angolare $\omega_\ell$?

iii. Se la particella compie un moto circolare con raggio $r \ll R$, qual è la sua frequenza angolare $\omega_c$?

b. Ora una carica negativa aggiuntiva $-q$ è fissata in posizione all'origine del piano.

i. Qual è la distanza di equilibrio $r_0$ della particella dall'origine?

ii. Se la particella oscilla linearmente con ampiezza $a \ll r_0$, qual è la sua frequenza angolare $\Omega_\ell$? È maggiore o minore di $\omega_\ell$?

iii. Ora supponiamo che la particella compia un moto circolare con raggio $r = r_0 + \delta r$, dove $\delta r \ll r_0$. Qual è la sua frequenza angolare $\Omega_c$, in termini di $\omega_c$, $r$ e $\delta r$? È maggiore o minore di $\omega_c$?

**Domanda A3 — La forza motrice del ghiaccio**

Nel ciclo di Carnot, un gas viene riscaldato a temperatura costante $T_H$ e raffreddato a temperatura costante $T_C$. Inoltre, non si verifica alcun altro trasferimento di calore e tutte le altre fasi del ciclo sono reversibili. Le leggi della termodinamica stabiliscono che qualsiasi ciclo di questo tipo debba avere un'efficienza $\eta = W/Q_\text{in} = 1 - (T_C/T_H)$. Di seguito esploreremo altri due motori termici, i quali raggiungono questa efficienza entro determinati limiti.

a. Si consideri il seguente motore termico che coinvolge un mole di gas ideale monatomico. Il gas inizia a
temperatura $T_0$, pressione $P_0$ e volume $V_0$, e subisce quattro fasi reversibili.

1. Il gas viene espanso a pressione costante finché la sua temperatura non sale a $(1 + \beta)T_0$.
2. Il gas viene espanso a temperatura costante finché la sua pressione non scende a $P_0/\alpha$.
3. Il gas viene compresso a pressione costante finché la sua temperatura non torna a $T_0$.
4. Il gas viene compresso a temperatura costante finché la sua pressione non risale a $P_0$.

i. Quali fasi richiedono che il calore venga trasferito al gas? Per ciascuna di tali fasi, indicare l'apporto termico totale in termini di $P_0$, $V_0$, $\alpha$ e $\beta$.

ii. In quali condizioni su $\alpha$ e $\beta$ ci si aspetterebbe che l'efficienza di questo motore termico si avvicinasse a quella di un ciclo di Carnot che opera tra le stesse temperature massima e minima?

iii. Determina l'efficienza di questo motore termico per $\alpha$ e $\beta$ generali.

La seconda metà del problema si trova nella pagina successiva.

b. Ora si consideri una macchina termica basata sul congelamento e sullo scioglimento dell'acqua, che avvengono a una
Temperatura dipendente dalla pressione $T_c(P)$. Inizialmente, un volume di $V$ di acqua viene compresso sotto un pistone, cosicché l'acqua subisca una pressione totale di $P_1$ e si trovi sull'orlo del congelamento, con temperatura $T_c(P_1)$. Il motore subisce poi quattro fasi reversibili.

<!--fig:start-->
![[_attachments/2023_USAPhO/2023_USAPhO_p4_f1.png]]
*Palla che rimbalza tra piani inclinati*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2023_USAPhO/2023_USAPhO_p4_f2.png]]
*Due traiettorie della palla sui piani inclinati*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2023_USAPhO/2023_USAPhO_p4_f3.png]]
*Sfera in una cavità emisferica di raggio R*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2023_USAPhO/2023_USAPhO_p6_f4.png]]
*Diagramma P-V del ciclo termodinamico*
<!--fig:end-->

**Topic:** [[Newtonian Mechanics]], [[Electrostatics]], [[Thermodynamics]]
**Metodi:** [[Kinematic Equations (metodo)|Kinematic Equations]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]], [[Electric Potential Method (metodo)|Electric Potential Method]], [[Thermodynamic Cycle Analysis (metodo)|Thermodynamic Cycle Analysis]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]]
**Objects:** [[Ball (object)|Ball]], [[Inclined Plane (object)|Inclined Plane]], [[Point Charge (object)|Point Charge]], [[Gas (object)|Gas]], [[Piston (object)|Piston]]
**Fonte:** [Testo (PDF) — p.3](https://drive.google.com/file/d/17OfaUoJBcoQSEHOoGVNgNYaDPAqtmtnP/view)



<span class="atom-split" id="q02" data-atom="q02" data-title="USAPhO 2023 — Quesito 2" data-tags="kg/prova,paese/USA,comp/USAPhO,cluster/Meccanica,object/piston,object/solenoid,object/rod,object/wire,object/satellite,object/photon,topic/thermodynamics,topic/electromagnetic-induction,topic/special-relativity"></span>

<div class="qlang-switch" data-default="en"></div>



1. A mass is slowly placed on the piston, raising the total pressure to $P_2$.
  2. The water is cooled to temperature $T_c(P_2)$ and frozen.
  3. The mass is slowly removed from the piston, lowering the pressure back to $P_1$.
  4. The ice is heated back to temperature $T_c(P_1)$ and melted.

Assume that water and ice are incompressible, with fixed densities $\rho_w$ and $\rho_i$.

  i. What is the net work done by this engine, in terms of $P_1$, $P_2$, $V$, and the densities?

  ii. Assume the latent heat per unit mass $L$ to melt ice is large, so that freezing and melting
  account for essentially all of the heat transfer in the cycle. What is the efficiency of the engine,
  in terms of $P_1$, $P_2$, $L$, and the densities?

  iii. Since we assumed all heat transfer occurs during melting or freezing, this cycle has the same
  efficiency as a Carnot cycle. In the limit where $P_1$ and $P_2$ are very close, use this fact to infer
  an expression for $dT_c/dP$ in terms of $T_c$, $L$, and the densities.

### Part B

**Question B1 — Electric Roulette**

Consider a cylindrical solenoid with radius $r$, length $\ell \gg r$, and $n$ turns per unit length. It is made
of one continuous wire, with the top connecting back to the bottom as shown at left.

In the middle of the solenoid, part of the wire is replaced with the assembly shown at right. A
uniform conducting rod of mass $m$ and radius $r$ is connected to the bottom half of the solenoid,
and is free to rotate about the solenoid's axis of symmetry. The end of the rod slides on a fixed
conducting ring, which is attached to the top half of the solenoid. This assembly and the solenoid
form one continuous conductor, carrying total current $I$.

a. What is the inductance of this system? Assume $nr \gg 1$, so that the magnetic field produced by
the current in the rod and ring is negligible.

b. When the rod is within a uniform vertical magnetic field $B$, find the torque it experiences in
terms of $I$, $B$, and $r$.

c. If the rod rotates with angular velocity $\omega$, the electrons inside have a tangential velocity. Find
the electromotive force across the rod in terms of $\omega$, $B$, and $r$.

Now we will consider the dynamics of this system in some simple situations. For all the parts below,
neglect energy losses due to friction, resistance, and radiation.

d. First, suppose the system initially carries no current, and the entire system is inside a uniform
external magnetic field $B_0$ parallel to the axis of the solenoid. If the rod is given a small initial
angular velocity, its angular velocity will oscillate in time. Find the period of these oscillations.

e. Next, suppose there is no external magnetic field, $B_0 = 0$, and at time $t = 0$, the system carries
current $I_0$ and the rod has zero angular velocity.

  i. The rod's angular velocity $\omega(t)$ approaches a value $\omega_0$ after a long time. What is $\omega_0$?

  ii. Find $\omega(t)/\omega_0$ in terms of $\omega_0$, $t$, $n$, and $\ell$. You may use the integrals on the reference sheet.

**Question B2 — Fast and Furious**

A space program wants to accelerate a spaceship of final mass $m = 100\ \text{kg}$ to relativistic speeds to
observe distant stars. They have two proposals to evaluate.

a. Their first proposal is to use traditional rocket propulsion. A rocket of initial mass $m_0$ and final
mass $m$ that expels propellant with exhaust speed $u$ relative to the rocket will reach a speed

$$v = u \ln\left(\frac{m_0}{m}\right).$$

Suppose the desired final speed is $v_f = 3c/5$. In the subparts below, neglect relativistic effects
and give your answers in the form $10^n$, where $n$ has at least two significant figures.

  i. If the rocket has exhaust speed $u = 3.5\ \text{km/s}$, what must its starting mass be in kilograms?

  ii. If the propellant is exhausted at rate $7.0\ \text{kg/s}$, how long does the acceleration take, in centuries?

  iii. If the energy density of the fuel is $2.0\times10^7\ \text{J/kg}$, how much total energy is required, in Joules?

For the rest of this problem, you should account for special relativity.

b. Another option is to use a spaceship with constant mass $m$, propelled by light produced by lasers
on Earth, with total power $P = 6\times10^{12}\ \text{W}$. The light evenly impacts a sail on the spaceship,
and reflects off the sail directly back towards the Earth. Neglect the orbital motion of the Earth,
and give all your answers in the frame of the Earth.

  i. What is the force on the spaceship when the spaceship has speed $v$?

  ii. How long will it take to accelerate the spaceship to speed $v_f = 3c/5$, in seconds? You may
  use the integrals on the reference sheet.

  iii. At the moment the spaceship reaches this speed, how much total energy has been used to
  power the lasers, in Joules?

The following results from relativity may be helpful:

- The Lorentz factor is defined as $\gamma = 1/\sqrt{1 - v^2/c^2}$.
- An object of mass $m$ and velocity $v$ has momentum $p = \gamma m v$ and energy $E = \gamma m c^2$. The
force is defined by $F = dp/dt$.
- The momentum and energy of light are related by $E = pc$.
- In a frame $S'$ with velocity $v\hat{x}$ relative to a frame $S$, the energy and momentum are
$$E' = \gamma(E - v p_x), \qquad p'_x = \gamma(p_x - vE/c^2).$$

**Question B3 — Starry Messengers**

In 1987, light from supernova SN1987A was detected by telescopes on Earth. The supernova
occurred in the Large Magellanic Cloud, a distance $d = 1.5\times10^{21}\ \text{m}$ away, making it the closest in
centuries. Observations of this event tell us a remarkable amount about elementary particles.

a. Both light and neutrinos were produced in the core of the supernova. Neutrinos are elementary
particles which interact extremely weakly with ordinary matter. Detectors on Earth saw a few
dozen of these neutrinos, in a burst which occurred about $T = 3$ hours before the light arrived.

  i. One explanation of these observations is that the neutrinos' speed $v$ was faster than the speed
  of light $c$, violating special relativity. If this is the case, find $v - c$ in m/s.

  ii. Another explanation is that the light was slowed down by the gas in the solar system, while
  the neutrinos always moved at speed $c$. Suppose the solar system has a uniform index of
  refraction $n$ within a radius $D = 10^{13}\ \text{m}$. What would $n$ have to be to explain the time delay?

Neither of these explanations seem plausible; the modern accepted explanation is that the
light was trapped for some time inside the supernova, while the neutrinos were able to leave
immediately. Therefore, for the rest of this problem you should assume special relativity holds.
The results listed on the previous page may be helpful.

The neutrinos did not all arrive at once. The first arrived with an energy of about $E_1 = 40\ \text{MeV}$,
and the last arrived about $t = 10\ \text{s}$ later with an energy of about $E_2 = 20\ \text{MeV}$.

b. One explanation of these observations is that neutrinos have a small mass $m$, so that when they
have energy $E \gg mc^2$, their speed $v$ is slightly slower than the speed of light.

  i. Find an approximate expression for $c - v$, to leading nontrivial order in $mc^2/E$.

  ii. Using the information above, numerically estimate the neutrino mass $m$, in units of $\text{eV}/c^2$.

c. Another explanation is that the neutrinos did not travel in straight lines, but rather were deflected
by the intergalactic magnetic field. Suppose this field is uniform, $B = 10^{-13}\ \text{T}$, and directed
perpendicular to the line joining Earth and the supernova, and that neutrinos have charge $q = \epsilon e$.

  i. If a neutrino has momentum $p$, then in the presence of the magnetic field, it travels in a
  circle of radius $r = p/(qB) \gg d$, and its path to the Earth has a total length $\ell$. Find an
  approximate expression for $\ell - d$, to leading nontrivial order in $d/r$.

  ii. Using the information above, and assuming the neutrinos are ultrarelativistic, numerically
  estimate the charge $q$ (in units of $e$) required to explain the spread in arrival times.

<!--fig:start-->
![[_attachments/2023_USAPhO/2023_USAPhO_p7_f5.png]]
*Quattro stadi motore termico pistone*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2023_USAPhO/2023_USAPhO_p9_f6.png]]
*Solenoide con asta rotante e anello conduttore*
<!--fig:end-->

**Topic:** [[Thermodynamics]], [[Electromagnetic Induction]], [[Special Relativity]]
**Metodi:** [[Thermodynamic Cycle Analysis (metodo)|Thermodynamic Cycle Analysis]], [[Faraday's Law of Induction (metodo)|Faraday's Law of Induction]], [[Relativistic Energy-Momentum (metodo)|Relativistic Energy-Momentum]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Piston (object)|Piston]], [[Solenoid (object)|Solenoid]], [[Rod (object)|Rod]], [[Wire (object)|Wire]], [[Satellite (object)|Satellite]], [[Photon (object)|Photon]]
**Fonte:** [Testo (PDF) — p.7](https://drive.google.com/file/d/17OfaUoJBcoQSEHOoGVNgNYaDPAqtmtnP/view)


<div class="qlang-split" data-lang="it"></div>

1. Una massa viene posata lentamente sul pistone, facendo aumentare la pressione totale fino a $P_2$.
2. L'acqua viene raffreddata fino alla temperatura $T_c(P_2)$ e congelata.
3. La massa viene rimossa lentamente dal pistone, facendo tornare la pressione a $P_1$.
4. Il ghiaccio viene riscaldato fino a raggiungere nuovamente la temperatura $T_c(P_1)$ e si scioglie.

Si assuma che l'acqua e il ghiaccio siano incomprimibili, con densità fisse $\rho_w$ e $\rho_i$.

i. Qual è il lavoro netto compiuto da questo motore, in termini di $P_1$, $P_2$, $V$ e delle densità?

ii. Si supponga che il calore latente per unità di massa $L$ necessario per fondere il ghiaccio sia elevato, cosicché la solidificazione e la fusione rappresentino sostanzialmente tutto il trasferimento di calore nel ciclo. Qual è l'efficienza del motore, in termini di $P_1$, $P_2$, $L$ e delle densità?

iii. Poiché abbiamo assunto che tutto il trasferimento di calore avvenga durante la fusione o la solidificazione, questo ciclo ha la stessa efficienza di un ciclo di Carnot. Nel limite in cui $P_1$ e $P_2$ sono molto vicini, utilizza questo fatto per dedurre un'espressione per $dT_c/dP$ in funzione di $T_c$, $L$ e delle densità.

### Parte B

**Domanda B1 — Roulette elettrica**

Si consideri un solenoide cilindrico con raggio $r$, lunghezza $\ell \gg r$ e $n$ spire per unità di lunghezza. È costituito da un unico filo continuo, con la parte superiore che si collega di nuovo a quella inferiore come mostrato a sinistra.

Al centro della solenoide, una parte del filo viene sostituita con il complesso mostrato a destra. Un'asta conduttrice uniforme di massa $m$ e raggio $r$ è collegata alla metà inferiore della solenoide ed è libera di ruotare attorno all'asse di simmetria della solenoide. L'estremità dell'asta scorre su un anello conduttore fisso, il quale è fissato alla metà superiore della solenoide. Questo complesso e la solenoide formano un unico conduttore continuo, che trasporta una corrente totale $I$.

a. Qual è l'induttanza di questo sistema? Si assuma $nr \gg 1$, in modo che il campo magnetico prodotto da
La corrente nella barra e nell'anello è trascurabile.

b. Quando la sbarra si trova all'interno di un campo magnetico verticale uniforme $B$, determina la coppia a cui è sottoposta in
termini di $I$, $B$ e $r$.

c. Se la barra ruota con velocità angolare $\omega$, gli elettroni al suo interno hanno una velocità tangenziale. Trova
La forza elettromotrice ai capi della sbarra in funzione di $\omega$, $B$ e $r$.

Ora considereremo la dinamica di questo sistema in alcune situazioni semplici. Per tutte le parti seguenti, si trascurino le perdite di energia dovute all'attrito, alla resistenza e alla radiazione.

d. Innanzitutto, supponiamo che inizialmente il sistema non conduca corrente e che l'intero sistema si trovi all'interno di un uniforme
Campo magnetico esterno $B_0$ parallelo all'asse della solenoide. Se all'asta viene impressa una piccola velocità angolare iniziale, la sua velocità angolare oscillerà nel tempo. Determina il periodo di queste oscillazioni.

e. Successivamente, si supponga che non vi sia alcun campo magnetico esterno, $B_0 = 0$, e che al tempo $t = 0$ il sistema porti
corrente $I_0$ e l'asta ha velocità angolare nulla.

i. La velocità angolare dell'asta $\omega(t)$ si avvicina a un valore $\omega_0$ dopo molto tempo. Qual è $\omega_0$?

ii. Determina $\omega(t)/\omega_0$ in funzione di $\omega_0$, $t$, $n$ e $\ell$. Puoi utilizzare gli integrali presenti nel foglio di riferimento.

**Domanda B2 — Fast and Furious**

Un programma spaziale vuole accelerare un'astronave con massa finale $m = 100\ \text{kg}$ fino a velocità relativistiche per osservare stelle lontane. Ci sono due proposte da valutare.

a. La loro prima proposta è di utilizzare la propulsione a razzo tradizionale. Un razzo di massa iniziale $m_0$ e massa finale
La massa $m$ che espelle il propellente con una velocità di scarico $u$ rispetto al razzo raggiungerà una velocità

$$v = u \ln\left(\frac{m_0}{m}\right).$$

Supponiamo che la velocità finale desiderata sia $v_f = 3c/5$. Nelle sottoparti seguenti, trascurare gli effetti relativistici e fornire le risposte nella forma $10^n$, dove $n$ ha almeno due cifre significative.

i. Se il razzo ha una velocità di scarico $u = 3.5\ \text{km/s}$, quale deve essere la sua massa iniziale in chilogrammi?

ii. Se il propellente si esaurisce al tasso di $7.0\ \text{kg/s}$, quanto tempo dura l'accelerazione, in secoli?

iii. Se la densità energetica del combustibile è $2.0\times10^7\ \text{J/kg}$, quanta energia totale è necessaria, in joule?

Per il resto di questo problema, dovrai tenere conto della relatività speciale.

b. Un'altra opzione è utilizzare un'astronave a massa costante $m$, spinta dalla luce prodotta dai laser
sulla Terra, con potenza totale $P = 6\times10^{12}\ \text{W}$. La luce colpisce uniformemente una vela sulla nave spaziale e si riflette dalla vela direttamente verso la Terra. Si trascuri il moto orbitale della Terra e si forniscano tutte le risposte nel sistema di riferimento terrestre.

i. Qual è la forza che agisce sulla nave spaziale quando la nave spaziale ha una velocità di $v$?

ii. Quanto tempo ci vorrà, in secondi, per accelerare la nave spaziale fino alla velocità $v_f = 3c/5$? Puoi utilizzare gli integrali presenti nel foglio di riferimento.

iii. Nel momento in cui l'astronave raggiunge questa velocità, quanta energia totale è stata impiegata per alimentare i laser, in joule?

I seguenti risultati della relatività potrebbero essere utili:

- Il fattore di Lorentz è definito come $\gamma = 1/\sqrt{1 - v^2/c^2}$.
- Un oggetto di massa $m$ e velocità $v$ ha quantità di moto $p = \gamma m v$ ed energia $E = \gamma m c^2$. Il
La forza è definita da $F = dp/dt$. - La quantità di moto e l'energia della luce sono legate da $E = pc$. - In un sistema di riferimento $S'$ con velocità $v\hat{x}$ rispetto a un sistema di riferimento $S$, l'energia e la quantità di moto sono $$E' = \gamma(E - v p_x), \qquad p'_x = \gamma(p_x - vE/c^2).$$

**Domanda B3 — Messaggeri Stellati**

Nel 1987, la luce della supernova SN1987A fu rilevata da telescopi sulla Terra. La supernova si verificò nella Grande Nube di Magellano, a una distanza di $d = 1.5\times10^{21}\ \text{m}$, il che la rende la più vicina da secoli. Le osservazioni di questo evento ci rivelano una quantità notevole di informazioni sulle particelle elementari.

a. Sia la luce sia i neutrini furono prodotti nel nucleo della supernova. I neutrini sono elementari.
Particelle che interagiscono in modo estremamente debole con la materia ordinaria. I rivelatori sulla Terra hanno osservato poche decine di questi neutrini, in un burst avvenuto circa $T = 3$ ore prima dell'arrivo della luce.

i. Una spiegazione di queste osservazioni è che la velocità dei neutrini $v$ era superiore alla velocità della luce $c$, violando la relatività ristretta. Se così fosse, determina $v - c$ in m/s.

ii. Un'altra spiegazione è che la luce fu rallentata dal gas presente nel sistema solare, mentre i neutrini si muovevano sempre alla velocità $c$. Supponiamo che il sistema solare abbia un indice di rifrazione uniforme $n$ entro un raggio $D = 10^{13}\ \text{m}$. Quanto dovrebbe essere $n$ per spiegare il ritardo temporale?

Nessuna di queste spiegazioni sembra plausibile; la spiegazione moderna accettata è che la luce sia rimasta intrappolata per un certo tempo all'interno della supernova, mentre i neutrini sono riusciti a uscire immediatamente. Pertanto, per il resto di questo problema, dovresti supporre che la relatività speciale valga. I risultati elencati nella pagina precedente potrebbero essere utili.

I neutrini non sono arrivati tutti insieme. Il primo è arrivato con un'energia di circa $E_1 = 40\ \text{MeV}$, e l'ultimo è arrivato circa $t = 10\ \text{s}$ più tardi con un'energia di circa $E_2 = 20\ \text{MeV}$.

b. Una spiegazione di queste osservazioni è che i neutrini hanno una piccola massa $m$, cosicché quando essi
Hanno energia $E \gg mc^2$; la loro velocità $v$ è leggermente inferiore a quella della luce.

i. Trova un'espressione approssimata per $c - v$, all'ordine non banale principale in $mc^2/E$.

ii. Utilizzando le informazioni sopra riportate, stimare numericamente la massa del neutrino $m$, in unità di $\text{eV}/c^2$.

c. Un'altra spiegazione è che i neutrini non hanno viaggiato in linea retta, ma sono stati deviati.
dal campo magnetico intergalattico. Si supponga che questo campo sia uniforme, $B = 10^{-13}\ \text{T}$, e diretto perpendicolarmente alla linea che unisce la Terra e la supernova, e che i neutrini abbiano carica $q = \epsilon e$.

i. Se un neutrino ha una quantità di moto $p$, allora, in presenza del campo magnetico, si muove lungo una circonferenza di raggio $r = p/(qB) \gg d$, e il suo percorso verso la Terra ha una lunghezza totale $\ell$. Trova un'espressione approssimata per $\ell - d$, fino all'ordine non banale principale in $d/r$.

ii. Utilizzando le informazioni sopra riportate e supponendo che i neutrini siano ultrarelativistici, stimare numericamente la carica $q$ (in unità di $e$) necessaria per spiegare la dispersione nei tempi di arrivo.

<!--fig:start-->
![[_attachments/2023_USAPhO/2023_USAPhO_p7_f5.png]]
*Quattro fasi di un motore termico a pistoni*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2023_USAPhO/2023_USAPhO_p9_f6.png]]
*Solenoide con asta rotante e anello conduttore*
<!--fig:end-->

**Topic:** [[Thermodynamics]], [[Electromagnetic Induction]], [[Special Relativity]]
**Metodi:** [[Thermodynamic Cycle Analysis (metodo)|Thermodynamic Cycle Analysis]], [[Faraday's Law of Induction (metodo)|Faraday's Law of Induction]], [[Relativistic Energy-Momentum (metodo)|Relativistic Energy-Momentum]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Piston (object)|Piston]], [[Solenoid (object)|Solenoid]], [[Rod (object)|Rod]], [[Wire (object)|Wire]], [[Satellite (object)|Satellite]], [[Photon (object)|Photon]]
**Fonte:** [Testo (PDF) — p.7](https://drive.google.com/file/d/17OfaUoJBcoQSEHOoGVNgNYaDPAqtmtnP/view)
