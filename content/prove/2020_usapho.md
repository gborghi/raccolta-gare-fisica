---
title: USAPhO 2020
tipo: prova
tags:
  - kg/prova
  - anno/2020
  - paese/USA
  - comp/USAPhO
  - cluster/Meccanica
---
<div class="atom-reader" data-prova="2020_usapho"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="USAPhO 2020 — Quesito 1" data-tags="kg/prova,paese/USA,comp/USAPhO,cluster/Meccanica,object/wire,object/cylinder,topic/electromagnetism,topic/electromagnetic-induction,topic/electrostatics"></span>

<div class="qlang-switch" data-default="en"></div>



**Question A1 — Braking up**

An infinitely long wire with linear charge density $-\lambda$ lies along the $z$-axis. An infinitely long insulating cylindrical shell of radius $a$ is concentric with the wire and can rotate freely about the $z$-axis. The shell has moment of inertia per unit length $I$. Charge is uniformly distributed on the shell, with surface charge density $\dfrac{\lambda}{2\pi a}$.

The system is immersed in an external magnetic field $B_0\hat{z}$, and is initially at rest. Starting at $t = 0$, the external magnetic field is slowly reduced to zero over a time $T \gg a/c$, where $c$ is the speed of light.

a. Find an expression of the final angular velocity $\omega$ of the cylinder in terms of the symbols given and other constants.

b. You may be surprised that the expression you find above is not zero! However, the electric and magnetic fields can have angular momentum. Analogous to the "regular" angular momentum definition, the EM field angular momentum per unit volume at a displacement $r$ from the axis of rotation is:
$$\mathbf{L}(r) = r \times \mathbf{P}(r).$$
$\mathbf{P}(r)$ is a vector analogous to momentum, given by
$$\mathbf{P}(r) = \alpha \cdot \bigl(\mathbf{E}(r) \times \mathbf{B}(r)\bigr),$$
where $\alpha$ is some proportionality constant. Find an expression for $\alpha$ in terms of given variables and fundamental constants.

<!--fig:start-->
![[_attachments/2020_USAPhO/2020_USAPhO_p2_f1.png]]
*Cylindrical shell and wire geometry*
<!--fig:end-->

**Topic:** [[Electromagnetism]], [[Electromagnetic Induction]], [[Electrostatics]]
**Metodi:** [[Faraday's Law of Induction (metodo)|Faraday's Law of Induction]], [[Gauss's Law (metodo)|Gauss's Law]], [[Conservation Laws (metodo)|Conservation Laws]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Wire (object)|Wire]], [[Cylinder (object)|Cylinder]]
**Fonte:** [Testo (PDF) — p.2](https://drive.google.com/file/d/1Fl0tJ8-6VXFEZ2X5x64dUa_J-bqCNupi/view)
**Risposta:** **a) ω(T) = (λa²B₀/(2I)) / (1 + µ₀λ²a/(8πI)) · b) α = ε₀**


<div class="qlang-split" data-lang="it"></div>

**Domanda A1 — Frenata**

Un filo infinitamente lungo con densità lineare di carica $-\lambda$ giace lungo l'asse $z$. Un guscio cilindrico isolante infinitamente lungo, di raggio $a$, è concentrico rispetto al filo e può ruotare liberamente attorno all'asse $z$. Il guscio ha momento d'inerzia per unità di lunghezza pari a $I$. La carica è distribuita uniformemente sul guscio, con densità superficiale di carica $\dfrac{\lambda}{2\pi a}$.

Il sistema è immerso in un campo magnetico esterno $B_0\hat{z}$ e inizialmente è fermo. A partire da $t = 0$, il campo magnetico esterno viene ridotto lentamente a zero nell'arco di un tempo $T \gg a/c$, dove $c$ è la velocità della luce.

a. Trova un'espressione per la velocità angolare finale $\omega$ del cilindro in funzione dei simboli forniti e di altre costanti.

b. Potresti sorprenderti del fatto che l'espressione che trovi sopra non è nulla! Tuttavia, i campi elettrico e magnetico possono possedere momento angolare. In analogia con la definizione di momento angolare "ordinario", il momento angolare del campo elettromagnetico per unità di volume a una distanza $r$ dall'asse di rotazione è:
$$\mathbf{L}(r) = r \times \mathbf{P}(r).$$ $\mathbf{P}(r)$ è un vettore analogo alla quantità di moto, dato da $$\mathbf{P}(r) = \alpha \cdot \bigl(\mathbf{E}(r) \times \mathbf{B}(r)\bigr),$$, dove $\alpha$ è una certa costante di proporzionalità. Trova un'espressione per $\alpha$ in termini delle variabili date e delle costanti fondamentali.

<!--fig:start-->
![[_attachments/2020_USAPhO/2020_USAPhO_p2_f1.png]]
*Geometria della calotta cilindrica e del filo*
<!--fig:end-->

