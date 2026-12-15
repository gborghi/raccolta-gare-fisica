---
title: IPhO 2018 — Teorica — T2
tipo: prova
tags:
  - kg/prova
  - paese/international
  - comp/IPhO
description: >-
  IPhO 2018 — Teorica — T2: 1 quesito (International, Internazionale). Argomenti
  principali: Magnetism, Nuclear & Particle Physics, Special Relativity.
---
<div class="atom-reader" data-prova="st2-ipho2018"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="IPhO 2018 — Teorica — T2 — Quesito 1" data-tags="kg/prova,paese/International,comp/IPhO,tipo-gara/individuale,livello/internazionale,difficolta/5,multidisciplina/multi,topic/special-relativity,topic/nuclear-e-particle-physics,topic/magnetism,argomento/meccanica,object/electron"></span>

<div class="qlang-switch" data-default="en"></div>



Solutions to Theory Problem 2
Where is the neutrino?
(Miguel C N Fiolhais and António Onofre)
July 24, 2018
v1.2

Where is the neutrino? (10 points)

Part A. ATLAS Detector physics (4.0 points)

**A.1**

The magnetic force is the centripetal force:

$$m\frac{v^2}{r}= evB\Rightarrow r= \frac{mv}{eB}.$$

First express the velocity in terms of the kinetic energy,

$$K= \tfrac{1}{2}mv^2 \Rightarrow v= \sqrt{\frac{2K}{m}},$$

and then insert it in the expression above for the radius to get

A.1: $\displaystyle r= \frac{\sqrt{2Km}}{eB}.$ (0.5pt)

**A.2**

The radius of the circular motion of a charged particle in the presence of a uniform magnetic field is given by,

$$r= \frac{mv}{eB}.$$

This formula is valid in the relativistic scenario if the mass correction, $m\to\gamma m$ is included:

$$r= \frac{\gamma mv}{eB}= \frac{p}{eB}\Rightarrow p= reB.$$

Note that the radius of the circular motion is half the radius of the inner part of the detector. One obtains $[1\ \text{MeV}/c= 5.34 \times 10^{-22}\ \text{m kg s}^{-1}]$

A.2: $p= 330\ \text{MeV}/c.$ (0.5pt)

**A.3**

The acceleration for the particle is $a= \frac{evB}{\gamma m}\sim\frac{ecB}{\gamma m}$, in the ultrarelativistic limit. Then,

$$P= \frac{e^4 c^2\gamma^4 B^2}{6\pi\varepsilon_0 c^3\gamma^2 m^2} = \frac{e^4\gamma^2 c^4 B^2}{6\pi\varepsilon_0 c^5 m^2}.$$

Since $E= \gamma mc^2$ we can obtain $\gamma^2 c^4 = \dfrac{E^2}{m^2}$ and, finally,

$$P= \frac{e^4}{6\pi\varepsilon_0 m^4 c^5}\, E^2 B^2.$$

Therefore,

A.3: $\xi= \dfrac{1}{6\pi},\quad n= 5\ \text{and}\ k= 4.$ (1.0pt)

**A.4**

The power emitted by the particle is given by,

$$P= -\frac{dE}{dt}= \frac{e^4}{6\pi\varepsilon_0 m^4 c^5}\, E^2 B^2 .$$

The energy of the particle as a function of time can be calculated from

$$\int_{E_0}^{E(t)} \frac{1}{E^2}\, dE= -\int_0^t \frac{e^4}{6\pi\varepsilon_0 m^4 c^5}\, B^2\, dt,$$

where $E(0) = E_0$. This leads to,

$$\frac{1}{E(t)} -\frac{1}{E_0} = \frac{e^4 B^2}{6\pi\varepsilon_0 m^4 c^5}\, t \Rightarrow E(t) = \frac{E_0}{1 + \alpha E_0 t},$$

with

A.4: $\alpha= \dfrac{e^4 B^2}{6\pi\varepsilon_0 m^4 c^5}.$ (1.0pt)

**A.5**

If the initial energy of the electron is 100 GeV, the radius of curvature is extremely large ($r= \frac{E}{eBc}\approx 167\ \text{m}$). Therefore, in approximation, one can consider the electron is moving in the inner part of the ATLAS detector along a straight line. The time of flight of the electron is $t= R/c$, where $R= 1.1\ \text{m}$ is the radius of the inner part of the detector. The total energy lost due to synchrotron radiation is,

$$\Delta E= E(R/c) -E_0 = \frac{E_0}{1 + \alpha E_0 \frac{R}{c}} -E_0 \approx -\alpha E_0^2 \frac{R}{c}$$

