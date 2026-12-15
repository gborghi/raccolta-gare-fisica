---
title: APhO 2012 — Teorica
tipo: prova
tags:
  - kg/prova
  - paese/asia
  - comp/APhO
description: >-
  APhO 2012 — Teorica: 3 quesiti (Asia, Internazionale). Argomenti principali:
  Astrophysics, Electromagnetic Induction, Electromagnetism.
---
<div class="atom-reader" data-prova="apho_2012_theory"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="APhO 2012 — Teorica — Quesito 1" data-tags="kg/prova,paese/Asia,comp/APhO,topic/electromagnetic-induction,argomento/elettromagnetismo,difficolta/5,multidisciplina/mono,object/magnetic-dipole,object/pipe-tube,object/magnet,topic/electromagnetism"></span>

<div class="qlang-switch" data-default="en"></div>



**The Drag on a Falling Magnet**

A clear and detailed discussion on eddy currents was first provided by the British physicist Sir James H. Jeans (1877–1946) in his celebrated book *The mathematical theory of electricity and magnetism* (1925). The present problem is based on electricity and magnetism.

A small size magnet with dipole moment of magnitude $p$ and mass $m$ is dropped through a very long vertically held non-magnetic metallic tube as shown in Fig. (1) (figure is not to scale). In general the fall is governed by

$$
m\ddot{z} = mg - k\dot{z} \tag{1}
$$

Here $g$ is the acceleration due to gravity. Note that the damping parameter $k$ is due to the generation of eddy currents in the tube.

![[APhO_2012_theory_Q1_p1_f1.png]]
*Figure 1*

**I.1** Obtain the terminal velocity ($v_T$) of the magnet. **[0.5 point]**

**I.2** Obtain $z(t)$, i.e. position of the magnet at time $t$. Take $v(t=0)=0$ and $z(t=0)=0$. **[1.0 point]**

We shall attempt to understand the dynamics of the fall. In order to do this we consider in part (I.3) – part (I.8) a simplified problem of the magnet falling axially towards a fixed non-magnetic metallic ring of radius $a$, resistance $R$ and inductance $L$ as shown in Fig. (2). In this problem, we shall ignore radiation effects.

In our case it is convenient to change the reference coordinates to a set of cylindrical ones $(\rho, \varphi, z)$ as shown in Fig. (2) where $z$-axis is the ring axis, the magnet is initially at rest at the origin and the center of the ring is at distance $z_0$ from the origin. Cartesian axes $(x, y, z)$ are also shown in the figure. The magnet has dipole moment $p$ in the positive $z$ direction ($\vec{p} = p\,\hat{k}$) where $\hat{k}$ is unit vector in $z$ direction. We will assume that during the fall, magnetic moment remains in the same direction. The axial component ($B_z$) and radial component ($B_\rho$) of the magnetic field at an arbitrary point $(\rho, \varphi, z)$ when the magnet is at the origin are given by

$$B_z = \frac{\mu_0}{4\pi}\,\frac{p}{(\rho^2 + z^2)^{3/2}}\left[\frac{3z^2}{\rho^2 + z^2} - 1\right]$$

$$B_\rho = \frac{\mu_0}{4\pi}\,\frac{3pz\rho}{(\rho^2 + z^2)^{5/2}}$$

where $\mu_0$ is the permeability of free space.

![[APhO_2012_theory_Q1_p1_f2.png]]
*Figure 2*

**I.3** Let the instantaneous speed of the magnet be $v$. Obtain the magnitude of the induced emf ($e_i$) in the ring. **[1.5 points]**

**I.4** This emf will give rise to an induced current ($i$) in the ring. Obtain the magnitude of the instantaneous electromagnetic force ($f_{em}$) on the ring in terms of $i$. **[1.0 point]**

**I.5** What is the magnitude of the force on the magnet due to this ring? **[0.5 point]**

**I.6** Express the emf in the ring in terms of $L$, $R$ and $i$. Do not solve for $i$. **[0.5 point]**

**I.7** As the magnet falls it loses gravitational potential energy. Identify the three main forms of energy into which the gravitational potential energy is converted and write down the expressions you would use to calculate each of the three contributions. **[1.0 point]**

**I.8** Does the magnetic field of the magnet do any work in this process? Tick in the appropriate box. **[0.5 point]**

Next we will estimate the damping parameter $k$ due to the pipe (see Eq. (1)). Take an infinitely long pipe with radius $a$, small thickness $w$, and electrical conductivity $\sigma$. For this and later part, we take inductance of the pipe to be negligible. It would help if you considered the pipe to be made of many rings each of height $\Delta z'$, radius $a$, small thickness $w$ and electrical conductivity $\sigma$ (see Fig. (3)). For simplicity, the two ends of the pipe are at $z = -\infty$ and at $z = \infty$, respectively.

**I.9** Obtain the resistance of an individual ring. **[0.5 point]**

![[APhO_2012_theory_Q1_p2_f3.png]]
*Figure 3*