**Topic:** [[Electromagnetism]], [[Electromagnetic Induction]], [[Electrostatics]]
**Metodi:** [[Faraday's Law of Induction (metodo)|Faraday's Law of Induction]], [[Gauss's Law (metodo)|Gauss's Law]], [[Conservation Laws (metodo)|Conservation Laws]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Wire (object)|Wire]], [[Cylinder (object)|Cylinder]]
**Fonte:** [Testo (PDF) — p.2](https://drive.google.com/file/d/1Fl0tJ8-6VXFEZ2X5x64dUa_J-bqCNupi/view)
**Risposta:** **a) ω(T) = (λa²B₀/(2I)) / (1 + µ₀λ²a/(8πI)) · b) α = ε₀**



<span class="atom-split" id="q02" data-atom="q02" data-title="USAPhO 2020 — Quesito 2" data-tags="kg/prova,paese/USA,comp/USAPhO,cluster/Meccanica,object/pendulum,topic/oscillations-e-waves,topic/rotational-dynamics,topic/newtonian-mechanics"></span>

<div class="qlang-switch" data-default="en"></div>



**Question A2 — Swoosh!**

In 1851, Léon Foucault built a pendulum 67 metres tall with a 28-kg weight. He connected it to the top of the Panthéon in Paris with a bearing that enabled it to freely change its plane of oscillation. Because of the Earth's rotation, the plane of oscillation slowly moved over time: if we imagine a large horizontal clock under the pendulum, if initially the oscillations went from "12" to "6", later on they would move to the "3-9" plane, for example, as shown in the figure below. Perhaps surprisingly, the time it took the oscillations to go back to their original plane is longer than 12 hours. In this problem we will investigate why this is the case, and what the shape the pendulum traces out.

First, consider the case of a Foucault pendulum installed precisely at the North Pole, with length $l$. We denote $\sqrt{g/l} = \omega$. The angular velocity of the Earth is $\Omega$.

John is an observer looking at the pendulum from a fixed point in space. At $t = 0$, he sees the pendulum at position $(A, 0)$ and with velocity $(0, V)$ in the $x$-$y$ (horizontal) plane.

a. For John, what are the approximate equations describing the motion of the pendulum in the $x$-$y$ plane? You may assume that the amplitude of the oscillations is small. We define the coordinates of the pendulum at rest as $(0, 0)$.

b. What will the coordinates $x$, $y$ in John's frame be at a later time $t$?

c. Ella, an observer resides at the North Pole, is also looking at the pendulum. What are the coordinates, $\tilde{x}(t)$ and $\tilde{y}(t)$, as observed by Ella? Assume that at time $t = 0$, the coordinate systems of John's and Ella's overlap.

d. What is the speed of the pendulum bob observed by Ella at $t = 0$?

e. Find the initial conditions for $A$, $V$, such that as measured in Ella's frame:
   i. the pendulum passes precisely through its resting position.
   ii. it has a "spike" at the points of maximal amplitude (see figure below) instead of a "rounded" trajectory.

In a rotating frame, a fictitious force known as the Coriolis force acts on the particles. For Foucault's pendulum, the Coriolis force acts primarily in the horizontal plane, in a direction perpendicular to the velocity of the mass in the Earth's frame with magnitude:
$$F = 2m\Omega v \cdot \sin\theta, \quad (A2-1)$$
where $m$ and $v$ are the pendulum's mass and its velocity, and $\theta$ the latitude ($90°$ for the North Pole). Note that when the velocity changes sign, so does the Coriolis force.

f. How long would it take for the plane of oscillation of Foucault's pendulum to return to its initial value in Paris, which has a latitude of about $49°$.

<!--fig:start-->
![[_attachments/2020_USAPhO/2020_USAPhO_p3_f2.png]]
*Foucault pendulum schematic and projected motion*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2020_USAPhO/2020_USAPhO_p4_f3.png]]
*Spike vs rounded trajectory in rotating frame*
<!--fig:end-->

**Topic:** [[Oscillations & Waves]], [[Rotational Dynamics]], [[Newtonian Mechanics]]
**Metodi:** [[Simple Harmonic Motion Analysis (metodo)|Simple Harmonic Motion Analysis]], [[Free-Body Diagram (metodo)|Free-Body Diagram]], [[Kinematic Equations (metodo)|Kinematic Equations]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Pendulum (object)|Pendulum]]
**Fonte:** [Testo (PDF) — p.3](https://drive.google.com/file/d/1Fl0tJ8-6VXFEZ2X5x64dUa_J-bqCNupi/view)
**Risposta:** **a) a_x + ω²x = 0, a_y + ω²y = 0 · b) x = A cos ωt, y = (V/ω) sin ωt (ellisse) · c) x̃ = A cos ωt cos Ωt + (V/ω) sin ωt sin Ωt, ỹ = −A cos ωt sin Ωt + (V/ω) sin ωt cos Ωt · d) ṽ = V − ΩA (ṽx = 0, ṽy = V − ΩA) · e) i) V = 0 · ii) V = ΩA · f) T = π/(Ω sin θ) ≈ 16 h a Parigi**


<div class="qlang-split" data-lang="it"></div>

**Domanda A2 — Swoosh!**

