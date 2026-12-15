---
title: APhO 2018 — Teorica
tipo: prova
tags:
  - kg/prova
  - paese/asia
  - comp/APhO
description: >-
  APhO 2018 — Teorica: 3 quesiti (Asia, Internazionale). Argomenti principali:
  Circuits, Elasticity & Materials, Electromagnetism.
---
<div class="atom-reader" data-prova="apho_2018_theory"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="APhO 2018 — Teorica — Quesito 1" data-tags="kg/prova,paese/Asia,comp/APhO,topic/modern-quantum-physics,argomento/fisica-moderna,difficolta/5,multidisciplina/multi,object/atom,object/electron,object/photon,topic/electromagnetism,topic/oscillations-e-waves"></span>

<div class="qlang-switch" data-default="en"></div>



### Optical trap of neutral atoms (12 points)

Optical traps are versatile tools to create ultracold atom systems that nowadays play very important role in quantum physics and are believed to have highly nontrivial applications in technology as well as in quantum measurements. By shining a laser beam onto an assembly of neutral atoms, we are able to capture and cool these atoms. When atoms are cooled to near absolute zero temperature, they reveal the whole fascinating quantum behavior, in particular their Bose–Einstein condensation (BEC).

In this problem you will study basic concepts of an optical trap of neutral atoms and one of the signatures to recognize the BEC in experiments on sodium atoms.

A neutral sodium atom can be well described as a core with positive charge $e$ surrounded by a homogenous electron cloud with negative charge $-e$. The mass of the core is much larger than the mass of the electron cloud. In the absence of an external electric field, the core and the cloud centers coincide. The electric field of a laser beam interacts with the positive core as well as the electron cloud of the atom, so an electric dipole is induced. In turn, this induced dipole will interact with the electric field of the laser beam and thereby gives rise to a dipole potential energy of the atom. The atom is said to feel an optical potential. The latter depends on the intensity profile $I(\vec{r})$ as well as the frequency of the laser beam in use. By choosing an appropriate laser intensity and frequency, one may form a trap-like potential well to confine the neutral atoms.

We start off by considering the polarization of a neutral atom that is placed in a uniform external electric field $\vec{E}_0 = E_0 \hat{u}$, where $\hat{u}$ is a unit vector and $E_0$ is the field magnitude. Then, a dipole moment $\vec{p}_0 = e\ell\hat{u} = \alpha E_0 \hat{u}$ is induced. Here, $\ell$ is distance between the negative and positive charge centers, and $\alpha$ is called *polarizability*.

![[APhO_2018_theory_Q1_p1_f1.png]]

> **Figure 1.** Electron cloud distribution. [1] Spherical distribution of electron cloud about the atomic core; [2] Shifted electron cloud (separation of $+$ and $-$ within the atom) in an electric field.

#### 1 (1.5 points)

Initially the external field is turned off. Then the field magnitude is increased from zero to $E_0$ very slowly so that the electric field can be considered effectively time-independent in this question. The instantaneous value of the external field is denoted by $\vec{E} = E\hat{u}$.

**1.1** *(0.75pt)* Find the instantaneous power absorbed by the atom from the external field in terms of $\vec{E}$ and $\dot{\vec{p}}$, where $\dot{\vec{p}}$ is the rate change of the induced dipole moment.

**1.2** *(0.75pt)* Find the total work done by the external field on the atom when the electric field is increased from zero to $E = E_0$. Hence deduce an expression for the induced dipole potential energy $U_{induced}$ in terms of $\vec{E}_o$ and $\vec{p}_o$.

Note that when the external electric field is turned off, the electron cloud oscillates with a natural frequency $\omega_0$ due to its inertia and the Coulomb restoring force.

#### 2 (1.0 point)

In the following we will study the case where the neutral atoms are placed in an external laser field that varies in time and space as $\vec{E}(\vec{r}, t) = \hat{u}\,E_0(\vec{r})\cos\omega t$. The induced dipole moments $\vec{p}$ will oscillate with the driving laser field frequency $\omega$. It is well known that an oscillating dipole itself emits electromagnetic radiation. By doing so, electron receives some recoil momentum that causes an electromagnetic friction resulting in a phase shift between the applied electric field and the induced dipole moment. Therefore, the induced dipole moment takes the form $\vec{p}(\vec{r}, t) = \hat{u}\,E_0(\vec{r})\,\alpha(\omega)\cos[\omega t + \varphi(\omega)]$. Here, both the polarizability $\alpha$ and the phase shift $\varphi$ depend on the driving frequency $\omega$. Due to the oscillating nature, all physical quantities of our interest reveal themselves only via the corresponding time-averaged values over a period $2\pi/\omega$ of the laser field. The time-averaged value of a periodically varying quantity is defined as

$$\langle f(t)\rangle = \frac{\omega}{2\pi}\int_0^{2\pi/\omega} f(t)\,dt.$$

Hereafter, the notation $\langle\ldots\rangle$ means time-average of the enclosed quantity.

Laser intensity $I(\vec{r})$ is related to amplitude of the laser electric field $E_0$ as $I(\vec{r}) = \dfrac{\varepsilon_0 c\,E_0^2(\vec{r})}{2}$, where $\varepsilon_0$ is the permittivity of free space and $c$ is the speed of light.

**2.1** *(1.0pt)* Find the induced dipole potential energy $U_{dip}(\vec{r}) = \langle U_{induced}(\vec{r}, t)\rangle$ in term of $\alpha$, $\varphi$, $\varepsilon_0$, $c$, and $I(\vec{r})$.

#### 3 (1.0 point)

Besides capturing neutral atoms in the trap via the induced dipole potential energy, the oscillating electric field may cause a scattering force on atoms that arises from absorption and emission of light. The light scattering processes lead either to heating or to losses of atoms from the trap and may be characterized by the scattering rate, that is related to the number of photons scattered by an atom in unit time and is defined by $\Gamma_{sc}(\vec{r}) = \dfrac{\langle P_{abs}(\vec{r})\rangle}{\hbar\omega}$. Here, $\langle P_{abs}(\vec{r})\rangle$ is the time-averaged power absorbed from the laser field, and $\hbar\omega$ is the photon energy ($\hbar = h/2\pi$).

**3.1** *(1.0pt)* Find the scattering rate $\Gamma_{sc}(\vec{r})$ in term of $\alpha$, $\varphi$, $\varepsilon_0$, $c$, $I(\vec{r})$, $\hbar$ and $\omega$.

#### 4 (2.0 points)

Both quantities $U_{dip}$ and $\Gamma_{sc}(\vec{r})$ depend on the polarizability $\alpha$. In order to calculate the polarizability $\alpha$, we will adopt the one dimensional oscillator model under the presence of an electric field $\vec{E}(t) = \hat{u}\,E_0\cos\omega t$. Let $Ox$ the axis parallel to the unit vector $\hat{u}$. In this model motion of the electron is determined by three forces:

i) The restoring force $-m_e\omega_0^2\,x\cdot\hat{u}$ that describes the free oscillation with the natural frequency $\omega_0$ corresponding to the atomic optical transition frequency. We use $x$ to denote the displacement of the negative charge center from the positive one, which is assumed to be at rest.

ii) The driving force of the laser field $-eE_0\cos\omega t\cdot\hat{u}$.

iii) The damping force $-m_e\gamma_\omega\dot{x}\cdot\hat{u}$ that originates from the radiation of the accelerating charge, and is characterized by the frequency-dependent damping rate $\gamma_\omega$.

Therefore, the equation of motion of the electron is given as

$$\ddot{x} + \gamma_\omega\dot{x} + \omega_0^2\,x = -\frac{eE_0\cos\omega t}{m_e}.$$

The solution to this equation is $x = x_0\cos(\omega t + \varphi)$. Here $x_0$ and $\varphi$ are to be determined.

**4.1** *(2.0pt)* Find the polarizability $\alpha$ in term of $\gamma_\omega$, $e$, $m_e$, $\omega_0$, and $\omega$.

#### 5 (1.0 point)

In fact the energy damping rate $\gamma_\omega$ is independent of the electron orbits. Therefore we will adopt another simple model where the electron cloud center performs a circular motion in the absence of the laser field but with the frequency $\omega$ and speed $v$. Being accelerated, the electron radiates an electromagnectic wave with power given by the Larmor formula $P_L = \dfrac{1}{6\pi\varepsilon_0}\dfrac{e^2 a^2}{c^3}$ with $a$ denoting acceleration. The damping force is supposed to be related to the damping rate $\gamma_\omega$ as $F_d = -m_e\gamma_\omega v$. We also assume that the total energy of the electron is large compared with the energy loss per cycle.

**5.1** *(1.0pt)* Find the energy damping rate $\gamma_\omega$ in term of $e$, $\varepsilon_0$, $c$, $m_e$, and $\omega$.

#### 6 (0.5 point)

When the driving frequency $\omega$ is close to the natural frequency $\omega_0$, then the polarizability gets larger, leading to a larger value of the dipole potential as well as an increased scattering rate. Therefore, by considering the ratio $U_{dip}(\vec{r})/\hbar\Gamma_{sc}(\vec{r})$, one can find an appropriate laser frequency to reduce the scattering rate while maintaining a reasonably deep trapping potential.

**6.1** *(0.5pt)* Introducing the damping rate at $\omega = \omega_0$, as $\gamma \equiv \gamma_{\omega_0}$, find the ratio $U_{dip}(\vec{r})/\hbar\Gamma_{sc}(\vec{r})$ in terms of $\omega$, $\omega_0$, and $\gamma$.

#### 7 (1.5 points)

From the above result we can see that it is possible to simultaneously achieve a deep trapping potential and low heating rates by choosing the laser frequency $\omega$ not to be too close to the atomic optical transition $\omega_0$, as well as high laser intensity. Because the scattering rate $\Gamma_{sc}(\vec{r})$ is positive, and from the above obtained ratio $U_{dip}(\vec{r})/\hbar\Gamma_{sc}(\vec{r})$, if $\omega < \omega_0$ then the dipole potential is negative and the atoms are captured in a focused region of laser beam with maximum intensity. Once atoms are captured in the trap, by reducing the trapping well depth to remove high energy atoms, one may cool the confined atom gas to ultracold temperatures, enabling formation of BEC. A breakthrough progress in BEC physics had been achieved with sodium atoms $^{23}$Na in the late nineties (D. M. Stamper-Kurn et al., Phys. Rev. Lett. **80**, 2027 (1998)).

The physics of BEC can be understood as follows. In nature, there are two kinds of particles: bosons with integer spin and fermions with half integer spin. Two identical fermions cannot exist in the same quantum state. In contrast, multiple bosons are not forbidden to occupy one quantum state: at ultralow temperatures a large fraction of bosons can condensate into the state with lowest possible energy and form a condensate cloud (condensate bosons), while the rest bosons are in the excited state with higher energy (noncondensate or thermal bosons). Let us analyse a practical example of a dilute gas of sodium atoms, which are bosons, confined in the optical trap created by a Gaussian laser beam (Fig 2a). The laser beam has the wavelength $\lambda$ corresponding to the frequency $\omega$ (with $\omega < \omega_0$). The beam propagates along the $z$-axis with the intensity profile

$$I(\rho, z) = \frac{2P}{\pi D(z)^2}\exp\!\left(-\frac{2\rho^2}{D(z)^2}\right),$$

where $\rho = \sqrt{x^2 + y^2}$ and the waist size is $D(z) = D_0\sqrt{1 + z^2/z_R^2}$ with $z_R = \pi D_0^2/\lambda$ denoting the Rayleigh length. The total laser power $P$ and the beam waist parameter $D_0$ determine the parameters of the optical trapping potential, one of which is the potential depth $U_{depth}$. The latter is defined by the absolute value of the local minimum of the potential energy, taking as a reference the potential energy to be zero at infinity (Fig 2b).

