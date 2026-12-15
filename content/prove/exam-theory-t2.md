---
title: IPhO 2024 — Teorica — T2
tipo: prova
tags:
  - kg/prova
  - paese/international
  - comp/IPhO
description: >-
  IPhO 2024 — Teorica — T2: 1 quesito (International, Internazionale). Argomenti
  principali: Electrostatics, Modern-Quantum Physics, Oscillations & Waves.
---
<div class="atom-reader" data-prova="exam-theory-t2"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="IPhO 2024 — Teorica — T2 — Quesito 1" data-tags="kg/prova,paese/International,comp/IPhO,tipo-gara/individuale,livello/internazionale,difficolta/5,multidisciplina/multi,topic/electrostatics,topic/oscillations-e-waves,topic/modern-quantum-physics,argomento/meccanica,object/point-charge,object/atom,object/photon"></span>

<div class="qlang-switch" data-default="it"></div>



Intrappolare ioni e raffreddare atomi

Negli ultimi decenni intrappolare e raffreddare atomi e ioni è stato un tema che ha attratto i fisici, e diversi premi Nobel sono andati a lavori di questo campo. Nella prima parte si studia una tecnica per intrappolare ioni, la trappola di Paul. Wolfgang Paul e Hans Dehmelt ricevettero metà del premio Nobel per la fisica del 1989 per questo lavoro. Poi si studia il raffreddamento Doppler, uno dei lavori citati nel comunicato del premio Nobel per la fisica del 1997 a Steven Chu, Claude Cohen-Tannoudji e William Daniel Phillips, «per lo sviluppo di metodi per raffreddare e intrappolare atomi con la luce laser».

## A. La trappola di Paul

Con i soli campi elettrostatici non si può creare un equilibrio stabile per una particella carica. Un punto di equilibrio stabile per gli ioni richiede tecniche più elaborate. La trappola di Paul è una di queste.

Si consideri un anello di carica, di raggio $R$ e densità lineare di carica positiva uniforme $\lambda$. Una carica puntiforme positiva $Q$, di massa $m$, è posta nel centro dell'anello.

Figura 1. Anello carico positivamente, con densità lineare uniforme $\lambda$ e raggio $R$. L'origine del sistema di coordinate è nel centro dell'anello.

Punti: 30. Tempo: 5,0 ore. IPhO 2024, teoria, inglese (ufficiale).

**A-1**

a) In coordinate cartesiane $(x, y, z)$, ricavare il campo elettrico dell'anello carico in un intorno del centro, al primo ordine in $x/R$, $y/R$ e $z/R$.

b) Trovare la frequenza angolare delle piccole oscillazioni della particella carica attorno al centro dell'anello, nelle direzioni in cui esiste un equilibrio stabile.

1,5 pt

Per intrappolare la carica $Q$ in tutte le direzioni si vogliono applicare campi alternati, così da ottenere un equilibrio dinamico. Si assuma che la densità di carica sia

$$\lambda = \lambda_0 + u \cos \Omega t,$$

dove $\lambda_0$, $u$ e $\Omega$ sono regolabili. Si trascurino gli effetti radiativi. L'equazione del moto per piccoli spostamenti dal centro dell'anello, lungo la direzione perpendicolare al piano dell'anello, risulta

$$\ddot{z} = (+k^2 + a\Omega^2 \cos \Omega t)\, z. \qquad (1)$$

**A-2**

Scrivere $a$ e $k$ in funzione dei parametri noti.

0,4 pt

Si cerca una soluzione approssimata dell'equazione (1) con le ipotesi $a \ll 1$, $\Omega \gg k$ e $a\Omega^2 \gg k^2$. Con queste ipotesi la soluzione si può spezzare in due parti,

$$z(t) = p(t) + q(t),$$

dove $p(t)$ varia lentamente e $q(t)$ è una componente di piccola ampiezza che varia in fretta e ha media nulla. In altre parole, $p(t)$ si può ritenere costante su poche oscillazioni di $q(t)$ (figura 2).

Figura 2. Una soluzione tipica dell'equazione del moto della particella carica: $p(t)$ dà il moto d'insieme, $q(t)$ le piccole oscillazioni attorno a quella traiettoria. L'ellisse a destra è un ingrandimento di un tratto della traiettoria.

**A-3**

a) Con le approssimazioni dette, trovare l'equazione del moto di $q(t)$ in funzione di $a$, $\Omega$ e $p$.

b) Risolvere questa equazione con condizioni iniziali adatte alle proprietà richieste di $q(t)$.

1,8 pt

**A-4**

a) Usando l'effetto medio della componente che varia in fretta, ottenere un'equazione efficace del moto per $p(t)$.

b) Studiare la stabilità del punto di equilibrio e trovare la condizione di equilibrio stabile.