and

A.5: $\Delta E= -56\ \text{MeV} .$ (0.5pt)

**A.6**

In the ultrarelativistic limit, $v\approx c$ and $E\approx pc$. The cyclotron frequency is,

$$\omega(t) = \frac{c}{r(t)} = \frac{ecB}{p(t)} = \frac{ec^2 B}{E(t)}$$

A.6: $\omega(t) = \dfrac{ec^2 B}{E_0}\left(1 + \dfrac{e^4 B^2}{6\pi\varepsilon_0 m^4 c^5}\, E_0 t\right) .$ (0.5pt)

Part B. Finding the neutrino (6.0 points)

**B.1**

Since the $W^+$ boson decays into an anti-muon and a neutrino, one can use principles of conservation of energy and linear momentum to calculate the unknown $p^{(\nu)}_z$ of the neutrino. Moreover, the anti-muon and the neutrino can be considered massless, which implies that the magnitude of their momenta (times $c$) and their energies are the same. Therefore, the conservation of linear momentum can be expressed as

$$\vec{p}^{\,(W)} = \vec{p}^{\,(\mu)} + \vec{p}^{\,(\nu)} ,$$

and the conservation of energy as,

$$E^{(W)} = cp^{(\mu)} + cp^{(\nu)} .$$

In addition, one can also relate the energy and the momentum of the $W^+$ boson through its mass,

$$m_W^2= (E^{(W)})^2/c^4 -(p^{(W)})^2/c^2$$

which leads to a quadratic equation on $p^{(\nu)}_z$,

$$m_W^2 = \left[(p^{(\mu)} + p^{(\nu)})^2 -(\vec{p}^{\,(\mu)} + \vec{p}^{\,(\nu)})^2\right] /c^2 = \left(2p^{(\mu)}p^{(\nu)} -2\, \vec{p}^{\,(\mu)} \cdot\vec{p}^{\,(\nu)}\right) /c^2$$

B.1:
$$m_W^2= \frac{1}{c^2} \left(2p^{(\mu)}\sqrt{(p^{(\nu)}_T)^2 + (p^{(\nu)}_z)^2} -2\, \vec{p}^{\,(\mu)}_T \cdot\vec{p}^{\,(\nu)}_T -2p^{(\mu)}_z p^{(\nu)}_z\right) .$$
(1.5pt)

**B.2**

The numerical substitution directly in the answer of B.1, using

$$p^{(\mu)} = 37.2\ \text{GeV}/c \qquad m_W^2 c^2 = 6464.2\ (\text{GeV}/c)^2 \qquad p^{(\nu)\,2}_T = 10\,864.9\ (\text{GeV}/c)^2$$

$$\vec{p}^{\,(\mu)}_T \cdot\vec{p}^{\,(\nu)}_T = 2439.3\ (\text{GeV}/c)^2 \qquad p^{(\mu)}_z = -12.4\ \text{GeV}/c ,$$

leads to

$$6464.2 = 74.4\sqrt{10\,864.9 + p^{(\nu)\,2}_z} -4878.6 + 24.8\, p^{(\nu)} .$$

This is a quadratic equation, equivalent to

$$0.88889\, p^{(\nu)\,2}_z + 101.64\, p^{(\nu)}_z -12378 = 0$$

whose solutions are:

B.2: $p^{(\nu)}_z = 74.0\ \text{GeV}/c$ or $p^{(\nu)}_z = -188.3\ \text{GeV}/c.$ (1.5pt)

The general solution of the equation above in B.1 leads to

$$p^{(\nu)}_z = \frac{2\, \vec{p}^{\,(\mu)}_T \cdot\vec{p}^{\,(\nu)}_T\, p^{(\mu)}_z + m_W^2 c^2 p^{(\mu)}_z}{2(p^{(\mu)}_T)^2} \pm \frac{p^{(\mu)} \sqrt{-4(p^{(\mu)}_T)^2(p^{(\nu)}_T)^2 + 4(\vec{p}^{\,(\mu)}_T \cdot\vec{p}^{\,(\nu)}_T)^2 + 4\, \vec{p}^{\,(\mu)}_T \cdot\vec{p}^{\,(\nu)}_T\, m_W^2 c^2 + m_W^4 c^4}}{2(p^{(\mu)}_T)^2}$$

Numerical substitution leads to the above mentioned values for $p^{(\nu)}_z$.

**B.3**

The final state particles of the top quark decay are the anti-muon, the neutrino and jet 1. Since the neutrino is now fully reconstructed the energy and linear momentum of the top quark can be calculated as,