**I.10** Obtain the damping parameter $k$ due to the entire pipe in terms of $p$, $\sigma$ and geometrical parameters of the ring. Since each ring is very thin, you may take magnetic field to be constant over the thickness of the ring and equal to $B_\rho(\rho = a)$. Assume that at an instant $t$, the magnet has a coordinate $z(t)$ with an instantaneous speed $\dot{z}$. You should leave your answer in terms of a dimensionless integral $I$, involving a dimensionless variable $u = (z - z')/a$. **[2.0 points]**

**I.11** Assume that the damping constant $k$ depends on the following

$$k = f(\mu_0, p, R_0, a)$$

where $R_0$ is the effective resistance of a long pipe. Use dimensional analysis to obtain an expression for $k$. Take the dimensionless constant to be unity. **[1.0 point]**

The following integral may be useful:

$$\int \frac{u\,du}{(u^2 + a^2)^n} = \frac{1}{2}\,\frac{(a^2 + u^2)^{1-n}}{1 - n} + \text{Constant} \qquad (n > 1)$$

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1qghUsU0ouB8TjlhsKCLjIC938xrrgbj9/view)

**Topic:** [[Electromagnetic Induction]], [[Electromagnetism]]
**Metodi:** [[Faraday's Law of Induction (metodo)|Faraday's Law of Induction]], [[Lenz's Law (metodo)|Lenz's Law]], [[Differential Equations (metodo)|Differential Equations]], [[Dimensional Analysis (metodo)|Dimensional Analysis]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Magnetic Dipole (object)|Magnetic Dipole]], [[Pipe-Tube (object)|Pipe/Tube]], [[Magnet (object)|Magnet]]


<div class="qlang-split" data-lang="it"></div>

**La resistenza su un magnete in caduta**

Una discussione chiara e dettagliata sulle correnti parassite fu presentata per la prima volta dal fisico britannico Sir James H. Jeans (1877–1946) nel suo celebre libro *The mathematical theory of electricity and magnetism* (1925). Il presente problema si basa sull'elettricità e sul magnetismo.

Un magnete di piccole dimensioni, con momento di dipolo di modulo $p$ e massa $m$, viene lasciato cadere all'interno di un tubo metallico non magnetico, molto lungo e tenuto in posizione verticale, come mostrato nella Fig. (1) (la figura non è in scala). In generale, la caduta è regolata da

$$
m\ddot{z} = mg - k\dot{z} \tag{1}
$$

Qui $g$ è l'accelerazione di gravità. Si noti che il parametro di smorzamento $k$ è dovuto alla generazione di correnti parassite nel tubo.

![[APhO_2012_theory_Q1_p1_f1.png]]
*Figura 1*

**I.1** Determina la velocità terminale ($v_T$) del magnete. **[0,5 punti]**

**I.2** Ottenere $z(t)$, cioè la posizione dell'imano al tempo $t$. Prendere $v(t=0)=0$ e $z(t=0)=0$. **[1,0 punto]**

Cercheremo di comprendere la dinamica della caduta. A tal fine, nelle parti (I.3)–(I.8) consideriamo un problema semplificato relativo a un magnete che cade assialmente verso un anello metallico fisso non magnetico, di raggio $a$, resistenza $R$ e induttanza $L$, come mostrato nella Fig. (2). In questo problema, trascureremo gli effetti della radiazione.

Nel nostro caso, è conveniente trasformare le coordinate di riferimento in un insieme di coordinate cilindriche $(\rho, \varphi, z)$, come mostrato nella Fig. (2), dove l'asse $z$ è l'asse dell'anello, il magnete è inizialmente fermo all'origine e il centro dell'anello dista $z_0$ dall'origine. Nella figura sono mostrati anche gli assi cartesiani $(x, y, z)$. Il magnete ha un momento di dipolo $p$ nella direzione positiva di $z$ ($\vec{p} = p\,\hat{k}$), dove $\hat{k}$ è il versore nella direzione $z$. Supporremo che, durante la caduta, il momento magnetico rimanga nella stessa direzione. La componente assiale ($B_z$) e la componente radiale ($B_\rho$) del campo magnetico in un punto arbitrario $(\rho, \varphi, z)$ quando il magnete si trova all'origine sono date da

$$B_z = \frac{\mu_0}{4\pi}\,\frac{p}{(\rho^2 + z^2)^{3/2}}\left[\frac{3z^2}{\rho^2 + z^2} - 1\right]$$

$$B_\rho = \frac{\mu_0}{4\pi}\,\frac{3pz\rho}{(\rho^2 + z^2)^{5/2}}$$

dove $\mu_0$ è la permeabilità del vuoto.

![[APhO_2012_theory_Q1_p1_f2.png]]
*Figura 2*

**I.3** Sia $v$ la velocità istantanea del magnete. Determina il modulo della f.e.m. indotta ($e_i$) nell'anello. **[1,5 punti]**

**I.4** Questa f.e.m. darà origine a una corrente indotta ($i$) nell'anello. Determina il modulo della forza elettromagnetica istantanea ($f_{em}$) agente sull'anello in funzione di $i$. **[1,0 punto]**

**I.5** Qual è l'intensità della forza agente sul magnete a causa di questo anello? **[0,5 punti]**

**I.6** Esprimi la forza elettromotrice nell'anello in funzione di $L$, $R$ e $i$. Non determinare $i$. **[0,5 punti]**