Nel 1851, Léon Foucault costruì un pendolo alto 67 metri con un peso di 28 kg. Lo collegò alla sommità del Pantheon di Parigi mediante un cuscinetto che gli permetteva di cambiare liberamente il proprio piano di oscillazione. A causa della rotazione terrestre, il piano di oscillazione si spostò lentamente nel tempo: se immaginiamo un grande orologio orizzontale sotto il pendolo, se inizialmente le oscillazioni andavano da "12" a "6", in seguito si sposterebbero, per esempio, nel piano "3-9", come mostrato nella figura sottostante. Forse sorprendentemente, il tempo necessario affinché le oscillazioni tornassero al loro piano originale è superiore a 12 ore. In questo problema indagheremo il motivo per cui ciò accade e quale forma descrive il pendolo.

Innanzitutto, si consideri il caso di un pendolo di Foucault installato esattamente al Polo Nord, con lunghezza $l$. Indichiamo con $\sqrt{g/l} = \omega$. La velocità angolare della Terra è $\Omega$.

John è un osservatore che guarda il pendolo da un punto fisso nello spazio. In $t = 0$, vede il pendolo nella posizione $(A, 0)$ e con velocità $(0, V)$ nel piano $x$-$y$ (orizzontale).

a. Per John, quali sono le equazioni approssimate che descrivono il moto del pendolo nel piano $x$-$y$? Si può supporre che l'ampiezza delle oscillazioni sia piccola. Definiamo le coordinate del pendolo a riposo come $(0, 0)$.

b. Quali saranno le coordinate $x$, $y$ nel sistema di riferimento di John in un momento successivo $t$?

c. Ella, un osservatore che risiede al Polo Nord, sta guardando anch'essa il pendolo. Quali sono le coordinate, $\tilde{x}(t)$ e $\tilde{y}(t)$, così come osservate da Ella? Si assuma che al tempo $t = 0$ i sistemi di coordinate di John ed Ella coincidano.

d. Qual è la velocità del peso del pendolo osservata da Ella a $t = 0$?

e. Determina le condizioni iniziali per $A$, $V$, in modo che, misurate nel sistema di riferimento di Ella:
i. il pendolo passa esattamente per la sua posizione di riposo. ii. presenta una "punta" nei punti di ampiezza massima (vedi la figura sottostante) invece di una traiettoria "arrotondata".

In un sistema di riferimento rotante, sulle particelle agisce una forza fittizia nota come forza di Coriolis. Nel caso del pendolo di Foucault, la forza di Coriolis agisce principalmente nel piano orizzontale, in una direzione perpendicolare alla velocità della massa nel sistema di riferimento terrestre, con intensità: $$F = 2m\Omega v \cdot \sin\theta, \quad (A2-1)$$, dove $m$ e $v$ sono la massa del pendolo e la sua velocità, e $\theta$ è la latitudine ($90°$ per il Polo Nord). Si noti che, quando la velocità cambia segno, cambia segno anche la forza di Coriolis.

f. Quanto tempo occorrerebbe perché il piano di oscillazione del pendolo di Foucault tornasse al suo valore iniziale a Parigi, che ha una latitudine di circa $49°$?

<!--fig:start-->
![[_attachments/2020_USAPhO/2020_USAPhO_p3_f2.png]]
*Schema del pendolo di Foucault e moto proiettato*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2020_USAPhO/2020_USAPhO_p4_f3.png]]
*Traiettoria a punta vs traiettoria arrotondata in un sistema di riferimento rotante*
<!--fig:end-->

**Topic:** [[Oscillations & Waves]], [[Rotational Dynamics]], [[Newtonian Mechanics]]
**Metodi:** [[Simple Harmonic Motion Analysis (metodo)|Simple Harmonic Motion Analysis]], [[Free-Body Diagram (metodo)|Free-Body Diagram]], [[Kinematic Equations (metodo)|Kinematic Equations]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Pendulum (object)|Pendulum]]
**Fonte:** [Testo (PDF) — p.3](https://drive.google.com/file/d/1Fl0tJ8-6VXFEZ2X5x64dUa_J-bqCNupi/view)
**Risposta:** **a) a_x + ω²x = 0, a_y + ω²y = 0 · b) x = A cos ωt, y = (V/ω) sin ωt (ellisse) · c) x̃ = A cos ωt cos Ωt + (V/ω) sin ωt sin Ωt, ỹ = −A cos ωt sin Ωt + (V/ω) sin ωt cos Ωt · d) ṽ = V − ΩA (ṽx = 0, ṽy = V − ΩA) · e) i) V = 0 · ii) V = ΩA · f) T = π/(Ω sin θ) ≈ 16 h a Parigi**



<span class="atom-split" id="q03" data-atom="q03" data-title="USAPhO 2020 — Quesito 3" data-tags="kg/prova,paese/USA,comp/USAPhO,cluster/Meccanica,topic/special-relativity,topic/newtonian-mechanics"></span>

<div class="qlang-switch" data-default="en"></div>



**Question A3 — Spin Cycle**

Cosmonaut Carla is preparing for the Intergalactic 5000 race. She practices for her race on her handy race track of radius $R$, carrying a stopwatch with her. Her racecar maintains a constant speed $v$ during her practices. For this problem, you can assume that $v > 0.1c$, where $c$ is the speed of light.

a. How much time elapses on Carla's stopwatch with each revolution?

Carla decides to do a fun experiment during her training. She places two stationary clocks down: Clock A at the center of the race track, i.e. the origin; and Clock B at a point on the race track denoted as $(R, 0)$. She then begins her training.