1,5 pt

Si assuma $\lambda_0 = 8 \times 10^{-9}\,\mathrm{C/m}$ e $R = 10\,\mathrm{cm}$. Si vuole usare il dispositivo per intrappolare un atomo ionizzato una volta, 100 volte più pesante di un atomo di idrogeno.

**A-5**

Calcolare $k$. Assumere $a = 0{,}04$ e stimare la frequenza più piccola necessaria a stabilizzare il moto di questo ione. Usare i dati in fondo al quesito.

0,4 pt

## B. Raffreddamento Doppler

Può essere necessario raffreddare un atomo o uno ione intrappolato. Si assuma che un atomo intrappolato di massa $m$ abbia due livelli energetici con differenza di energia $E_0 = \hbar \omega_A$. Gli elettroni nel livello inferiore possono assorbire un fotone e passare al livello superiore; dopo un tempo $\tau$ tornano al livello inferiore ed emettono un fotone con frequenza prevalentemente nell'intervallo $[\omega_A - \Gamma,\ \omega_A + \Gamma]$.

**B-1**

Usare il principio di indeterminazione di Heisenberg per trovare $\Gamma$.

0,5 pt

Con un ragionamento analogo, se si illumina l'atomo intrappolato con un laser e la frequenza angolare del laser, $\omega_L$, cade nell'intervallo $[\omega_A - \Gamma,\ \omega_A + \Gamma]$, l'atomo può assorbire il fotone. Si assuma che $\omega_L$ sia di poco inferiore a $\omega_A$. Per un certo dispositivo, il tasso di assorbimento di fotoni da parte di un atomo, nel riferimento dell'atomo, è quello della figura 3. Il fotone assorbito viene riemesso in una direzione casuale. Per semplificare, il problema è unidimensionale: gli atomi si muovono solo lungo $x$, e la luce laser li illumina sia da sinistra sia da destra. Nel riferimento dell'atomo la luce ha frequenza più alta o più bassa a causa del moto. Poiché la velocità $v$ degli atomi è molto piccola, si tengono solo i termini di ordine $v/c$ e si trascurano i termini di ordine superiore. Inoltre $m \gg \hbar \omega_A / c^2$, così la velocità dell'atomo quasi non cambia dopo l'assorbimento del fotone. Anche lo spostamento di frequenza per effetto Doppler è piccolo rispetto a $\omega_A - \omega_L$, e la funzione $s$ nel diagramma della figura 3 si può approssimare con la retta

$$s(\omega) = s_L + \alpha(\omega - \omega_L),$$

dove $s$ è il numero di fotoni assorbiti per unità di tempo, $s_L$ è il valore di $s$ per $\omega = \omega_L$, e $\alpha$ è la pendenza della tangente alla curva in $\omega_L$. La frequenza del fotone riemesso è quasi uguale a quella del fotone incidente, ma l'emissione avviene con uguale probabilità nel verso positivo o negativo di $x$. All'ordine considerato le due frequenze coincidono. L'intero processo si considera nel riferimento dell'atomo.

Figura 3. Tasso di assorbimento di fotoni in funzione della frequenza, per una data trappola. La frequenza che corrisponde alla differenza di energia fra i due livelli atomici è $\omega_A$; la frequenza del laser, di poco inferiore, è $\omega_L$.

**B-2**

a) L'atomo intrappolato si muove con velocità $v = v_x$ nel riferimento del laboratorio. Nel riferimento dell'atomo, calcolare il tasso di urti dei fotoni incidenti da ciascuna delle due direzioni (indicati con $s_+$ e $s_-$) e il tasso di assorbimento di quantità di moto in ciascuna direzione (indicati con $\pi_+$ e $\pi_-$).

b) Determinare la forza efficace sull'atomo in funzione di $v$, $k_L = \omega_L/c$, $\hbar$ e $\alpha$, nel riferimento del laboratorio. Assumere $s_L \ll \alpha \omega_L$.

1,7 pt

Si vuole la temperatura più bassa ottenibile con questa tecnica. Si assuma che la velocità di un certo atomo sia stata ridotta esattamente a zero e che, in quell'istante, l'atomo assorba un fotone (incidente da una delle due direzioni) e lo riemetta a caso in una delle due direzioni, con frequenza quasi uguale. Il processo avviene una volta ogni $\tau$.

**B-3**

Considerando la quantità di moto dell'atomo dopo un processo del genere, nei due esiti possibili, calcolare la potenza media assorbita dall'atomo.

1,0 pt

**B-4**

Considerare la forza calcolata in B-2 e calcolare la potenza ceduta. Poi calcolare il valore medio di $v^2$ all'equilibrio. Con la teoria cinetica dei gas, stimare la temperatura degli atomi.

0,8 pt

**B-5**