**I.7** Mentre cade, il magnete perde energia potenziale gravitazionale. Indica le tre forme principali di energia in cui l'energia potenziale gravitazionale si trasforma e scrivi le espressioni che utilizzeresti per calcolare ciascuno dei tre contributi. **[1,0 punto]**

**I.8** Il campo magnetico dell'imane compie un lavoro in questo processo? Seleziona la casella appropriata. **[0,5 punti]**

Successivamente stimeremo il parametro di smorzamento $k$ dovuto al tubo (vedi Eq. (1)). Si consideri un tubo infinitamente lungo con raggio $a$, spessore piccolo $w$ e conduttività elettrica $\sigma$. Per questa parte e per quelle successive, si assume che l'induttanza del tubo sia trascurabile. Sarebbe utile se si considerasse il tubo come composto da molti anelli, ciascuno con altezza $\Delta z'$, raggio $a$, spessore piccolo $w$ e conduttività elettrica $\sigma$ (vedi Fig. (3)). Per semplicità, le due estremità del tubo si trovano rispettivamente in $z = -\infty$ e in $z = \infty$.

**I.9** Determinare la resistenza di un singolo anello. **[0,5 punti]**

![[APhO_2012_theory_Q1_p2_f3.png]]
*Figura 3*

**I.10** Determinare il parametro di smorzamento $k$ dovuto all'intera tubazione in funzione di $p$, $\sigma$ e dei parametri geometrici dell'anello. Poiché ogni anello è molto sottile, si può considerare il campo magnetico costante lungo lo spessore dell'anello e pari a $B_\rho(\rho = a)$. Si assuma che, in un istante $t$, il magnete abbia una coordinata $z(t)$ e una velocità istantanea $\dot{z}$. La risposta va espressa in termini di un integrale adimensionale $I$, che coinvolge una variabile adimensionale $u = (z - z')/a$. **[2,0 punti]**

**I.11** Si supponga che la costante di smorzamento $k$ dipenda da quanto segue

$$k = f(\mu_0, p, R_0, a)$$

dove $R_0$ è la resistenza effettiva di una tubazione lunga. Utilizzare l'analisi dimensionale per ottenere un'espressione per $k$. Si assuma che la costante adimensionale sia pari a uno. **[1,0 punto]**

L'integrale seguente potrebbe essere utile:

$$\int \frac{u\,du}{(u^2 + a^2)^n} = \frac{1}{2}\,\frac{(a^2 + u^2)^{1-n}}{1 - n} + \text{Constant} \qquad (n > 1)$$

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1qghUsU0ouB8TjlhsKCLjIC938xrrgbj9/view)

**Topic:** [[Electromagnetic Induction]], [[Electromagnetism]]
**Metodi:** [[Faraday's Law of Induction (metodo)|Faraday's Law of Induction]], [[Lenz's Law (metodo)|Lenz's Law]], [[Differential Equations (metodo)|Differential Equations]], [[Dimensional Analysis (metodo)|Dimensional Analysis]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Magnetic Dipole (object)|Magnetic Dipole]], [[Pipe-Tube (object)|Pipe/Tube]], [[Magnet (object)|Magnet]]



<span class="atom-split" id="q02" data-atom="q02" data-title="APhO 2012 — Teorica — Quesito 2" data-tags="kg/prova,paese/Asia,comp/APhO,topic/astrophysics,argomento/gravitazione-e-astrofisica,difficolta/5,multidisciplina/multi,object/star,object/electron,topic/modern-quantum-physics"></span>

<div class="qlang-switch" data-default="en"></div>



**Chandrasekhar Limit**

In a famous work carried out in 1930, the Indian Physicist Prof Subrahmanyan Chandrasekhar (1910–1995) studied the stability of stars. The problem will help you to construct a simplified version of his analysis.

You may find the following symbols and values useful.

| Quantity | Symbol and value |
| --- | --- |
| Speed of light in vacuum | $c = 3.00 \times 10^{8}\ \mathrm{m\,s^{-1}}$ |
| Planck's constant | $h = 6.63 \times 10^{-34}\ \mathrm{J\,s}$ |
| Universal constant of Gravitation | $G = 6.67 \times 10^{-11}\ \mathrm{N\,m^2\,kg^{-2}}$ |
| Rest mass of electron | $m_e = 9.11 \times 10^{-31}\ \mathrm{kg}$ |
| Rest mass of proton | $m_p = 1.67 \times 10^{-27}\ \mathrm{kg}$ |

**II.1** Consider a spherical star of uniform density, radius $R$ and mass $M$. Derive an expression for its gravitational potential energy ($E_G$) due to its own gravitational field (gravitational self energy). **[1.0 point]**

**II.2** We assume that the star is made up of only hydrogen and that all the hydrogen is in ionized form. We consider the situation when the star's energy production due to nuclear fusion has stopped. Electrons obey the Pauli exclusion principle and their total energy can be computed using quantum statistics. You may take this total electronic energy (ignoring the protonic energy) to be

$$E_e = \frac{\hbar^2 \pi^3}{10\, m_e\, 4^{2/3}}\left(\frac{3}{\pi}\right)^{7/3}\frac{N_e^{5/3}}{R^2}$$