![[APhO_2018_theory_Q1_p4_f2.png]]

> **Figure 2.** (a) Gaussian beam. The envelope represents the beam waist $D(z)$ at the plane $z = const$. (Adopted from wikipedia); (b) Illustration of optical trap along $x$-axis created by a Gaussian beam with $\omega < \omega_0$. The dashed line corresponds to a harmonic approximation near the trap bottom.

**7.1** *(0.5pt)* Find the expression for the dipole potential depth $U_{depth}$ in terms of $c$, $\omega$, $\omega_0$, $\gamma$, $P$, and $D_0$.

**7.2** *(1.0pt)* Given laser power $P = 4$ mW, laser wavelength $\lambda = 985$ nm, $D_0 = 6\ \mu$m, and natural wave length for sodium $\lambda_0 = 589$ nm, evaluate the potential depth $U_{depth}$. Express your answer as an equivalent temperature $T_0$, at which thermal energy of the non-trapped atom is equal to the trap depth.

#### 8 (0.5 point)

When the cloud temperature $T$ is much smaller than equivalent temperature $T_0$, the optical potential can be well approximated by a cylindrically symmetric harmonic potential

$$U_{dip}(\rho, z) = -U_{depth} + \frac{1}{2}m\Omega_\rho^2\rho^2 + \frac{1}{2}m\Omega_z^2 z^2,$$

where $m$ is the mass of a sodium atom and $\Omega_\rho$, $\Omega_z$ are oscillation frequencies in the corresponding directions.

**8.1** *(0.5pt)* Find the expression for $\Omega_\rho$, $\Omega_z$ in terms of $T_0$, $m$, $D_0$, $z_R$ and $k_B$. Here $k_B$ is the Boltzmann constant.

Recall that at ultralow temperatures, the sodium atom cloud consists of condensate atoms and thermal atoms. Condensate bosons behave according to the uncertainty principle that can be used for estimating the spatial size or the momentum distribution of the cloud. On the other hand, thermal bosons are described by classical physics, in particular, they obey the Maxwell–Boltzmann distribution law.

We estimate the size of the condensate cloud, that is, the mean distance of the condensate sodium atoms from the trap center. Moving inside this cloud, each condensate atom has potential energy as well as kinetic energy. The potential energy is a monotonically increasing function of the cloud size, and the particle tries to reduce it to reach the lowest energy level. On the other hand, as the cloud size decreases, the uncertainty principle requires an increase in the particle momentum, that results in an increase of kinetic energy. The particle therefore finds an optimal cloud size to balance the two opposite tendencies of the two different energy contributions.

#### 9 (1.0 point)

For simplicity, let us consider the simplest case of one dimensional trap potential $U(z) = const + \dfrac{1}{2}m\Omega_z^2 z^2$.

**9.1** *(0.5pt)* Estimate the size $z_0$ of the condensate fraction in terms of $m$, $\hbar$, $\Omega_z$.

**9.2** *(0.25pt)* Find the expression for $E_{min}$ — the lowest energy level, in terms of $\hbar$, $\Omega_z$.

**9.3** *(0.25pt)* Find the average particle velocity $\nu_0$ in terms of $m$, $\hbar$, $\Omega_z$.

In what follows we will figure out how to differentiate the condensate cloud from the thermal one by switching off the confining trap. It is neccesary to capture the image of the cloud density profile.

The thermal gas will show an isotropic Maxwell velocity distribution even if the trap is anisotropic. In contrast, the velocity distribution of a BEC is anisotropic. More precisely, the BEC expands faster along the axis of strong confinement than along the axis of weak confinement. The expansion predominantly occurs in the radial direction, and the initially cigar-shaped condensate becomes pancake-shaped. Therefore the density profile after a long time of flight will be anisotropic and inverted with respect to the shape of the cloud in the trap.

![[APhO_2018_theory_Q1_p5_f3.png]]

> **Figure 3.** Cloud shape. [1] Before switching off the trap; [2] A very long time after switching off the trap.

#### 10 (2.0 points)

Now we extend the previous results to the three-dimensional potential which is the case of the optical trap in a Gaussian laser beam.

**10.1** *(0.5pt)* Find the aspect ratio $\dfrac{z_0}{\rho_0}$ in terms of $\Omega_\rho$, $\Omega_z$, where $z_0$ and $\rho_0$ are the initial sizes of the condensate cloud.

**10.2** *(0.5pt)* When the trap is turned off, the condensate will be expanding in different directions with different initial velocities $v_\rho$ and $v_z$. Determine the ratio $\dfrac{v_\rho}{v_z}$ in terms of $\Omega_\rho$, $\Omega_z$.

**10.3** *(0.5pt)* Assuming that the velocities of the cloud expansion remain unchanged during the expansion, find aspect ratio of the condensate cloud after a long period of time $\dfrac{z_L}{\rho_L}$ when the cloud size is much greater than its initial size, that is $z_L \gg z_0$ and $\rho_L \gg \rho_0$.

**10.4** *(0.5pt)* Same as question 10.3., find the aspect ratio of the thermal cloud after a long period of time $\dfrac{z_{T,L}}{\rho_{T,L}}$ when the cloud size is much greater than its initial size, that is $z_{T,L} \gg z_0$ and $\rho_{T,L} \gg \rho_0$.

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1ZIFK-t1gfZNc3wqxqK7xZaSdL94IV24r/view)

**Topic:** [[Modern-Quantum Physics]], [[Electromagnetism]], [[Oscillations & Waves]]
**Metodi:** [[Simple Harmonic Motion Analysis (metodo)|Simple Harmonic Motion Analysis]], [[Differential Equations (metodo)|Differential Equations]], [[Energy Conservation Method (metodo)|Energy Conservation Method]], [[Photon Energy Relation (metodo)|Photon Energy Relation]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Estimation & Approximation (competenza)|Estimation & Approximation]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Atom (object)|Atom]], [[Electron (object)|Electron]], [[Photon (object)|Photon]]

---


<div class="qlang-split" data-lang="it"></div>

### Trappola ottica per atomi neutri (12 punti)

Le trappole ottiche sono strumenti versatili per creare sistemi atomici ultrafreddi che oggi svolgono un ruolo molto importante nella fisica quantistica e si ritiene abbiano applicazioni tutt'altro che banali sia nella tecnologia sia nelle misurazioni quantistiche. Irradiando con un fascio laser un insieme di atomi neutri, siamo in grado di catturare e raffreddare questi atomi. Quando gli atomi vengono raffreddati fino a temperature prossime allo zero assoluto, manifestano l'intero affascinante comportamento quantistico, in particolare la loro condensazione di Bose-Einstein (BEC).

In questo problema studierai i concetti di base di una trappola ottica per atomi neutri e una delle firme per riconoscere il BEC negli esperimenti sugli atomi di sodio.

Un atomo di sodio neutro può essere ben descritto come un nucleo a carica positiva $e$, circondato da una nube elettronica omogenea a carica negativa $-e$. La massa del nucleo è molto maggiore della massa della nube elettronica. In assenza di un campo elettrico esterno, i centri del nucleo e della nube coincidono. Il campo elettrico di un fascio laser interagisce sia con il nucleo positivo sia con la nube elettronica dell'atomo, per cui si induce un dipolo elettrico. A sua volta, questo dipolo indotto interagirà con il campo elettrico del fascio laser, dando così origine a un'energia potenziale di dipolo dell'atomo. Si dice che l'atomo percepisca un potenziale ottico. Quest'ultimo dipende dal profilo di intensità $I(\vec{r})$ nonché dalla frequenza del fascio laser utilizzato. Scegliendo un'intensità e una frequenza del laser appropriate, si può formare una buca di potenziale simile a una trappola per confinare gli atomi neutri.

Iniziamo considerando la polarizzazione di un atomo neutro collocato in un campo elettrico esterno uniforme $\vec{E}_0 = E_0 \hat{u}$, dove $\hat{u}$ è un vettore unitario e $E_0$ è l'intensità del campo. Successivamente, viene indotto un momento di dipolo $\vec{p}_0 = e\ell\hat{u} = \alpha E_0 \hat{u}$. Qui, $\ell$ è la distanza tra i centri delle cariche negative e positive, e $\alpha$ è chiamato *polarizzabilità*.

![[APhO_2018_theory_Q1_p1_f1.png]]

> **Figura 1.** Distribuzione della nuvola elettronica. [1] Distribuzione sferica della nuvola elettronica attorno al nucleo atomico; [2] Nuvola elettronica spostata (separazione di $+$ e $-$ all'interno dell'atomo) in un campo elettrico.

#### 1 (1,5 punti)

Inizialmente il campo esterno è disattivato. Poi l'intensità del campo viene aumentata da zero a $E_0$ molto lentamente, in modo che in questa questione il campo elettrico possa essere considerato effettivamente indipendente dal tempo. Il valore istantaneo del campo esterno è indicato con $\vec{E} = E\hat{u}$.

**1.1** *(0.75 pt)* Determina la potenza istantanea assorbita dall'atomo dal campo esterno in funzione di $\vec{E}$ e $\dot{\vec{p}}$, dove $\dot{\vec{p}}$ è la velocità di variazione del momento di dipolo indotto.

**1.2** *(0.75pt)* Determina il lavoro totale compiuto dal campo esterno sull'atomo quando il campo elettrico viene aumentato da zero a $E = E_0$. Da ciò, ricava un'espressione per l'energia potenziale del dipolo indotto $U_{induced}$ in funzione di $\vec{E}_o$ e $\vec{p}_o$.

Si noti che, quando il campo elettrico esterno viene disattivato, la nube elettronica oscilla con una frequenza naturale $\omega_0$ a causa della sua inerzia e della forza di richiamo coulombiana.

#### 2 (1,0 punto)

Di seguito studieremo il caso in cui gli atomi neutri siano posti in un campo laser esterno che varia nel tempo e nello spazio secondo $\vec{E}(\vec{r}, t) = \hat{u}\,E_0(\vec{r})\cos\omega t$. I momenti di dipolo indotti $\vec{p}$ oscilleranno con la frequenza $\omega$ del campo laser di eccitazione. È ben noto che un dipolo oscillante emette esso stesso radiazione elettromagnetica. Così facendo, l'elettrone riceve una certa quantità di moto di rinculo, la quale causa un attrito elettromagnetico che determina uno spostamento di fase tra il campo elettrico applicato e il momento di dipolo indotto. Pertanto, il momento di dipolo indotto assume la forma $\vec{p}(\vec{r}, t) = \hat{u}\,E_0(\vec{r})\,\alpha(\omega)\cos[\omega t + \varphi(\omega)]$. Qui, sia la polarizzabilità $\alpha$ sia lo spostamento di fase $\varphi$ dipendono dalla frequenza di eccitazione $\omega$. A causa della natura oscillante, tutte le grandezze fisiche di nostro interesse si manifestano solo tramite i corrispondenti valori medi nel tempo su un periodo $2\pi/\omega$ del campo laser. Il valore medio nel tempo di una grandezza che varia periodicamente è definito come

$$\langle f(t)\rangle = \frac{\omega}{2\pi}\int_0^{2\pi/\omega} f(t)\,dt.$$

D'ora in poi, la notazione $\langle\ldots\rangle$ indica la media temporale della grandezza racchiusa.

L'intensità del laser $I(\vec{r})$ è legata all'ampiezza del campo elettrico laser $E_0$ secondo la relazione $I(\vec{r}) = \dfrac{\varepsilon_0 c\,E_0^2(\vec{r})}{2}$, dove $\varepsilon_0$ è la permittività del vuoto e $c$ è la velocità della luce.

