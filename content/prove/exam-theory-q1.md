---
title: IPhO 2025 — Teorica — Q1
tipo: prova
tags:
  - kg/prova
  - paese/international
  - comp/IPhO
description: >-
  IPhO 2025 — Teorica — Q1: 1 quesito (International, Internazionale). Argomenti
  principali: Astrophysics, Gravitation, Modern-Quantum Physics.
---
<div class="atom-reader" data-prova="exam-theory-q1"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="IPhO 2025 — Teorica — Q1 — Quesito 1" data-tags="kg/prova,paese/International,comp/IPhO,tipo-gara/individuale,livello/internazionale,difficolta/5,multidisciplina/multi,topic/modern-quantum-physics,topic/gravitation,topic/astrophysics,argomento/meccanica,object/atom,object/electron,object/star"></span>

<div class="qlang-switch" data-default="en"></div>



Theory
Q1-1
English (Official)
Hydrogen and galaxies (10 points)
This problem aims to study the peculiar physics of galaxies, such as their dynamics and structure. In
particular, we explain how to measure the mass distribution of our galaxy from the inside. For this we
will focus on hydrogen, its main constituent.
Throughout this problem we will only use $\hbar$, defined as $\hbar = h/2\pi$.
Part A - Introduction
Bohr model
We assume that the hydrogen atom consists of a non-relativistic electron, with mass $m_e$, orbiting a fixed
proton. Throughout this part, we assume its motion is on a circular orbit.
A.1
Determine the electron's velocity $v$ in a circular orbit of radius $r$.
0.2pt
In the Bohr model, we assume the magnitude of the electron's angular momentum $L$ is quantized, $L = n\hbar$
where $n > 0$ is an integer. We define $\alpha = \dfrac{e^2}{4\pi\varepsilon_0\hbar c} \approx 7.27\times10^{-3}$.
A.2
Show that the radius of each orbit is given by $r_n = n^2 r_1$, where $r_1$ is called the
Bohr radius. Express $r_1$ in terms of $\alpha$, $m_e$, $c$ and $\hbar$ and calculate its numerical
value with 3 digits. Express $v_1$, the velocity on the orbit of radius $r_1$, in terms of
$\alpha$ and $c$.
0.5pt
A.3
Determine the electron's mechanical energy $E_n$ on an orbit of radius $r_n$ in terms
of $e$, $\varepsilon_0$, $r_1$ and $n$. Determine $E_1$ in the ground state in terms of $\alpha$, $m_e$ and $c$.
Compute its numerical value in eV.
0.5pt
Hydrogen fine and hyperfine structures
The rare spontaneous inversion of the electron's spin causes a photon to be emitted on average once
per 10 million years per hydrogen atom. This emission serves as a hydrogen tracer in the universe and is
thus fundamental in astrophysics. We will study the transition responsible for this emission in two steps.
First, consider the interaction between the electron spin and the relative motion of the electron and the
proton. Working in the electron's frame of reference, the proton orbits the electron at a distance $r_1$. This
produces a magnetic field $\vec{B}_1$.
A.4
Determine the magnitude $B_1$ of $\vec{B}_1$ at the position of the electron in terms of $\mu_0$,
$e$, $\alpha$, $c$ and $r_1$.
0.5pt
Second, the electron spin creates a magnetic moment $\vec{\mathcal{M}}_s$. Its magnitude is roughly $\mathcal{M}_s = \dfrac{e}{m_e}\hbar$. The fine
(F) structure is related to the energy difference $\Delta E_F$ between an electron with a magnetic moment $\vec{\mathcal{M}}_s$
parallel to $\vec{B}_1$ and that of an electron with $\vec{\mathcal{M}}_s$ anti-parallel to $\vec{B}_1$. Similarly, the hyperfine (HF) structure is
related to the energy difference $\Delta E_{HF}$, due to the interaction between parallel and anti-parallel magnetic
moments of the electron and the proton. It is known to be approximately $\Delta E_{HF} \simeq 3.72\,\dfrac{m_e}{m_p}\Delta E_F$ where $m_p$ is
the proton mass.