where $N_e$ is the total number of electrons and $\hbar = h/2\pi$. Obtain the equilibrium condition of the star relating its radius ($R_{wd}$) to its mass. This radius is called the 'White Dwarf' radius. **[2.0 points]**

**II.3** Numerically evaluate $R_{wd}$ given that mass of the star is the same as the solar mass ($M_S = 2.00 \times 10^{30}\ \mathrm{kg}$). **[1.5 points]**

**II.4** Assuming that the electron distribution is homogeneous, obtain an order of magnitude estimation of the average separation ($r_{sep}$) between electrons if the radius of the star is $R_{wd}$ as obtained in part (II.3). **[1.0 point]**

**II.5** Let us estimate the speed of electrons. For this purpose, assume each electron to form a standing wave in a one-dimensional box of length $r_{sep}$. Estimate the speed of electron ($v$) in the lowest energy state using de-Broglie hypothesis. **[1.0 point]**

**II.6** Consider now a modification of the analysis in part (II.2). If we take electrons in the ultrarelativistic limit ($E = pc$), a similar analysis yields

$$E_e^{rel} = \frac{\pi^2}{4^{4/3}}\left(\frac{3}{\pi}\right)^{5/3}\frac{\hbar c}{R}\,N_e^{4/3}$$

Obtain the expression for the mass for which, the star can be in equilibrium in terms of the constants provided at the beginning of the question. We call this the critical mass ($M_c$). **[1.5 points]**

**II.7** If the mass $M$ of the star is greater than the critical mass $M_c$ obtained in part (II.6), state whether the star will expand or contract. Tick in appropriate box. **[0.5 point]**

**II.8** Calculate a numerical estimate of this critical mass in units of solar mass ($M_S$). (Note: Your answer may differ from Chandrasekhar's famous result because of the approximations made in this analysis) **[1.5 points]**

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/148jyzv3HuF4V6qcagcHDXoXWhVyRpYob/view)

**Topic:** [[Astrophysics]], [[Modern-Quantum Physics]]
**Metodi:** [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Energy Conservation Method (metodo)|Energy Conservation Method]], [[de Broglie Relation (metodo)|de Broglie Relation]], [[Order-of-Magnitude Estimation (metodo)|Order-of-Magnitude Estimation]]
**Competenze:** [[Estimation & Approximation (competenza)|Estimation & Approximation]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Star (object)|Star]], [[Electron (object)|Electron]]


<div class="qlang-split" data-lang="it"></div>

**Limite di Chandrasekhar**

In un'opera celebre realizzata nel 1930, il fisico indiano prof. Subrahmanyan Chandrasekhar (1910–1995) studiò la stabilità delle stelle. Il problema ti aiuterà a costruire una versione semplificata della sua analisi.

Potresti trovare utili i seguenti simboli e valori.

| Quantità | Simbolo e valore |
| --- | --- |
| Velocità della luce nel vuoto | $c = 3.00 \times 10^{8}\ \mathrm{m\,s^{-1}}$ |
| Costante di Planck | $h = 6.63 \times 10^{-34}\ \mathrm{J\,s}$ |
| Costante gravitazionale universale | $G = 6.67 \times 10^{-11}\ \mathrm{N\,m^2\,kg^{-2}}$ |
| Massa a riposo dell'elettrone | $m_e = 9.11 \times 10^{-31}\ \mathrm{kg}$ |
| Massa a riposo del protone | $m_p = 1.67 \times 10^{-27}\ \mathrm{kg}$ |

**II.1** Si consideri una stella sferica di densità uniforme, raggio $R$ e massa $M$. Si ricavi un'espressione per la sua energia potenziale gravitazionale ($E_G$) dovuta al proprio campo gravitazionale (energia gravitazionale propria). **[1,0 punto]**

**II.2** Si assume che la stella sia composta esclusivamente da idrogeno e che tutto l'idrogeno si trovi in forma ionizzata. Si considera la situazione in cui la produzione di energia della stella dovuta alla fusione nucleare si è arrestata. Gli elettroni obbediscono al principio di esclusione di Pauli e la loro energia totale può essere calcolata utilizzando la statistica quantistica. Si può considerare questa energia elettronica totale (trascurando l'energia protonica) pari a

$$E_e = \frac{\hbar^2 \pi^3}{10\, m_e\, 4^{2/3}}\left(\frac{3}{\pi}\right)^{7/3}\frac{N_e^{5/3}}{R^2}$$

dove $N_e$ è il numero totale di elettroni e $\hbar = h/2\pi$. Si ottenga la condizione di equilibrio della stella mettendo in relazione il suo raggio ($R_{wd}$) con la sua massa. Questo raggio è chiamato raggio della 'Nana Bianca'. **[2,0 punti]**

**II.3** Valuta numericamente $R_{wd}$ sapendo che la massa della stella è uguale alla massa solare ($M_S = 2.00 \times 10^{30}\ \mathrm{kg}$). **[1,5 punti]**