For parts (b) through (d), we define Carla's inertial reference frame (CIRF) as an inertial reference frame in which Carla is momentarily at rest, and which has the same origin of coordinates as the lab frame. Thus, CIRF is a new inertial frame each moment. The times on the clocks and stopwatch are all calibrated such that they all read 0 in CIRF when she passes by Clock B for the first time.

b. In the lab frame (the reference frame of the clocks, which are at rest), what is the offset between Clock A and Clock B?

c. If Carla's stopwatch measures an elapsed time $\tau$, what does Clock A measure in CIRF?

d. If Carla's stopwatch measures an elapsed time $\tau$, what does Clock B measure in CIRF?

**Topic:** [[Special Relativity]], [[Newtonian Mechanics]]
**Metodi:** [[Lorentz Transformation (metodo)|Lorentz Transformation]], [[Kinematic Equations (metodo)|Kinematic Equations]], [[Relativistic Energy-Momentum (metodo)|Relativistic Energy-Momentum]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** —
**Fonte:** [Testo (PDF) — p.5](https://drive.google.com/file/d/1Fl0tJ8-6VXFEZ2X5x64dUa_J-bqCNupi/view)
**Risposta:** **a) 2πR√(1 − v²/c²)/v · b) sfasamento 0 · c) t_A = τ/√(1 − v²/c²) · d) t_B(τ) = τ/√(1 − v²/c²) − (vR/c²) sin(vτ/(R√(1 − v²/c²)))**


<div class="qlang-split" data-lang="it"></div>

**Domanda A3  Ciclo di rotazione**

La cosmonauta Carla si prepara per la corsa Intergalattica 5000. Si esercita per la sua gara sul suo pratico circuito di raggio $R$, portando con sé un cronometro. La sua auto da corsa mantiene una velocità costante $v$ durante le sue prove. Per questo problema, si può supporre che $v > 0.1c$, dove $c$ è la velocità della luce.

a. Quanto tempo passa sul cronometro di Carla con ogni rivoluzione?

Carla decide di fare un esperimento divertente durante il suo allenamento. Lei mette due orologi fermi: Orologio A al centro della pista, cioè l'origine; e l'orologio B in un punto della pista di gara indicato come $(R, 0)$. Poi inizia il suo allenamento.

Per le parti da b) a d), definiamo il quadro di riferimento inerziale di Carla (CIRF) come un quadro di riferimento inerziale in cui Carla è momentaneamente a riposo e che ha la stessa origine di coordinate del quadro di laboratorio. Quindi, il CIRF è un nuovo quadro inerziale ogni momento. I tempi degli orologi e degli orologi fermarsi sono tutti calibrati in modo che tutti leggono 0 in CIRF quando passa per la prima volta da Orologio B.

b. Nel quadro di laboratorio (il quadro di riferimento degli orologi, che sono in riposo), qual è il contrasto tra Orologio A e Orologio B?

c. Se l'orologio di Carla misura un tempo trascorso $\tau$, cosa misura l'orologio A in CIRF?

d. Se l'orologio di Carla misura un tempo passato $\tau$, cosa misura l' Orologio B in CIRF?

**Topic:** [[Special Relativity]], [[Newtonian Mechanics]]
**Metodi:** [[Lorentz Transformation (metodo)|Lorentz Transformation]], [[Kinematic Equations (metodo)|Kinematic Equations]], [[Relativistic Energy-Momentum (metodo)|Relativistic Energy-Momentum]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** —
**Fonte:** [Testo (PDF) — p.5](https://drive.google.com/file/d/1Fl0tJ8-6VXFEZ2X5x64dUa_J-bqCNupi/view)
**Risposta:** **a) 2πR√(1 − v²/c²)/v · b) sfasamento 0 · c) t_A = τ/√(1 − v²/c²) · d) t_B(τ) = τ/√(1 − v²/c²) − (vR/c²) sin(vτ/(R√(1 − v²/c²)))**



<span class="atom-split" id="q04" data-atom="q04" data-title="USAPhO 2020 — Quesito 4" data-tags="kg/prova,paese/USA,comp/USAPhO,cluster/Meccanica,object/droplet,topic/fluid-mechanics,topic/oscillations-e-waves"></span>

<div class="qlang-switch" data-default="en"></div>



**Question B1 — String Cheese**

a. When a faucet is turned on, a stream of water flows down with initial speed $v_0$ at the spout. For this problem, we define $y$ to be the vertical coordinate with its positive direction pointing up.

Assuming the water speed is only affected by gravity as the water falls, find the speed of water $v(y)$ at height $y$. Define the zero of $y$ such that the equation for $v^2$ has only one term and find $y_0$, the height of the spout.

b. Assume that the stream of water falling from the faucet is cylindrically symmetric about a vertical axis through the center of the stream. Also assume that the volume of water per unit time exiting the spout is constant, and that the shape of the stream of water is constant over time.

In this case, the radius $r$ of the stream of water is a function of vertical position $y$. Let the radius at the faucet be $r_0$. Using your result from part (a), find $r(y)$.