**2.1** *(1.0pt)* Determina l'energia potenziale del dipolo indotto $U_{dip}(\vec{r}) = \langle U_{induced}(\vec{r}, t)\rangle$ in funzione di $\alpha$, $\varphi$, $\varepsilon_0$, $c$ e $I(\vec{r})$.

#### 3 (1,0 punto)

Oltre a catturare gli atomi neutri nella trappola tramite l'energia potenziale del dipolo indotto, il campo elettrico oscillante può esercitare una forza di scattering sugli atomi, forza che deriva dall'assorbimento e dall'emissione di luce. I processi di scattering della luce portano oppure al riscaldamento oppure alla perdita di atomi dalla trappola, e possono essere caratterizzati dalla velocità di scattering, che è legata al numero di fotoni dispersi da un atomo in unità di tempo ed è definita da $\Gamma_{sc}(\vec{r}) = \dfrac{\langle P_{abs}(\vec{r})\rangle}{\hbar\omega}$. Qui, $\langle P_{abs}(\vec{r})\rangle$ è la potenza assorbita dal campo laser, media nel tempo, e $\hbar\omega$ è l'energia del fotone ($\hbar = h/2\pi$).

**3.1** *(1.0pt)* Determina il tasso di scattering $\Gamma_{sc}(\vec{r})$ in funzione di $\alpha$, $\varphi$, $\varepsilon_0$, $c$, $I(\vec{r})$, $\hbar$ e $\omega$.

#### 4 (2,0 punti)

Entrambe le grandezze $U_{dip}$ e $\Gamma_{sc}(\vec{r})$ dipendono dalla polarizzabilità $\alpha$. Per calcolare la polarizzabilità $\alpha$, adotteremo il modello dell'oscillatore unidimensionale in presenza di un campo elettrico $\vec{E}(t) = \hat{u}\,E_0\cos\omega t$. Sia $Ox$ l'asse parallelo al versore $\hat{u}$. In questo modello, il moto dell'elettrone è determinato da tre forze:

i) La forza di richiamo $-m_e\omega_0^2\,x\cdot\hat{u}$ che descrive l'oscillazione libera con la frequenza naturale $\omega_0$ corrispondente alla frequenza della transizione ottica atomica. Utilizziamo $x$ per indicare lo spostamento del centro della carica negativa rispetto a quello della carica positiva, che si assume in quiete.

ii) La forza motrice del campo laser $-eE_0\cos\omega t\cdot\hat{u}$.

iii) La forza di smorzamento $-m_e\gamma_\omega\dot{x}\cdot\hat{u}$, che ha origine dalla radiazione della carica in accelerazione e è caratterizzata dal tasso di smorzamento dipendente dalla frequenza $\gamma_\omega$.

Pertanto, l'equazione del moto dell'elettrone è data da

$$\ddot{x} + \gamma_\omega\dot{x} + \omega_0^2\,x = -\frac{eE_0\cos\omega t}{m_e}.$$

La soluzione di questa equazione è $x = x_0\cos(\omega t + \varphi)$. Qui $x_0$ e $\varphi$ devono essere determinati.

**4.1** *(2.0pt)* Determina la polarizzabilità $\alpha$ in funzione di $\gamma_\omega$, $e$, $m_e$, $\omega_0$ e $\omega$.

#### 5 (1,0 punto)

Infatti, il tasso di smorzamento dell'energia $\gamma_\omega$ è indipendente dalle orbite elettroniche. Pertanto, adotteremo un altro modello semplice in cui il centro della nuvola elettronica compie un moto circolare in assenza del campo laser, ma con frequenza $\omega$ e velocità $v$. Essendo accelerato, l'elettrone irradia un'onda elettromagnetica la cui potenza è data dalla formula di Larmor $P_L = \dfrac{1}{6\pi\varepsilon_0}\dfrac{e^2 a^2}{c^3}$, dove $a$ indica l'accelerazione. Si suppone che la forza di smorzamento sia legata al tasso di smorzamento $\gamma_\omega$ secondo $F_d = -m_e\gamma_\omega v$. Si assume inoltre che l'energia totale dell'elettrone sia grande rispetto alla perdita di energia per ciclo.

**5.1** *(1.0pt)* Determina il tasso di smorzamento dell'energia $\gamma_\omega$ in funzione di $e$, $\varepsilon_0$, $c$, $m_e$ e $\omega$.

#### 6 (0,5 punti)

Quando la frequenza di eccitazione $\omega$ è prossima alla frequenza naturale $\omega_0$, la polarizzabilità aumenta, il che comporta un valore più elevato del potenziale di dipolo nonché un tasso di scattering maggiore. Pertanto, considerando il rapporto $U_{dip}(\vec{r})/\hbar\Gamma_{sc}(\vec{r})$, si può individuare una frequenza laser appropriata per ridurre il tasso di scattering mantenendo un potenziale di intrappolamento ragionevolmente profondo.

**6.1** *(0.5pt)* Introducendo il tasso di smorzamento in $\omega = \omega_0$, come $\gamma \equiv \gamma_{\omega_0}$, si determini il rapporto $U_{dip}(\vec{r})/\hbar\Gamma_{sc}(\vec{r})$ in funzione di $\omega$, $\omega_0$ e $\gamma$.

#### 7 (1,5 punti)

Dal risultato sopra riportato si può vedere che è possibile ottenere simultaneamente un potenziale di intrappolamento profondo e basse velocità di riscaldamento scegliendo la frequenza laser $\omega$ in modo che non sia troppo vicina alla transizione ottica atomica $\omega_0$, nonché una intensità laser elevata. Poiché la velocità di scattering $\Gamma_{sc}(\vec{r})$ è positiva, e dal rapporto $U_{dip}(\vec{r})/\hbar\Gamma_{sc}(\vec{r})$ ottenuto sopra, se $\omega < \omega_0$ allora il potenziale di dipolo è negativo e gli atomi vengono catturati in una regione focalizzata del fascio laser a intensità massima. Una volta che gli atomi sono catturati nella trappola, riducendo la profondità della buca di intrappolamento per rimuovere gli atomi ad alta energia, si può raffreddare il gas atomico confinato fino a temperature ultrafredde, consentendo la formazione di un BEC. Un progresso rivoluzionario nella fisica del BEC è stato ottenuto con atomi di sodio $^{23}$Na alla fine degli anni Novanta (D. M. Stamper-Kurn et al., Phys. Rev. Lett. **80**, 2027 (1998)).

La fisica del BEC può essere compresa come segue. In natura, esistono due tipi di particelle: i bosoni, con spin intero, e i fermioni, con spin semintero. Due fermioni identici non possono coesistere nello stesso stato quantico. Al contrario, non è vietato che più bosoni occupino lo stesso stato quantico: a temperature ultrabasse, una larga frazione di bosoni può condensarsi nello stato a energia più bassa possibile e formare una nube di condensato (bosoni del condensato), mentre i restanti bosoni si trovano nello stato eccitato a energia più alta (bosoni non condensati o termici). Analizziamo un esempio pratico di un gas diluito di atomi di sodio, che sono bosoni, confinati nella trappola ottica creata da un fascio laser gaussiano (Fig. 2a). Il fascio laser ha la lunghezza d'onda $\lambda$ corrispondente alla frequenza $\omega$ (con $\omega < \omega_0$). Il fascio si propaga lungo l'asse $z$ con il profilo di intensità

$$I(\rho, z) = \frac{2P}{\pi D(z)^2}\exp\!\left(-\frac{2\rho^2}{D(z)^2}\right),$$

dove $\rho = \sqrt{x^2 + y^2}$ e la dimensione della vita è $D(z) = D_0\sqrt{1 + z^2/z_R^2}$, con $z_R = \pi D_0^2/\lambda$ che indica la lunghezza di Rayleigh. La potenza laser totale $P$ e il parametro della vita del fascio $D_0$ determinano i parametri del potenziale di trappola ottica, uno dei quali è la profondità del potenziale $U_{depth}$. Quest'ultima è definita dal valore assoluto del minimo locale dell'energia potenziale, prendendo come riferimento l'energia potenziale nulla all'infinito (Fig. 2b).

![[APhO_2018_theory_Q1_p4_f2.png]]

> **Figura 2.** (a) Fascio gaussiano. L'involucro rappresenta la vita del fascio $D(z)$ nel piano $z = const$. (Tratto da Wikipedia); (b) Illustrazione di una trappola ottica lungo l'asse $x$ creata da un fascio gaussiano con $\omega < \omega_0$. La linea tratteggiata corrisponde a un'approssimazione armonica vicino al fondo della trappola.

**7.1** *(0.5pt)* Trova l'espressione per la profondità del potenziale di dipolo $U_{depth}$ in funzione di $c$, $\omega$, $\omega_0$, $\gamma$, $P$ e $D_0$.

**7.2** *(1.0pt)* Dati la potenza del laser $P = 4$ mW, la lunghezza d'onda del laser $\lambda = 985$ nm, $D_0 = 6\ \mu$ m e la lunghezza d'onda naturale del sodio $\lambda_0 = 589$ nm, valutare la profondità potenziale $U_{depth}$. Esprimere la risposta come temperatura equivalente $T_0$, alla quale l'energia termica dell'atomo non intrappolato è uguale alla profondità della trappola.

#### 8 (0,5 punti)

Quando la temperatura della nube $T$ è molto inferiore alla temperatura equivalente $T_0$, il potenziale ottico può essere ben approssimato da un potenziale armonico a simmetria cilindrica.

$$U_{dip}(\rho, z) = -U_{depth} + \frac{1}{2}m\Omega_\rho^2\rho^2 + \frac{1}{2}m\Omega_z^2 z^2,$$

dove $m$ è la massa di un atomo di sodio e $\Omega_\rho$, $\Omega_z$ sono le frequenze di oscillazione nelle direzioni corrispondenti.

**8.1** *(0.5 pt)* Trova l'espressione per $\Omega_\rho$, $\Omega_z$ in funzione di $T_0$, $m$, $D_0$, $z_R$ e $k_B$. Qui $k_B$ è la costante di Boltzmann.

Si ricordi che, a temperature ultrabasse, la nube atomica di sodio è costituita da atomi del condensato e da atomi termici. I bosoni del condensato si comportano secondo il principio di indeterminazione, il quale può essere utilizzato per stimare le dimensioni spaziali o la distribuzione dell'impulso della nube. D'altro canto, i bosoni termici sono descritti dalla fisica classica; in particolare, obbediscono alla legge di distribuzione di Maxwell-Boltzmann.

Stimiamo le dimensioni della nube di condensato, ossia la distanza media degli atomi di sodio del condensato dal centro della trappola. Muovendosi all'interno di questa nube, ciascun atomo del condensato possiede sia energia potenziale sia energia cinetica. L'energia potenziale è una funzione monotonicamente crescente delle dimensioni della nube, e la particella cerca di ridurla per raggiungere il livello energetico più basso. D'altra parte, man mano che le dimensioni della nube diminuiscono, il principio di indeterminazione richiede un aumento della quantità di moto della particella, il che comporta un aumento dell'energia cinetica. La particella trova quindi delle dimensioni ottimali della nube per bilanciare le due tendenze opposte dei due diversi contributi energetici.

#### 9 (1,0 punto)

Per semplicità, consideriamo il caso più semplice di un potenziale di trappola unidimensionale $U(z) = const + \dfrac{1}{2}m\Omega_z^2 z^2$.

**9.1** *(0.5 pt)* Stimare la dimensione $z_0$ della frazione di condensato in termini di $m$, $\hbar$, $\Omega_z$.

**9.2** *(0.25pt)* Trova l'espressione per $E_{min}$ — il livello energetico più basso — in funzione di $\hbar$, $\Omega_z$.