Theory
Q1-2
English (Official)
A.5
Express $\Delta E_F$ as a function of $\alpha$ and $E_1$.
Express the wavelength $\lambda_{HF}$ of a photon emitted during a transition between
the two states of the hyperfine structure and give its numerical value with two
digits.
0.5pt
Part B - Rotation curves of galaxies
Data
• Kiloparsec: $1\,\text{kpc} = 3.09\times10^{19}$ m
• Solar mass : $1\,M_\odot = 1.99\times10^{30}$ kg
We consider a spherical galaxy centered around a fixed point $O$. At any point $P$, let $\rho = \rho(P)$ be the
volumetric mass density and $\varphi = \varphi(P)$ the associated gravitational potential (i.e. potential energy per
unit mass). Both $\rho$ and $\varphi$ depend only on $r = \|\vec{OP}\|$. The motion of a mass $m$ located at $P$, due to the field
$\varphi$, is restricted to a plane containing $O$.
B.1
In the case of a circular orbit, determine the velocity $v_c$ of an object on a circular
orbit passing through $P$ in terms of $r$ and $\dfrac{d\varphi}{dr}$.
0.2pt
Fig. 1(A) is a picture of the spiral galaxy NGC 6946 in the visible band (from the 0.8m Schulman Telescope
at the Mount Lemmon Sky Center in Arizona). The little ellipses in Fig. 1(B) show experimental measurements of $v_c$ for this galaxy. The central region ($r < 1\,\text{kpc}$) is named the bulge. In this region, the mass
distribution is roughly homogeneous. The red curve is a prediction for $v_c$ if the system were homogeneous in the bulge and keplerian ($\varphi(r) = -\beta/r$ with $\beta > 0$) outside it, i.e. considering that the total mass
of the galaxy is concentrated in the bulge.
Fig. 1: NGC 6946 galaxy: Picture (A) and rotation curve (B).
B.2
Deduce the mass $M_b$ of the bulge of NGC 6946 from the red rotation curve in
Fig. 1(B), in solar mass units.
0.5pt
Comparing the keplerian model and the experimental data makes astronomers confident that part of
the mass is invisible in the picture. They thus suppose that the galaxy's actual mass density is given by

Theory
Q1-3
English (Official)
$$\rho_m(r) = \frac{C_m}{r_m^2 + r^2} \quad (1)$$
where $C_m > 0$ and $r_m > 0$ are constants.
B.3
Show that the velocity profile $v_{c,m}(r)$, corresponding to the mass density in Eq.
1, can be written $v_{c,m}(r) = \sqrt{k_1 - \dfrac{k_2\cdot\arctan(r/r_m)}{r}}$. Express $k_1$ and $k_2$ in terms of $C_m$, $r_m$
and $G$.
( Hints:
$\displaystyle\int_0^r \frac{x^2}{a^2 + x^2}\,dx = r - a\arctan(r/a)$, and: $\arctan(x) \simeq x - x^3/3$ for $x \ll 1$. )

Simplify $v_{c,m}(r)$ when $r \ll r_m$ and when $r \gg r_m$.
Show that if $r \gg r_m$, the mass $M_m(r)$ embedded in a sphere of radius $r$ with the
mass density given by Eq. 1 simplifies and depends only on $C_m$ and $r$.
Estimate the mass of the galaxy NGC 6946 actually present in the picture in Fig.
1(A).
1.8pt
Part C - Mass distribution in our galaxy
For a spiral galaxy, the model for Eq. 1 is modified and one usually considers the gravitational potential
is given by $\varphi_G(r,z) = \varphi_0 \ln\!\left(\dfrac{r}{r_0}\right)\exp\!\left[-\left(\dfrac{z}{z_0}\right)^2\right]$, where $z$ is the distance to the galactic plane (defined by $z = 0$
), and $r < r_0$ is now the axial radius and $\varphi_0 > 0$ a constant to be determined. $r_0$ and $z_0$ are constant values.
C.1
Find the equation of motion on $z$ for the vertical motion of a point mass $m$
in such a potential, assuming $r$ is constant. Show that, if $r < r_0$, the galactic
plane is a stable equilibrium state by giving the angular frequency $\omega_0$ of small
oscillations around it.
0.5pt
From here on, we set $z = 0$.
C.2
Identify the regime, either $r \gg r_m$ or $r \ll r_m$, in which the model of Eq. 1 recovers
a potential of the form $\varphi_G(r,0)$ with a suitable definition of $\varphi_0$.
Under this condition $v_c(r)$ no longer depends on $r$. Express it in terms of $\varphi_0$.
0.6pt
Therefore, outside the bulge the velocity modulus $v_c$ does not depend on the distance to the galactic
center. We will use this fact, as astronomers do, to measure the galaxy's mass distribution from the
inside.
All galactic objects considered here for astronomical observations, such as stars or nebulae, are primarily
composed of hydrogen. Outside the bulge, we assume that they rotate on circular orbits around the
galactic center $C$. $S$ is the sun's position and $E$ that of a given galactic object emitting in the hydrogen
spectrum. In the galactic plane, we consider a line of sight $SE$ corresponding to the orientation of an
observation, on the unit vector $\hat{u}_v$ (see Fig. 2).

