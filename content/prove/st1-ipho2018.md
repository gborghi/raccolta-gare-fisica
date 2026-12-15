---
title: IPhO 2018 — Teorica — T1
tipo: prova
tags:
  - kg/prova
  - paese/international
  - comp/IPhO
description: >-
  IPhO 2018 — Teorica — T1: 1 quesito (International, Internazionale). Argomenti
  principali: Astrophysics, Gravitation, Oscillations & Waves.
---
<div class="atom-reader" data-prova="st1-ipho2018"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="IPhO 2018 — Teorica — T1 — Quesito 1" data-tags="kg/prova,paese/International,comp/IPhO,tipo-gara/individuale,livello/internazionale,difficolta/5,multidisciplina/multi,topic/gravitation,topic/astrophysics,topic/oscillations-e-waves,argomento/meccanica,object/black-hole"></span>

<div class="qlang-switch" data-default="en"></div>



Solutions to Theory Problem 1
LIGO-GW150914
(V. Cardoso, C. Herdeiro)
July 15, 2018
v6.0

GW150914 (10 points)

**Part A. Newtonian (conservative) orbits (3.0 points)**

A.1 Apply Newton's law to mass $M_1$:

$$M_1 \frac{d^2\vec{r}_1}{dt^2} = G\frac{M_1 M_2}{|\vec{r}_2 - \vec{r}_1|^2}\frac{\vec{r}_2 - \vec{r}_1}{|\vec{r}_2 - \vec{r}_1|} . \quad (1)$$

Use, from eq. (1) of the question sheet

$$\vec{r}_2 = -\frac{M_1}{M_2}\vec{r}_1 , \quad (2)$$

in eq. (1) above, to obtain

$$\frac{d^2\vec{r}_1}{dt^2} = -\frac{G M_2^3}{(M_1 + M_2)^2 r_1^2}\frac{\vec{r}_1}{r_1} . \quad (3)$$

A.1
$$n = 3, \qquad \alpha = \frac{G M_2^3}{(M_1 + M_2)^2} .$$
1.0pt

A.2 The total energy of the system is the sum of the two kinetic energies plus the gravitational potential energy. For circular motions, the linear velocity of each of the masses reads

$$|\vec{v}_1| = r_1\Omega , \qquad |\vec{v}_2| = r_2\Omega , \quad (4)$$

Thus, the total energy is

$$E = \frac{1}{2}(M_1 r_1^2 + M_2 r_2^2)\Omega^2 - \frac{G M_1 M_2}{L} , \quad (5)$$

Now,

$$(M_1 r_1 - M_2 r_2)^2 = 0 \quad \Rightarrow \quad M_1 r_1^2 + M_2 r_2^2 = \mu L^2 . \quad (6)$$

Thus,

$$E = \frac{1}{2}\mu L^2\Omega^2 - \frac{G M\mu}{L} . \quad (7)$$

A.2
$$A(\mu, \Omega, L) = \frac{1}{2}\mu L^2\Omega^2 .$$
1.0pt

A.3 Energy (3) of the question sheet can be interpreted as describing a system of a mass $\mu$ in a circular orbit with angular velocity $\Omega$, radius $L$, around a mass $M$ (at rest). Equating the gravitational acceleration to the centripetal acceleration:

$$G\frac{M}{L^2} = \Omega^2 L . \quad (8)$$

This is indeed Kepler's third law (for circular orbits). Then, from (7),

$$E = -\frac{1}{2}G\frac{M\mu}{L} . \quad (9)$$

A.3
$$\beta = -\frac{1}{2} .$$
1.0pt

**Part B - Introducing relativistic dissipation (7.0 points)**

B.1 Some simple trigonometry for the $x, y$ motion of the masses (in an appropriate Cartesian system) yields:

$$(x_1, y_1) = r_1(\cos(\Omega t), \sin(\Omega t)) , \qquad (x_2, y_2) = -r_2(\cos(\Omega t), \sin(\Omega t)) . \quad (10)$$

Then,