**II.4** Ipotizzando che la distribuzione degli elettroni sia omogenea, si determini una stima dell'ordine di grandezza della separazione media ($r_{sep}$) tra gli elettroni, se il raggio della stella è $R_{wd}$, come ottenuto nella parte (II.3). **[1,0 punto]**

**II.5** Stimiamo la velocità degli elettroni. A tal fine, si supponga che ciascun elettrone formi un'onda stazionaria in una scatola unidimensionale di lunghezza $r_{sep}$. Si stimi la velocità dell'elettrone ($v$) nello stato di energia più bassa utilizzando l'ipotesi di de Broglie. **[1,0 punto]**

**II.6** Si consideri ora una modifica dell'analisi nella parte (II.2). Se si prendono gli elettroni nel limite ultrarelativistico ($E = pc$), un'analisi simile porta a

$$E_e^{rel} = \frac{\pi^2}{4^{4/3}}\left(\frac{3}{\pi}\right)^{5/3}\frac{\hbar c}{R}\,N_e^{4/3}$$

Ottieni l'espressione per la massa per cui la stella può trovarsi in equilibrio, in termini delle costanti fornite all'inizio della domanda. Chiamiamo questa la massa critica ($M_c$). **[1,5 punti]**

**II.7** Se la massa $M$ della stella è maggiore della massa critica $M_c$ ottenuta nella parte (II.6), indicare se la stella si espanderà o si contraerà. Segnare con una crocetta nella casella appropriata. **[0,5 punti]**

**II.8** Calcola una stima numerica di questa massa critica in unità di massa solare ($M_S$). (Nota: la tua risposta potrebbe differire dal celebre risultato di Chandrasekhar a causa delle approssimazioni effettuate in questa analisi) **[1,5 punti]**

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/148jyzv3HuF4V6qcagcHDXoXWhVyRpYob/view)

**Topic:** [[Astrophysics]], [[Modern-Quantum Physics]]
**Metodi:** [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Energy Conservation Method (metodo)|Energy Conservation Method]], [[de Broglie Relation (metodo)|de Broglie Relation]], [[Order-of-Magnitude Estimation (metodo)|Order-of-Magnitude Estimation]]
**Competenze:** [[Estimation & Approximation (competenza)|Estimation & Approximation]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Star (object)|Star]], [[Electron (object)|Electron]]



<span class="atom-split" id="q03" data-atom="q03" data-title="APhO 2012 — Teorica — Quesito 3" data-tags="kg/prova,paese/Asia,comp/APhO,topic/wave-optics,argomento/ottica,difficolta/5,multidisciplina/mono,object/slit,object/screen,topic/oscillations-e-waves"></span>

<div class="qlang-switch" data-default="en"></div>



**Pancharatnam Phase**

This problem deals with the two beam phenomena associated with light, its interference, polarization and superposition. The particular context of the problem was studied by the Indian physicist S. Pancharatnam (1934–1969).

Consider the experimental set up as shown in Fig. (1). Two coherent monochromatic light beams (marked as beam 1 and 2), travelling in the $z$ direction, are incident on two narrow slits and separated by a distance $d$ ($S_1 S_2 = d$). After passing through the slits the two beams interfere and the pattern is observed on the screen $S$. The distance between the slits and the screen is $D$ and $D \gg d$. Assume that the width of each slit $S_1$ and $S_2$ is much smaller than the wavelength of light.

![[APhO_2012_theory_Q3_p1_f1.png]]
*Figure 1*

**III.1** Let the beams 1 and 2 be linearly polarized at $z = 0$. The corresponding electric field vectors are given by

$$
\vec{E}_1 = \hat{i}\,E_0 \cos(\omega t) \tag{1a}
$$

$$
\vec{E}_2 = \hat{i}\,E_0 \cos(\omega t) \tag{1b}
$$

where $\hat{i}$ is the unit vector along the $x$-axis, $\omega$ is angular frequency of light and $E_0$ is the amplitude. Find the expression for the intensity of the light $I(\theta)$, that will be observed on the screen where $\theta$ is the angle shown in Fig. (1). Express your answer in terms of $\theta$, $d$, $E_0$, $c$ and $\omega$ where $c$ is the speed of light. Also, note that the intensity is proportional to the time average of the square of the electric field. Here you make take the proportionality constant to be $\beta$. You may ignore the attenuation in the magnitude of the electric fields with distance from the slits to any point on the screen. **[1.0 point]**

**III.2** A perfectly transparent glass slab of thickness $w$ and refractive index $\mu$ is introduced in the path of beam 1 before the slits. Find the expression for the intensity of the light $I(\theta)$ that will be observed on the screen. Express your answer in terms of $\theta$, $d$, $E_0$, $c$, $\omega$, $\mu$ and $w$. **[1.0 point]**

**III.3** An optical device (known as quarter wave plate (QWP)) is introduced in the path of beam 1, before the slits, replacing the glass slab. This device changes the polarization of the beam from the linear polarization state

$$\vec{E}_1 = \hat{i}\,E_0 \cos(\omega t)$$

to a circular polarization state which is given by

$$
\vec{E}_1 = \frac{1}{\sqrt{2}}\left[\hat{i}\,E_0 \cos(\omega t) + \hat{j}\,E_0 \sin(\omega t)\right] \tag{2}
$$