Theory
Q1-4
English (Official)
Fig. 2: Geometry of the measurement
Let $\ell$ be the galactic longitude, measuring the angle between $SC$ and the $SE$. The sun's velocity on its
circular orbit of radius $R_\odot = 8.00\,\text{kpc}$ is denoted $\vec{v}_\odot$. A galactic object in $E$ orbits on another circle of radius
$R$ at velocity $\vec{v}_E$. Using a Doppler effect on the previously studied 21cm line, one can obtain the relative
radial velocity $v_{rE/S}$ of the emitter $E$ with respect to the sun $S$: it is the projection of
$\vec{v}_E - \vec{v}_\odot$ on the line of
sight.
C.3
Determine $v_{rE/S}$ in terms of $\ell$, $R$, $R_\odot$ and $v_\odot$. Then, express $R$ in terms of $R_\odot$, $v_\odot$,
$\ell$ and $v_{rE/S}$.
0.7pt
Using a radio telescope, we make observations in the plane of our galaxy toward a longitude $\ell = 30^\circ$. The
frequency band used contains the 21cm line, whose frequency is $f_0 = 1.42\,\text{GHz}$. The results are reported
in Fig. 3.
Fig. 3: Electromagnetic signal as a function of the frequency shift, measured in the radio
frequency band at $\ell = 30^\circ$ using EU-HOU RadioAstronomy

Theory
Q1-5
English (Official)
C.4
In our galaxy, $v_\odot = 220\,\text{km}\cdot\text{s}^{-1}$. Determine the values of the relative radial velocity (with 3 significant digits) and the distance from the galactic center (with
2 significant digits) of the 3 sources observed in Fig. 3. Distances should be
expressed as multiples of $R_\odot$.
0.6pt
C.5
On the top view of our galaxy (in the answer box), indicate the positions of the
sources observed in Fig. 3.
What could be deduced from repeated measurements changing $\ell$?
0.6pt
Part D

<!--fig:start-->
**p.2** — NGC 6946: immagine e curva di rotazione
![[_attachments/exam-theory-Q1/exam-theory-Q1_p2_f1.png]]
<!--fig:end-->

<!--fig:start-->
**p.4** — Geometria della misura
![[_attachments/exam-theory-Q1/exam-theory-Q1_p4_f2.png]]
<!--fig:end-->

<!--fig:start-->
**p.4** — Spettro del flusso contro spostamento in frequenza
![[_attachments/exam-theory-Q1/exam-theory-Q1_p4_f3.png]]
<!--fig:end-->

<!--fig:start-->
**p.5** — Curve di rotazione e relazione di Tully-Fisher
![[_attachments/exam-theory-Q1/exam-theory-Q1_p5_f4.png]]
<!--fig:end-->

**Topic:** [[Modern-Quantum Physics]], [[Gravitation]], [[Astrophysics]]
**Metodi:** [[Bohr Model & Quantization (metodo)|Bohr Model & Quantization]], [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Calculus-Integration (metodo)|Calculus-Integration]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]], [[Simple Harmonic Motion Analysis (metodo)|Simple Harmonic Motion Analysis]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Atom (object)|Atom]], [[Electron (object)|Electron]], [[Star (object)|Star]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1fZhJr1GgNn0Lgvw4AKYKlYSKmSP_onw0/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/1HENXB2FVaGcLTN46WfrSwZAnBwO-sMEJ/view)


<div class="qlang-split" data-lang="it"></div>