$$Q_{ij} = \frac{M_1 r_1^2 + M_2 r_2^2}{2}\begin{pmatrix} \frac{4}{3}\cos^2(\Omega t) - \frac{2}{3}\sin^2(\Omega t) & 2\sin(\Omega t)\cos(\Omega t) & 0 \\ 2\sin(\Omega t)\cos(\Omega t) & \frac{4}{3}\sin^2(\Omega t) - \frac{2}{3}\cos^2(\Omega t) & 0 \\ 0 & 0 & -\frac{2}{3} \end{pmatrix} , \quad (11)$$

or, using some simple trigonometry and (6),

$$Q_{ij} = \frac{\mu L^2}{2}\begin{pmatrix} \frac{1}{3} + \cos 2\Omega t & \sin 2\Omega t & 0 \\ \sin 2\Omega t & \frac{1}{3} - \cos 2\Omega t & 0 \\ 0 & 0 & -\frac{2}{3} \end{pmatrix} . \quad (12)$$

B.1
$$k = 2\Omega , \quad a_1 = a_2 = \frac{1}{3}, a_3 = -\frac{2}{3}, \quad b_1 = 1, b_2 = -1, b_3 = 0 , c_{12} = c_{21} = 1, c_{ij}^{\text{otherwise}} = 0 .$$
1.0pt

B.2 First take the derivatives:

$$\frac{d^3 Q_{ij}}{dt^3} = 4\Omega^3\mu L^2\begin{pmatrix} \sin 2\Omega t & -\cos 2\Omega t & 0 \\ -\cos 2\Omega t & -\sin 2\Omega t & 0 \\ 0 & 0 & 0 \end{pmatrix} . \quad (13)$$

Then perform the sum:

$$\frac{dE}{dt} = \frac{G}{5c^5}(4\Omega^3\mu L^2)^2[2\sin^2(2\Omega t) + 2\cos^2(2\Omega t)] = \frac{32}{5}\frac{G}{c^5}\mu^2 L^4\Omega^6 . \quad (14)$$

B.2
$$\xi = \frac{32}{5} .$$
1.0pt

B.3 Now we assume a sequency of Keplerian orbits, with decreasing energy, which is being taken from the system by the GWs.

First, from (9), differentiating with respect to time,

$$\frac{dE}{dt} = \frac{G M\mu}{2L^2}\frac{dL}{dt} , \quad (15)$$

Since this loss of energy is due to GWs, we equate it with (minus) the luminosity of GWs, given by (14)

$$\frac{G M\mu}{2L^2}\frac{dL}{dt} = -\frac{32}{5}\frac{G}{c^5}\mu^2 L^4\Omega^6 . \quad (16)$$

We can eliminate the $L$ and $dL/dt$ dependence in this equation in terms of $\Omega$ and $d\Omega/dt$, by using Kepler's third law (8), which relates:

$$L^3 = G\frac{M}{\Omega^2} , \qquad \frac{dL}{dt} = -\frac{2}{3}\frac{L}{\Omega}\frac{d\Omega}{dt} . \quad (17)$$

Substituting in (16), we obtain:

$$\left(\frac{d\Omega}{dt}\right)^3 = \left(\frac{96}{5}\right)^3\frac{\Omega^{11}}{c^{15}}G^5\mu^3 M^2 \equiv \left(\frac{96}{5}\right)^3\frac{\Omega^{11}}{c^{15}}(G M_c)^5 . \quad (18)$$

B.3
$$M_c = (\mu^3 M^2)^{1/5} .$$
1.0pt

B.4 Angular and cycle frequencies are related as $\Omega = 2\pi f$. From the information provided above: GWs have a frequency which is twice as large as the orbital frequency, we have

$$\frac{\Omega}{2\pi} = \frac{f_\text{GW}}{2} . \quad (19)$$

Formula (10) of the question sheet has the form

$$\frac{d\Omega}{dt} = \chi\Omega^{11/3} , \qquad \chi \equiv \frac{96}{5}\frac{(G M_c)^{5/3}}{c^5} . \quad (20)$$

Thus, from (11) of the question sheet

$$\Omega(t)^{-8/3} = \frac{8}{3}\chi(t_0 - t) , \quad (21)$$