**9.3** *(0.25 pt)* Determina la velocità media delle particelle $\nu_0$ in funzione di $m$, $\hbar$, $\Omega_z$.

Nel seguito, scopriremo come distinguere la nube di condensato da quella termica spegnendo la trappola confinante. È necessario acquisire l'immagine del profilo di densità della nube.

Il gas termico presenterà una distribuzione delle velocità di Maxwell isotropa, anche se la trappola è anisotropa. Al contrario, la distribuzione delle velocità di un BEC è anisotropa. Più precisamente, il BEC si espande più rapidamente lungo l'asse di confinamento forte che lungo l'asse di confinamento debole. L'espansione avviene prevalentemente nella direzione radiale, e il condensato, inizialmente a forma di sigaro, diventa a forma di frittella. Pertanto, il profilo di densità dopo un lungo tempo di volo sarà anisotropo e invertito rispetto alla forma della nube nella trappola.

![[APhO_2018_theory_Q1_p5_f3.png]]

> **Figura 3.** Forma della nuvola. [1] Prima di spegnere la trappola; [2] Molto tempo dopo aver spento la trappola.

#### 10 (2,0 punti)

Ora estendiamo i risultati precedenti al potenziale tridimensionale, che corrisponde al caso della trappola ottica in un fascio laser gaussiano.

**10.1** *(0.5pt)* Determina il rapporto d'aspetto $\dfrac{z_0}{\rho_0}$ in funzione di $\Omega_\rho$, $\Omega_z$, dove $z_0$ e $\rho_0$ sono le dimensioni iniziali della nube di condensato.

**10.2** *(0.5 pt)* Quando la trappola viene disattivata, il condensato si espanderà in direzioni diverse con velocità iniziali diverse $v_\rho$ e $v_z$. Determina il rapporto $\dfrac{v_\rho}{v_z}$ in funzione di $\Omega_\rho$, $\Omega_z$.

**10.3** *(0.5pt)* Supponendo che le velocità di espansione della nube rimangano invariate durante l'espansione, determina il rapporto d'aspetto della nube del condensato dopo un lungo periodo di tempo $\dfrac{z_L}{\rho_L}$, quando le dimensioni della nube sono molto maggiori delle sue dimensioni iniziali, cioè $z_L \gg z_0$ e $\rho_L \gg \rho_0$.

**10.4** *(0.5pt)* Come nella domanda 10.3, determinare il rapporto d'aspetto della nube termica dopo un lungo periodo di tempo $\dfrac{z_{T,L}}{\rho_{T,L}}$, quando le dimensioni della nube sono molto maggiori delle sue dimensioni iniziali, cioè $z_{T,L} \gg z_0$ e $\rho_{T,L} \gg \rho_0$.

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1ZIFK-t1gfZNc3wqxqK7xZaSdL94IV24r/view)

**Topic:** [[Modern-Quantum Physics]], [[Electromagnetism]], [[Oscillations & Waves]]
**Metodi:** [[Simple Harmonic Motion Analysis (metodo)|Simple Harmonic Motion Analysis]], [[Differential Equations (metodo)|Differential Equations]], [[Energy Conservation Method (metodo)|Energy Conservation Method]], [[Photon Energy Relation (metodo)|Photon Energy Relation]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Estimation & Approximation (competenza)|Estimation & Approximation]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Atom (object)|Atom]], [[Electron (object)|Electron]], [[Photon (object)|Photon]]

---



<span class="atom-split" id="q02" data-atom="q02" data-title="APhO 2018 — Teorica — Quesito 2" data-tags="kg/prova,paese/Asia,comp/APhO,topic/gravitation,argomento/gravitazione-e-astrofisica,difficolta/4,multidisciplina/multi,object/wire,object/satellite,object/spring,topic/elasticity-e-materials"></span>

<div class="qlang-switch" data-default="en"></div>



### Space elevator (8.0 points)

Useful mathematics formula:

$$e^x = 1 + \frac{x}{1!} + \frac{x^2}{2!} + \frac{x^3}{3!} + \ldots$$

Presently, the use of rockets is the only viable method of transporting material from Earth to Moon, Mars, and beyond. However, this method of space travel is not so efficient. A space elevator, if it could be built, would provide a completely new technology for space travel (Fig. 1). This is a long structure that is anchored at the equator and reaches a higher altitude than geostationary orbit (GEO). Geostationary orbit is a circular orbit positioned approximately 42300 km from the Earth's center and having a period of the same duration and direction as the rotation of the Earth. An object in this orbit will appear stationary relative to the rotating Earth. The modern ideas of the space elevator were first proposed by Artsutanov (Artsutanov, Y. et al., Science, 158, 946, 1967). However, only modest attention was paid to the subject until Pearson published an inspiring paper "The Orbital Tower: a Spacecraft Launcher Using the Earth's Rotational Energy" (Pearson J., Acta Astronautica. Vol. 2, p. 785, 1975). In Pearson's paper, many useful features of the space elevator were pointed out and it was made clear that for the space elevator to ever become a reality, the use of a material that is much stronger but much lighter than steel would be necessary. Due to the lack of such a material, there was little continuation of this research for many years, until the 1990s when carbon nanotubes, a new material composed of hexagonal arrays of carbon atoms, were discovered. In 2003, the Port project (http://www.port.com/) was launched to build and operate a space elevator with current technology.

![[APhO_2018_theory_Q2_p1_f1.png]]

> **Figure 1.** Space Elevator (adapted from wikipedia). (1) Earth; (2) North pole; (3) Anchored at equator; (4) Climber; (5) Counterweight; (6) Rotates with Earth; (7) Cable; (8) Geostationary orbit altitude.

In this part we will study two designs of a space elevator, mechanical properties of carbon nanotubes, and explore some applications of space elevator. You are given the mass of Earth $M = 5.98 \times 10^{24}$ kg, radius of the Earth $R = 6370$ km, geostationary orbit radius $R_G = 42300$ km, solar mass $M_S = 2 \times 10^{30}$ kg, orbital radius of the Earth around the Sun $R_E = 1.5 \times 10^8$ km $= 1$ AU (AU — the astronomical unit), the orbital speed of the Earth 30.9 km/s, and the speed of rotation of the Earth around its axis $\omega = 7.27 \times 10^{-5}$ rad/s.

#### 1. The cylindrical space elevator with a uniform cross section (1.5 points)

Let us first consider a space elevator, which is a cylindrical wire with a uniform cross section $A$ and is homogeneous with density $\rho$. It is a cylinder positioned vertically at the equator. Its height is greater than the height of the geostationary satellite orbit, so that the stress (force per unit area) on the bottom of the cylinder is zero. The cylinder is in tension along its entire length, with the stress adjusting itself so that each element of the cylinder is in equilibrium under the action of the gravitational, centrifugal, and tension forces.

**1.1** *(0.5pt)* Calculate the height of the upper end of the cylinder above the Earth's surface.

**1.2** *(0.5pt)* Find the distance from the Earth's center to the point where the stress in the cylinder is maximum.

**1.3** *(0.5pt)* Find the expression for maximum stress of the cylinder in terms of $\rho$, $R_G$, $R$ and the gravitational acceleration $g$. If the cylinder is made of steel whose density is 7900 kg/m³, tensile strength is 5.0 GPa, evaluate the ratio between the maximum stress and the tensile strength of steel. Tensile strength is the maximum stress a material can withstand.

#### 2. Carbon nanotubes (2.5 points)

Calculation in the previous part shows that in order to build the space elevator, it is neccessary to have light materials with very high tensile strength. Carbon nanotubes are materials that meet such requirements because of strong chemical bondings between very light atoms. Two natural polymorphs of carbon are diamond and graphite. In diamond every carbon atom is surrounded by four nearest neighbor (NN) atoms to form a tetrahedron. Graphite has a layer structure. In each layer, carbon atoms are arranged in a hexagonal plane lattice with three NNs. Although diamond is known as the hardest materials, covalent bondings between carbon atoms in hexagonal layers of graphite is stronger than those between carbon atoms in diamond tetrahedra. Graphite is much softer than diamond because of the van der Waals bonding between carbon atoms of different layers, which is much weaker than covalent bonding.

![[APhO_2018_theory_Q2_p2_f2.png]]

> **Figure 2.** Graphite structure

![[APhO_2018_theory_Q2_p3_f3.png]]

> **Figure 3.** Graphene (a) and carbon nanotube (b).

A monatomic layer in graphite is called graphene and has monoatomic thickness. Isolated graphene sheet is not stable and has a tendency to roll up to form carbon spheres or carbon nanotubes. The hexagonal crystal lattice of graphene is depicted in Fig. 4. The distance between two NN carbon atoms is $a = 0.142$ nm and the distance between two closest parallel bondings is $b = 0.246$ nm. Because the covalent bondings between carbon atoms in graphene are very strong, mechanical properties of carbon nanotubes are very special. They have an extremely large Young's modulus and tensile strength, as well as a very light density. Young's modulus is defined as the ratio of the stress along an axis to the strain (ratio of deformation over initial length) along that axis in the range of stress in which Hooke's law holds.

![[APhO_2018_theory_Q2_p3_f4.png]]

> **Figure 4.** Graphene.

![[APhO_2018_theory_Q2_p4_f5.png]]

> **Figure 5.** An illustration of a carbon nanotube with 9 carbon–carbon parallel bondings. Note: In this problem, there are 27 carbon–carbon parallel bondings. (1) parallel bond; (2) slanted bond; (3) tube axis.

Now we examine some mechanical properties of a carbon nanotube having 27 carbon–carbon bondings parallel to the tube axis (for an illustration, see Figure 5). The bonding between two carbon atoms can be described by the Morse potential $V(x) = V_0\left(e^{-4x/a} - 2e^{-2x/a}\right)$. Here $a = 0.142$ nm is the equilibrium distance between two NN carbon atoms, $V_0 = 4.93$ eV is the bonding energy, and $x$ is the displacement of the atom from the equilibrium position. Hereafter, we approximate the Morse potential by a quadratic potential $V(x) = P + Qx^2$. All non-nearest-neighbor interactions are neglected. In this approximation, one can propose that carbon atoms are bonded through "springs" with the spring constant $k$. Changes in angles between bonds are neglected.

**2.1** *(0.25pt)* Find coefficients $P$ and $Q$ in term of $a$ and $V_0$.

**2.2** *(0.25pt)* Calculate the value of the spring constant $k$.

**2.3** *(0.5pt)* Calculate the value of the Young's modulus of the carbon nanotube.

In order to estimate the tensile strength, we assume that when the "spring" connecting carbon atoms has the maximum extension $x_{max}$ the harmonic potential energy equals to the bonding energy.

**2.4** *(0.5pt)* Calculate the value of the maximum extension $x_{max}$ of the spring.

**2.5** *(0.5pt)* Estimate the tensile strength $\sigma_0$ of the carbon nanotube.

**2.6** *(0.5pt)* Given that the molar mass of carbon is 12 g, estimate the density of the carbon nanotube.

#### 3. The tapered space elevator with a uniform stress (2.5 points)

In the previous section, the density and the tensile strength of carbon nanotubes have been evaluated theoretically. These evaluated values indeed depend on the specific structure of carbon nanotubes. Nevertheless, the idea of space elevator construction is truly feasible. Now we will study a new space elevator design of the so-called tapered tower whose cross section varies with height in such a way that both the stress $\sigma$ and mass density $\rho$ are uniform over the entire tower length. The tower has axial symmetry and is positioned vertically at the equator; its height is greater than the height of the geostationary satellite orbit. Denote the cross sectional area of the tapered tower on the Earth surface by $A_S$ and at geostationary height $A_G$.

**3.1** *(0.5pt)* Find the cross section $A(h)$ as a function of distance $h$ up the tower from the ground.

