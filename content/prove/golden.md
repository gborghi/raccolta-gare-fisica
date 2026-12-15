---
title: Russia · Il rapporto aureo
tipo: prova
tags:
  - kg/prova
  - anno/na
  - paese/Russia
  - comp/Russia
  - cluster/Meccanica
description: >-
  Russia · Il rapporto aureo: 16 quesiti. Argomenti principali: Newtonian
  Mechanics, Circuits, Conservation of Momentum.
---
<div class="atom-reader" data-prova="golden"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="Russia · Il rapporto aureo — Quesito 1" data-tags="kg/prova,paese/Russia,comp/Russia,cluster/Meccanica,object/disk,topic/rigid-body-statics,topic/newtonian-mechanics"></span>

<div class="qlang-switch" data-default="en"></div>



Problem 1 (Balancing Act)
Consider three planar shapes each with mass density $\sigma$, and the radii of the points of contact make an angle $\theta$
with the horizontal. The radius of the circle is $R$ and the height of the rectangle is $L$. Determine the minimum
horizontal force needed to keep the circles together. For what $\theta$ is this force a maximum? (Source: Morin)
Answer: $\cos\theta = 1/\phi$.
Solution: Let $N$ be the normal between the disk and the rectangle. At the minimum force, there will be no normal force
between the two disks. A horizontal force balance on the disk gives:
$F = N\cos\theta$
and a vertical force balance on the rectangles gives:
$\sigma(wL)g = 2N\sin\theta$
where the width is $w = 2R(1 - \cos\theta)$. Combining these two equations together gives:
$F = \sigma R L g(1 - \cos\theta)\cot\theta$
From here, it is not too difficult to show that the maximum value occurs at
$$\cos\theta = \frac{-1 + \sqrt{5}}{2} \equiv \frac{1}{\phi}$$