or, using (20) and the definition of $\chi$ gives

$$f_\text{GW}^{-8/3}(t) = \frac{(8\pi)^{8/3}}{5}\left(\frac{G M_c}{c^3}\right)^{5/3}(t_0 - t) . \quad (22)$$

B.4
$$p = 1 .$$
2.0pt

B.5 From the figure, we consider the two $\Delta t$'s as half periods. Thus, the (cycle) GW frequency is $f_\text{GW} = 1/(2\Delta t)$. Then, the four given points allow us to compute the frequency at the mean time of the two intervals as

| | $t_\text{AB}$ | $t_\text{CD}$ |
|---|---|---|
| $t$ (s) | 0.0045 | 0.037 |
| $f_\text{GW}$ (Hz) | $(2 \times 0.009)^{-1}$ | $(2 \times 0.006)^{-1}$ |

Now, using (22) we have two pairs of $(f_\text{GW}, t)$ values for two unknowns $(t_0, M_c)$. Expressing (22) for both $t_\text{AB}$ and $t_\text{CD}$ and dividing the two equations we obtain:

$$t_0 = \frac{A t_\text{CD} - t_\text{AB}}{A - 1} , \qquad A \equiv \left(\frac{f_\text{GW}(t_\text{AB})}{f_\text{GW}(t_\text{CD})}\right)^{-8/3} . \quad (23)$$

Replacing by the numerical values, $A \simeq 2.95$ and $t_0 \simeq 0.054$ s. Now we can use (22) for either of the two values $t_\text{AB}$ or $t_\text{CD}$ and determine $M_c$. One obtains for the chirp mass

$$M_c \simeq 6 \times 10^{31}\ \text{kg} \simeq 30 \times M_\odot . \quad (24)$$

Thus, the total mass $M$ is

$$M = 4^{3/5} M_c \simeq 69 \times M_\odot . \quad (25)$$

This result is actually remarkably close to the best estimates using the full theory of General Relativity! [Even though the actual objects do not have precisely equal masses and the theory we have just used is not valid very close to the collision.]

B.5
$$M_c \simeq 30 \times M_\odot , \qquad M \simeq 69 \times M_\odot .$$
1.0pt

B.6 From (8), Kepler's law states that $L = (G M/\Omega^2)^{1/3}$. The second pair of points highlighted in the plot correspond to the cycle prior to merger. Thus, we use (19) to obtain the orbital angular velocity at $t_\text{CD}$:

$$\Omega_{t_\text{CD}} \sim 2.6 \times 10^2\ \text{rad/s} . \quad (26)$$

Then, using the total mass (25) we find

$$L \sim 5 \times 10^2\ \text{km} . \quad (27)$$

Thus, these objects have a maximum radius of $R_\text{max} \sim 250$ km. Hence they have over 30 times more mass and,

$$\frac{R_\odot}{R_\text{max}} \sim 3 \times 10^3 \quad (28)$$

they are 3000 times smaller than the Sun and!

Their linear velocity is

$$v_\text{col} = \frac{L}{2}\Omega \simeq 7 \times 10^4\ \text{km/s} . \quad (29)$$

They are moving at over 20% of the velocity of light!

B.6
$$L_\text{collision} \sim 5 \times 10^2\ \text{km} , \qquad \frac{R_\odot}{R_\text{max}} \sim 3 \times 10^3 , \qquad \frac{v_\text{col}}{c} \sim 0.2 .$$
1.0pt

**Topic:** [[Gravitation]], [[Astrophysics]], [[Oscillations & Waves]]
**Metodi:** [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Kepler's Laws (metodo)|Kepler's Laws]], [[Energy Conservation Method (metodo)|Energy Conservation Method]], [[Calculus-Integration (metodo)|Calculus-Integration]], [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Differential Equations (metodo)|Differential Equations]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Experimental Data Analysis (competenza)|Experimental Data Analysis]]
**Objects:** [[Black Hole (object)|Black Hole]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/11c0r8t1cXz2tA3dTHX_hM49Co4ErkEu6/view)


<div class="qlang-split" data-lang="it"></div>