Stimare questa temperatura per un atomo 100 volte più pesante di un atomo di idrogeno. Usare i dati in fondo al quesito.

0,4 pt

Massa dell'atomo di idrogeno e carica dell'elettrone: dati in fondo al testo ufficiale.

**Topic:** [[Electrostatics]], [[Oscillations & Waves]], [[Modern-Quantum Physics]]
**Metodi:** [[Coulomb's Law (metodo)|Coulomb's Law]], [[Differential Equations (metodo)|Differential Equations]], [[Simple Harmonic Motion Analysis (metodo)|Simple Harmonic Motion Analysis]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]], [[Photon Energy Relation (metodo)|Photon Energy Relation]], [[Kinetic Theory of Gases (metodo)|Kinetic Theory of Gases]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Point Charge (object)|Point Charge]], [[Atom (object)|Atom]], [[Photon (object)|Photon]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/15quwBvA77DcSkUJrGOe9Yzq_f4p3CnkM/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/16il1lSEyRaHe7Leh01FP_4NqeWr2YAv_/view)


<div class="qlang-split" data-lang="en"></div>

Trapping Ions and Cooling Atoms In recent decades, trapping and cooling atoms and ions has been a fascinating topic for physicists, with several Nobel prizes awarded for work in this area. In the first part of this question, we will explore a technique for trapping ions, known as the "Paul trap". Wolfgang Paul and Hans Dehmelt received one half of the 1989 Nobel Prize in Physics for this work. Next, we investigate the Doppler cooling technique, one of the works cited in the press release for the 1997 Nobel Prize in Physics awarded to Steven Chu, Claude Cohen-Tannoudji, and William Daniel Phillips "for developments of methods to cool and trap atoms with laser light".
A. The Paul Trap
It is known that with electrostatic fields, it is not possible to create a stable equilibrium for a charged particle. Therefore, creating a stable equilibrium point for ions requires more sophisticated techniques. The Paul trap is one of these techniques. Consider a ring of charge with a radius and a uniform positive linear charge density . A positive point charge with mass is placed at the center of the ring. Figure 1 - A positively charged ring with a uniform linear charge density and radius : the origin of the coordinate system is at the center of the ring. R $\lambda$ Q m $\lambda$ R Points: 30 Time: 5.0 Hours IPhO 2024 Theory, English (Official) Page 6 of 16

A-1
a) In Cartesian coordinates
, obtain the electric field due to the charged ring in the vicinity of the ring’s center to first order in , , and .
b) Find the angular frequency of small oscillations of the charged particle
around the center of the ring in the directions for which a stable equilibrium exists. 1.5 pt In order to trap the charge fully, we would like to apply alternating fields to produce a dynamic equilibrium. Assume that the charge density is in which , , and are adjustable. We shall ignore radiative effects. Then the equation of motion for small displacements from the center of the ring, along the direction perpendicular to the plane of the ring will turn out to be: (1) A-2 Write and in terms of the known parameters. 0.4 pt We would like to obtain an approximate solution to Equation (1) by making the following simplifying assumptions: , , and . With these assumptions, it can be shown that the solution of this equation can be split into two parts: , where is a slowly varying component and is a small-amplitude rapidly-varying component with a mean value of zero. In other words, may be assumed constant over a few oscillations of (see Figure 2). (x, y, z) x/R y/R z/R Q $\lambda$ = $\lambda0$ + u cos $\Omega t$ $\lambda0$ u $\Omega$ ̈z = (+k2 + $a\Omega2$ cos $\Omega t)z$ a k a $\ll1 \Omega \gg k$ $a\Omega2 \gg k2$ z(t) = p(t) + q(t) p(t) q(t) p(t) q(t) Points: 30 Time: 5.0 Hours IPhO 2024 Theory, English (Official) Page 7 of 16

Figure 2 - A typical solution for the equation of motion of the charged particle: it gives the overall motion and represents small oscillations around this trajectory. The ellipse on the right is a magnification of a part of this trajectory. A-3
a) Using the approximations stated above, find the equation of motion for
in terms of , , and .
b) Find the solution of this equation by considering appropriate initial
Conditions corresponding to the required properties of this function. 1.8 pt A-4
a) Using the mean effect of the rapidly varying component and obtain an
Effective equation of motion for .
b) Investigate the stability of the equilibrium point and find the condition
for a stable equilibrium. 1.5 pt Assume that and . We would like to use this device to trap a singly ionized atom times heavier than a hydrogen atom. A-5 Calculate . Assume and estimate the smallest frequency required to stabilize the motion of this ion. Use the data given at the end of the question. 0.4 pt p(t) q(t) q(t) a $\Omega$ p p(t) $\lambda0$ = 8 $\times 10-9$ C/m R = 10 cm 100 k a = 0. 04 Points: 30 Time: 5.0 Hours IPhO 2024 Theory, English (Official) Page 8 of 16