$$E^{(t)} = cp^{(\mu)} + cp^{(\nu)} + cp^{(j_1)}$$
$$\vec{p}^{\,(t)} = \vec{p}^{\,(\mu)} + \vec{p}^{\,(\nu)} + \vec{p}^{\,(j_1)} .$$

The top quark mass is,

$$m_t = \sqrt{(E^{(t)})^2/c^4 -(\vec{p}^{\,(t)})^2/c^2} = c^{-1}\sqrt{(p^{(\mu)} + p^{(\nu)} + p^{(j_1)})^2 -(\vec{p}^{\,(\mu)} + \vec{p}^{\,(\nu)} + \vec{p}^{\,(j_1)})^2} .$$

The substitution of values leads to two possible masses:

B.3: $m_t = 169.3\ \text{GeV}/c^2$ or $m_t = 311.2\ \text{GeV}/c^2$ (1.0pt)

**B.4**

According to the frequency distribution for signal (dashed line), the probability of the $m_t = 169.3\ \text{GeV}/c^2$ solution is roughly 0.1 while the probability of the $m_t = 311.2\ \text{GeV}/c^2$ solution is below 0.01. Therefore,

B.4: The most likely candidate is the $m_t = 169.3\ \text{GeV}/c^2$ solution. (1.0pt)

**B.5**

The top quark energy for the most likely candidate is $E^{(t)} = cp^{(\mu)} + cp^{(\nu)} + cp^{(j_1)} = 272.6\ \text{GeV}$ .

$$d= vt= v\gamma t_0 = \frac{p^{(t)}}{m_t}\, t_0 = ct_0\sqrt{\frac{E^{(t)\,2}}{m_t^2 c^4} -1} .$$

B.5: $d= 2 \times 10^{-16}\ \text{m} .$ (1.0pt)

**Topic:** [[Special Relativity]], [[Nuclear & Particle Physics]], [[Magnetism]]
**Metodi:** [[Lorentz Force Analysis (metodo)|Lorentz Force Analysis]], [[Relativistic Energy-Momentum (metodo)|Relativistic Energy-Momentum]], [[Conservation Laws (metodo)|Conservation Laws]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Experimental Data Analysis (competenza)|Experimental Data Analysis]]
**Objects:** [[Electron (object)|Electron]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1oikNPyW5SM2kFxGGpZwZ4r9eBdkBRiQi/view)


<div class="qlang-split" data-lang="it"></div>

Soluzioni al Problema teorico 2: Dov'è il neutrino? (Miguel C N Fiolhais e António Onofre) 24 luglio 2018 v1.2

Dov'è il neutrino? (10 punti)

Parte A. Fisica del rivelatore ATLAS (4,0 punti)

**A.1**

La forza magnetica è la forza centripeta:

$$m\frac{v^2}{r}= evB\Rightarrow r= \frac{mv}{eB}.$$

Esprimi prima la velocità in termini di energia cinetica,

$$K= \tfrac{1}{2}mv^2 \Rightarrow v= \sqrt{\frac{2K}{m}},$$

e poi inserirlo nell'espressione sopra per il raggio per ottenere

A.1: $\displaystyle r= \frac{\sqrt{2Km}}{eB}.$ (0,5 pt)

**A.2**

Il raggio del moto circolare di una particella carica in presenza di un campo magnetico uniforme è dato da,

$$r= \frac{mv}{eB}.$$

Questa formula è valida nello scenario relativistico se è inclusa la correzione di massa, $m\to\gamma m$:

$$r= \frac{\gamma mv}{eB}= \frac{p}{eB}\Rightarrow p= reB.$$

Si noti che il raggio del moto circolare è pari alla metà del raggio della parte interna del rilevatore. Si ottiene $[1\ \text{MeV}/c= 5.34 \times 10^{-22}\ \text{m kg s}^{-1}]$

A.2: $p= 330\ \text{MeV}/c.$ (0.5pt)

**A.3**

L'accelerazione della particella è $a= \frac{evB}{\gamma m}\sim\frac{ecB}{\gamma m}$, nel limite ultrarelativistico. Allora,

$$P= \frac{e^4 c^2\gamma^4 B^2}{6\pi\varepsilon_0 c^3\gamma^2 m^2} = \frac{e^4\gamma^2 c^4 B^2}{6\pi\varepsilon_0 c^5 m^2}.$$

Da $E= \gamma mc^2$ possiamo ottenere $\gamma^2 c^4 = \dfrac{E^2}{m^2}$ e, infine,

$$P= \frac{e^4}{6\pi\varepsilon_0 m^4 c^5}\, E^2 B^2.$$