**3.2** *(0.5pt)* The tower is designed symmetrically so that the cross sections at the two ends are equal, find the distance from the center of the Earth to the upper end of the tower.

**3.3** *(0.5pt)* The taper ratio is defined as $A_G/A_S$. Find the taper ratio of the tower made of carbon nanotubes with tensile strength 130 GPa and density 1300 kg/m³.

**3.4** *(1.0pt)* We can considerably shorten the length of the elevator by terminating it at the upper end by a counterweight of the appropriate mass. Let $h_C$ be the height of the tower relative to the geostationary height, and find the relation of mass $m_C$ of the counterweight and $h_C$.

#### 4. Applications: launching payload into orbit and spacecraft to the other planets (1.5 points)

The main application of space elevator is the use of the tower's rotational energy to launch payload into orbit or send spacecraft to the other planets. It is very easy to get payload into space: we simply have to make it ride up the elevator to an altitude $r$ and release it from rest. For simplicity in the calculations, let us assume that the motion of the tower occurs in the plane of Earth's orbit.

**4.1** *(0.5pt)* Find the critical height $r_C$ up the tower, measured from Earth's center, at which the object would have to be released from rest to escape Earth's gravity.

Building a tower of greater height than $r_C$ is necessary if we wish to use it to launch spacecraft on voyages to other planets. Given that the tower height is 107000 km from Earth's center.

**4.2** *(1.0pt)* Find the minimal and the maximal distances from the Sun that a spacecraft released from rest from the top of the tower can reach. Give your answers in astronomical units. We neglect the Earth's gravitational attraction at this height.

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1ZTXfmssedfjKUCVsaxvwDigX1FbbF-f4/view)

**Topic:** [[Gravitation]], [[Elasticity & Materials]]
**Metodi:** [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Conservation of Energy (metodo)|Conservation of Energy]], [[Hooke's Law (metodo)|Hooke's Law]], [[Stress-Strain Analysis (metodo)|Stress-Strain Analysis]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Wire (object)|Wire]], [[Satellite (object)|Satellite]], [[Spring (object)|Spring]]

---


<div class="qlang-split" data-lang="it"></div>

### Ascensore spaziale (8,0 punti)

Formula matematica utile:

$$e^x = 1 + \frac{x}{1!} + \frac{x^2}{2!} + \frac{x^3}{3!} + \ldots$$

Attualmente, l'uso dei razzi è l'unico metodo praticabile per trasportare materiale dalla Terra alla Luna, a Marte e oltre. Tuttavia, questo metodo di viaggio spaziale non è così efficiente. Un ascensore spaziale, se si riuscisse a costruirlo, fornirebbe una tecnologia del tutto nuova per i viaggi spaziali (Fig. 1). Si tratta di una struttura lunga, ancorata all'equatore e che raggiunge un'altitudine superiore a quella dell'orbita geostazionaria (GEO). L'orbita geostazionaria è un'orbita circolare situata a circa 42.300 km dal centro della Terra e caratterizzata da un periodo della stessa durata e nella stessa direzione della rotazione terrestre. Un oggetto in questa orbita apparirà fermo rispetto alla Terra in rotazione. Le idee moderne sull'ascensore spaziale furono proposte per la prima volta da Artsutanov (Artsutanov, Y. et al., Science, 158, 946, 1967). Tuttavia, l'argomento ricevette solo una modesta attenzione finché Pearson non pubblicò un articolo stimolante, "The Orbital Tower: a Spacecraft Launcher Using the Earth's Rotational Energy" (Pearson J., Acta Astronautica. Vol. 2, p. 785, 1975). Nell'articolo di Pearson vennero evidenziate molte caratteristiche utili dell'ascensore spaziale e fu chiarito che, affinché l'ascensore spaziale potesse mai diventare realtà, sarebbe stato necessario utilizzare un materiale molto più resistente ma molto più leggero dell'acciaio. A causa della mancanza di un tale materiale, per molti anni questa ricerca proseguì poco, fino agli anni '90, quando furono scoperti i nanotubi di carbonio, un nuovo materiale composto da array esagonali di atomi di carbonio. Nel 2003 fu avviato il progetto Port (http://www.port.com/) per costruire e gestire un ascensore spaziale con la tecnologia attuale.

![[APhO_2018_theory_Q2_p1_f1.png]]

> **Figura 1.** Ascensore spaziale (adattato da Wikipedia). (1) Terra; (2) Polo Nord; (3) Ancorato all'equatore; (4) Cabina di salita; (5) Contrappeso; (6) Ruota insieme alla Terra; (7) Cavo; (8) Altitudine dell'orbita geostazionaria.

In questa parte studieremo due progetti di un ascensore spaziale, le proprietà meccaniche dei nanotubi di carbonio ed esploreremo alcune applicazioni dell'ascensore spaziale. Vi vengono fornite la massa della Terra $M = 5.98 \times 10^{24}$ kg, il raggio della Terra $R = 6370$ km, il raggio dell'orbita geostazionaria $R_G = 42300$ km, la massa solare $M_S = 2 \times 10^{30}$ kg, il raggio orbitale della Terra attorno al Sole $R_E = 1.5 \times 10^8$ km $= 1$ UA (UA: l'unità astronomica), la velocità orbitale della Terra di 30.9 km/s e la velocità di rotazione della Terra attorno al proprio asse $\omega = 7.27 \times 10^{-5}$ rad/s.

#### 1. L'ascensore spaziale cilindrico a sezione trasversale uniforme (1,5 punti)

Consideriamo innanzitutto un ascensore spaziale, che è un cavo cilindrico a sezione trasversale uniforme $A$ e omogeneo con densità $\rho$. Si tratta di un cilindro disposto verticalmente all'equatore. La sua altezza è maggiore dell'altezza dell'orbita del satellite geostazionario, cosicché la tensione (forza per unità di area) alla base del cilindro è nulla. Il cilindro è soggetto a trazione lungo tutta la sua lunghezza, e la tensione si adatta in modo che ciascun elemento del cilindro sia in equilibrio sotto l'azione delle forze gravitazionali, centrifughe e di trazione.

**1.1** *(0.5 pt)* Calcola l'altezza dell'estremità superiore del cilindro rispetto alla superficie terrestre.

**1.2** *(0.5 pt)* Determina la distanza dal centro della Terra al punto in cui la tensione nel cilindro è massima.

**1.3** *(0.5 pt)* Determina l'espressione per la tensione massima del cilindro in funzione di $\rho$, $R_G$, $R$ e dell'accelerazione di gravità $g$. Se il cilindro è realizzato in acciaio con densità pari a 7900 kg/m³ e resistenza a trazione pari a 5.0 GPa, valuta il rapporto tra la tensione massima e la resistenza a trazione dell'acciaio. La resistenza a trazione è la tensione massima che un materiale può sopportare.

#### 2. Nanotubi di carbonio (2,5 punti)

Il calcolo effettuato nella parte precedente mostra che, per costruire l'ascensore spaziale, è necessario disporre di materiali leggeri con una resistenza a trazione molto elevata. I nanotubi di carbonio sono materiali che soddisfano tali requisiti grazie ai forti legami chimici tra atomi molto leggeri. I due polimorfi naturali del carbonio sono il diamante e il grafite. Nel diamante, ogni atomo di carbonio è circondato da quattro atomi vicini più prossimi (NN) per formare un tetraedro. Il grafite ha una struttura a strati. In ciascuno strato, gli atomi di carbonio sono disposti in una rete planare esagonale con tre NN. Sebbene il diamante sia noto come il materiale più duro, i legami covalenti tra gli atomi di carbonio negli strati esagonali del grafite sono più forti di quelli tra gli atomi di carbonio nei tetraedri del diamante. Il grafite è molto più morbido del diamante a causa del legame di van der Waals tra gli atomi di carbonio di strati diversi, il quale è molto più debole del legame covalente.

![[APhO_2018_theory_Q2_p2_f2.png]]

> **Figura 2.** Struttura della grafite

![[APhO_2018_theory_Q2_p3_f3.png]]

> **Figura 3.** Grafene (a) e nanotubo di carbonio (b).

Uno strato monatomico nella grafite è chiamato grafene e ha uno spessore monatomico. Il foglio di grafene isolato non è stabile e tende a arrotolarsi formando sfere di carbonio o nanotubi di carbonio. La struttura cristallina esagonale del grafene è illustrata nella Fig. 4. La distanza tra due atomi di carbonio vicini più vicini è di $a = 0.142$ nm, e la distanza tra due legami paralleli più vicini è di $b = 0.246$ nm. Poiché i legami covalenti tra gli atomi di carbonio nel grafene sono molto forti, le proprietà meccaniche dei nanotubi di carbonio sono molto particolari. Essi presentano un modulo di Young e una resistenza a trazione estremamente elevati, nonché una densità molto bassa. Il modulo di Young è definito come il rapporto tra la tensione lungo un asse e la deformazione (rapporto tra la deformazione e la lunghezza iniziale) lungo tale asse, nell'intervallo di tensione in cui vale la legge di Hooke.

![[APhO_2018_theory_Q2_p3_f4.png]]

> **Figura 4.** Grafene.

![[APhO_2018_theory_Q2_p4_f5.png]]

> **Figura 5.** Illustrazione di un nanotubo di carbonio con 9 legami paralleli carbonio-carbonio. Nota: in questo problema, ci sono 27 legami paralleli carbonio-carbonio. (1) legante parallelo; (2) legante obliquo; (3) asse del tubo.

Ora esaminiamo alcune proprietà meccaniche di un nanotubo di carbonio che presenta 27 legami carbonio-carbonio paralleli all'asse del tubo (per un'illustrazione, si veda la Figura 5). Il legame tra due atomi di carbonio può essere descritto dal potenziale di Morse $V(x) = V_0\left(e^{-4x/a} - 2e^{-2x/a}\right)$. Qui $a = 0.142$ nm è la distanza di equilibrio tra due atomi di carbonio vicini più prossimi, $V_0 = 4.93$ eV è l'energia di legame e $x$ è lo spostamento dell'atomo dalla posizione di equilibrio. D'ora in poi, approssimiamo il potenziale di Morse con un potenziale quadratico $V(x) = P + Qx^2$. Si trascurano tutte le interazioni tra atomi non vicini più prossimi. In questa approssimazione, si può ipotizzare che gli atomi di carbonio siano legati tramite "molle" con costante elastica $k$. Si trascurano le variazioni degli angoli tra i legami.

**2.1** *(0.25pt)* Determina i coefficienti $P$ e $Q$ in funzione di $a$ e $V_0$.

**2.2** *(0.25pt)* Calcola il valore della costante elastica $k$.

**2.3** *(0.5 pt)* Calcola il valore del modulo di Young del nanotubo di carbonio.

Per stimare la resistenza a trazione, supponiamo che, quando la "molla" che collega gli atomi di carbonio raggiunge l'allungamento massimo $x_{max}$, l'energia potenziale armonica sia uguale all'energia di legame.

**2.4** *(0.5 pt)* Calcola il valore della massima estensione $x_{max}$ della molla.

**2.5** *(0.5 pt)* Stimare la resistenza a trazione $\sigma_0$ del nanotubo di carbonio.

**2.6** *(0.5 pt)* Sapendo che la massa molare del carbonio è 12 g, stimare la densità del nanotubo di carbonio.

#### 3. L'ascensore spaziale conico a sforzo uniforme (2,5 punti)