B. Doppler Cooling
It may be necessary to cool a trapped atom or ion. Assume that a trapped atom of mass has two energy levels with an energy difference of . Electrons in the lower level may absorb a photon and jump to the higher level, but after a period they will return to the lower level and emit a photon with a frequency predominantly within . B-1 Use Heisenberg's uncertainty principle to find . 0.5 pt By similar reasoning, when we shine laser light on the trapped atom, if the angular frequency of the laser, , falls within the interval , the atom may absorb the photon. Assume that the frequency of the laser light is slightly lower than . For a particular device, the rate of photon absorption by an atom in the reference frame of the atom is given in Figure 3. The absorbed photon is then re-emitted in a random direction. To make things simple, we consider the problem in one dimension, i.e. We assume that the atoms can only move in the direction, and that the laser light shines on them from both the left and the right. In the atom's reference frame, the light has a higher or lower frequency due to the motion of the atoms. Since the velocity of the atoms is very small, we only include terms of order and ignore all the higher-order terms. Moreover, we have that the velocity of the atom hardly changes after absorbing the photon. Also, the change in frequency due to the Doppler effect is so small compared to , that the function for in the diagram of Figure 3 may be approximated by the following linear function: where is the number of absorbed photons per unit time, is the value of for , and is the slope of the line tangent to the curve at . The frequency of the re-emitted photon is almost equal to the frequency of the incident photon, but it is emitted with equal probability in the positive or negative direction. In fact, up to the order considered here, the two frequencies are identical. Note that we are considering the whole process in the atom's reference frame. m E0 = $\hbar\omega A$ $\tau$ $[\omega A -\Gamma$, $\omega A$ + $\Gamma]$ $\Gamma$ $\omega L$ $[\omega A -\Gamma$, $\omega A$ + $\Gamma]$ $\omega L$ $\omega A$ x v v/c m $\ggħ\omega A/c2$ $\omega A -\omega L$ s $s(\omega$) = sL + $\alpha(\omega -\omega L$) s sL s $\omega$ = $\omega L$ $\alpha$ $\omega L$ x Points: 30 Time: 5.0 Hours IPhO 2024 Theory, English (Official) Page 9 of 16

Figure 3 - The rate of photon absorption as a function of frequency for a particular trap: the frequency corresponding to the energy difference between the two atomic levels is indicated by , and the slightly smaller frequency of the laser is indicated by . B-2
a) Assume that the trapped atom is moving with a velocity,
in the lab frame. In the frame of reference of the atom, calculate the collision rate of the photons, incident from each of the two directions, with the atoms (denoted by and ) and the rate of absorption of momentum in each direction (denoted by and ).
b) Determine the effective force on the atom as a function of ,
, , and , in the reference frame of the laboratory. Assume , 1.7 pt We would like to find the lowest temperature that can be achieved using this technique. Assume that the velocity of a particular atom has been reduced to zero exactly, and at this very moment it absorbs a photon (incident from any of the two directions), and re-emits the photon randomly in any of the two directions, with almost the same frequency. Assume that this process happens once every units of time. B-3 Considering the momentum of the atom after such a process for the two possible outcomes, calculate the average power absorbed by the atom. 1.0 pt $\omega A$ $\omega L$ v = vx s+ $s-$ $\pi+$ $\pi-$ v kL = $\omega L/c$ ħ $\alpha$ sL $\ll\alpha\omega L$ $\tau$ Points: 30 Time: 5.0 Hours IPhO 2024 Theory, English (Official) Page 10 of 16

B-4 Consider the force calculated in Task B-2 and calculate the output power. Then, calculate the average value of at equilibrium. Using your knowledge of the kinetic theory of gases, estimate the temperature of the atoms. 0.8 pt B-5 Estimate this temperature for an atom 100 times heavier than a hydrogen atom. Assume that , , and . 0.4 pt mass of hydrogen atom: charge of an electron:

**Topic:** [[Electrostatics]], [[Oscillations & Waves]], [[Modern-Quantum Physics]]
**Metodi:** [[Coulomb's Law (metodo)|Coulomb's Law]], [[Differential Equations (metodo)|Differential Equations]], [[Simple Harmonic Motion Analysis (metodo)|Simple Harmonic Motion Analysis]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]], [[Photon Energy Relation (metodo)|Photon Energy Relation]], [[Kinetic Theory of Gases (metodo)|Kinetic Theory of Gases]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Point Charge (object)|Point Charge]], [[Atom (object)|Atom]], [[Photon (object)|Photon]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/15quwBvA77DcSkUJrGOe9Yzq_f4p3CnkM/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/16il1lSEyRaHe7Leh01FP_4NqeWr2YAv_/view)