Pertanto,

A.3: $\xi= \dfrac{1}{6\pi},\quad n= 5\ \text{and}\ k= 4.$ (1.0pt)

**A.4**

La potenza emessa dalla particella è data da,

$$P= -\frac{dE}{dt}= \frac{e^4}{6\pi\varepsilon_0 m^4 c^5}\, E^2 B^2 .$$

L'energia della particella in funzione del tempo può essere calcolata a partire da

$$\int_{E_0}^{E(t)} \frac{1}{E^2}\, dE= -\int_0^t \frac{e^4}{6\pi\varepsilon_0 m^4 c^5}\, B^2\, dt,$$

dove $E(0) = E_0$. Ciò porta a,

$$\frac{1}{E(t)} -\frac{1}{E_0} = \frac{e^4 B^2}{6\pi\varepsilon_0 m^4 c^5}\, t \Rightarrow E(t) = \frac{E_0}{1 + \alpha E_0 t},$$

con

A.4: $\alpha= \dfrac{e^4 B^2}{6\pi\varepsilon_0 m^4 c^5}.$ (1.0pt)

**A.5**

Se l'energia iniziale dell'elettrone è di 100 GeV, il raggio di curvatura è estremamente grande ($r= \frac{E}{eBc}\approx 167\ \text{m}$). Pertanto, in approssimazione, si può considerare che l'elettrone si muova nella parte interna del rivelatore ATLAS lungo una linea retta. Il tempo di volo dell'elettrone è $t= R/c$, dove $R= 1.1\ \text{m}$ è il raggio della parte interna del rivelatore. L'energia totale persa a causa della radiazione di sincrotrone è,

$$\Delta E= E(R/c) -E_0 = \frac{E_0}{1 + \alpha E_0 \frac{R}{c}} -E_0 \approx -\alpha E_0^2 \frac{R}{c}$$

e

A.5: $\Delta E= -56\ \text{MeV} .$ (0.5pt)

**A.6**

Nel limite ultrarelativistico, $v\approx c$ e $E\approx pc$. La frequenza ciclotronica è,

$$\omega(t) = \frac{c}{r(t)} = \frac{ecB}{p(t)} = \frac{ec^2 B}{E(t)}$$

A.6: $\omega(t) = \dfrac{ec^2 B}{E_0}\left(1 + \dfrac{e^4 B^2}{6\pi\varepsilon_0 m^4 c^5}\, E_0 t\right) .$ (0,5 pt)

Parte B. La scoperta del neutrino (6,0 punti)

**B.1**

Poiché il bosone $W^+$ decade in un antimuone e un neutrino, si possono utilizzare i principi di conservazione dell'energia e della quantità di moto lineare per calcolare l'$p^{(\nu)}_z$ sconosciuto del neutrino. Inoltre, l'antimuone e il neutrino possono essere considerati privi di massa, il che implica che il modulo delle loro quantità di moto (moltiplicato per $c$) e le loro energie siano uguali. Pertanto, la conservazione della quantità di moto lineare può essere espressa come

$$\vec{p}^{\,(W)} = \vec{p}^{\,(\mu)} + \vec{p}^{\,(\nu)} ,$$

e la conservazione dell'energia come,

$$E^{(W)} = cp^{(\mu)} + cp^{(\nu)} .$$

Inoltre, si possono anche mettere in relazione l'energia e la quantità di moto del bosone $W^+$ tramite la sua massa,

$$m_W^2= (E^{(W)})^2/c^4 -(p^{(W)})^2/c^2$$

il che porta a un'equazione quadratica in $p^{(\nu)}_z$,

$$m_W^2 = \left[(p^{(\mu)} + p^{(\nu)})^2 -(\vec{p}^{\,(\mu)} + \vec{p}^{\,(\nu)})^2\right] /c^2 = \left(2p^{(\mu)}p^{(\nu)} -2\, \vec{p}^{\,(\mu)} \cdot\vec{p}^{\,(\nu)}\right) /c^2$$

B.1:
$$m_W^2= \frac{1}{c^2} \left(2p^{(\mu)}\sqrt{(p^{(\nu)}_T)^2 + (p^{(\nu)}_z)^2} -2\, \vec{p}^{\,(\mu)}_T \cdot\vec{p}^{\,(\nu)}_T -2p^{(\mu)}_z p^{(\nu)}_z\right) .$$ (1,5 pt)

**B.2**

La sostituzione numerica direttamente nella risposta di B.1, utilizzando

$$p^{(\mu)} = 37.2\ \text{GeV}/c \qquad m_W^2 c^2 = 6464.2\ (\text{GeV}/c)^2 \qquad p^{(\nu)\,2}_T = 10\,864.9\ (\text{GeV}/c)^2$$