Soluzioni al Problema Teorico 1 LIGO-GW150914 (V. Cardoso, C. Herdeiro) 15 luglio 2018 v6.0

GW150914 (10 punti)

**Parte A. Orbite newtoniane (conservative) (3,0 punti)**

A.1 Applica la legge di Newton alla massa $M_1$:

$$M_1 \frac{d^2\vec{r}_1}{dt^2} = G\frac{M_1 M_2}{|\vec{r}_2 - \vec{r}_1|^2}\frac{\vec{r}_2 - \vec{r}_1}{|\vec{r}_2 - \vec{r}_1|} . \quad (1)$$

Utilizzare, a partire dall'eq. (1) del foglio delle domande

$$\vec{r}_2 = -\frac{M_1}{M_2}\vec{r}_1 , \quad (2)$$

nell'eq. (1) sopra, per ottenere

$$\frac{d^2\vec{r}_1}{dt^2} = -\frac{G M_2^3}{(M_1 + M_2)^2 r_1^2}\frac{\vec{r}_1}{r_1} . \quad (3)$$

A.1
$$n = 3, \qquad \alpha = \frac{G M_2^3}{(M_1 + M_2)^2} .$$ 1.0pt

A.2 L'energia totale del sistema è la somma delle due energie cinetiche più l'energia potenziale gravitazionale. Per i moti circolari, la velocità lineare di ciascuna delle masse è data da

$$|\vec{v}_1| = r_1\Omega , \qquad |\vec{v}_2| = r_2\Omega , \quad (4)$$

Pertanto, l'energia totale è

$$E = \frac{1}{2}(M_1 r_1^2 + M_2 r_2^2)\Omega^2 - \frac{G M_1 M_2}{L} , \quad (5)$$

Ora,

$$(M_1 r_1 - M_2 r_2)^2 = 0 \quad \Rightarrow \quad M_1 r_1^2 + M_2 r_2^2 = \mu L^2 . \quad (6)$$

Pertanto,

$$E = \frac{1}{2}\mu L^2\Omega^2 - \frac{G M\mu}{L} . \quad (7)$$

A.2
$$A(\mu, \Omega, L) = \frac{1}{2}\mu L^2\Omega^2 .$$ 1.0pt

A.3 L'Energia (3) della scheda delle domande può essere interpretata come descrizione di un sistema costituito da una massa $\mu$ in orbita circolare con velocità angolare $\Omega$, raggio $L$, attorno a una massa $M$ (a riposo). Uguagliando l'accelerazione di gravità all'accelerazione centripeta:

$$G\frac{M}{L^2} = \Omega^2 L . \quad (8)$$

Questa è effettivamente la terza legge di Keplero (per le orbite circolari). Poi, da (7),

$$E = -\frac{1}{2}G\frac{M\mu}{L} . \quad (9)$$

A.3
$$\beta = -\frac{1}{2} .$$ 1.0pt

**Parte B - Introduzione alla dissipazione relativistica (7,0 punti)**

B.1 Una semplice trigonometria per il moto $x, y$ delle masse (in un sistema cartesiano appropriato) fornisce:

$$(x_1, y_1) = r_1(\cos(\Omega t), \sin(\Omega t)) , \qquad (x_2, y_2) = -r_2(\cos(\Omega t), \sin(\Omega t)) . \quad (10)$$

Poi,

$$Q_{ij} = \frac{M_1 r_1^2 + M_2 r_2^2}{2}\begin{pmatrix} \frac{4}{3}\cos^2(\Omega t) - \frac{2}{3}\sin^2(\Omega t) & 2\sin(\Omega t)\cos(\Omega t) & 0 \\ 2\sin(\Omega t)\cos(\Omega t) & \frac{4}{3}\sin^2(\Omega t) - \frac{2}{3}\cos^2(\Omega t) & 0 \\ 0 & 0 & -\frac{2}{3} \end{pmatrix} , \quad (11)$$

oppure, usando un po' di trigonometria semplice e (6),