Teoria Q1-1 Inglese (Ufficiale) Idrogeno e galassie (10 punti) Questo problema mira a studiare la fisica peculiare delle galassie, come la loro dinamica e la loro struttura. In particolare, spieghiamo come misurare la distribuzione di massa della nostra galassia dall'interno. A tal fine, ci concentreremo sull'idrogeno, il suo componente principale. Nel corso di questo problema utilizzeremo solo $\hbar$, definito come $\hbar = h/2\pi$. Parte A - Introduzione Modello di Bohr Si assume che l'atomo di idrogeno sia costituito da un elettrone non relativistico, di massa $m_e$, che orbita attorno a un protone fisso. In tutta questa parte, si assume che il suo moto avvenga su un'orbita circolare.
A.1
Determinare la velocità dell'elettrone $v$ in un'orbita circolare di raggio $r$. 0.2pt Nel modello di Bohr, si assume che il modulo del momento angolare dell'elettrone $L$ sia quantizzato, $L = n\hbar$ dove $n > 0$ è un numero intero. Si definisce $\alpha = \dfrac{e^2}{4\pi\varepsilon_0\hbar c} \approx 7.27\times10^{-3}$.
A.2
Dimostra che il raggio di ciascuna orbita è dato da $r_n = n^2 r_1$, dove $r_1$ è chiamato raggio di Bohr. Esprimi $r_1$ in termini di $\alpha$, $m_e$, $c$ e $\hbar$ e calcola il suo valore numerico con 3 cifre significative. Esprimi $v_1$, la velocità sull'orbita di raggio $r_1$, in termini di $\alpha$ e $c$. 0.5pt
A.3
Determinare l'energia meccanica $E_n$ dell'elettrone su un'orbita di raggio $r_n$ in termini di $e$, $\varepsilon_0$, $r_1$ e $n$. Determinare $E_1$ nello stato fondamentale in termini di $\alpha$, $m_e$ e $c$. Calcolarne il valore numerico in eV. 0,5 pt Strutture fine e iperfine dell'idrogeno La rara inversione spontanea dello spin dell'elettrone fa sì che, in media, ogni atomo di idrogeno emetta un fotone una volta ogni 10 milioni di anni. Questa emissione funge da tracciante dell'idrogeno nell'universo ed è quindi fondamentale in astrofisica. Studieremo in due fasi la transizione responsabile di questa emissione. Innanzitutto, si consideri l'interazione tra lo spin dell'elettrone e il moto relativo dell'elettrone e del protone. Lavorando nel sistema di riferimento dell'elettrone, il protone orbita attorno all'elettrone a una distanza $r_1$. Ciò produce un campo magnetico $\vec{B}_1$.
A.4
Determinare la grandezza $B_1$ di $\vec{B}_1$ nella posizione dell'elettrone in termini di $\mu_0$, $e$, $\alpha$, $c$ e $r_1$. 0.5pt In secondo luogo, lo spin dell'elettrone genera un momento magnetico $\vec{\mathcal{M}}_s$. La sua grandezza è approssimativamente $\mathcal{M}_s = \dfrac{e}{m_e}\hbar$. La struttura fine (F) è legata alla differenza di energia $\Delta E_F$ tra un elettrone con un momento magnetico $\vec{\mathcal{M}}_s$ parallelo a $\vec{B}_1$ e quello di un elettrone con $\vec{\mathcal{M}}_s$ antiparallelo a $\vec{B}_1$. Analogamente, la struttura iperfine (HF) è legata alla differenza di energia $\Delta E_{HF}$, dovuta all'interazione tra i momenti magnetici paralleli e antiparalleli dell'elettrone e del protone. Si sa che è approssimativamente $\Delta E_{HF} \simeq 3.72\,\dfrac{m_e}{m_p}\Delta E_F$, dove $m_p$ è la massa del protone.