$$\vec{p}^{\,(\mu)}_T \cdot\vec{p}^{\,(\nu)}_T = 2439.3\ (\text{GeV}/c)^2 \qquad p^{(\mu)}_z = -12.4\ \text{GeV}/c ,$$

porta a

$$6464.2 = 74.4\sqrt{10\,864.9 + p^{(\nu)\,2}_z} -4878.6 + 24.8\, p^{(\nu)} .$$

Questa è un'equazione di secondo grado, equivalente a

$$0.88889\, p^{(\nu)\,2}_z + 101.64\, p^{(\nu)}_z -12378 = 0$$

le cui soluzioni sono:

B.2: $p^{(\nu)}_z = 74.0\ \text{GeV}/c$ o $p^{(\nu)}_z = -188.3\ \text{GeV}/c.$ (1,5 pt)

La soluzione generale dell'equazione sopra in B.1 conduce a

$$p^{(\nu)}_z = \frac{2\, \vec{p}^{\,(\mu)}_T \cdot\vec{p}^{\,(\nu)}_T\, p^{(\mu)}_z + m_W^2 c^2 p^{(\mu)}_z}{2(p^{(\mu)}_T)^2} \pm \frac{p^{(\mu)} \sqrt{-4(p^{(\mu)}_T)^2(p^{(\nu)}_T)^2 + 4(\vec{p}^{\,(\mu)}_T \cdot\vec{p}^{\,(\nu)}_T)^2 + 4\, \vec{p}^{\,(\mu)}_T \cdot\vec{p}^{\,(\nu)}_T\, m_W^2 c^2 + m_W^4 c^4}}{2(p^{(\mu)}_T)^2}$$

La sostituzione numerica porta ai valori sopra menzionati per $p^{(\nu)}_z$.

**B.3**

Le particelle finali dello decadimento del quark top sono l'antimuone, il neutrino e il jet 1. Poiché ora il neutrino è completamente ricostruito, l'energia e la quantità di moto lineare del quark top possono essere calcolate come,

$$E^{(t)} = cp^{(\mu)} + cp^{(\nu)} + cp^{(j_1)}$$ $$\vec{p}^{\,(t)} = \vec{p}^{\,(\mu)} + \vec{p}^{\,(\nu)} + \vec{p}^{\,(j_1)} .$$

La massa del quark top è,

$$m_t = \sqrt{(E^{(t)})^2/c^4 -(\vec{p}^{\,(t)})^2/c^2} = c^{-1}\sqrt{(p^{(\mu)} + p^{(\nu)} + p^{(j_1)})^2 -(\vec{p}^{\,(\mu)} + \vec{p}^{\,(\nu)} + \vec{p}^{\,(j_1)})^2} .$$

La sostituzione dei valori porta a due masse possibili:

B.3: $m_t = 169.3\ \text{GeV}/c^2$ o $m_t = 311.2\ \text{GeV}/c^2$ (1.0 pt)

**B.4**

Secondo la distribuzione di frequenza del segnale (linea tratteggiata), la probabilità della soluzione $m_t = 169.3\ \text{GeV}/c^2$ è circa 0,1, mentre la probabilità della soluzione $m_t = 311.2\ \text{GeV}/c^2$ è inferiore a 0,01. Pertanto,

B.4: Il candidato più probabile è la soluzione $m_t = 169.3\ \text{GeV}/c^2$. (1,0 pt)

**B.5**

L'energia del quark top per il candidato più probabile è $E^{(t)} = cp^{(\mu)} + cp^{(\nu)} + cp^{(j_1)} = 272.6\ \text{GeV}$.

$$d= vt= v\gamma t_0 = \frac{p^{(t)}}{m_t}\, t_0 = ct_0\sqrt{\frac{E^{(t)\,2}}{m_t^2 c^4} -1} .$$

B.5: $d= 2 \times 10^{-16}\ \text{m} .$ (1,0 pt)

**Topic:** [[Special Relativity]], [[Nuclear & Particle Physics]], [[Magnetism]]
**Metodi:** [[Lorentz Force Analysis (metodo)|Lorentz Force Analysis]], [[Relativistic Energy-Momentum (metodo)|Relativistic Energy-Momentum]], [[Conservation Laws (metodo)|Conservation Laws]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Experimental Data Analysis (competenza)|Experimental Data Analysis]]
**Objects:** [[Electron (object)|Electron]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1oikNPyW5SM2kFxGGpZwZ4r9eBdkBRiQi/view)