$$Q_{ij} = \frac{\mu L^2}{2}\begin{pmatrix} \frac{1}{3} + \cos 2\Omega t & \sin 2\Omega t & 0 \\ \sin 2\Omega t & \frac{1}{3} - \cos 2\Omega t & 0 \\ 0 & 0 & -\frac{2}{3} \end{pmatrix} . \quad (12)$$

B.1
$$k = 2\Omega , \quad a_1 = a_2 = \frac{1}{3}, a_3 = -\frac{2}{3}, \quad b_1 = 1, b_2 = -1, b_3 = 0 , c_{12} = c_{21} = 1, c_{ij}^{\text{otherwise}} = 0 .$$ 1.0pt

B.2 Prima calcola le derivate:

$$\frac{d^3 Q_{ij}}{dt^3} = 4\Omega^3\mu L^2\begin{pmatrix} \sin 2\Omega t & -\cos 2\Omega t & 0 \\ -\cos 2\Omega t & -\sin 2\Omega t & 0 \\ 0 & 0 & 0 \end{pmatrix} . \quad (13)$$

Poi esegui la somma:

$$\frac{dE}{dt} = \frac{G}{5c^5}(4\Omega^3\mu L^2)^2[2\sin^2(2\Omega t) + 2\cos^2(2\Omega t)] = \frac{32}{5}\frac{G}{c^5}\mu^2 L^4\Omega^6 . \quad (14)$$

B.2
$$\xi = \frac{32}{5} .$$ 1.0pt

B.3 Ora supponiamo una successione di orbite kepleriane, con energia decrescente, energia che viene sottratta al sistema dalle onde gravitazionali.

Innanzitutto, da (9), derivando rispetto al tempo,

$$\frac{dE}{dt} = \frac{G M\mu}{2L^2}\frac{dL}{dt} , \quad (15)$$

Poiché questa perdita di energia è dovuta alle GW, la equipariamo a (meno) la luminosità delle GW, data da (14).

$$\frac{G M\mu}{2L^2}\frac{dL}{dt} = -\frac{32}{5}\frac{G}{c^5}\mu^2 L^4\Omega^6 . \quad (16)$$

Possiamo eliminare la dipendenza da $L$ e $dL/dt$ in questa equazione in termini di $\Omega$ e $d\Omega/dt$, utilizzando la terza legge di Keplero (8), che mette in relazione:

$$L^3 = G\frac{M}{\Omega^2} , \qquad \frac{dL}{dt} = -\frac{2}{3}\frac{L}{\Omega}\frac{d\Omega}{dt} . \quad (17)$$

Sostituendo in (16), otteniamo:

$$\left(\frac{d\Omega}{dt}\right)^3 = \left(\frac{96}{5}\right)^3\frac{\Omega^{11}}{c^{15}}G^5\mu^3 M^2 \equiv \left(\frac{96}{5}\right)^3\frac{\Omega^{11}}{c^{15}}(G M_c)^5 . \quad (18)$$

B.3
$$M_c = (\mu^3 M^2)^{1/5} .$$ 1.0pt

B.4 Le frequenze angolari e cicliche sono correlate come $\Omega = 2\pi f$. Dalle informazioni fornite sopra: le GW hanno una frequenza pari al doppio della frequenza orbitale; abbiamo

$$\frac{\Omega}{2\pi} = \frac{f_\text{GW}}{2} . \quad (19)$$

La formula (10) del foglio delle domande ha la forma

$$\frac{d\Omega}{dt} = \chi\Omega^{11/3} , \qquad \chi \equiv \frac{96}{5}\frac{(G M_c)^{5/3}}{c^5} . \quad (20)$$

Pertanto, da (11) del foglio delle domande

$$\Omega(t)^{-8/3} = \frac{8}{3}\chi(t_0 - t) , \quad (21)$$

oppure, utilizzando (20) e la definizione di $\chi$, si ottiene

$$f_\text{GW}^{-8/3}(t) = \frac{(8\pi)^{8/3}}{5}\left(\frac{G M_c}{c^3}\right)^{5/3}(t_0 - t) . \quad (22)$$

B.4
$$p = 1 .$$ 2.0pt