Teoria Q1-2 Inglese (Ufficiale)
A.5
Esprimi $\Delta E_F$ in funzione di $\alpha$ e $E_1$. Esprimi la lunghezza d'onda $\lambda_{HF}$ di un fotone emesso durante una transizione tra i due stati della struttura iperfine e indicane il valore numerico con due cifre significative. 0.5pt Parte B - Curve di rotazione delle galassie Dati • Kiloparsec: $1\,\text{kpc} = 3.09\times10^{19}$ m • Massa solare: $1\,M_\odot = 1.99\times10^{30}$ kg Consideriamo una galassia sferica centrata attorno a un punto fisso $O$. In un qualsiasi punto $P$, sia $\rho = \rho(P)$ la densità di massa volumica e $\varphi = \varphi(P)$ il potenziale gravitazionale associato (ossia l'energia potenziale per unità di massa). Sia $\rho$ che $\varphi$ dipendono solo da $r = \|\vec{OP}\|$. Il moto di una massa $m$ posta in $P$, dovuto al campo $\varphi$, è confinato in un piano che contiene $O$.
B.1
Nel caso di un'orbita circolare, determina la velocità $v_c$ di un oggetto in orbita circolare che passa per $P$ in funzione di $r$ e $\dfrac{d\varphi}{dr}$. 0.2pt La Fig. 1(A) è un'immagine della galassia a spirale NGC 6946 nella banda visibile (dal Telescopio Schulman da 0,8 m presso il Mount Lemmon Sky Center in Arizona). Le piccole ellissi nella Fig. 1(B) mostrano le misurazioni sperimentali di $v_c$ per questa galassia. La regione centrale ($r < 1\,\text{kpc}$) è chiamata bulge. In questa regione, la distribuzione di massa è approssimativamente omogenea. La curva rossa è una previsione per $v_c$ nel caso in cui il sistema fosse omogeneo nel bulge e kepleriano ($\varphi(r) = -\beta/r$ con $\beta > 0$) al di fuori di esso, cioè considerando che la massa totale della galassia è concentrata nel bulge. Fig. 1: galassia NGC 6946: immagine (A) e curva di rotazione (B).
B.2
Deduci la massa $M_b$ del rigonfiamento di NGC 6946 dalla curva di rotazione rossa in Fig. 1(B), in unità di masse solari. 0.5pt Il confronto tra il modello kepleriano e i dati sperimentali rende gli astronomi fiduciosi che una parte della massa sia invisibile nell'immagine. Essi suppongono quindi che la densità di massa effettiva della galassia sia data da

Teoria Q1-3 Inglese (Ufficiale) $$\rho_m(r) = \frac{C_m}{r_m^2 + r^2} \quad (1)$$, dove $C_m > 0$ e $r_m > 0$ sono costanti.
B.3
Dimostrare che il profilo di velocità $v_{c,m}(r)$, corrispondente alla densità di massa nell'Eq. 1, può essere scritto come $v_{c,m}(r) = \sqrt{k_1 - \dfrac{k_2\cdot\arctan(r/r_m)}{r}}$. Esprimere $k_1$ e $k_2$ in funzione di $C_m$, $r_m$ e $G$. ( Indizi: $\displaystyle\int_0^r \frac{x^2}{a^2 + x^2}\,dx = r - a\arctan(r/a)$, e: $\arctan(x) \simeq x - x^3/3$ per $x \ll 1$. )

Semplifica $v_{c,m}(r)$ quando $r \ll r_m$ e quando $r \gg r_m$. Mostra che, se $r \gg r_m$, la massa $M_m(r)$ incastonata in una sfera di raggio $r$ con la densità di massa data dall'Eq. 1 si semplifica e dipende solo da $C_m$ e $r$. Stima la massa della galassia NGC 6946 effettivamente presente nell'immagine in Fig. 1(A). 1.8pt Parte C - Distribuzione di massa nella nostra galassia Per una galassia a spirale, il modello per l'Eq. 1 viene modificato e di solito si considera che il potenziale gravitazionale sia dato da $\varphi_G(r,z) = \varphi_0 \ln\!\left(\dfrac{r}{r_0}\right)\exp\!\left[-\left(\dfrac{z}{z_0}\right)^2\right]$, dove $z$ è la distanza dal piano galattico (definito da $z = 0$), e $r < r_0$ è ora il raggio assiale e $\varphi_0 > 0$ una costante da determinare. $r_0$ e $z_0$ sono valori costanti.
C.1
Trova l'equazione del moto su $z$ per il moto verticale di una massa puntiforme $m$ in tale potenziale, supponendo che $r$ sia costante. Dimostra che, se $r < r_0$, il piano galattico è uno stato di equilibrio stabile, fornendo la frequenza angolare $\omega_0$ delle piccole oscillazioni attorno ad esso. 0.5pt Da qui in poi, poniamo $z = 0$.
C.2
Identificare il regime, ovvero $r \gg r_m$ o $r \ll r_m$, in cui il modello dell'Eq. 1 recupera un potenziale della forma $\varphi_G(r,0)$ con una definizione adeguata di $\varphi_0$. In queste condizioni, $v_c(r)$ non dipende più da $r$. Esprimerlo in termini di $\varphi_0$. 0.6pt Pertanto, all'esterno del rigonfiamento, il modulo della velocità $v_c$ non dipende dalla distanza dal centro galattico. Utilizzeremo questo fatto, come fanno gli astronomi, per misurare la distribuzione di massa della galassia dall'interno. Tutti gli oggetti galattici presi in considerazione qui per le osservazioni astronomiche, come stelle o nebulose, sono composti principalmente da idrogeno. All'esterno del rigonfiamento, si assume che essi ruotino su orbite circolari attorno al centro galattico $C$. $S$ è la posizione del Sole e $E$ quella di un dato oggetto galattico che emette nello spettro dell'idrogeno. Nel piano galattico, si considera una linea di vista $SE$ corrispondente all'orientamento di un'osservazione, sul vettore unitario $\hat{u}_v$ (vedi Fig. 2).