where $\hat{j}$ is the unit vector along the $y$-axis.

Assume that the device does not introduce any additional path difference and that it is perfectly transparent. Note that the tip of the electric field vector traces a circle as time elapses and hence, the beam is said to be circularly polarized. We assume that the angle $\theta$ is small enough so that intensity from slit one does not depend on the angle $\theta$ even for $\hat{j}$ polarization.

**III.3.a** Find the expression for the intensity $I(\theta)$ of the light that will be observed on the screen. Express your answer in terms of $\theta$, $d$, $E_0$, $c$ and $\omega$.

**III.3.b** What is the maximum intensity ($I_{max}$)?

**III.3.c** What is the minimum intensity ($I_{min}$)? **[2.0 points]**

**III.4** Now, consider the experimental setup (see Fig. (2)) in which the beam 1 is subjected to the device (QWP) described in part 3 and,

- a linear polarizer (marked as I), between $z = a$ and $z = b$ which allows only the component of the electric field parallel to an axis ($\hat{i}\,'$) to pass through. The unit vector $\hat{i}\,'$ is defined as

$$\hat{i}\,' = \hat{i}\cos\gamma + \hat{j}\sin\gamma$$

and,

- another linear polarizer (marked as II) between $z = b$ and $z = c$ which polarizes the beam back to $\hat{i}$ direction.

Thus the beam 1 is back to its original state of polarization. Assume that the polarizers do not introduce any path difference and are perfectly transparent.

![[APhO_2012_theory_Q3_p2_f2.png]]
*Figure 2*

**III.4.a** Write down the expression for the electric field of beam 1 after the first polarizer at $z = b$ $[\vec{E}_1(z = b)]$.

**III.4.b** Write down the expression for the electric field of beam 1 after the second polarizer at $z = c$ $[\vec{E}_1(z = c)]$.

**III.4.c** What is the phase difference ($\alpha$) between the two beams at the slits? **[2.0 points]**

The most general type of polarization is elliptical polarization. A convenient way of expressing elliptical polarization is to consider it as a superposition of two orthogonal linearly polarized components i.e.

$$
\vec{E} = \hat{i}\,'\,E_0 \cos e \cos(\omega t) + \hat{j}\,'\,E_0 \sin e \sin(\omega t) \tag{3}
$$

where $\hat{i}\,'$ and $\hat{j}\,'$ and this state of polarization are depicted in Fig. 3.

The tip of the electric field vector traces an ellipse as time elapses. Here $e$ represents the ellipticity and is given by

$$\tan e = \frac{\text{Semi-minor axis of the ellipse}}{\text{Semi-major axis of the ellipse}}$$

Linear polarization (Eqs. (1)) and circular polarization (Eq. (2)) are special cases of elliptical polarization (Eq. (3)). The two parameters $\gamma\ (\in [0, \pi])$ and $e\ (\in [-\pi/4, \pi/4])$ completely describe the state of polarization.

![[APhO_2012_theory_Q3_p3_f3.png]]
*Figure 3*

The polarization state can also be represented by a point on a sphere of unit radius called the Poincare sphere. The polarization of the beam described in Eq. (3) is represented by a point $P$ on the Poincare sphere (see Fig. 4), then latitude $\angle PCD = 2e$ and longitude $\angle ACD = 2\gamma$. Here $C$ is the center.

![[APhO_2012_theory_Q3_p4_f4.png]]
*Figure 4*

**III.5** Consider a point on the equator of the Poincare sphere.

**III.5.a** Write down the electric field ($\vec{E}_{Eq}$) corresponding to this point.

**III.5.b** What is its state of polarization? **[0.5 point]**

**III.6** Consider a point at the north pole of the Poincare sphere.

**III.6.a** Write down the electric field ($\vec{E}_{NP}$) corresponding to this point.

**III.6.b** What is its state of polarization? **[0.5 point]**

**III.7** Now, consider the three polarization states of beam 1 as given in part 4. Let the initial polarization (at $z = 0$) be represented by a point $A_1$ on the Poincare sphere; after the optical device, let the state (at $z = a$) be represented by point $A_2$ and after the first polarizer (say, at $z = b$), the state be represented by point $A_3$. At $z = c$, the polarization returns to its original state which is represented by $A_1$. Locate these points ($A_1$, $A_2$, and $A_3$) on the Poincare sphere. **[1.5 points]**

**III.8** If these three points ($A_1$, $A_2$, and $A_3$ from the part (III.7)) are joined by great circles on the sphere, a triangle on the surface of the sphere is obtained (Note: A great circle is a circle on the sphere whose center coincides with the center of the sphere). The phase difference $\alpha$ obtained in part 4 and the area $S$ of the curved surface enclosed by the triangle are related to each other. Relate $S$ to $\alpha$. This relationship is general and was obtained by Pancharatnam and the phase difference is called the Pancharatnam phase. **[1.5 points]**

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1Sw7-7xVIA0ei2-3_8HvH8MMZqK51k-jw/view)