B.5 Dalla figura, consideriamo i due $\Delta t$ come semiperiodi. Pertanto, la frequenza (del ciclo) GW è $f_\text{GW} = 1/(2\Delta t)$. Poi, i quattro punti forniti ci permettono di calcolare la frequenza nel tempo medio dei due intervalli come

| | $t_\text{AB}$ | $t_\text{CD}$ |
|---|---|---|
| $t$ (s) | 0.0045 | 0.037 |
| $f_\text{GW}$ (Hz) | $(2 \times 0.009)^{-1}$ | $(2 \times 0.006)^{-1}$ |

Ora, utilizzando (22), abbiamo due coppie di valori di $(f_\text{GW}, t)$ per due incognite $(t_0, M_c)$. Esprimendo (22) sia per $t_\text{AB}$ sia per $t_\text{CD}$ e dividendo le due equazioni, otteniamo:

$$t_0 = \frac{A t_\text{CD} - t_\text{AB}}{A - 1} , \qquad A \equiv \left(\frac{f_\text{GW}(t_\text{AB})}{f_\text{GW}(t_\text{CD})}\right)^{-8/3} . \quad (23)$$

Sostituendo con i valori numerici, $A \simeq 2.95$ e $t_0 \simeq 0.054$ s. Ora possiamo usare (22) per uno qualsiasi dei due valori $t_\text{AB}$ o $t_\text{CD}$ e determinare $M_c$. Si ottiene per la massa di chirp

$$M_c \simeq 6 \times 10^{31}\ \text{kg} \simeq 30 \times M_\odot . \quad (24)$$

Pertanto, la massa totale $M$ è

$$M = 4^{3/5} M_c \simeq 69 \times M_\odot . \quad (25)$$

Questo risultato è in realtà sorprendentemente vicino alle migliori stime ottenute utilizzando la teoria completa della Relatività Generale! [Anche se gli oggetti reali non hanno masse esattamente uguali e la teoria che abbiamo appena utilizzato non è valida molto vicino alla collisione.]

B.5
$$M_c \simeq 30 \times M_\odot , \qquad M \simeq 69 \times M_\odot .$$ 1.0pt

B.6 Da (8), la legge di Keplero afferma che $L = (G M/\Omega^2)^{1/3}$. La seconda coppia di punti evidenziata nel grafico corrisponde al ciclo precedente alla fusione. Pertanto, utilizziamo (19) per ottenere la velocità angolare orbitale in $t_\text{CD}$:

$$\Omega_{t_\text{CD}} \sim 2.6 \times 10^2\ \text{rad/s} . \quad (26)$$

Poi, utilizzando la massa totale (25), otteniamo

$$L \sim 5 \times 10^2\ \text{km} . \quad (27)$$

Pertanto, questi oggetti hanno un raggio massimo di $R_\text{max} \sim 250$ km. Di conseguenza, hanno una massa oltre 30 volte superiore e,

$$\frac{R_\odot}{R_\text{max}} \sim 3 \times 10^3 \quad (28)$$

Sono 3000 volte più piccoli del Sole e!

La loro velocità lineare è

$$v_\text{col} = \frac{L}{2}\Omega \simeq 7 \times 10^4\ \text{km/s} . \quad (29)$$

Si stanno muovendo a oltre il 20% della velocità della luce!

B.6
$$L_\text{collision} \sim 5 \times 10^2\ \text{km} , \qquad \frac{R_\odot}{R_\text{max}} \sim 3 \times 10^3 , \qquad \frac{v_\text{col}}{c} \sim 0.2 .$$ 1.0pt

**Topic:** [[Gravitation]], [[Astrophysics]], [[Oscillations & Waves]]
**Metodi:** [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Kepler's Laws (metodo)|Kepler's Laws]], [[Energy Conservation Method (metodo)|Energy Conservation Method]], [[Calculus-Integration (metodo)|Calculus-Integration]], [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Differential Equations (metodo)|Differential Equations]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Experimental Data Analysis (competenza)|Experimental Data Analysis]]
**Objects:** [[Black Hole (object)|Black Hole]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/11c0r8t1cXz2tA3dTHX_hM49Co4ErkEu6/view)