If $r(y)$ is not constant, it implies that the water has some radial velocity during its fall, in contradiction to our assumptions in part (a) that the motion is purely vertical. You may assume throughout the problem that any such radial velocity is negligibly small.

c. The water-air interface has some surface tension, $\sigma$. The effect of surface tension is to change the pressure in the stream according to the Young-Laplace equation,
$$\Delta P = \sigma\left(\frac{1}{r} + \frac{1}{R}\right),$$
where $\Delta P$ is the difference in pressure between the stream and the atmosphere and $R$ is the radius of curvature of the vertical profile of the stream. ($R < 0$ for the stream of water; the radius of curvature would be positive only if the stream profile curved inwards.)

For this part of the problem, we assume that $|R| \gg |r|$, so that the curvature of the vertical profile of the stream can be ignored. Also assume that water is incompressible.

Accounting for the pressure in the stream, find a new equation relating $r(y)$ in terms of $\sigma$, $r_0$, $v_0$, and $\rho$, the density of water. You do not need to solve the equation for $r$.

d. After falling for some distance, the water stream usually breaks into smaller droplets. This occurs because small random perturbations to the shape of the stream grow over time, eventually breaking the stream apart.

For the rest of this problem we ignore the change in the radius of the stream due to changing speed of the water. Instead, we examine small random variations in the radius of the stream.

Random variations can be broken down into a sum of sinusoidal variations in stream radius, each with a different wavenumber $k$. We can analyze these different sinusoidal variations independently.

Consider a stream of water whose radius obeys
$$r(y) = r_0 + A\cos(ky),$$
where $A \ll r_0$ is the perturbation amplitude. To analyze such a stream, it is sufficient to consider only the thickest and thinnest parts of the stream.

Accounting for both sources of curvature, find a condition on $r_0$ and $k$ such that the size of perturbations increases with time.

<!--fig:start-->
![[_attachments/2020_USAPhO/2020_USAPhO_p6_f4.png]]
*Water stream cross-section with radius |R|*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2020_USAPhO/2020_USAPhO_p7_f5.png]]
*Stream profile r(y) and curvature |R(y)|*
<!--fig:end-->

**Topic:** [[Fluid Mechanics]], [[Oscillations & Waves]]
**Metodi:** [[Bernoulli's Equation (metodo)|Bernoulli's Equation]], [[Continuity Equation (metodo)|Continuity Equation]], [[Differential Equations (metodo)|Differential Equations]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Droplet (object)|Droplet]]
**Fonte:** [Testo (PDF) — p.6](https://drive.google.com/file/d/1Fl0tJ8-6VXFEZ2X5x64dUa_J-bqCNupi/view)
**Risposta:** **a) y₀ = −v₀²/(2g), così v = √(−2gy) · b) r = r₀ (v₀²/(−2gy))^(1/4) · c) ½ρv₀² r₀⁴/r⁴ + ρgy = σ(1/r₀ − 1/r) · d) le perturbazioni crescono se k < 1/r₀ (instabilità di Plateau-Rayleigh)**


<div class="qlang-split" data-lang="it"></div>

**Domanda B1 — String Cheese**

a. Quando si apre un rubinetto, un getto d'acqua scorre verso il basso con velocità iniziale $v_0$ all'imbocco del beccuccio. Per questo problema, definiamo $y$ come la coordinata verticale la cui direzione positiva punta verso l'alto.

Supponendo che la velocità dell'acqua sia influenzata solo dalla gravità durante la caduta dell'acqua, determina la velocità dell'acqua $v(y)$ a quota $y$. Definisci lo zero di $y$ in modo che l'equazione per $v^2$ abbia un solo termine e determina $y_0$, l'altezza dell'ugello.

b. Si supponga che il getto d'acqua che cade dal rubinetto sia simmetrico cilindricamente rispetto a un asse verticale passante per il centro del getto. Si supponga inoltre che il volume d'acqua che esce dal beccuccio per unità di tempo sia costante e che la forma del getto d'acqua rimanga costante nel tempo.

In questo caso, il raggio $r$ del getto d'acqua è una funzione della posizione verticale $y$. Sia $r_0$ il raggio all'uscita del rubinetto. Utilizzando il risultato ottenuto nella parte (a), determina $r(y)$.

Se $r(y)$ non è costante, ciò implica che l'acqua abbia una certa velocità radiale durante la caduta, il che contraddice le nostre ipotesi nella parte (a), secondo cui il moto è puramente verticale. Nell'ambito dell'intero problema, puoi assumere che qualsiasi velocità radiale di questo tipo sia trascurabilmente piccola.

c. L'interfaccia acqua-aria presenta una certa tensione superficiale, $\sigma$. L'effetto della tensione superficiale è quello di modificare la pressione nel flusso secondo l'equazione di Young-Laplace,
$$\Delta P = \sigma\left(\frac{1}{r} + \frac{1}{R}\right),$$, dove $\Delta P$ è la differenza di pressione tra il getto e l'atmosfera e $R$ è il raggio di curvatura del profilo verticale del getto. ($R < 0$ per il getto d'acqua; il raggio di curvatura sarebbe positivo solo se il profilo del getto si curvasse verso l'interno.)

Per questa parte del problema, si assume che $|R| \gg |r|$, cosicché si possa trascurare la curvatura del profilo verticale del flusso. Si assuma inoltre che l'acqua sia incomprimibile.