**Topic:** [[Rigid Body Statics]], [[Newtonian Mechanics]]
**Metodi:** [[Free-Body Diagram (metodo)|Free-Body Diagram]], [[Vector Decomposition (metodo)|Vector Decomposition]], [[Conservation Laws (metodo)|Conservation Laws]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Disk (object)|Disk]]
**Fonte:** [Testo (PDF) — p.2](https://drive.google.com/file/d/1IF7PfLE9j_mBh0b02i3AtpLjGKEgUiH_/view)


<div class="qlang-split" data-lang="it"></div>

Problema 1 (Equilibrio precario) Si considerino tre figure piane, ciascuna con densità di massa $\sigma$, e i raggi dei punti di contatto formano un angolo $\theta$ con l'orizzontale. Il raggio del cerchio è $R$ e l'altezza del rettangolo è $L$. Determinare la forza orizzontale minima necessaria per mantenere i cerchi uniti. Per quale valore di $\theta$ questa forza raggiunge il massimo? (Fonte: Morin) Risposta: $\cos\theta = 1/\phi$. Soluzione: Sia $N$ la forza normale tra il disco e il rettangolo. Al minimo della forza, non ci sarà alcuna forza normale tra i due dischi. Un bilancio delle forze orizzontali sul disco dà: $F = N\cos\theta$, e un bilancio delle forze verticali sui rettangoli dà: $\sigma(wL)g = 2N\sin\theta$, dove la larghezza è $w = 2R(1 - \cos\theta)$. Combinando queste due equazioni si ottiene: $F = \sigma R L g(1 - \cos\theta)\cot\theta$. Da qui, non è troppo difficile mostrare che il valore massimo si verifica in $$\cos\theta = \frac{-1 + \sqrt{5}}{2} \equiv \frac{1}{\phi}$$.

**Topic:** [[Rigid Body Statics]], [[Newtonian Mechanics]]
**Metodi:** [[Free-Body Diagram (metodo)|Free-Body Diagram]], [[Vector Decomposition (metodo)|Vector Decomposition]], [[Conservation Laws (metodo)|Conservation Laws]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Disk (object)|Disk]]
**Fonte:** [Testo (PDF) — p.2](https://drive.google.com/file/d/1IF7PfLE9j_mBh0b02i3AtpLjGKEgUiH_/view)



<span class="atom-split" id="q02" data-atom="q02" data-title="Russia · Il rapporto aureo — Quesito 2" data-tags="kg/prova,paese/Russia,comp/Russia,cluster/Meccanica,object/ball,topic/newtonian-mechanics"></span>

<div class="qlang-switch" data-default="en"></div>



Problem 2 (Drag Force)
A ball is thrown with speed a $v_0$ at an angle $\theta$ over a horizontal flat ground. It experiences a drag force with
magnitude $F = -m\alpha v$. Suppose the initial drag force equals the weight of the ball. At what angle $\theta$ should we
throw it such that it maximizes the distance travelled once the ball has reached its maximum value? (Source:
Morin)
Answer: $\sin\theta = 1/\phi$
Solution: Our equations of motion gives:
$\frac{dv_x}{dt} = -\alpha v_x$ and $\frac{dv_y}{dt} = -g - \alpha v_y$. Separating variables two times for the
first equation, we get
$$v_x = v_0\cos\theta\, e^{-\alpha t}$$
$$x = \frac{v_0\cos\theta}{\alpha}(1 - e^{-\alpha t})$$
through applying the initial conditions. Similarly, in the y-direction, we get:
$$v_y = \left(v_0\sin\theta + \frac{g}{\alpha}\right)e^{-\alpha t} - \frac{g}{\alpha}$$
Applying the condition $m\alpha v_0 = mg \Rightarrow \alpha = \frac{g}{v_0}$, we can simplify the $v_y$ equation to:
$$v_y = (v_0\sin\theta + v_0)e^{-\alpha t} - v_0$$
At the maximum point, this is zero or:
$$e^{-\alpha t} = \frac{1}{1 + \sin\theta}$$
The x-position at this time would therefore be:
$$x = \frac{v_0^2}{g}\left(\frac{\sin\theta\cos\theta}{1 + \sin\theta}\right)$$
which is maximized at $\sin\theta = 1/\phi$.

**Topic:** [[Newtonian Mechanics]]
**Metodi:** [[Differential Equations (metodo)|Differential Equations]], [[Kinematic Equations (metodo)|Kinematic Equations]], [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Ball (object)|Ball]]
**Fonte:** [Testo (PDF) — p.2](https://drive.google.com/file/d/1IF7PfLE9j_mBh0b02i3AtpLjGKEgUiH_/view)


<div class="qlang-split" data-lang="it"></div>

Problema 2 (Forza di trascinamento) Una palla viene lanciata con velocità a $v_0$ a un angolo $\theta$ sopra un terreno orizzontale e pianeggiante. Subisce una forza di trascinamento di intensità $F = -m\alpha v$. Si supponga che la forza di trascinamento iniziale sia uguale al peso della palla. A quale angolo $\theta$ dovremmo lanciarla affinché si massimizzi la distanza percorsa una volta che la palla abbia raggiunto il suo valore massimo? (Fonte: Morin) Risposta: $\sin\theta = 1/\phi$ Soluzione: Le nostre equazioni del moto danno: $\frac{dv_x}{dt} = -\alpha v_x$ e $\frac{dv_y}{dt} = -g - \alpha v_y$. Separando le variabili due volte per la prima equazione, si ottiene $$v_x = v_0\cos\theta\, e^{-\alpha t}$$ $$x = \frac{v_0\cos\theta}{\alpha}(1 - e^{-\alpha t})$$ applicando le condizioni iniziali. Analogamente, nella direzione y, si ottiene: $$v_y = \left(v_0\sin\theta + \frac{g}{\alpha}\right)e^{-\alpha t} - \frac{g}{\alpha}$$ Applicando la condizione $m\alpha v_0 = mg \Rightarrow \alpha = \frac{g}{v_0}$, possiamo semplificare l'equazione $v_y$ in: $$v_y = (v_0\sin\theta + v_0)e^{-\alpha t} - v_0$$ Nel punto di massimo, questo è nullo oppure: $$e^{-\alpha t} = \frac{1}{1 + \sin\theta}$$ La posizione x in questo istante sarebbe quindi: $$x = \frac{v_0^2}{g}\left(\frac{\sin\theta\cos\theta}{1 + \sin\theta}\right)$$, che viene massimizzata per $\sin\theta = 1/\phi$.

**Topic:** [[Newtonian Mechanics]]
**Metodi:** [[Differential Equations (metodo)|Differential Equations]], [[Kinematic Equations (metodo)|Kinematic Equations]], [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Ball (object)|Ball]]
**Fonte:** [Testo (PDF) — p.2](https://drive.google.com/file/d/1IF7PfLE9j_mBh0b02i3AtpLjGKEgUiH_/view)



<span class="atom-split" id="q03" data-atom="q03" data-title="Russia · Il rapporto aureo — Quesito 3" data-tags="kg/prova,paese/Russia,comp/Russia,cluster/Meccanica,object/ball,topic/newtonian-mechanics,topic/conservation-of-momentum"></span>

<div class="qlang-switch" data-default="en"></div>



Problem 3 (Forever Bouncing)
Two fixed circular rings in contact with each other, stand in the vertical plane such that a ball bounces elastically
back and forth. The initial conditions are set up such that the ball will forever bounce in an ellipse. If the parabola
hits the ring at an angle $\theta$ from the horizontal, what angle will maximize $\Delta p_x$, the maximum change in the ball's
horizontal momentum? (Source: Morin)
Answer: $\cos\theta = 1/\phi$.
Solution: Let $v$ be the initial speed after a bounce. It is well known that the range of a projectile is given by:
$$x = \frac{v^2}{g}\sin 2\theta$$
We can calculate the range through geometry to be $2R(1 - \cos\theta)$. Setting these two equal to each other, we can solve for
$v_x$ to be
$$v_x = v\cos\theta = \sqrt{\frac{gR\cos\theta(1 - \cos\theta)}{\sin\theta}}$$
The change in the horizontal momentum is simply just $|\Delta p_x| = 2v_x$.
Therefore, maximizing $v_x$ is achieved through
$\cos\theta = 1/\phi$.

**Topic:** [[Newtonian Mechanics]], [[Conservation of Momentum]]
**Metodi:** [[Impulse-Momentum Theorem (metodo)|Impulse-Momentum Theorem]], [[Kinematic Equations (metodo)|Kinematic Equations]], [[Conservation of Momentum (metodo)|Conservation of Momentum]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Ball (object)|Ball]]
**Fonte:** [Testo (PDF) — p.3](https://drive.google.com/file/d/1IF7PfLE9j_mBh0b02i3AtpLjGKEgUiH_/view)
**Risposta:** **\cos\theta=1/\phi**


<div class="qlang-split" data-lang="it"></div>

Problema 3 (Rimbalzo per sempre) Due anelli circolari fissi a contatto tra loro si trovano nel piano verticale in modo tale che una palla rimbalzi elasticamente avanti e indietro. Le condizioni iniziali sono impostate in modo che la palla rimbalzi per sempre lungo un'ellisse. Se la parabola interseca l'anello con un angolo $\theta$ rispetto all'orizzontale, quale angolo massimizzerà $\Delta p_x$, la variazione massima della quantità di moto orizzontale della palla? (Fonte: Morin) Risposta: $\cos\theta = 1/\phi$. Soluzione: Sia $v$ la velocità iniziale dopo un rimbalzo. È ben noto che la gittata di un proiettile è data da: $$x = \frac{v^2}{g}\sin 2\theta$$ Possiamo calcolare la gittata tramite la geometria e ottenere $2R(1 - \cos\theta)$. Uguagliando queste due espressioni, possiamo determinare $v_x$, che risulta $$v_x = v\cos\theta = \sqrt{\frac{gR\cos\theta(1 - \cos\theta)}{\sin\theta}}$$. La variazione della quantità di moto orizzontale è semplicemente $|\Delta p_x| = 2v_x$. Pertanto, la massimizzazione di $v_x$ si ottiene mediante $\cos\theta = 1/\phi$.

**Topic:** [[Newtonian Mechanics]], [[Conservation of Momentum]]
**Metodi:** [[Impulse-Momentum Theorem (metodo)|Impulse-Momentum Theorem]], [[Kinematic Equations (metodo)|Kinematic Equations]], [[Conservation of Momentum (metodo)|Conservation of Momentum]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Ball (object)|Ball]]
**Fonte:** [Testo (PDF) — p.3](https://drive.google.com/file/d/1IF7PfLE9j_mBh0b02i3AtpLjGKEgUiH_/view)
**Risposta:** **\cos\theta=1/\phi**



<span class="atom-split" id="q04" data-atom="q04" data-title="Russia · Il rapporto aureo — Quesito 4" data-tags="kg/prova,paese/Russia,comp/Russia,cluster/Meccanica,object/spring,object/block,topic/oscillations-e-waves"></span>

<div class="qlang-switch" data-default="en"></div>



Problem 4 (Two Springs One Wall)
Two identical springs and two identical masses are attached to a wall as shown below. Determine the frequencies.
(Source: Morin)
Answer: $\omega_1 = \sqrt{\frac{k}{m}} = \phi$ and $\omega_2 = \sqrt{\frac{k}{m}} = 1/\phi$
Solution: Let the first mass be denoted as 1 and the second mass 2. The equations of motion are:
$$m\ddot{x}_1 = -kx_1 - k(x_1 - x_2)$$
$$m\ddot{x}_2 = -k(x_2 - x_1)$$
Making the replacement $\omega_0^2 = \frac{k}{m}$ and guessing a general solution in the form of $x_1 = Ae^{i\omega t}$ and $x_2 = Be^{i\omega t}$, we get:
$$A(-\omega_0^2 + 2\omega^2) - B(-\omega_0^2) = 0$$
$$A(-\omega_0^2) + B(-\omega^2 + \omega_0^2) = 0$$
Solving this (if unsure, see sec 2.1) gives:
$$\omega = \omega_0\sqrt{\frac{5 \pm 1}{2}}$$

**Topic:** [[Oscillations & Waves]]
**Metodi:** [[Simple Harmonic Motion Analysis (metodo)|Simple Harmonic Motion Analysis]], [[Differential Equations (metodo)|Differential Equations]], [[Superposition Principle (metodo)|Superposition Principle]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Spring (object)|Spring]], [[Block (object)|Block]]
**Fonte:** [Testo (PDF) — p.3](https://drive.google.com/file/d/1IF7PfLE9j_mBh0b02i3AtpLjGKEgUiH_/view)


<div class="qlang-split" data-lang="it"></div>

Problema 4 (Due molle, un muro) Due molle identiche e due masse identiche sono fissate a un muro come mostrato di seguito. Determinare le frequenze. (Fonte: Morin) Risposta: $\omega_1 = \sqrt{\frac{k}{m}} = \phi$ e $\omega_2 = \sqrt{\frac{k}{m}} = 1/\phi$ Soluzione: Indichiamo con 1 la prima massa e con 2 la seconda massa. Le equazioni del moto sono: $$m\ddot{x}_1 = -kx_1 - k(x_1 - x_2)$$ $$m\ddot{x}_2 = -k(x_2 - x_1)$$ Effettuando la sostituzione $\omega_0^2 = \frac{k}{m}$ e ipotizzando una soluzione generale della forma $x_1 = Ae^{i\omega t}$ e $x_2 = Be^{i\omega t}$, si ottiene: $$A(-\omega_0^2 + 2\omega^2) - B(-\omega_0^2) = 0$$ $$A(-\omega_0^2) + B(-\omega^2 + \omega_0^2) = 0$$ Risolvendo questa equazione (se non si è sicuri, vedere la sez. 2.1) si ottiene: $$\omega = \omega_0\sqrt{\frac{5 \pm 1}{2}}$$

**Topic:** [[Oscillations & Waves]]
**Metodi:** [[Simple Harmonic Motion Analysis (metodo)|Simple Harmonic Motion Analysis]], [[Differential Equations (metodo)|Differential Equations]], [[Superposition Principle (metodo)|Superposition Principle]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Spring (object)|Spring]], [[Block (object)|Block]]
**Fonte:** [Testo (PDF) — p.3](https://drive.google.com/file/d/1IF7PfLE9j_mBh0b02i3AtpLjGKEgUiH_/view)



<span class="atom-split" id="q05" data-atom="q05" data-title="Russia · Il rapporto aureo — Quesito 5" data-tags="kg/prova,paese/Russia,comp/Russia,cluster/Meccanica,object/spring,object/wheel,topic/oscillations-e-waves,topic/rotational-dynamics"></span>

<div class="qlang-switch" data-default="en"></div>



Problem 5 (Springed Mass on Rim)
A mass $m$ is free to slide along a smooth rim of a wheel of radius $R$ that rolls without slipping on the ground. The
wheel is massless, except for a mass $m$ located at its center. The mass is attached to a zero length spring with
constant $k$ and the other end is attached to a point on the rim. Assume that the spring is constrained to run along
the rim, and assume that the mass can pass freely over the point where the spring is attached to the rim. For the
special case where $g/R = k/m$, determine the frequency of oscillations. (Source: Morin)
Answer: $\omega_1 = \sqrt{\frac{k}{m\phi}}$ and $\omega_2 = \sqrt{\frac{k}{m}\frac{1}{\phi}}$
Solution: Let $\theta$ be the angle the wheel has rotated, relative to the position where the spring's contact point is on the
ground. Let $\alpha$ be the clockwise angle subtended by the spring. Then the position and velocity of the mass on the end of
the spring are:
$$(x, y) = (R\theta - R\sin(\theta + \alpha),\ R - R\cos(\theta + \alpha))$$
$$(\dot{x}, \dot{y}) = (R\dot{\theta} - R(\dot{\theta} + \dot{\alpha})\cos(\theta + \alpha),\ R(\dot{\theta} + \dot{\alpha})\sin(\theta + \alpha))$$
We can show, by neglecting higher order terms that the speed is $v = R\dot{\alpha}$. Assuming small angles, the horizontal position
of the center of the wheel is $R\theta$, so the Lagrangian is:
$$L = \frac{m}{2}R^2\dot{\theta}^2 + \frac{m}{2}R^2\dot{\alpha}^2 + mgR\cos(\theta + \alpha) - \frac{k}{2}(R\alpha)^2$$
This gives the equations of motion to be:
$$\ddot{\theta} + \frac{g}{R}(\theta + \alpha) = 0$$
$$\ddot{\alpha} + \frac{g}{R}(\theta + \alpha) + \frac{k}{m}\alpha = 0$$
Letting $\omega_0 = \frac{g}{R} = \frac{k}{m}$, we can show similar to above that:
$$\omega = \omega_0\sqrt{\frac{5 \pm 1}{2}}$$

**Topic:** [[Oscillations & Waves]], [[Rotational Dynamics]]
**Metodi:** [[Simple Harmonic Motion Analysis (metodo)|Simple Harmonic Motion Analysis]], [[Differential Equations (metodo)|Differential Equations]], [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Spring (object)|Spring]], [[Wheel (object)|Wheel]]
**Fonte:** [Testo (PDF) — p.4](https://drive.google.com/file/d/1IF7PfLE9j_mBh0b02i3AtpLjGKEgUiH_/view)


<div class="qlang-split" data-lang="it"></div>

Problema 5 (Massa a molla sul bordo) Una massa $m$ può scorrere liberamente lungo il bordo liscio di una ruota di raggio $R$ che rotola senza strisciare sul suolo. La ruota è priva di massa, tranne per una massa $m$ posta al suo centro. La massa è collegata a una molla di lunghezza nulla con costante elastica $k$, e l'altra estremità della molla è fissata a un punto sul bordo. Si assuma che la molla sia vincolata a scorrere lungo il bordo e che la massa possa passare liberamente sopra il punto in cui la molla è fissata al bordo. Per il caso particolare in cui $g/R = k/m$, determinare la frequenza delle oscillazioni. (Fonte: Morin) Risposta: $\omega_1 = \sqrt{\frac{k}{m\phi}}$ e $\omega_2 = \sqrt{\frac{k}{m}\frac{1}{\phi}}$ Soluzione: Sia $\theta$ l'angolo di rotazione della ruota rispetto alla posizione in cui il punto di contatto della molla si trova sul suolo. Sia $\alpha$ l'angolo, in senso orario, sotteso dalla molla. Allora la posizione e la velocità della massa all'estremità della molla sono: $$(x, y) = (R\theta - R\sin(\theta + \alpha),\ R - R\cos(\theta + \alpha))$$ $$(\dot{x}, \dot{y}) = (R\dot{\theta} - R(\dot{\theta} + \dot{\alpha})\cos(\theta + \alpha),\ R(\dot{\theta} + \dot{\alpha})\sin(\theta + \alpha))$$ Possiamo dimostrare, trascurando i termini di ordine superiore, che la velocità è $v = R\dot{\alpha}$. Ipotizzando angoli piccoli, la posizione orizzontale del centro della ruota è $R\theta$, quindi il Lagrangiano è: $$L = \frac{m}{2}R^2\dot{\theta}^2 + \frac{m}{2}R^2\dot{\alpha}^2 + mgR\cos(\theta + \alpha) - \frac{k}{2}(R\alpha)^2$$ Ciò porta alle equazioni del moto: $$\ddot{\theta} + \frac{g}{R}(\theta + \alpha) = 0$$ $$\ddot{\alpha} + \frac{g}{R}(\theta + \alpha) + \frac{k}{m}\alpha = 0$$ Ponendo $\omega_0 = \frac{g}{R} = \frac{k}{m}$, possiamo dimostrare, in modo analogo a quanto sopra, che: $$\omega = \omega_0\sqrt{\frac{5 \pm 1}{2}}$$

**Topic:** [[Oscillations & Waves]], [[Rotational Dynamics]]
**Metodi:** [[Simple Harmonic Motion Analysis (metodo)|Simple Harmonic Motion Analysis]], [[Differential Equations (metodo)|Differential Equations]], [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Spring (object)|Spring]], [[Wheel (object)|Wheel]]
**Fonte:** [Testo (PDF) — p.4](https://drive.google.com/file/d/1IF7PfLE9j_mBh0b02i3AtpLjGKEgUiH_/view)



<span class="atom-split" id="q06" data-atom="q06" data-title="Russia · Il rapporto aureo — Quesito 6" data-tags="kg/prova,paese/Russia,comp/Russia,cluster/Meccanica,topic/newtonian-mechanics,topic/conservation-of-energy"></span>

<div class="qlang-switch" data-default="en"></div>



Problem 6 (Swirling on a Cone)
A fixed hollow frictionless cone is positioned with its tip pointing down. A particle is released from rest on the
inside surface.
After it has slid halfway down to the tip, it bounces elastically off a platform at a height $H$.
The platform is positioned at a $45^\circ$ angle along the surface of the cone, so the particle ends up being deflected
horizontally along the surface (into the page). The particle then swirls up and around the cone before coming
down. Measured from the tip of the cone, what is the ratio of the particle's maximum swirling height to the height
of the platform? (Source: Morin)
Answer: $h_\text{max}/H = \phi$
Solution: Conservation of energy tells us that it bounces off the platform at a speed $v_0 = \sqrt{2gH}$. If the angle of the
cone is $2\beta$, then conservation of angular momentum and energy from the platform to the top of the trajectory tells us:
$$mv_0(H\tan\beta) = mv(h_\text{max}\tan\beta) \Rightarrow v = (H/h_\text{max})v_0$$
$$\tfrac{1}{2}mv_0^2 + mgH = \tfrac{1}{2}mv^2 + mgh_\text{max} \Rightarrow v^2 = v_0^2 - 2g(y - H)$$
Solving for $h_\text{max}$ directly yields $h_\text{max} = \phi H$.

**Topic:** [[Newtonian Mechanics]], [[Conservation of Energy]]
**Metodi:** [[Energy Conservation Method (metodo)|Energy Conservation Method]], [[Conservation Laws (metodo)|Conservation Laws]], [[Torque & Angular Momentum Analysis (metodo)|Torque & Angular Momentum Analysis]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** —
**Fonte:** [Testo (PDF) — p.5](https://drive.google.com/file/d/1IF7PfLE9j_mBh0b02i3AtpLjGKEgUiH_/view)
**Risposta:** **\phi** · *risposta dedotta, non ufficiale*


<div class="qlang-split" data-lang="it"></div>

Problema 6 (Vortice su un cono) Un cono cavo fisso e privo di attrito è disposto con il vertice rivolto verso il basso. Una particella viene lasciata partire da ferma sulla superficie interna. Dopo essere scivolata a metà strada verso il vertice, rimbalza elasticamente contro una piattaforma posta a un'altezza $H$. La piattaforma è posizionata lungo la superficie del cono con un angolo $45^\circ$, cosicché la particella finisce per essere deviata orizzontalmente lungo la superficie (all'interno della pagina). La particella poi descrive un vortice verso l'alto e attorno al cono prima di scendere. Misurato a partire dal vertice del cono, qual è il rapporto tra l'altezza massima raggiunta dalla particella nel vortice e l'altezza della piattaforma? (Fonte: Morin) Risposta: $h_\text{max}/H = \phi$ Soluzione: La conservazione dell'energia ci dice che la particella rimbalza contro la piattaforma con una velocità $v_0 = \sqrt{2gH}$. Se l'angolo del cono è $2\beta$, allora la conservazione del momento angolare e dell'energia, dalla piattaforma fino al punto più alto della traiettoria, ci dicono: $$mv_0(H\tan\beta) = mv(h_\text{max}\tan\beta) \Rightarrow v = (H/h_\text{max})v_0$$ $$\tfrac{1}{2}mv_0^2 + mgH = \tfrac{1}{2}mv^2 + mgh_\text{max} \Rightarrow v^2 = v_0^2 - 2g(y - H)$$ Risolvendo direttamente rispetto a $h_\text{max}$ si ottiene $h_\text{max} = \phi H$.

**Topic:** [[Newtonian Mechanics]], [[Conservation of Energy]]
**Metodi:** [[Energy Conservation Method (metodo)|Energy Conservation Method]], [[Conservation Laws (metodo)|Conservation Laws]], [[Torque & Angular Momentum Analysis (metodo)|Torque & Angular Momentum Analysis]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** —
**Fonte:** [Testo (PDF) — p.5](https://drive.google.com/file/d/1IF7PfLE9j_mBh0b02i3AtpLjGKEgUiH_/view)
**Risposta:** **\phi** · *risposta dedotta, non ufficiale*



<span class="atom-split" id="q07" data-atom="q07" data-title="Russia · Il rapporto aureo — Quesito 7" data-tags="kg/prova,paese/Russia,comp/Russia,cluster/Meccanica,topic/rotational-dynamics,topic/newtonian-mechanics"></span>

<div class="qlang-switch" data-default="en"></div>



Problem 7 (Square Rotation)
A square lamina ABCD with one of its flat faces on a horizontal floor is sliding on the floor. At an instant, the
velocity vectors of the corners A and B are perpendicular to each other and the corner C is moving with a velocity
$v$ at an angle with vector $\vec{CD}$ such that the tangent of which is 0.5. Find the velocity of the midpoint P of the
side AB at this instant. (Source: Pathfinder)
Answer: $v_P = \phi v/2$ or $v_P = v/(2\phi)$
Solution: This problem, while it involves the golden ratio, is by no means "pretty" and I was unable to find an
explanation behind why the golden ratio shows up, besides pure coincidence. We begin with the condition that $\vec{v}_A\cdot\vec{v}_B = 0$,
which after expanding, eventually gives us:
$$v_\text{cm}^2 = v_{\text{cm},y}\,\omega a = 0$$
where $a$ is the side length and $\omega$ is the angular speed about the center of mass. Then, we use look at the motion of point
C by writing it in terms of:
$$\vec{v}_c = \left(v_{\text{cm},x} + \frac{\omega a}{2}\right)\hat{i} + \left(v_{\text{cm},y} + \frac{\omega a}{2}\right)\hat{j}$$
And using the condition that $\dfrac{v_{\text{cm},y} - \frac{\omega a}{2}}{v_{\text{cm},x} + \frac{\omega a}{2}} = \dfrac{1}{2}$ gives us our second equation:
$$2v_{\text{cm},y} - v_{\text{cm},x} = \frac{3\omega a}{2}$$
We want to relate $v_c$ with $v_{\text{cm},x}$ and $v_{\text{cm},y}$ via:
$$v^2 = (v_{\text{cm},x} + \omega a/2)^2 + (v_{\text{cm},y} - \omega a/2)^2$$
to get three equations, which after solving gives us all the relevant parameters to the motion of the square. We can then
use these information to determine $v_P = \phi v/2$ or $v_P = v/(2\phi)$

Problems in Relativity

**Topic:** [[Rotational Dynamics]], [[Newtonian Mechanics]]
**Metodi:** [[Torque & Angular Momentum Analysis (metodo)|Torque & Angular Momentum Analysis]], [[Vector Decomposition (metodo)|Vector Decomposition]], [[Free-Body Diagram (metodo)|Free-Body Diagram]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** —
**Fonte:** [Testo (PDF) — p.5](https://drive.google.com/file/d/1IF7PfLE9j_mBh0b02i3AtpLjGKEgUiH_/view)
**Risposta:** **φv/2 oppure v/(2φ)** \* · *risposta dubbia: presa dal PDF delle soluzioni, da confermare*


<div class="qlang-split" data-lang="it"></div>

Problema 7 (Rotazione di un quadrato) Una lamina quadrata ABCD, con una delle sue facce piane a contatto con un pavimento orizzontale, scorre sul pavimento. In un istante, i vettori velocità dei vertici A e B sono perpendicolari tra loro e il vertice C si muove con una velocità $v$ formante un angolo con il vettore $\vec{CD}$ tale che la sua tangente è 0,5. Determinare la velocità del punto medio P del lato AB in quell'istante. (Fonte: Pathfinder) Risposta: $v_P = \phi v/2$ oppure $v_P = v/(2\phi)$ Soluzione: Questo problema, pur coinvolgendo il rapporto aureo, non è affatto "bello" e non sono riuscito a trovare una spiegazione del motivo per cui compare il rapporto aureo, se non una pura coincidenza. Partiamo dalla condizione che $\vec{v}_A\cdot\vec{v}_B = 0$, la quale, dopo lo sviluppo, alla fine ci dà: $$v_\text{cm}^2 = v_{\text{cm},y}\,\omega a = 0$$ dove $a$ è la lunghezza del lato e $\omega$ è la velocità angolare attorno al centro di massa. Poi esaminiamo il moto del punto C esprimendolo in termini di: $$\vec{v}_c = \left(v_{\text{cm},x} + \frac{\omega a}{2}\right)\hat{i} + \left(v_{\text{cm},y} + \frac{\omega a}{2}\right)\hat{j}$$ E utilizzando la condizione che $\dfrac{v_{\text{cm},y} - \frac{\omega a}{2}}{v_{\text{cm},x} + \frac{\omega a}{2}} = \dfrac{1}{2}$ ci fornisce la seconda equazione: $$2v_{\text{cm},y} - v_{\text{cm},x} = \frac{3\omega a}{2}$$ Vogliamo mettere in relazione $v_c$ con $v_{\text{cm},x}$ e $v_{\text{cm},y}$ mediante: $$v^2 = (v_{\text{cm},x} + \omega a/2)^2 + (v_{\text{cm},y} - \omega a/2)^2$$ per ottenere tre equazioni, le quali, una volta risolte, ci forniscono tutti i parametri rilevanti per il moto del quadrato. Possiamo poi usare queste informazioni per determinare $v_P = \phi v/2$ oppure $v_P = v/(2\phi)$

Problemi nella relatività

**Topic:** [[Rotational Dynamics]], [[Newtonian Mechanics]]
**Metodi:** [[Torque & Angular Momentum Analysis (metodo)|Torque & Angular Momentum Analysis]], [[Vector Decomposition (metodo)|Vector Decomposition]], [[Free-Body Diagram (metodo)|Free-Body Diagram]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** —
**Fonte:** [Testo (PDF) — p.5](https://drive.google.com/file/d/1IF7PfLE9j_mBh0b02i3AtpLjGKEgUiH_/view)
**Risposta:** **φv/2 oppure v/(2φ)** \* · *risposta dubbia: presa dal PDF delle soluzioni, da confermare*



<span class="atom-split" id="q08" data-atom="q08" data-title="Russia · Il rapporto aureo — Quesito 8" data-tags="kg/prova,paese/Russia,comp/Russia,cluster/Meccanica,object/ball,topic/special-relativity"></span>

<div class="qlang-switch" data-default="en"></div>



Problem 8 (Ball on Train)
A train of proper length $L$ moves at speed $v$ with respect to the ground. When the front of the train passes a
tree on the ground, a ball is simultaneously (as measured in the ground frame) thrown from the back of the train
toward the front, with a speed $u$ with respect to the train. The ball hits the front simultaneously (as measured in
the train frame) with the tree passing the back of the train. What is the maximum value of $v$ such that this can
happen? (Source: Morin)
Answer: $v_\text{max} = \dfrac{c}{\phi}$
Solution: Let there be two clocks on the train. As the front of the train passes the tree, the clock at the front reads
$t = 0$. Due to the loss of simultaneity, the clock at the back will read $Lv/c^2$ (in the ground frame). If we switch to the
frame on the train, the ball will be thrown at a time $t = Lv/c^2$.
The tree has travelled a distance $v(Lv/c^2)$, and will reach the back of the train in a time $L(1 - v^2/c^2)/v$. This must
also be the time the ball takes to reach the front of the train, so:
$$\frac{L\,1 - v^2/c^2}{v} = \frac{L}{u} \Rightarrow u = \gamma^2 v$$
This value needs to be smaller than $c$ so we can solve for $v$ to be: $v < \dfrac{\sqrt{5} - 1}{2}$.

**Topic:** [[Special Relativity]]
**Metodi:** [[Lorentz Transformation (metodo)|Lorentz Transformation]], [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Ball (object)|Ball]]
**Fonte:** [Testo (PDF) — p.6](https://drive.google.com/file/d/1IF7PfLE9j_mBh0b02i3AtpLjGKEgUiH_/view)
**Risposta:** **c/\phi** · *risposta dedotta, non ufficiale*


<div class="qlang-split" data-lang="it"></div>

Problema 8 (Palla sul treno) Un treno di lunghezza propria $L$ si muove a velocità $v$ rispetto al suolo. Quando la parte anteriore del treno passa accanto a un albero sul suolo, una palla viene lanciata simultaneamente (misurato nel sistema di riferimento del suolo) dalla parte posteriore del treno verso quella anteriore, con una velocità $u$ rispetto al treno. La palla colpisce la parte anteriore simultaneamente (misurato nel sistema di riferimento del treno) al passaggio dell'albero accanto alla parte posteriore del treno. Qual è il valore massimo di $v$ per cui ciò può accadere? (Fonte: Morin) Risposta: $v_\text{max} = \dfrac{c}{\phi}$ Soluzione: Siano presenti due orologi sul treno. Quando la parte anteriore del treno passa accanto all'albero, l'orologio situato nella parte anteriore segna $t = 0$. A causa della perdita di simultaneità, l'orologio situato nella parte posteriore segnerà $Lv/c^2$ (nel sistema di riferimento del suolo). Se passiamo al sistema di riferimento del treno, la palla verrà lanciata in un istante $t = Lv/c^2$. L'albero ha percorso una distanza $v(Lv/c^2)$ e raggiungerà la parte posteriore del treno in un tempo $L(1 - v^2/c^2)/v$. Questo deve essere anche il tempo impiegato dalla palla per raggiungere la parte anteriore del treno, quindi: $$\frac{L\,1 - v^2/c^2}{v} = \frac{L}{u} \Rightarrow u = \gamma^2 v$$ Questo valore deve essere minore di $c$, così possiamo risolvere per $v$ ottenendo: $v < \dfrac{\sqrt{5} - 1}{2}$.

**Topic:** [[Special Relativity]]
**Metodi:** [[Lorentz Transformation (metodo)|Lorentz Transformation]], [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Ball (object)|Ball]]
**Fonte:** [Testo (PDF) — p.6](https://drive.google.com/file/d/1IF7PfLE9j_mBh0b02i3AtpLjGKEgUiH_/view)
**Risposta:** **c/\phi** · *risposta dedotta, non ufficiale*



<span class="atom-split" id="q09" data-atom="q09" data-title="Russia · Il rapporto aureo — Quesito 9" data-tags="kg/prova,paese/Russia,comp/Russia,cluster/Meccanica,object/rope-string,object/tank-container,topic/special-relativity,topic/conservation-of-momentum"></span>

<div class="qlang-switch" data-default="en"></div>



Problem 9 (Relativistic Leaky Bucket)
A massless string with an initial length $l$ with constant tension $T$ has one end attached to a wall and the other
end attached to a massless bucket containing an initial mass $M = \dfrac{Tl}{c^2}$ of sand. The bucket is released and on the
way to the wall, it leaks sand at a rate $\dfrac{dm}{dt} = \dfrac{M}{l}$. When is the momentum of the bucket at a maximum? (Source:
Morin)
Answer: $\ln(x/l) = -1/\phi$
Solution: The change in energy with respect to position is:
$$\frac{dE}{dx} = -T + \frac{E}{x}$$
Solving this differential equation, we get:
$$E(x) = Cx - Tx\ln(x/l)$$
where $C$ is a constant of integration. At $x = l$, the energy is $E = Mc^2$ so $B = Mc^2/l$. We can write the momentum as:
$$p = \sqrt{E^2 - m^2c^4} = \sqrt{E^2 - (Mx/l\,c^2)^2} = \sqrt{E^2 - T^2x^2}.$$
Substituting in the expression for $E(x)$, we can maximize the momentum when: $\ln(x/l) = -1/\phi$.

**Topic:** [[Special Relativity]], [[Conservation of Momentum]]
**Metodi:** [[Relativistic Energy-Momentum (metodo)|Relativistic Energy-Momentum]], [[Differential Equations (metodo)|Differential Equations]], [[Conservation Laws (metodo)|Conservation Laws]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Rope-String (object)|Rope/String]], [[Tank-Container (object)|Tank/Container]]
**Fonte:** [Testo (PDF) — p.6](https://drive.google.com/file/d/1IF7PfLE9j_mBh0b02i3AtpLjGKEgUiH_/view)


<div class="qlang-split" data-lang="it"></div>

Problema 9 (Secchio perforato relativistico) Una corda priva di massa, con lunghezza iniziale $l$ e tensione costante $T$, ha un'estremità fissata a un muro e l'altra estremità fissata a un secchio privo di massa che contiene una massa iniziale $M = \dfrac{Tl}{c^2}$ di sabbia. Il secchio viene lasciato cadere e, nel percorso verso il muro, perde sabbia a una velocità $\dfrac{dm}{dt} = \dfrac{M}{l}$. Quando la quantità di moto del secchio è massima? (Fonte: Morin) Risposta: $\ln(x/l) = -1/\phi$ Soluzione: La variazione di energia rispetto alla posizione è: $$\frac{dE}{dx} = -T + \frac{E}{x}$$ Risolvendo questa equazione differenziale, si ottiene: $$E(x) = Cx - Tx\ln(x/l)$$ dove $C$ è una costante di integrazione. Per $x = l$, l'energia è $E = Mc^2$, quindi $B = Mc^2/l$. Possiamo scrivere la quantità di moto come: $$p = \sqrt{E^2 - m^2c^4} = \sqrt{E^2 - (Mx/l\,c^2)^2} = \sqrt{E^2 - T^2x^2}.$$ Sostituendo nell'espressione per $E(x)$, possiamo massimizzare la quantità di moto quando: $\ln(x/l) = -1/\phi$.

**Topic:** [[Special Relativity]], [[Conservation of Momentum]]
**Metodi:** [[Relativistic Energy-Momentum (metodo)|Relativistic Energy-Momentum]], [[Differential Equations (metodo)|Differential Equations]], [[Conservation Laws (metodo)|Conservation Laws]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Rope-String (object)|Rope/String]], [[Tank-Container (object)|Tank/Container]]
**Fonte:** [Testo (PDF) — p.6](https://drive.google.com/file/d/1IF7PfLE9j_mBh0b02i3AtpLjGKEgUiH_/view)



<span class="atom-split" id="q10" data-atom="q10" data-title="Russia · Il rapporto aureo — Quesito 10" data-tags="kg/prova,paese/Russia,comp/Russia,cluster/Meccanica,object/photon,topic/special-relativity,topic/conservation-of-momentum"></span>

<div class="qlang-switch" data-default="en"></div>



Problem 10 (Photon Decay)
A mass $m$ moving at a speed $v$ decays into two photons. One photon moves perpendicular to the original direction,
and the other photon moves off at an angle $\theta$, as shown. If the resulting angle is $\tan\theta = 1/2$, determine the initial
speed $v$. (Source: Morin)
Answer: $v = \dfrac{c}{\phi}$
Solution: Let the energy of the bottom and top photons be $E$ and $\gamma mc^2 - E$ respectively. Conservation of momentum
gives $p_x = \gamma mv$ and $p_y = E/c$ for the top photon. Since $E^2 = p^2c^2$, we get:
$$(E/c)^2 = p_x^2 + p_y^2 \Rightarrow E = \frac{mc^2}{2\gamma}$$
Since $p_y/p_x = 1/2$, we can expand $\gamma$ and solve for $v$ to be:
$$v/c = \frac{\sqrt{5} - 1}{2}$$

Electromagnetism

**Topic:** [[Special Relativity]], [[Conservation of Momentum]]
**Metodi:** [[Relativistic Energy-Momentum (metodo)|Relativistic Energy-Momentum]], [[Conservation Laws (metodo)|Conservation Laws]], [[Photon Energy Relation (metodo)|Photon Energy Relation]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Photon (object)|Photon]]
**Fonte:** [Testo (PDF) — p.7](https://drive.google.com/file/d/1IF7PfLE9j_mBh0b02i3AtpLjGKEgUiH_/view)
**Risposta:** **c/\phi** · *risposta dedotta, non ufficiale*


<div class="qlang-split" data-lang="it"></div>

Problema 10 (Decadimento di un fotone) Una massa $m$ che si muove con velocità $v$ decade in due fotoni. Un fotone si muove perpendicolarmente alla direzione iniziale, mentre l'altro fotone si allontana con un angolo $\theta$, come mostrato. Se l'angolo risultante è $\tan\theta = 1/2$, determina la velocità iniziale $v$. (Fonte: Morin) Risposta: $v = \dfrac{c}{\phi}$ Soluzione: Siano $E$ e $\gamma mc^2 - E$ rispettivamente le energie del fotone inferiore e di quello superiore. La conservazione della quantità di moto fornisce $p_x = \gamma mv$ e $p_y = E/c$ per il fotone superiore. Poiché $E^2 = p^2c^2$, otteniamo: $$(E/c)^2 = p_x^2 + p_y^2 \Rightarrow E = \frac{mc^2}{2\gamma}$$ Poiché $p_y/p_x = 1/2$, possiamo sviluppare $\gamma$ e risolvere rispetto a $v$ ottenendo: $$v/c = \frac{\sqrt{5} - 1}{2}$$

Elettromagnetismo

**Topic:** [[Special Relativity]], [[Conservation of Momentum]]
**Metodi:** [[Relativistic Energy-Momentum (metodo)|Relativistic Energy-Momentum]], [[Conservation Laws (metodo)|Conservation Laws]], [[Photon Energy Relation (metodo)|Photon Energy Relation]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Photon (object)|Photon]]
**Fonte:** [Testo (PDF) — p.7](https://drive.google.com/file/d/1IF7PfLE9j_mBh0b02i3AtpLjGKEgUiH_/view)
**Risposta:** **c/\phi** · *risposta dedotta, non ufficiale*



<span class="atom-split" id="q11" data-atom="q11" data-title="Russia · Il rapporto aureo — Quesito 11" data-tags="kg/prova,paese/Russia,comp/Russia,cluster/Meccanica,object/electron,topic/electrostatics"></span>

<div class="qlang-switch" data-default="en"></div>



Problem 11 (Zero Energy)
Find a geometric arrangement of one proton and two electrons are colinear and the potential energy of the system
is zero. What is the ratio of the distance between the left two particles and the right two particles? (Source:
Purcell)
Answer: $\phi$ or $1/\phi$
Solution: Suppose the three charges $q_1$, $q_2$, and $q_3$ are located at distances $x = 0$, $x = 1$, and $x = a$ respectively. Then
the energy of the system would be:
$$\frac{q_1q_3}{a} + \frac{q_2q_3}{b - 1} + \frac{q_1q_2}{1} = 0$$
Letting $q_1 = +e$ and $q_2 = q_3 = -e$, we get:
$$\frac{1}{a} + 1 = \frac{1}{a - 1}$$
The root is therefore $a = \phi$

**Topic:** [[Electrostatics]]
**Metodi:** [[Coulomb's Law (metodo)|Coulomb's Law]], [[Electric Potential Method (metodo)|Electric Potential Method]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Electron (object)|Electron]]
**Fonte:** [Testo (PDF) — p.7](https://drive.google.com/file/d/1IF7PfLE9j_mBh0b02i3AtpLjGKEgUiH_/view)
**Risposta:** **\phi \mathrm{ or } 1/\phi**


<div class="qlang-split" data-lang="it"></div>

Problema 11 (Energia Zero) Trovare una disposizione geometrica in cui un protone e due elettroni siano collineari e l'energia potenziale del sistema sia nulla. Qual è il rapporto tra la distanza tra le due particelle a sinistra e la distanza tra le due particelle a destra? (Fonte: Purcell) Risposta: $\phi$ oppure $1/\phi$ Soluzione: Si supponga che le tre cariche $q_1$, $q_2$ e $q_3$ si trovino alle distanze $x = 0$, $x = 1$ e $x = a$ rispettivamente. Allora l'energia del sistema sarebbe: $$\frac{q_1q_3}{a} + \frac{q_2q_3}{b - 1} + \frac{q_1q_2}{1} = 0$$ Ponendo $q_1 = +e$ e $q_2 = q_3 = -e$, si ottiene: $$\frac{1}{a} + 1 = \frac{1}{a - 1}$$ La radice è quindi $a = \phi$

**Topic:** [[Electrostatics]]
**Metodi:** [[Coulomb's Law (metodo)|Coulomb's Law]], [[Electric Potential Method (metodo)|Electric Potential Method]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Electron (object)|Electron]]
**Fonte:** [Testo (PDF) — p.7](https://drive.google.com/file/d/1IF7PfLE9j_mBh0b02i3AtpLjGKEgUiH_/view)
**Risposta:** **\phi \mathrm{ or } 1/\phi**



<span class="atom-split" id="q12" data-atom="q12" data-title="Russia · Il rapporto aureo — Quesito 12" data-tags="kg/prova,paese/Russia,comp/Russia,cluster/Meccanica,object/point-charge,object/conducting-sphere,topic/electrostatics"></span>

<div class="qlang-switch" data-default="en"></div>



Problem 12 (Zero Force from Sphere)
A point charge $Q$ is located a distance $r > R$ from the center of a nongrounded conducting spherical shell with
radius $R$ and net charge that is also $Q$. At what distance from the center should we place the charge such that
the force is zero? (Source: Purcell)
Answer: $r = R\phi$
Solution: This problem is solved by applying the method of image charges. If we let $r = nR$, then it is well known that
we can create the necessary boundary conditions by placing an image charge $q = -Q/n$ located a distance $R/n$ from the
center of the shell and an additional image charge $(1 + 1/n)Q$ located at the center of the shell. The net field is thus:
$$E = \frac{(1 + 1/n)Q}{(nR)^2} + \frac{-Q/n}{(n - 1/n)^2R^2}$$
which equals zero when $n = \phi$.

**Topic:** [[Electrostatics]]
**Metodi:** [[Electric Potential Method (metodo)|Electric Potential Method]], [[Coulomb's Law (metodo)|Coulomb's Law]], [[Symmetry Argument (metodo)|Symmetry Argument]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Point Charge (object)|Point Charge]], [[Conducting Sphere (object)|Conducting Sphere]]
**Fonte:** [Testo (PDF) — p.8](https://drive.google.com/file/d/1IF7PfLE9j_mBh0b02i3AtpLjGKEgUiH_/view)


<div class="qlang-split" data-lang="it"></div>

Problema 12 (Forza nulla da una sfera) Una carica puntiforme $Q$ si trova a una distanza $r > R$ dal centro di una cavità sferica conduttrice non messa a terra, di raggio $R$ e con carica netta anch'essa $Q$. A quale distanza dal centro si deve collocare la carica affinché la forza sia nulla? (Fonte: Purcell) Risposta: $r = R\phi$ Soluzione: Questo problema si risolve applicando il metodo delle cariche immagine. Se poniamo $r = nR$, allora è ben noto che possiamo creare le condizioni al contorno necessarie collocando una carica immagine $q = -Q/n$ a una distanza $R/n$ dal centro della cavità e un'ulteriore carica immagine $(1 + 1/n)Q$ al centro della cavità. Il campo risultante è quindi: $$E = \frac{(1 + 1/n)Q}{(nR)^2} + \frac{-Q/n}{(n - 1/n)^2R^2}$$, che è uguale a zero quando $n = \phi$.

**Topic:** [[Electrostatics]]
**Metodi:** [[Electric Potential Method (metodo)|Electric Potential Method]], [[Coulomb's Law (metodo)|Coulomb's Law]], [[Symmetry Argument (metodo)|Symmetry Argument]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Point Charge (object)|Point Charge]], [[Conducting Sphere (object)|Conducting Sphere]]
**Fonte:** [Testo (PDF) — p.8](https://drive.google.com/file/d/1IF7PfLE9j_mBh0b02i3AtpLjGKEgUiH_/view)



<span class="atom-split" id="q13" data-atom="q13" data-title="Russia · Il rapporto aureo — Quesito 13" data-tags="kg/prova,paese/Russia,comp/Russia,cluster/Meccanica,object/resistor,object/wire,topic/circuits"></span>

<div class="qlang-switch" data-default="en"></div>



Problem 13 (Infinite Resistances)
Determine the resistance between terminals A and B in each of the infinite resistors shown below where each
resistor has a resistance of $r$. (Source: Purcell)
Answer: a) $R = \phi r$ b) $R = \phi/r$
Solution: The circuits here are self similar so it shouldn't be surprising that the golden ratio shows up. Let $R$ be the
resistance from A to B. To solve (a) we can simply cut the wires past the first vertical resistor, then replace the rest of
the circuit with a resistor $R$ (similar to the very first example in the introduction). This gives:
$$R = r + \frac{rR}{r + R}$$
Solving gives $R = \phi r$. Part (b) and the following example are extremely similar so they are left as an exercise to the
reader.

**Topic:** [[Circuits]]
**Metodi:** [[Equivalent Circuit Reduction (metodo)|Equivalent Circuit Reduction]], [[Kirchhoff's Laws (metodo)|Kirchhoff's Laws]]
**Competenze:** [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Resistor (object)|Resistor]], [[Wire (object)|Wire]]
**Fonte:** [Testo (PDF) — p.9](https://drive.google.com/file/d/1IF7PfLE9j_mBh0b02i3AtpLjGKEgUiH_/view)


<div class="qlang-split" data-lang="it"></div>

Problema 13 (Resistenze Infinite) Determinare la resistenza tra i morsetti A e B in ciascuno dei circuiti infiniti di resistori mostrati di seguito, dove ogni resistore ha una resistenza di $r$. (Fonte: Purcell) Risposta: a) $R = \phi r$ b) $R = \phi/r$ Soluzione: I circuiti qui sono autosimili, quindi non dovrebbe sorprendere che compaia il rapporto aureo. Sia $R$ la resistenza da A a B. Per risolvere il caso (a), possiamo semplicemente tagliare i fili oltre il primo resistore verticale, poi sostituire il resto del circuito con un resistore $R$ (in modo simile al primo esempio dell'introduzione). Si ottiene: $$R = r + \frac{rR}{r + R}$$ Risolvendo si ottiene $R = \phi r$. La parte (b) e l'esempio seguente sono estremamente simili, perciò vengono lasciati come esercizio per il lettore.

**Topic:** [[Circuits]]
**Metodi:** [[Equivalent Circuit Reduction (metodo)|Equivalent Circuit Reduction]], [[Kirchhoff's Laws (metodo)|Kirchhoff's Laws]]
**Competenze:** [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Resistor (object)|Resistor]], [[Wire (object)|Wire]]
**Fonte:** [Testo (PDF) — p.9](https://drive.google.com/file/d/1IF7PfLE9j_mBh0b02i3AtpLjGKEgUiH_/view)



<span class="atom-split" id="q14" data-atom="q14" data-title="Russia · Il rapporto aureo — Quesito 14" data-tags="kg/prova,paese/Russia,comp/Russia,cluster/Meccanica,object/resistor,topic/circuits"></span>

<div class="qlang-switch" data-default="en"></div>



Problem 14 (Another Infinite Bridge)
Determine the resistance between the legs of the ladder if each resistor has a resistance $r$. (Source: Physics Brawl)
Answer: $R = \phi r$
Solution: Again, we can simply use the self similarity principle and obtain the exact same result as before.

**Topic:** [[Circuits]]
**Metodi:** [[Equivalent Circuit Reduction (metodo)|Equivalent Circuit Reduction]], [[Kirchhoff's Laws (metodo)|Kirchhoff's Laws]]
**Competenze:** [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Resistor (object)|Resistor]]
**Fonte:** [Testo (PDF) — p.10](https://drive.google.com/file/d/1IF7PfLE9j_mBh0b02i3AtpLjGKEgUiH_/view)
**Risposta:** **ϕr**


<div class="qlang-split" data-lang="it"></div>

Il problema 14 (Un altro ponte infinito)
Determinare la resistenza tra le gambe della scala se ogni resistente ha una resistenza $r$. (Fonte: Physics Brawl)
Risposta: $R = \phi r$
Soluzione: Ancora una volta, possiamo semplicemente usare il principio di somiglianza di sé e ottenere lo stesso risultato esatto come prima.

**Topic:** [[Circuits]]
**Metodi:** [[Equivalent Circuit Reduction (metodo)|Equivalent Circuit Reduction]], [[Kirchhoff's Laws (metodo)|Kirchhoff's Laws]]
**Competenze:** [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Resistor (object)|Resistor]]
**Fonte:** [Testo (PDF) — p.10](https://drive.google.com/file/d/1IF7PfLE9j_mBh0b02i3AtpLjGKEgUiH_/view)
**Risposta:** **ϕr**



<span class="atom-split" id="q15" data-atom="q15" data-title="Russia · Il rapporto aureo — Quesito 15" data-tags="kg/prova,paese/Russia,comp/Russia,cluster/Meccanica,object/resistor,topic/circuits"></span>

<div class="qlang-switch" data-default="en"></div>



Problem 15 (Infinite Triangles)
In the diagram below, each segment represents a resistor $r$. Suppose that we extend this pattern such that there
are an infinite number of triangles (which spiral out of the page to prevent bumping into each other). What is the
effective resistance between A and B? (Source: Purcell)
Answer: $R = \phi r$
Solution: Let us consider constructing such a circuit. We will begin with only two resistors such that their resistance is
$2R$. We then add in a third (to make a triangle). This gives a resistance $(2/3)R$. We continue adding resistors one by
one and we see it follows the pattern (omitting the factor of $R$):
$$\frac{2}{1},\ \frac{2}{3},\ \frac{5}{3},\ \frac{5}{8},\ \frac{13}{21},\ \frac{34}{55}$$
which appear to be going in order of the Fibonacci sequence. Thus the ratio will eventually converge to $\phi$.

**Topic:** [[Circuits]]
**Metodi:** [[Equivalent Circuit Reduction (metodo)|Equivalent Circuit Reduction]], [[Kirchhoff's Laws (metodo)|Kirchhoff's Laws]]
**Competenze:** [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Resistor (object)|Resistor]]
**Fonte:** [Testo (PDF) — p.10](https://drive.google.com/file/d/1IF7PfLE9j_mBh0b02i3AtpLjGKEgUiH_/view)
**Risposta:** **ϕr**


<div class="qlang-split" data-lang="it"></div>

Problema 15 (Triangoli infiniti) Nel diagramma sottostante, ogni segmento rappresenta una resistenza $r$. Supponiamo di estendere questo schema in modo da avere un numero infinito di triangoli (che si avvolgono a spirale uscendo dalla pagina per evitare di scontrarsi). Qual è la resistenza equivalente tra A e B? (Fonte: Purcell) Risposta: $R = \phi r$ Soluzione: Consideriamo la costruzione di un tale circuito. Inizieremo con solo due resistenze, ciascuna con resistenza $2R$. Aggiungeremo poi una terza resistenza (per formare un triangolo). Ciò dà una resistenza $(2/3)R$. Continuiamo ad aggiungere resistenze una alla volta e vediamo che segue lo schema (omettendo il fattore $R$): $$\frac{2}{1},\ \frac{2}{3},\ \frac{5}{3},\ \frac{5}{8},\ \frac{13}{21},\ \frac{34}{55}$$, che sembrano seguire l'ordine della successione di Fibonacci. Pertanto, il rapporto convergerà infine a $\phi$.

**Topic:** [[Circuits]]
**Metodi:** [[Equivalent Circuit Reduction (metodo)|Equivalent Circuit Reduction]], [[Kirchhoff's Laws (metodo)|Kirchhoff's Laws]]
**Competenze:** [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Resistor (object)|Resistor]]
**Fonte:** [Testo (PDF) — p.10](https://drive.google.com/file/d/1IF7PfLE9j_mBh0b02i3AtpLjGKEgUiH_/view)
**Risposta:** **ϕr**



<span class="atom-split" id="q16" data-atom="q16" data-title="Russia · Il rapporto aureo — Quesito 16" data-tags="kg/prova,paese/Russia,comp/Russia,cluster/Meccanica,object/capacitor,object/inductor,topic/circuits,topic/oscillations-e-waves"></span>

<div class="qlang-switch" data-default="en"></div>



Problem 16 (Natural Frequencies)
Determine the largest two natural frequencies of the circuit shown below. Let $C_1 \ll C_2$, and $L_1 \ll L_2$. (Source:
Physics Cup 2012)
Answer: $\omega_1 = \dfrac{\phi}{\sqrt{L_1C_1}}$ and $\omega_2 = \dfrac{1}{\phi\sqrt{L_1C_1}}$
See the solutions here. We can choose to brute force the problem via complex impedances, but we can also draw an
analog to springs, as shown in the link. For example, the first scenario is exactly identical to problem 4!

**Topic:** [[Circuits]], [[Oscillations & Waves]]
**Metodi:** [[Kirchhoff's Laws (metodo)|Kirchhoff's Laws]], [[Simple Harmonic Motion Analysis (metodo)|Simple Harmonic Motion Analysis]], [[Equivalent Circuit Reduction (metodo)|Equivalent Circuit Reduction]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]]
**Objects:** [[Capacitor (object)|Capacitor]], [[Inductor (object)|Inductor]]
**Fonte:** [Testo (PDF) — p.11](https://drive.google.com/file/d/1IF7PfLE9j_mBh0b02i3AtpLjGKEgUiH_/view)


<div class="qlang-split" data-lang="it"></div>

Problema 16 (Frequenze naturali) Determinare le due frequenze naturali più elevate del circuito mostrato di seguito. Sia $C_1 \ll C_2$, e $L_1 \ll L_2$. (Fonte: Physics Cup 2012) Risposta: $\omega_1 = \dfrac{\phi}{\sqrt{L_1C_1}}$ e $\omega_2 = \dfrac{1}{\phi\sqrt{L_1C_1}}$ Vedi le soluzioni qui. Possiamo scegliere di risolvere il problema per forza bruta tramite impedenze complesse, ma possiamo anche tracciare un'analogia con le molle, come mostrato nel link. Ad esempio, il primo scenario è esattamente identico al problema 4!

**Topic:** [[Circuits]], [[Oscillations & Waves]]
**Metodi:** [[Kirchhoff's Laws (metodo)|Kirchhoff's Laws]], [[Simple Harmonic Motion Analysis (metodo)|Simple Harmonic Motion Analysis]], [[Equivalent Circuit Reduction (metodo)|Equivalent Circuit Reduction]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]]
**Objects:** [[Capacitor (object)|Capacitor]], [[Inductor (object)|Inductor]]
**Fonte:** [Testo (PDF) — p.11](https://drive.google.com/file/d/1IF7PfLE9j_mBh0b02i3AtpLjGKEgUiH_/view)