Nella sezione precedente, la densità e la resistenza a trazione dei nanotubi di carbonio sono state valutate teoricamente. Tali valori valutati dipendono effettivamente dalla struttura specifica dei nanotubi di carbonio. Ciononostante, l'idea di costruire un ascensore spaziale è davvero fattibile. Ora studieremo una nuova progettazione di ascensore spaziale, quella della cosiddetta torre conica, la cui sezione trasversale varia con l'altezza in modo tale che sia la tensione $\sigma$ sia la densità di massa $\rho$ siano uniformi lungo l'intera lunghezza della torre. La torre ha simmetria assiale ed è disposta verticalmente all'equatore; la sua altezza è maggiore dell'altezza dell'orbita del satellite geostazionario. Si indichi con $A_S$ l'area della sezione trasversale della torre conica sulla superficie terrestre e con $A_G$ l'area della sezione trasversale della torre conica all'altezza geostazionaria.

**3.1** *(0.5 pt)* Determina la sezione trasversale $A(h)$ in funzione della distanza $h$ lungo la torre a partire dal suolo.

**3.2** *(0.5 punti)* La torre è progettata in modo simmetrico affinché le sezioni trasversali alle due estremità siano uguali; determina la distanza dal centro della Terra all'estremità superiore della torre.

**3.3** *(0.5 pt)* Il rapporto di affusolamento è definito come $A_G/A_S$. Determinare il rapporto di affusolamento della torre realizzata con nanotubi di carbonio, avente resistenza a trazione pari a 130 GPa e densità pari a 1300 kg/m³.

**3.4** *(1.0pt)* Possiamo accorciare considerevolmente la lunghezza dell'ascensore terminandolo all'estremità superiore con un contrappeso di massa appropriata. Sia $h_C$ l'altezza della torre rispetto all'altezza geostazionaria, e si determini la relazione tra la massa $m_C$ del contrappeso e $h_C$.

#### 4. Applicazioni: lancio di carichi utili in orbita e di sonde spaziali verso gli altri pianeti (1,5 punti)

L'applicazione principale dell'ascensore spaziale è l'utilizzo dell'energia rotazionale della torre per lanciare carichi utili in orbita o inviare sonde spaziali sugli altri pianeti. È molto facile portare un carico utile nello spazio: dobbiamo semplicemente farlo salire lungo l'ascensore fino a un'altitudine di $r$ e lasciarlo partire da fermo. Per semplificare i calcoli, supponiamo che il moto della torre avvenga nel piano dell'orbita terrestre.

**4.1** *(0.5 pt)* Determina l'altezza critica $r_C$ rispeto al centro della Terra, lungo la torre, alla quale l'oggetto dovrebbe essere lasciato partire da fermo per sfuggire alla gravità terrestre.

È necessario costruire una torre più alta di $r_C$ se vogliamo usarla per lanciare veicoli spaziali in viaggi verso altri pianeti. Considerato che l'altezza della torre, misurata dal centro della Terra, è di 107000 km.

**4.2** *(1,0 pt)* Determina le distanze minime e massime dal Sole che può raggiungere un'astronave lasciata partire da ferma dalla sommità della torre. Esprimi le risposte in unità astronomiche. A questa altezza, si trascura l'attrazione gravitazionale terrestre.

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1ZTXfmssedfjKUCVsaxvwDigX1FbbF-f4/view)

**Topic:** [[Gravitation]], [[Elasticity & Materials]]
**Metodi:** [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Conservation of Energy (metodo)|Conservation of Energy]], [[Hooke's Law (metodo)|Hooke's Law]], [[Stress-Strain Analysis (metodo)|Stress-Strain Analysis]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Wire (object)|Wire]], [[Satellite (object)|Satellite]], [[Spring (object)|Spring]]

---



<span class="atom-split" id="q03" data-atom="q03" data-title="APhO 2018 — Teorica — Quesito 3" data-tags="kg/prova,paese/Asia,comp/APhO,topic/thermodynamics,argomento/termodinamica,difficolta/5,multidisciplina/multi,object/battery,object/resistor,topic/circuits"></span>

<div class="qlang-switch" data-default="en"></div>



### Thermoelectric effects and their applications in thermoelectric generator and refrigerator (10 pt)

#### Introduction: Thermoelectric effects

Thermoelectric effects in conducting materials are due to the interplay between heat current and electrical current. In this problem we consider only three predominant thermoelectric effects, namely the Joule, the Seebeck and the Peltier effects, neglecting the others.

The **Joule effect** is a consequence of the interaction between electrical carriers and crystal lattice. Moving directionally in presence of electrical current, carriers transfer a part of their energy to the vibrating crystal lattice, and as a result the crystal is heated. The Joule effect is irreversible.

The **Seebeck effect** can be observed in a thermocouple consisting of two dissimilar conducting bars A and B connecting by direct junction (Fig. 1a) or junction via an intermediate material C (Fig. 1b). The material C is good electrical conductor with very small specific heat. When the two junctions of the thermocouple are maintained at different temperatures $T_1$ and $T_2$ (Fig. 1a,b) the Seebeck electromotive force (emf) is produced

$$
\epsilon = \alpha(T_1 - T_2) \tag{1}
$$

where $\alpha$ is the Seebeck coefficient of the thermocouple. $\alpha$ is considered temperature independent. The Seebeck effect is applied in thermoelectric generator to convert heat energy into electrical one.

![[APhO_2018_theory_Q3_p1_f1.png]]

> **Figure 1.** (a) direct junctions. (b) junctions via an intermediate material C. (1) Heat source (temperature $T_1$); (2) Heat sink (temperature $T_2$).

#### The Peltier effect

Whenever current passes through a thermocouple circuit consisted of two dissimilar conductors A and B with direct junctions (Fig. 2a) or junctioned via intermediate conductor C (Fig. 2b), depending on the current direction, heat is either absorbed or released at the junctions of the two conductors. This is the Peltier effect. The Peltier heat power $q$ appeared at a junction is

$$
q = \pi I \tag{2}
$$

$\pi$ is the Peltier coefficient of this junction. The Seebeck and Peltier effects are reversible effects in contrast to the irreversible Joule effect. Although the Seebeck and Peltier effects need junctions between the thermoelements, they are essentially bulk effects. A closed electrical cycle in a thermocouple with the Peltier effect (Fig. 2b) can be used as a refrigerator when heat is removed from one isolated junction and rejected at the other.

For simplicity, the heat radiation, circulation, conduction through surrounding environment are considered negligible, and heat current is supposed to be inside the thermocouple and at the heat source and the heat sink.

![[APhO_2018_theory_Q3_p2_f2.png]]

> **Figure 2.** (a) Direct junctions; (b) junctions via an intermediate material C.

Data for thermal and electrical properties of materials and the thermocouple studied in this problem are given in the Table 1 and 2 for numerical calculation.

| Name | Material | Resistivity $\rho$ ($\Omega\cdot$m) | Thermal conductivity $k$ (W$\cdot$m$^{-1}\cdot$K$^{-1}$) |
|------|----------|-------------------------------------|---------------------------------------------------------|
| A | Bi$_2$Te$_{2.7}$Se$_{0.3}$ | $1.0 \times 10^{-5}$ | 1.4 |
| B | Bi$_{0.5}$Sb$_{1.5}$Te$_3$ | $1.0 \times 10^{-5}$ | 1.4 |

> **Table 1:** Parameters of materials used in thermocouple (at room temperature)

| Thermocouple AB | Length (m) | Seebeck's coefficient $\alpha$ ($\mu$V$\cdot$K$^{-1}$) |
|-----------------|------------|--------------------------------------------------------|
|  | 0.02 | 420 |

> **Table 2:** Parameters of the thermocouple.

### A. Heat transfer and thermoelectric generator

#### A1. Heat transfer in a homogeneous conducting bar

An electric current $I$ (Figure 3) flows along a homogeneous conducting bar with length $L$, resistivity $\rho$, thermal conductivity $k$. The two ends of the bar are located at coordinates $x = 0$ and $x = L$ in the OX axis. The temperature at $x = 0$ is $T_1$, at $x = L$ is $T_2$ ($T_1 > T_2$), both temperatures are kept constant.

![[APhO_2018_theory_Q3_p3_f3.png]]

> **Figure 3**

The heat current $q(x)$ (the amount of heat transferred via perpendicular cross-section per unit time) flowing in the bar is described by the Fourier law

$$
q(x) = -kS\frac{dT(x)}{dx} \tag{3}
$$

here $k$ is thermal conductivity, and $S$ is the cross-sectional area of the bar.

**A1.1** *(0.75pt)* Find the temperature distribution $T(x)$ when $x$ varies along the bar at the steady state assuming no heat loss to the surroundings.
Hint: the equation $\dfrac{d^2T(x)}{dx^2} = a$ has the solution $T(x) = \dfrac{1}{2}ax^2 + C_1 x + C_2$, where $C_1$ and $C_2$ are derived from boundary conditions.

**A1.2** *(1.0pt)* Find the heat current $q(x)$ at point $x$ and $q(0)$, $q(L)$ at the two ends, respectively.

#### A2. Relation between Peltier and Seebeck Coefficients

Relation between Peltier and Seebeck coefficients for all temperature range is generally proved in thermodynamics. Here, this relation is derived for the particular case when the thermocouple is made of conducting materials A and B (Fig. 1b) with the Seebeck coefficient $\alpha$ and small-enough resistivity so that the Joule effect can be neglected. The Peltier coefficients at the hot (temperature $T_1$) and cold (temperature $T_2$) junctions are $\pi_1$ and $\pi_2$ correspondingly. During electrical process, the electron gas in the thermocouple performs a ideal thermodynamic cycle.

**A2.1** *(0.25pt)* Find the expression for the heat current received by the electron gas from the heat source with temperature $T_1$.

**A2.2** *(0.25pt)* Find the expression for the heat current transferred by the electron gas to the heat sink with temperature $T_2$.

**A2.3** *(0.5pt)* Find the net electrical power produced by the electron gas if the Seebeck coefficient is $\alpha$.

**A2.4** *(0.5pt)* Express the Peltier coefficient $\pi$ at a junction in term of the Seebeck coefficient $\alpha$ and the temperature $T$ of the junction.

#### A3. Thermoelectric generator

![[APhO_2018_theory_Q3_p4_f4.png]]

> **Figure 4.** Thermoelectric generator. (1) Heat source (temperature $T_1$); (2) Heat sink (temperature $T_2$).

Hereafter the Peltier coefficient $\pi$ is taken to be equal to $\alpha T$ for all temperatures and the Joule heat must be included in consideration.

The thermocouple consisting of two conducting bar A and B with equal length $L$ is used as thermoelectric generator (Fig. 4). The parameters of the bars A and B are: cross-sectional areas $S_A$, $S_B$; resistivities $\rho_A$, $\rho_B$; thermal conductivities $k_A$, $k_B$. The lower ends of the A and B bars are connected to a load of resistance $R_L$. Parameters of the thermocouple are: $\alpha$ the Seebeck coefficient, $R = \dfrac{\rho_A L}{S_A} + \dfrac{\rho_B L}{S_B}$ the internal resistance, $K = \dfrac{k_A S_A}{L} + \dfrac{k_B S_B}{L}$ the thermal conductance. The upper hot end (lower cold end) of the thermocouple is maintained at temperature $T_1$ ($T_2$) and $T_1 > T_2$. Denote $q_1$ as the heat power taken from the heat source with temperature $T_1$, $q_2$ as the heat power transferred to the heat sink with temperature $T_2$ by the thermocouple.

**A3.1** *(0.5pt)* Find the expressions for $q_1$, $q_2$ in terms of the thermocouple parameters $\alpha$, $K$, $R$, the temperatures $T_1$, $T_2$ and the current $I$.

The efficiency of the thermoelectric generator is defined as $\eta = \dfrac{P_L}{q_1}$, where $P_L$ the electrical power of the load. The ratio between the load and internal resistances of the thermocouple is denoted as $m = \dfrac{R_L}{R}$.