Tenendo conto della pressione nel flusso, trova una nuova equazione che esprima $r(y)$ in funzione di $\sigma$, $r_0$, $v_0$ e $\rho$, la densità dell'acqua. Non è necessario risolvere l'equazione per $r$.

d. Dopo essere caduto per un certo tratto, il getto d'acqua di solito si frammenta in goccioline più piccole. Ciò accade perché piccole perturbazioni casuali della forma del getto crescono nel tempo, finendo per frammentare il getto.

Per il resto di questo problema, trascuriamo la variazione del raggio del getto dovuta alla variazione della velocità dell'acqua. Invece, esaminiamo piccole variazioni casuali del raggio del getto.

Le variazioni casuali possono essere scomposte in una somma di variazioni sinusoidali del raggio del flusso, ciascuna con un numero d'onda $k$ diverso. Possiamo analizzare queste diverse variazioni sinusoidali in modo indipendente.

Si consideri un getto d'acqua il cui raggio segue $$r(y) = r_0 + A\cos(ky),$$, dove $A \ll r_0$ è l'ampiezza della perturbazione. Per analizzare un tale getto, è sufficiente considerare solo le parti più spesse e quelle più sottili del getto.

Tenendo conto di entrambe le fonti di curvatura, determina una condizione su $r_0$ e $k$ tale che l'ampiezza delle perturbazioni aumenti con il tempo.

<!--fig:start-->
![[_attachments/2020_USAPhO/2020_USAPhO_p6_f4.png]]
*Sezione trasversale del flusso d'acqua con raggio |R|*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2020_USAPhO/2020_USAPhO_p7_f5.png]]
*Profilo del flusso r(y) e curvatura |R(y)|*
<!--fig:end-->

**Topic:** [[Fluid Mechanics]], [[Oscillations & Waves]]
**Metodi:** [[Bernoulli's Equation (metodo)|Bernoulli's Equation]], [[Continuity Equation (metodo)|Continuity Equation]], [[Differential Equations (metodo)|Differential Equations]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Droplet (object)|Droplet]]
**Fonte:** [Testo (PDF) — p.6](https://drive.google.com/file/d/1Fl0tJ8-6VXFEZ2X5x64dUa_J-bqCNupi/view)
**Risposta:** **a) y₀ = −v₀²/(2g), così v = √(−2gy) · b) r = r₀ (v₀²/(−2gy))^(1/4) · c) ½ρv₀² r₀⁴/r⁴ + ρgy = σ(1/r₀ − 1/r) · d) le perturbazioni crescono se k < 1/r₀ (instabilità di Plateau-Rayleigh)**



<span class="atom-split" id="q05" data-atom="q05" data-title="USAPhO 2020 — Quesito 5" data-tags="kg/prova,paese/USA,comp/USAPhO,cluster/Meccanica,object/mirror,topic/wave-optics,topic/geometric-optics"></span>

<div class="qlang-switch" data-default="en"></div>



**Question B2 — Mirror Mirror on the Wall**

Consider a square room with side length $L$. The bottom wall of the room is a perfect mirror.* A perfect monochromatic point source with wavelength $\lambda$ is placed a distance $d$ above the center of the mirror, where $\lambda \ll d \ll L$.

*(Remember that the phase of light reflected by a mirror changes by $180°$.)*

a. On the right wall, an interference pattern emerges. What is the distance $y$ between the bottom corner and the closest bright fringe above it? *Hint: you may assume $\lambda \ll y \ll L$ as well.*

b. You plan on running an experiment to determine $\lambda$ in a room with $L = 40$ m, and you know that $\lambda$ is between 550 and 750 nm. You will measure $d$ and $y_{10}$ (the distance of the tenth fringe from the corner) with the same ruler (with markings of 1 mm). At what $d$ should you place the point source to minimize your error in your $\lambda$ measurement? Roughly what is that minimum error?

c. Now suppose we place a transparent hemispherical shell of thickness $s$ and index of refraction $n$ over the source such that all light from the source that directly strikes the right wall passes through the shell, and all light from the source that strikes the mirror first does not pass through the shell.

At what $y$ is the fringe closest to the bottom-most corner now? (You may find it convenient to use $\lfloor x \rfloor$, the largest integer below $x$.) What is the spacing between the fringes now? Ignore any reflections or diffraction from the hemispherical shell.

d. Now, suppose the hemispherical shell is removed, and we instead observe the interference pattern on the top wall. To the nearest integer, what is the total number of fringes that appear on the top wall? You may assume that $d \ll L$.

<!--fig:start-->
![[_attachments/2020_USAPhO/2020_USAPhO_p8_f6.png]]
*Square room with mirror and point source*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2020_USAPhO/2020_USAPhO_p8_f7.png]]
*Hemispherical shell over point source*
<!--fig:end-->