Teoria Q1-4 Inglese (Ufficiale) Fig. 2: Geometria della misura Sia $\ell$ la longitudine galattica, che misura l'angolo tra $SC$ e $SE$. La velocità del Sole sulla sua orbita circolare di raggio $R_\odot = 8.00\,\text{kpc}$ è indicata con $\vec{v}_\odot$. Un oggetto galattico in $E$ orbita su un altro cerchio di raggio $R$ con velocità $\vec{v}_E$. Utilizzando l'effetto Doppler sulla linea da 21 cm studiata in precedenza, si può ottenere la velocità radiale relativa $v_{rE/S}$ dell'emettitore $E$ rispetto al Sole $S$: essa è la proiezione di $\vec{v}_E - \vec{v}_\odot$ sulla linea di vista.
C.3
Determinare $v_{rE/S}$ in funzione di $\ell$, $R$, $R_\odot$ e $v_\odot$. Poi, esprimere $R$ in funzione di $R_\odot$, $v_\odot$, $\ell$ e $v_{rE/S}$. 0.7pt Utilizzando un radiotelescopio, effettuiamo osservazioni nel piano della nostra galassia verso una longitudine $\ell = 30^\circ$. La banda di frequenza utilizzata contiene la riga a 21 cm, la cui frequenza è $f_0 = 1.42\,\text{GHz}$. I risultati sono riportati nella Fig. 3. Fig. 3: Segnale elettromagnetico in funzione dello spostamento di frequenza, misurato nella banda delle radiofrequenze a $\ell = 30^\circ$ utilizzando EU-HOU RadioAstronomy

Teoria Q1-5 Inglese (Ufficiale)
C.4
Nella nostra galassia, $v_\odot = 220\,\text{km}\cdot\text{s}^{-1}$. Determinare i valori della velocità radiale relativa (con 3 cifre significative) e della distanza dal centro galattico (con 2 cifre significative) delle 3 sorgenti osservate nella Fig. 3. Le distanze devono essere espresse come multipli di $R_\odot$. 0.6pt
C.5
Nella vista in pianta della nostra galassia (nella casella delle risposte), indica le posizioni delle sorgenti osservate nella Fig. 3. Cosa si potrebbe dedurre da misurazioni ripetute che modificano $\ell$? 0,6 pt Parte D

<!--fig:start-->
**p.2** — NGC 6946: immagine e curva di rotazione
![[_attachments/exam-theory-Q1/exam-theory-Q1_p2_f1.png]]
<!--fig:end-->

<!--fig:start-->
**p.4** — Geometria della misura
![[_attachments/exam-theory-Q1/exam-theory-Q1_p4_f2.png]]
<!--fig:end-->

<!--fig:start-->
**p.4** — Spettro del flusso vs. spostamento in frequenza
![[_attachments/exam-theory-Q1/exam-theory-Q1_p4_f3.png]]
<!--fig:end-->

<!--fig:start-->
**p.5** — Curve di rotazione e relazione di Tully-Fisher
![[_attachments/exam-theory-Q1/exam-theory-Q1_p5_f4.png]]
<!--fig:end-->

**Topic:** [[Modern-Quantum Physics]], [[Gravitation]], [[Astrophysics]]
**Metodi:** [[Bohr Model & Quantization (metodo)|Bohr Model & Quantization]], [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Calculus-Integration (metodo)|Calculus-Integration]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]], [[Simple Harmonic Motion Analysis (metodo)|Simple Harmonic Motion Analysis]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Atom (object)|Atom]], [[Electron (object)|Electron]], [[Star (object)|Star]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1fZhJr1GgNn0Lgvw4AKYKlYSKmSP_onw0/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/1HENXB2FVaGcLTN46WfrSwZAnBwO-sMEJ/view)