**Topic:** [[Wave Optics]], [[Oscillations & Waves]]
**Metodi:** [[Interference & Diffraction Analysis (metodo)|Interference & Diffraction Analysis]], [[Superposition Principle (metodo)|Superposition Principle]], [[Snell's Law (metodo)|Snell's Law]], [[Small-Angle Approximation (metodo)|Small-Angle Approximation]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]]
**Objects:** [[Slit (object)|Slit]], [[Screen (object)|Screen]]


<div class="qlang-split" data-lang="it"></div>

Fase di Pancharatnam

Questo problema riguarda i due fenomeni dei fasci associati alla luce: la sua interferenza, la polarizzazione e la sovrapposizione. Il contesto specifico del problema è stato studiato dal fisico indiano S. Pancharatnam (1934–1969).

Si consideri la disposizione sperimentale mostrata nella Fig. (1). Due fasci di luce monocromatica coerente (indicati come fascio 1 e fascio 2), che si propagano nella direzione $z$, incidono su due fenditure strette e sono separati da una distanza $d$ ($S_1 S_2 = d$). Dopo essere passati attraverso le fenditure, i due fasci interferiscono e il pattern viene osservato sullo schermo $S$. La distanza tra le fenditure e lo schermo è $D$ e $D \gg d$. Si supponga che la larghezza di ciascuna fenditura $S_1$ e $S_2$ sia molto inferiore alla lunghezza d'onda della luce.

![[APhO_2012_theory_Q3_p1_f1.png]]
*Figura 1*

**III.1** Siano i fasci 1 e 2 polarizzati linearmente a $z = 0$. I vettori del campo elettrico corrispondenti sono dati da

$$
\vec{E}_1 = \hat{i}\,E_0 \cos(\omega t) \tag{1a}
$$

$$
\vec{E}_2 = \hat{i}\,E_0 \cos(\omega t) \tag{1b}
$$

dove $\hat{i}$ è il versore lungo l'asse $x$, $\omega$ è la frequenza angolare della luce e $E_0$ è l'ampiezza. Determina l'espressione per l'intensità della luce $I(\theta)$ che sarà osservata sullo schermo, dove $\theta$ è l'angolo mostrato nella Fig. (1). Esprimi la risposta in termini di $\theta$, $d$, $E_0$, $c$ e $\omega$, dove $c$ è la velocità della luce. Si noti inoltre che l'intensità è proporzionale alla media temporale del quadrato del campo elettrico. Qui puoi porre la costante di proporzionalità uguale a $\beta$. Puoi trascurare l'attenuazione dell'ampiezza dei campi elettrici con la distanza dalle fenditure a un qualsiasi punto sullo schermo. **[1,0 punto]**

**III.2** Una lastra di vetro perfettamente trasparente, di spessore $w$ e indice di rifrazione $\mu$, viene inserita nel percorso del fascio 1 prima delle fenditure. Determinare l'espressione per l'intensità della luce $I(\theta)$ che sarà osservata sullo schermo. Esprimere la risposta in termini di $\theta$, $d$, $E_0$, $c$, $\omega$, $\mu$ e $w$. **[1,0 punto]**