**Topic:** [[Wave Optics]], [[Geometric Optics]]
**Metodi:** [[Interference & Diffraction Analysis (metodo)|Interference & Diffraction Analysis]], [[Superposition Principle (metodo)|Superposition Principle]], [[Error Propagation (metodo)|Error Propagation]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Mirror (object)|Mirror]]
**Fonte:** [Testo (PDF) — p.8](https://drive.google.com/file/d/1Fl0tJ8-6VXFEZ2X5x64dUa_J-bqCNupi/view)
**Risposta:** **a) y = λL/(8d) · b) d = y₁₀ ≈ 8 mm, Δλ ≈ 60 nm · c) y = (L/(4d))((n − 1)s − λ⌊(n − 1)s/λ − ½⌋ − λ/2); passo invariato λL/(4d) · d) N = 2·(2d/λ)(1 − 2/√5)**


<div class="qlang-split" data-lang="it"></div>

**Domanda B2 — Specchio, specchio delle mie brame**

Si consideri una stanza quadrata con lato di lunghezza $L$. La parete inferiore della stanza è uno specchio perfetto.* Una sorgente puntiforme monocromatica perfetta, con lunghezza d'onda $\lambda$, è posta a una distanza $d$ al di sopra del centro dello specchio, dove $\lambda \ll d \ll L$.

*(Ricorda che la fase della luce riflessa da uno specchio cambia di $180°$.)*

a. Sulla parete destra compare un pattern di interferenza. Qual è la distanza $y$ tra l'angolo in basso e la frangia luminosa più vicina situata sopra di esso? *Suggerimento: puoi considerare valido anche $\lambda \ll y \ll L$.*

b. Hai intenzione di condurre un esperimento per determinare $\lambda$ in una stanza con $L = 40$ m, e sai che $\lambda$ è compreso tra 550 e 750 nm. Misurerai $d$ e $y_{10}$ (la distanza della decima frangia dall'angolo) con lo stesso righello (con tacche da 1 mm). A quale $d$ dovresti collocare la sorgente puntiforme per minimizzare l'errore nella tua misurazione di $\lambda$? Approssimativamente, qual è quel minimo errore?

c. Ora supponiamo di collocare sopra la sorgente una calotta sferica trasparente, di spessore $s$ e con indice di rifrazione $n$, in modo che tutta la luce proveniente dalla sorgente che colpisce direttamente la parete destra attraversi la calotta, e tutta la luce proveniente dalla sorgente che colpisce per prima cosa lo specchio non attraversi la calotta.

A quale $y$ si trova ora la frangia più vicina all'angolo più in basso? (Potrebbe esserle utile usare $\lfloor x \rfloor$, il più grande intero minore di $x$.) Qual è ora la distanza tra le frange? Si trascurino eventuali riflessioni o diffrazioni dovute alla calotta emisferica.

d. Ora, supponiamo che la calotta emisferica venga rimossa e che invece si osservi il pattern di interferenza sulla parete superiore. Arrotondando all'intero più vicino, qual è il numero totale di frange che compaiono sulla parete superiore? Si può supporre che $d \ll L$.

<!--fig:start-->
![[_attachments/2020_USAPhO/2020_USAPhO_p8_f6.png]]
*Stanza quadrata con specchio e sorgente puntiforme*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2020_USAPhO/2020_USAPhO_p8_f7.png]]
*Guscio emisferico sopra una sorgente puntiforme*
<!--fig:end-->

**Topic:** [[Wave Optics]], [[Geometric Optics]]
**Metodi:** [[Interference & Diffraction Analysis (metodo)|Interference & Diffraction Analysis]], [[Superposition Principle (metodo)|Superposition Principle]], [[Error Propagation (metodo)|Error Propagation]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Mirror (object)|Mirror]]
**Fonte:** [Testo (PDF) — p.8](https://drive.google.com/file/d/1Fl0tJ8-6VXFEZ2X5x64dUa_J-bqCNupi/view)
**Risposta:** **a) y = λL/(8d) · b) d = y₁₀ ≈ 8 mm, Δλ ≈ 60 nm · c) y = (L/(4d))((n − 1)s − λ⌊(n − 1)s/λ − ½⌋ − λ/2); passo invariato λL/(4d) · d) N = 2·(2d/λ)(1 − 2/√5)**



<span class="atom-split" id="q06" data-atom="q06" data-title="USAPhO 2020 — Quesito 6" data-tags="kg/prova,paese/USA,comp/USAPhO,cluster/Meccanica,object/gas,object/tank-container,topic/thermodynamics,topic/kinetic-theory"></span>

<div class="qlang-switch" data-default="en"></div>



**Question B3 — Real Expansion**

Consider a "real" monatomic gas consisting of $N$ atoms of negligible volume and mass $m$ in equilibrium inside a closed cubical container of volume $V$. In this "real" gas, the attractive forces between atoms is small but not negligible. Because these atoms have negligible volume, you can assume that the atoms do not collide with each other for the entirety of the problem.

a. Consider an atom in the interior of this container of volume $V$. Suppose the potential energy of the interaction is given by
$$u(r) = \begin{cases} 0 & r < d \\ -\epsilon\left(\dfrac{d}{r}\right)^6 & r \geq d \end{cases}$$
where $d \ll V^{1/3}$ is the minimum allowed distance between two atoms. Assume the gas is uniformly distributed within the container, what is the average potential energy of this atom? Write your answer in terms of $a' = \dfrac{2\pi d^3 \epsilon}{3}$, $N$, and $V$.