**A3.2** *(0.75pt)* Find the expression for the efficiency $\eta$ in terms of the thermocouple parameters $\alpha$, $K$, $R$, the temperatures $T_1$, $T_2$ and the resistance ratio $m$.

In order to determine the efficiency of thermoelectric generators, the following properties of the thermocouple are needed: low electrical resistance to minimize Joule heating, low thermal conductivity to retain heat at the junctions, and a maintained large temperature gradient. These three properties are put together in one quantity $Z = \dfrac{\alpha^2}{KR}$, which is called the figure-of-merit of the thermocouple.

**A3.3** *(0.25pt)* Find the expression for the efficiency in terms of $Z$, the ideal Carnot cycle efficiency $\eta_c = \dfrac{T_1 - T_2}{T_1}$, $T_1$ and $m$.

#### A4. The maximum efficiency

The efficiency of the thermocouple equals $\eta_P$ when the electric power of the load takes the maximum value, $P_L = P_{max}$.

**A4.1** *(0.25pt)* Find the expression for the $\eta_P$ in terms of the figure of merit $Z$, $T_1$, and $T_2$.

The efficiency is maximum $\eta = \eta_{max}$ when the resistance ratio $m$ takes some value which is denoted by $M$.

**A4.2** *(0.75pt)* Find the expression for $M$ in terms of $T_1$, $T_2$, and $Z$.

**A4.3** *(0.25pt)* Express the maximum efficiency $\eta_{max}$ via $T_1$, $T_2$, $Z$ and $M$.

#### A5. The maximum figure of merit

Increasing the figure of merit of the thermocouple leads to the increase of the efficiency of the thermoelectric generator. In practice, the cross-sectional areas $S_A$, $S_B$ of the bars of the thermocouple are choosen so that the figure of merit of the thermocouple has maximum value $Z = Z_m$.

**A5.1** *(0.5pt)* Derive the expression for the ratio between the cross-sectional areas $\dfrac{S_A}{S_B}$ of the bars in terms of $\rho_A$, $\rho_B$, $k_A$, $k_B$ when the figure of merit of the thermocouple is maximum.

**A5.2** *(0.25pt)* Express the maximum figure of merit $Z_m$ in term of $\alpha$, $\rho_A$, $\rho_B$, $k_A$, $k_B$.

#### A6. The optimum efficiency

The optimum efficiency $\eta_{opt}$ of the thermolectric generator is defined as the efficiency when the electric power at the load and the figure of merit both are at the maximum values. The hot heat source and cold heat sink are maintained at temperatures $T_1 = 423$ K, $T_2 = 303$ K respectively.

**A6.1** *(0.5pt)* Find the numerical value $\eta_{opt}$ of the thermoelectric generator made from materials with parameters given in Table 1 and compare it with the ideal efficiency $\eta_c$.

**A6.2** *(0.25pt)* Find the numerical value of the maximum efficiency $\eta_{max}$ of the thermoelectric generator made from given materials.

### B. Thermoelectric refrigerator

The thermocouple with parameters $\alpha$, $K$, $R$ given in the question A3 is used as a thermoelectric refrigerator and described in the Fig. 5.

#### B1. The cooling power and the maximum temperature difference

The upper end of the thermocouple is a heat source with the initial temperature $T_1$. It is thermally isolated with ambient environment, and needs to be cooled. The lower ends of the thermocouple, A and B bars are connected to a battery and are at the temperature $T_2$ of the heat sink. The sense of the electrical current is chosen so that the Peltier heat is absorbed at the upper junction and released to the heat sink at the lower junction.

![[APhO_2018_theory_Q3_p6_f5.png]]

> **Figure 5.** Thermoelectric refrigerator. (1) Isolated heat source (temperature $T_1$); (2) Heat sink (temperature $T_2$).

**B1.1** *(0.25pt)* Find the expression for the cooling power $q_C$ (heat current flows from the heat source to the bars of the thermocouples) in terms of the thermocouple parameters $\alpha$, $K$, $R$ and $T_1$, $T_2$, $I$.

**B1.2** *(0.5pt)* Find the expression for the maximum temperature difference $\Delta T_{max} = T_2 - T_{1\,min}$ in term of the figure of merit $Z$ of the thermocouple and the lowest temperature of the isolated heat source $T_{1\,min}$.

#### B2. The working current

The thermocouple made from materials A and B with best value of figure of merit $Z_m$ found in part A is used for the refrigerator.

**B2.1** *(0.25pt)* Calculate the numerical value of the minimum temperature of the isolated heat source $T_{1\,min}$ if the temperature of the heat sink is $T_2 = 300$ K.

**B2.2** *(0.5pt)* Calculate the working current intensity $I_w$ of the thermoelectric refrigerator when the temperature of the heat source is at the minimum value $T_{1\,min}$ and the temperature of the heat sink $T_2 = 300$ K. For simplicity the cross-sectional areas of the bars are taken to be equal, $S_A = S_B = 10^{-4}\,$m$^2$.

#### B3. The coefficient of performance

When the temperature difference is less than its maximum value $\Delta T_{max}$, the coefficient of performance $\beta$ is usually used for assessing of the performance of the thermoelectric refrigerator. $\beta = \dfrac{q_C}{P}$, where $P$ is the supplied electrical power.

**B3.1** *(0.5pt)* Find the expression for the coefficient of performance $\beta$ in terms of the parameters $\alpha$, $K$, $R$ of the thermocouple and $T_1$, $T_2$, $I$.

When the coefficient of performance has its maximum value $\beta_{max}$, the current intensity is $I_\beta$.

**B3.2** *(0.25pt)* Find the expression for $I_\beta$ in terms of the parameters $\alpha$, $Z$, $R$ of the thermocouple and temperatures $T_1$, $T_2$.

**B3.3** *(0.25pt)* Find the expression for the maximum coefficient of performance $\beta_{max}$.

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1cb_ymnAaKPIU2euPa5xcJ5cNqlTO3vO4/view)

**Topic:** [[Thermodynamics]], [[Circuits]]
**Metodi:** [[First Law of Thermodynamics (metodo)|First Law of Thermodynamics]], [[Thermodynamic Cycle Analysis (metodo)|Thermodynamic Cycle Analysis]], [[Differential Equations (metodo)|Differential Equations]], [[Kirchhoff's Laws (metodo)|Kirchhoff's Laws]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Battery (object)|Battery]], [[Resistor (object)|Resistor]]


<div class="qlang-split" data-lang="it"></div>

### Effetti termoelettrici e loro applicazioni nel generatore termoelettrico e nel frigorifero termoelettrico (10 pt)

#### Introduzione: Effetti termoelettrici

Gli effetti termoelettrici nei materiali conduttori sono dovuti all'interazione tra flusso termico e corrente elettrica. In questo problema consideriamo solo tre effetti termoelettrici predominanti, vale a dire gli effetti Joule, Seebeck e Peltier, trascurando gli altri.

L'**effetto Joule** è una conseguenza dell'interazione tra i portatori di carica elettrica e la rete cristallina. Muovendosi in modo direzionale in presenza di corrente elettrica, i portatori trasferiscono una parte della loro energia alla rete cristallina in vibrazione, e di conseguenza il cristallo si riscalda. L'effetto Joule è irreversibile.

L'**effetto Seebeck** può essere osservato in un termocoppia costituita da due barre conduttrici disomogenee A e B collegate mediante giunzione diretta (Fig. 1a) oppure mediante una giunzione tramite un materiale intermedio C (Fig. 1b). Il materiale C è un buon conduttore elettrico con un calore specifico molto piccolo. Quando le due giunzioni della termocoppia sono mantenute a temperature diverse $T_1$ e $T_2$ (Fig. 1a,b), si genera la forza elettromotrice (fem) di Seebeck.

$$
\epsilon = \alpha(T_1 - T_2) \tag{1}
$$

dove $\alpha$ è il coefficiente di Seebeck della termocoppia. $\alpha$ è considerato indipendente dalla temperatura. L'effetto Seebeck viene sfruttato nel generatore termoelettrico per convertire l'energia termica in energia elettrica.

![[APhO_2018_theory_Q3_p1_f1.png]]

> **Figura 1.** (a) giunzioni dirette. (b) giunzioni tramite un materiale intermedio C. (1) Sorgente di calore (temperatura $T_1$); (2) Sink di calore (temperatura $T_2$).

#### L'effetto Peltier

Ogni volta che una corrente attraversa il circuito di un termocoppia costituito da due conduttori dissimili A e B con giunzioni dirette (Fig. 2a) oppure giunti tramite un conduttore intermedio C (Fig. 2b), a seconda della direzione della corrente, alle giunzioni dei due conduttori si assorbe o si cede calore. Questo è l'effetto Peltier. La potenza termica Peltier $q$ che compare in una giunzione è

$$
q = \pi I \tag{2}
$$

$\pi$ è il coefficiente di Peltier di questa giunzione. Gli effetti Seebeck e Peltier sono effetti reversibili, a differenza dell'effetto Joule irreversibile. Sebbene gli effetti Seebeck e Peltier richiedano giunzioni tra i termoelementi, essi sono essenzialmente effetti di massa. Un ciclo elettrico chiuso in un termocoppia con l'effetto Peltier (Fig. 2b) può essere utilizzato come frigorifero quando il calore viene sottratto da una giunzione isolata e ceduto all'altra.

Per semplicità, si considerano trascurabili la radiazione termica, la circolazione e la conduzione attraverso l'ambiente circostante; inoltre, si suppone che il flusso termico sia all'interno del termocoppia e sia presente presso la sorgente di calore e il dissipatore di calore.

![[APhO_2018_theory_Q3_p2_f2.png]]

> **Figura 2.** (a) Giunzioni dirette; (b) giunzioni tramite un materiale intermedio C.

I dati relativi alle proprietà termiche ed elettriche dei materiali e al termocoppia esaminati in questo problema sono riportati nelle Tabelle 1 e 2 per il calcolo numerico.

| Nome | Materiale | Resistività $\rho$ ($\Omega\cdot$m) | Conduttività termica $k$ (W$\cdot$m$^{-1}\cdot$K$^{-1}$) |
|------|----------|-------------------------------------|---------------------------------------------------------|
| A | Bi$_2$Te$_{2.7}$Se$_{0.3}$ | $1.0 \times 10^{-5}$ | 1.4 |
| B | Bi$_{0.5}$Sb$_{1.5}$Te$_3$ | $1.0 \times 10^{-5}$ | 1.4 |

> **Tabella 1:** Parametri dei materiali utilizzati nel termocoppia (a temperatura ambiente)

| Termocoppia AB | Lunghezza (m) | Coefficiente di Seebeck $\alpha$ ($\mu$V$\cdot$K$^{-1}$) |
|-----------------|------------|--------------------------------------------------------|
|  | 0.02 | 420 |

> **Tabella 2:** Parametri del termocoppia.

### A. Trasferimento di calore e generatore termoelettrico

#### A1. Trasferimento di calore in una barra conduttrice omogenea

Una corrente elettrica $I$ (Figura 3) scorre lungo una barra conduttrice omogenea di lunghezza $L$, resistività $\rho$ e conducibilità termica $k$. Le due estremità della barra si trovano alle coordinate $x = 0$ e $x = L$ sull'asse OX. La temperatura in $x = 0$ è $T_1$, in $x = L$ è $T_2$ ($T_1 > T_2$); entrambe le temperature sono mantenute costanti.

![[APhO_2018_theory_Q3_p3_f3.png]]

> **Figura 3**