**III.3** Un dispositivo ottico (noto come piastra a quarto d'onda (QWP)) viene inserito nel percorso del fascio 1, prima delle fenditure, in sostituzione della lastra di vetro. Questo dispositivo modifica la polarizzazione del fascio, facendola passare dallo stato di polarizzazione lineare

$$\vec{E}_1 = \hat{i}\,E_0 \cos(\omega t)$$

a uno stato di polarizzazione circolare dato da

$$
\vec{E}_1 = \frac{1}{\sqrt{2}}\left[\hat{i}\,E_0 \cos(\omega t) + \hat{j}\,E_0 \sin(\omega t)\right] \tag{2}
$$

dove $\hat{j}$ è il versore lungo l'asse $y$.

Si assume che il dispositivo non introduca alcuna differenza di cammino aggiuntiva e che sia perfettamente trasparente. Si noti che, con il passare del tempo, la punta del vettore del campo elettrico descrive una circonferenza e pertanto il fascio è detto polarizzato circolarmente. Si assume che l'angolo $\theta$ sia sufficientemente piccolo affinché l'intensità proveniente dalla fenditura uno non dipenda dall'angolo $\theta$, anche per una polarizzazione $\hat{j}$.

**III.3.a** Determina l'espressione per l'intensità $I(\theta)$ della luce che sarà osservata sullo schermo. Esprimi la risposta in termini di $\theta$, $d$, $E_0$, $c$ e $\omega$.

**III.3.b** Qual è l'intensità massima ($I_{max}$)?

**III.3.c** Qual è l'intensità minima ($I_{min}$)? **[2,0 punti]**

**III.4** Ora, si consideri la configurazione sperimentale (vedi Fig. (2)) in cui il fascio 1 è sottoposto al dispositivo (QWP) descritto nella parte 3 e,

- un polarizzatore lineare (contrassegnato come I), tra $z = a$ e $z = b$, che consente di far passare solo la componente del campo elettrico parallela a un asse ($\hat{i}\,'$). Il versore $\hat{i}\,'$ è definito come

$$\hat{i}\,' = \hat{i}\cos\gamma + \hat{j}\sin\gamma$$

e,

- un altro polarizzatore lineare (contrassegnato come II) tra $z = b$ e $z = c$, che polarizza di nuovo il fascio nella direzione di $\hat{i}$.

Pertanto, il fascio 1 torna al suo stato di polarizzazione originale. Si supponga che i polarizzatori non introducano alcuna differenza di cammino ottico e siano perfettamente trasparenti.

![[APhO_2012_theory_Q3_p2_f2.png]]
*Figura 2*

**III.4.a** Scrivi l'espressione del campo elettrico del fascio 1 dopo il primo polarizzatore in $z = b$ $[\vec{E}_1(z = b)]$.

**III.4.b** Scrivi l'espressione del campo elettrico del fascio 1 dopo il secondo polarizzatore in $z = c$ $[\vec{E}_1(z = c)]$.

**III.4.c** Qual è la differenza di fase ($\alpha$) tra i due fasci alle fenditure? **[2,0 punti]**

Il tipo più generale di polarizzazione è la polarizzazione ellittica. Un modo comodo per esprimere la polarizzazione ellittica è considerarla come una sovrapposizione di due componenti ortogonali polarizzate linearmente, cioè

$$
\vec{E} = \hat{i}\,'\,E_0 \cos e \cos(\omega t) + \hat{j}\,'\,E_0 \sin e \sin(\omega t) \tag{3}
$$

dove $\hat{i}\,'$ e $\hat{j}\,'$ e questo stato di polarizzazione sono rappresentati nella Fig. 3.

L'estremità del vettore del campo elettrico descrive un'ellisse nel corso del tempo. Qui $e$ rappresenta l'ellitticità ed è data da

$$\tan e = \frac{\text{Semi-minor axis of the ellipse}}{\text{Semi-major axis of the ellipse}}$$

La polarizzazione lineare (Eqs. (1)) e la polarizzazione circolare (Eq. (2)) sono casi speciali della polarizzazione ellittica (Eq. (3)). I due parametri $\gamma\ (\in [0, \pi])$ e $e\ (\in [-\pi/4, \pi/4])$ descrivono completamente lo stato di polarizzazione.

![[APhO_2012_theory_Q3_p3_f3.png]]
*Figura 3*

Lo stato di polarizzazione può essere rappresentato anche da un punto su una sfera di raggio unitario detta sfera di Poincaré. La polarizzazione del fascio descritto nell'Eq. (3) è rappresentata da un punto $P$ sulla sfera di Poincaré (vedi Fig. 4), quindi latitudine $\angle PCD = 2e$ e longitudine $\angle ACD = 2\gamma$. Qui $C$ è il centro.

![[APhO_2012_theory_Q3_p4_f4.png]]
*Figura 4*

**III.5** Si consideri un punto sull'equatore della sfera di Poincaré.

**III.5.a** Scrivi il campo elettrico ($\vec{E}_{Eq}$) corrispondente a questo punto.

**III.5.b** Qual è il suo stato di polarizzazione? **[0,5 punti]**

**III.6** Si consideri un punto al polo nord della sfera di Poincaré.

**III.6.a** Scrivi il campo elettrico ($\vec{E}_{NP}$) corrispondente a questo punto.

**III.6.b** Qual è il suo stato di polarizzazione? **[0,5 punti]**

**III.7** Ora, si considerino i tre stati di polarizzazione del raggio 1 come indicati nella parte 4. Si faccia in modo che la polarizzazione iniziale (in $z = 0$) sia rappresentata da un punto $A_1$ sulla sfera di Poincaré; dopo il dispositivo ottico, si faccia in modo che lo stato (in $z = a$) sia rappresentato dal punto $A_2$ e, dopo il primo polarizzatore (diciamo in $z = b$), lo stato sia rappresentato dal punto $A_3$. In $z = c$, la polarizzazione torna al suo stato originale, che è rappresentato da $A_1$. Si localizzino questi punti ($A_1$, $A_2$ e $A_3$) sulla sfera di Poincaré. **[1,5 punti]**

**III.8** Se questi tre punti ($A_1$, $A_2$ e $A_3$ della parte (III.7)) vengono uniti da cerchi massimi sulla sfera, si ottiene un triangolo sulla superficie della sfera (Nota: un cerchio massimo è un cerchio sulla sfera il cui centro coincide con il centro della sfera). La differenza di fase $\alpha$ ottenuta nella parte 4 e l'area $S$ della superficie curva delimitata dal triangolo sono tra loro correlate. Metti in relazione $S$ con $\alpha$. Questa relazione è generale ed è stata ottenuta da Pancharatnam; la differenza di fase è chiamata fase di Pancharatnam. **[1,5 punti]**

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1Sw7-7xVIA0ei2-3_8HvH8MMZqK51k-jw/view)

**Topic:** [[Wave Optics]], [[Oscillations & Waves]]
**Metodi:** [[Interference & Diffraction Analysis (metodo)|Interference & Diffraction Analysis]], [[Superposition Principle (metodo)|Superposition Principle]], [[Snell's Law (metodo)|Snell's Law]], [[Small-Angle Approximation (metodo)|Small-Angle Approximation]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]]
**Objects:** [[Slit (object)|Slit]], [[Screen (object)|Screen]]