b. What is the average potential energy of an atom near the boundary of the box? Assume that there is no interaction between atoms near the boundary and the box itself.

c. Using Bernoulli's law $P + U + \rho v^2/2 = \text{constant}$, with pressure $P$, potential energy density $U$, mass density $\rho$ and fluid velocity $v$, what is the pressure at the boundary of the box? Assume the interior pressure is given by the ideal gas law.

d. Assuming most atoms are in the interior of the box, what is the total energy of the atoms in the box?

Now consider an insulated partitioned container with two sections, each of volume $V$. We fill one side of the container with $N$ atoms of this "real" gas at temperature $T$, with the other side being a vacuum. We then quickly remove the partition and let the gas expand to fill the entirety of the partitioned container. During this expansion, the energy of the gas remains unchanged.

e. What is the final temperature of the gas after the expansion?

f. What is the increase in the entropy of the universe as a result of the free expansion? Give your answer to first order in $\dfrac{a'N}{Vk_BT}$.

**Topic:** [[Thermodynamics]], [[Kinetic Theory]]
**Metodi:** [[Ideal Gas Law (metodo)|Ideal Gas Law]], [[First Law of Thermodynamics (metodo)|First Law of Thermodynamics]], [[Thermodynamic Cycle Analysis (metodo)|Thermodynamic Cycle Analysis]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Gas (object)|Gas]], [[Tank-Container (object)|Tank/Container]]
**Fonte:** [Testo (PDF) — p.10](https://drive.google.com/file/d/1Fl0tJ8-6VXFEZ2X5x64dUa_J-bqCNupi/view)
**Risposta:** **a) U = −2a′N/V · b) −a′N/V · c) P = NkT/V − a′N²/V² · d) E = (3/2)NkT − a′N²/V · e) T′ = T − a′N/(3k_B V) · f) ΔS = Nk_B ln 2 − a′N²/(2VT)**


<div class="qlang-split" data-lang="it"></div>

**Domanda B3  Espansione reale**

Considera un gas monatomo "reale" costituito da $N$ atomi di volume trascurabile e massa $m$ in equilibrio all'interno di un contenitore cubico chiuso di volume $V$. In questo gas "reale", le forze di attrazione tra gli atomi sono piccole ma non trascurabili. Poiché questi atomi hanno un volume trascurabile, si può presumere che gli atomi non si colliscano tra loro per l'intero problema.

a. Considera un atomo all'interno di questo contenitore di volume $V$. Supponiamo che l'energia potenziale dell'interazione sia data da
$$u(r) = \begin{cases} 0 & r < d \\ -\epsilon\left(\dfrac{d}{r}\right)^6 & r \geq d \end{cases}$$
dove $d \ll V^{1/3}$ è la distanza minima consentita tra due atomi. Supponendo che il gas sia distribuito uniformemente all'interno del contenitore, qual è la media di energia potenziale di questo atomo? Scrivi la tua risposta in termini di $a' = \dfrac{2\pi d^3 \epsilon}{3}$, $N$ e $V$.

b. Qual è l'energia potenziale media di un atomo vicino al confine della scatola? Supponiamo che non ci sia alcuna interazione tra gli atomi vicino al confine e la scatola stessa.

c. Usando la legge di Bernoulli $P + U + \rho v^2/2 = \text{constant}$, con pressione $P$, densità di energia potenziale $U$, densità di massa $\rho$ e velocità di fluido $v$, qual è la pressione al confine della scatola? Supponiamo che la pressione interna sia data dalla legge del gas ideale.

d. Supponendo che la maggior parte degli atomi siano all'interno della scatola, qual è l'energia totale degli atomi nella scatola?

Ora consideriamo un contenitore isolato divisi con due sezioni, ciascuna di volume $V$. Riempiamo un lato del contenitore con $N$ atomi di questo gas "reale" a temperatura $T$, con l'altro lato come vuoto. Quindi rimuoviamo rapidamente la partizione e lasciamo che il gas si espandisca per riempire l'intero contenitore. Durante questa espansione, l'energia del gas rimane invariata.

e. Qual è la temperatura finale del gas dopo l'espansione?

f. Qual è l'aumento dell'entropia dell'universo a seguito della libera espansione? Rispondi al primo ordine in $\dfrac{a'N}{Vk_BT}$.

**Topic:** [[Thermodynamics]], [[Kinetic Theory]]
**Metodi:** [[Ideal Gas Law (metodo)|Ideal Gas Law]], [[First Law of Thermodynamics (metodo)|First Law of Thermodynamics]], [[Thermodynamic Cycle Analysis (metodo)|Thermodynamic Cycle Analysis]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Gas (object)|Gas]], [[Tank-Container (object)|Tank/Container]]
**Fonte:** [Testo (PDF) — p.10](https://drive.google.com/file/d/1Fl0tJ8-6VXFEZ2X5x64dUa_J-bqCNupi/view)
**Risposta:** **a) U = −2a′N/V · b) −a′N/V · c) P = NkT/V − a′N²/V² · d) E = (3/2)NkT − a′N²/V · e) T′ = T − a′N/(3k_B V) · f) ΔS = Nk_B ln 2 − a′N²/(2VT)**