La corrente termica $q(x)$ (la quantità di calore trasferita attraverso una sezione trasversale perpendicolare all'unità di tempo) che fluisce nella barra è descritta dalla legge di Fourier

$$
q(x) = -kS\frac{dT(x)}{dx} \tag{3}
$$

Qui $k$ è la conduttività termica, e $S$ è l'area della sezione trasversale della barra.

**A1.1** *(0.75 pt)* Determina la distribuzione della temperatura $T(x)$ quando $x$ varia lungo la barra in regime stazionario, supponendo che non vi siano perdite di calore verso l'ambiente circostante. Suggerimento: l'equazione $\dfrac{d^2T(x)}{dx^2} = a$ ammette la soluzione $T(x) = \dfrac{1}{2}ax^2 + C_1 x + C_2$, dove $C_1$ e $C_2$ derivano dalle condizioni al contorno.

**A1.2** *(1.0pt)* Determina il flusso termico $q(x)$ nel punto $x$ e $q(0)$, $q(L)$ alle due estremità, rispettivamente.

#### A2. Relazione tra i coefficienti di Peltier e di Seebeck

La relazione tra i coefficienti di Peltier e di Seebeck per l'intero intervallo di temperature è generalmente dimostrata in termodinamica. Qui, tale relazione viene ricavata per il caso particolare in cui il termocoppia è costituita dai materiali conduttori A e B (Fig. 1b), con coefficiente di Seebeck $\alpha$ e resistività sufficientemente piccola da consentire di trascurare l'effetto Joule. I coefficienti di Peltier alle giunzioni calda (temperatura $T_1$) e fredda (temperatura $T_2$) sono rispettivamente $\pi_1$ e $\pi_2$. Durante il processo elettrico, il gas elettronico nella termocoppia compie un ciclo termodinamico ideale.

**A2.1** *(0.25 pt)* Trova l'espressione per il flusso termico ricevuto dal gas di elettroni dalla sorgente termica a temperatura $T_1$.

**A2.2** *(0.25 pt)* Trova l'espressione per il flusso termico trasferito dal gas di elettroni al dissipatore termico a temperatura $T_2$.

**A2.3** *(0.5 pt)* Determina la potenza elettrica netta prodotta dal gas di elettroni se il coefficiente di Seebeck è $\alpha$.

**A2.4** *(0.5 pt)* Esprimi il coefficiente di Peltier $\pi$ in una giunzione in funzione del coefficiente di Seebeck $\alpha$ e della temperatura $T$ della giunzione.

#### A3. Generatore termoelettrico

![[APhO_2018_theory_Q3_p4_f4.png]]

> **Figura 4.** Generatore termoelettrico. (1) Fonte di calore (temperatura $T_1$); (2) Sink di calore (temperatura $T_2$).

In seguito, il coefficiente Peltier $\pi$ si considera uguale a $\alpha T$ per tutte le temperature, e il calore Joule deve essere preso in considerazione.

Il termocoppia costituita da due barre conduttrici A e B di uguale lunghezza $L$ viene utilizzata come generatore termoelettrico (Fig. 4). I parametri delle barre A e B sono: aree della sezione trasversale $S_A$, $S_B$; resistività $\rho_A$, $\rho_B$; conducibilità termica $k_A$, $k_B$. Le estremità inferiori delle barre A e B sono collegate a un carico di resistenza $R_L$. I parametri della termocoppia sono: $\alpha$ il coefficiente di Seebeck, $R = \dfrac{\rho_A L}{S_A} + \dfrac{\rho_B L}{S_B}$ la resistenza interna, $K = \dfrac{k_A S_A}{L} + \dfrac{k_B S_B}{L}$ la conduttanza termica. L'estremità superiore calda (l'estremità inferiore fredda) della termocoppia è mantenuta alla temperatura $T_1$ ($T_2$) e $T_1 > T_2$. Si indichi con $q_1$ la potenza termica prelevata dalla sorgente di calore a temperatura $T_1$, e con $q_2$ la potenza termica trasferita dal termocoppia al dissipatore di calore a temperatura $T_2$.

**A3.1** *(0.5 pt)* Determina le espressioni per $q_1$ e $q_2$ in funzione dei parametri del termocoppia $\alpha$, $K$, $R$, delle temperature $T_1$, $T_2$ e della corrente $I$.

L'efficienza del generatore termoelettrico è definita come $\eta = \dfrac{P_L}{q_1}$, dove $P_L$ è la potenza elettrica del carico. Il rapporto tra il carico e le resistenze interne del termocoppia è indicato con $m = \dfrac{R_L}{R}$.

**A3.2** *(0.75 pt)* Determina l'espressione per l'efficienza $\eta$ in funzione dei parametri del termocoppia $\alpha$, $K$, $R$, delle temperature $T_1$, $T_2$ e del rapporto di resistenza $m$.

Per determinare l'efficienza dei generatori termoelettrici, sono necessarie le seguenti proprietà della termocoppia: una bassa resistenza elettrica per minimizzare il riscaldamento jouleano, una bassa conducibilità termica per trattenere il calore alle giunzioni e il mantenimento di un ampio gradiente di temperatura. Queste tre proprietà vengono riunite in una sola grandezza, $Z = \dfrac{\alpha^2}{KR}$, che viene denominata figura di merito della termocoppia.

**A3.3** *(0.25 pt)* Trova l'espressione per l'efficienza in funzione di $Z$, dell'efficienza ideale del ciclo di Carnot $\eta_c = \dfrac{T_1 - T_2}{T_1}$, di $T_1$ e di $m$.

#### A4. L'efficienza massima

L'efficienza del termocoppia è pari a $\eta_P$ quando la potenza elettrica del carico assume il valore massimo, $P_L = P_{max}$.

**A4.1** *(0.25pt)* Trova l'espressione per il $\eta_P$ in funzione del parametro di merito $Z$, $T_1$ e $T_2$.

L'efficienza è massima $\eta = \eta_{max}$ quando il rapporto di resistenza $m$ assume un certo valore indicato con $M$.

**A4.2** *(0.75 pt)* Trova l'espressione per $M$ in funzione di $T_1$, $T_2$ e $Z$.

**A4.3** *(0.25pt)* Esprimi l'efficienza massima $\eta_{max}$ tramite $T_1$, $T_2$, $Z$ e $M$.

#### A5. Il valore di merito massimo

Aumentando il fattore di merito del termocoppia, si ottiene un aumento dell'efficienza del generatore termoelettrico. In pratica, le aree della sezione trasversale $S_A$, $S_B$ delle aste del termocoppia vengono scelte in modo che il fattore di merito del termocoppia abbia il valore massimo $Z = Z_m$.

**A5.1** *(0.5 pt)* Deriva l'espressione del rapporto tra le aree della sezione trasversale $\dfrac{S_A}{S_B}$ delle barre in funzione di $\rho_A$, $\rho_B$, $k_A$, $k_B$ quando il merito del termocoppia è massimo.

**A5.2** *(0.25pt)* Esprimi il valore massimo del merito $Z_m$ in funzione di $\alpha$, $\rho_A$, $\rho_B$, $k_A$, $k_B$.

#### A6. L'efficienza ottimale

L'efficienza ottimale $\eta_{opt}$ del generatore termoelettrico è definita come l'efficienza nel caso in cui sia la potenza elettrica a carico sia il coefficiente di merito raggiungano i valori massimi. La sorgente di calore calda e il dissipatore di calore freddo sono mantenuti alle temperature di $T_1 = 423$ K e $T_2 = 303$ K, rispettivamente.

**A6.1** *(0.5 pt)* Determinare il valore numerico $\eta_{opt}$ del generatore termoelettrico realizzato con materiali i cui parametri sono riportati nella Tabella 1, e confrontarlo con l'efficienza ideale $\eta_c$.

**A6.2** *(0.25 pt)* Determina il valore numerico dell'efficienza massima $\eta_{max}$ del generatore termoelettrico realizzato con i materiali dati.

### B. Frigorifero termoelettrico

Il termocoppia con i parametri $\alpha$, $K$, $R$ indicati nella domanda A3 viene utilizzata come frigorifero termoelettrico ed è descritta nella Fig. 5.

#### B1. La potenza frigorifera e la differenza di temperatura massima

L'estremità superiore del termocoppia è una sorgente di calore con temperatura iniziale $T_1$. È termicamente isolata dall'ambiente circostante e deve essere raffreddata. Le estremità inferiori del termocoppia, le barre A e B, sono collegate a una batteria e si trovano alla temperatura $T_2$ del dissipatore di calore. Il verso della corrente elettrica è scelto in modo che il calore di Peltier venga assorbito nella giunzione superiore e ceduto al dissipatore di calore nella giunzione inferiore.

![[APhO_2018_theory_Q3_p6_f5.png]]

> **Figura 5.** Frigorifero termoelettrico. (1) Sorgente di calore isolata (temperatura $T_1$); (2) Sink termico (temperatura $T_2$).

**B1.1** *(0.25 pt)* Trovare l'espressione della potenza di raffreddamento $q_C$ (il flusso termico scorre dalla sorgente di calore verso le barre dei termocoppie) in funzione dei parametri del termocoppia $\alpha$, $K$, $R$ e $T_1$, $T_2$, $I$.

**B1.2** *(0.5 pt)* Determina l'espressione per la differenza di temperatura massima $\Delta T_{max} = T_2 - T_{1\,min}$ in funzione del parametro di merito $Z$ della termocoppia e della temperatura più bassa della sorgente di calore isolata $T_{1\,min}$.

#### B2. La corrente di funzionamento

Il termocoppia realizzata con i materiali A e B, che presenta il miglior valore del coefficiente di merito $Z_m$ riscontrato nella parte A, viene utilizzata per il frigorifero.

**B2.1** *(0.25pt)* Calcolare il valore numerico della temperatura minima della sorgente di calore isolata $T_{1\,min}$ se la temperatura del dissipatore di calore è $T_2 = 300$ K.

**B2.2** *(0.5 pt)* Calcolare l'intensità di corrente di funzionamento $I_w$ del frigorifero termoelettrico quando la temperatura della sorgente di calore è pari al valore minimo $T_{1\,min}$ e la temperatura del dissipatore di calore è $T_2 = 300$ K. Per semplicità, si assume che le aree della sezione trasversale delle barre siano uguali, $S_A = S_B = 10^{-4}\,$m$^2$.

#### B3. Il coefficiente di prestazione

Quando la differenza di temperatura è inferiore al suo valore massimo $\Delta T_{max}$, il coefficiente di prestazione $\beta$ viene di solito utilizzato per valutare le prestazioni del frigorifero termoelettrico. $\beta = \dfrac{q_C}{P}$, dove $P$ è la potenza elettrica fornita.

**B3.1** *(0.5 pt)* Determina l'espressione per il coefficiente di prestazione $\beta$ in funzione dei parametri $\alpha$, $K$, $R$ del termocoppia e $T_1$, $T_2$, $I$.

Quando il coefficiente di prestazione raggiunge il suo valore massimo $\beta_{max}$, l'intensità di corrente è $I_\beta$.

**B3.2** *(0.25pt)* Trovare l'espressione per $I_\beta$ in funzione dei parametri $\alpha$, $Z$, $R$ della termocoppia e delle temperature $T_1$, $T_2$.

**B3.3** *(0.25pt)* Trova l'espressione per il coefficiente di prestazione massimo $\beta_{max}$.

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1cb_ymnAaKPIU2euPa5xcJ5cNqlTO3vO4/view)

**Topic:** [[Thermodynamics]], [[Circuits]]
**Metodi:** [[First Law of Thermodynamics (metodo)|First Law of Thermodynamics]], [[Thermodynamic Cycle Analysis (metodo)|Thermodynamic Cycle Analysis]], [[Differential Equations (metodo)|Differential Equations]], [[Kirchhoff's Laws (metodo)|Kirchhoff's Laws]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Battery (object)|Battery]], [[Resistor (object)|Resistor]]
