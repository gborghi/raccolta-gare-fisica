---
title: PLANCKS 2026
tipo: prova
tags:
  - kg/prova
  - anno/2026
  - paese/International
  - comp/PLANCKS
  - tipo-gara/squadre
description: >-
  PLANCKS 2026: 9 quesiti (International, Universitario). Argomenti principali:
  Oscillations & Waves, Gravitation, Newtonian Mechanics.
---
<div class="atom-reader" data-prova="plancks_2026"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="PLANCKS 2026 — Problema 1" data-tags="kg/prova,paese/International,comp/PLANCKS,tipo-gara/squadre,livello/universitario,difficolta/5,multidisciplina/mono,topic/fluid-mechanics,argomento/fluidi,object/sphere"></span>

<div class="qlang-switch" data-default="en"></div>



**Cheerios effect – Breakfast physics** [10 points]

*Prof. Dr. Hanneke Gelderblom*

If you carefully observe your breakfast cereals in the morning, you may have notices that floating cereals often clump together, or stick to the wall of your bowl, see figure 1. This physical phenomenon goes by the name 'Cheerios effect'[^1]. In this problem we will investigate this attraction by modelling the Cheerios as spheres with density $\rho_c$ and radius $R$, floating in milk with a density $\rho_m > \rho_c$ and surface tension $\gamma$; see figure 1. The angle of contact between the Cheerios and the milk is a fixed angle $\theta < 90^\circ$ depending on the properties of the Cheerios and the milk.

![[_attachments/PLANCKS_2026/PLANCKS_2026_p4_f1.png]]

*Figure 1: (a) Cheerios in your breakfast bowl clump together. (b) Our simplified Cheerio with density $\rho_c$ and radius $R$ floating in milk of density $\rho_m$. The gravitational acceleration $g$ and the surface tension force per unit length $\gamma$ that is pulling parallel to the interface are shown. The cylindrical coordinate $r$ is indicated, with $r_c = R\sin(\varphi_c)$ the location of the milk-Cheerio-air contact line. (c) Zoom of the contact-line region showing contact angle $\theta$ of the Cheerios with the liquid-air interface, and the elevated height $h(r)$ of the milk-air interface close to the Cheerio with respect to the horizontal.*

1. [3 points]: Show that a vertical force balance on a floating spherical Cheerio yields

$$\sin(\varphi_c)\,\frac{h'_c}{\sqrt{1+h'^2_c}} = B\left(\frac{2D-1}{3} + \frac{1}{2}\cos(\varphi_c) - \frac{1}{6}\cos^3(\varphi_c) + \frac{h_c}{2R}\sin^2(\varphi_c)\right)$$

with $h'_c = \left.\frac{dh}{dr}\right|_{r=r_c}$ the slope of the milk-air interface at the three-phase contact-line between the Cheerio, the milk and surrounding air, which is located at $r_c = R\sin(\varphi_c)$. Dimensionless parameter $B = \frac{\rho_m gR^2}{\gamma}$ is the Bond number and $D = \frac{\rho_c}{\rho_m}$ a density ratio.

**Hints:**

i. Surface tension $\gamma$ (units [N·m⁻¹]) is a force per unit length of the three-phase contact line, acting parallel to the milk-air interface (see figure 1).

ii. One can show[^2] that the volume of liquid displaced by a partially submerged body is equal to the volume bounded by the wetted surface of that body, a vertical cylinder, and the original horizontal air-liquid interface, and is given by

$$V_{dis} = \pi R^3\left(-\frac{h_c}{R}\sin^2(\varphi_c) + \frac{2}{3} - \cos(\varphi_c) + \frac{1}{3}\cos^3(\varphi_c)\right)$$

with $h_c = h(r_c)$.

2. [2 points]: Show that for small interface deformations (i.e. $h_c \ll R$, $h'_c \ll 1$) this expression may be simplified to

$$\sin(\varphi_c)\,h'_c = B\Sigma$$

with

$$\Sigma = \frac{2D-1}{3} - \frac{1}{2}\cos(\theta) + \frac{1}{6}\cos^3(\theta)$$

the dimensionless resultant weight of the Cheerios.

Now consider two floating Cheerios approaching each other. Each Cheerio causes an interfacial deformation $h(r)$ of the milk-air interface in its proximity. This interfacial deformation is determined by the balance between the local capillary and hydrostatic pressures in the milk $\gamma\nabla^2 h = \rho_m g h$. One can show that as a result, the interface shape close to an isolated Cheerio is approximately given by

$$h(r) = -h'_c\,\sin(\varphi_c)\,R\,K_0\left(\frac{r}{L}\right)$$

where $L = \sqrt{\gamma/\rho_m g}$ is the capillary length scale, and $K_n(x)$ is the nth-order modified Bessel function of the second kind, which is real and positive-valued for $n \geq 0$, $x > 0$ and tends to zero as $|x| \to \infty$. Furthermore $\frac{dK_0}{dx} = -K_1(x)$. In the following, you may assume that (to leading order) the presence of Cheerio 1 does not affect the shape of the interface close to Cheerio 2, and vice versa.

3. [3 points]: Show that the change in gravitational potential energy of Cheerio 1 by interacting with the deformed interface caused by Cheerio 2 is given by

$$E(\ell) = -2\pi\gamma R^2 B^2 \Sigma^2 K_0\left(\frac{\ell}{L}\right)$$

with $\ell$ the horizontal distance between the centers of the two Cheerios.

4. [1 point]: Determine the horizontal force of interaction $F(\ell)$ between the two Cheerios and explain why they will attract each other.

Now suppose that next to a Cheerio, you also carefully float a pushpin (with a density $\rho_p > \rho_m$, so its weight will be carried by the surface tension force) at the surface of your milk. Assume the pushpin has the same wetting properties as the Cheerio (i.e. same contact angle with milk).

5. [1 point]: If you bring this pushpin close to a Cheerio, will they also attract each other and clump together? Why (not)?

End of question.

[^1]: Vella and Mahadevan, The "Cheerios effect", Am.J. Phys. 73 (9), 2005
[^2]: Keller, Surface tension force on a partly submerged body, Phys. Fluids 10(11), 1998

**Fonte:** [Question booklet (PDF)](https://plancks.uk/wp-content/uploads/2026/12/PLANCKS-2026-Eindhoven-Questions.pdf)

**Topic:** [[Fluid Mechanics]]
**Metodi:** [[Hydrostatic Equilibrium (metodo)|Hydrostatic Equilibrium]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Sphere (object)|Sphere]]

<div class="qlang-split" data-lang="it"></div>

**Cheerios effect – fisica della colazione** [10 punti]

*Prof. Dr. Hanneke Gelderblom*

Osservando con attenzione i cereali della colazione, al mattino, si può notare che quelli che galleggiano spesso si aggregano oppure si attaccano alla parete della ciotola, si veda la figura 1. Questo fenomeno fisico prende il nome di 'Cheerios effect'[^1]. In questo problema se ne indaga l'attrazione modellando i Cheerios come sfere di densità $\rho_c$ e raggio $R$ che galleggiano in un latte di densità $\rho_m > \rho_c$ e tensione superficiale $\gamma$; si veda la figura 1. L'angolo di contatto tra i Cheerios e il latte è un angolo fisso $\theta < 90^\circ$, che dipende dalle proprietà dei Cheerios e del latte.

![[_attachments/PLANCKS_2026/PLANCKS_2026_p4_f1.png]]

*Figura 1: (a) i Cheerios nella ciotola della colazione si aggregano. (b) Il Cheerio semplificato usato in questo problema, con densità $\rho_c$ e raggio $R$, che galleggia in un latte di densità $\rho_m$. Sono mostrati l'accelerazione di gravità $g$ e la forza di tensione superficiale per unità di lunghezza $\gamma$, che tira parallelamente all'interfaccia. È indicata la coordinata cilindrica $r$, con $r_c = R\sin(\varphi_c)$ la posizione della linea di contatto latte–Cheerio–aria. (c) Ingrandimento della regione della linea di contatto, con l'angolo di contatto $\theta$ dei Cheerios rispetto all'interfaccia liquido–aria e l'altezza $h(r)$ dell'interfaccia latte–aria rialzata vicino al Cheerio rispetto all'orizzontale.*

1. [3 punti]: Mostrare che il bilancio verticale delle forze su un Cheerio sferico che galleggia dà

$$\sin(\varphi_c)\,\frac{h'_c}{\sqrt{1+h'^2_c}} = B\left(\frac{2D-1}{3} + \frac{1}{2}\cos(\varphi_c) - \frac{1}{6}\cos^3(\varphi_c) + \frac{h_c}{2R}\sin^2(\varphi_c)\right)$$

con $h'_c = \left.\frac{dh}{dr}\right|_{r=r_c}$ pendenza dell'interfaccia latte–aria sulla linea di contatto a tre fasi tra Cheerio, latte e aria circostante, che si trova a $r_c = R\sin(\varphi_c)$. Il parametro adimensionale $B = \frac{\rho_m gR^2}{\gamma}$ è il numero di Bond e $D = \frac{\rho_c}{\rho_m}$ è un rapporto tra densità.

**Suggerimenti:**

i. La tensione superficiale $\gamma$ (unità [N·m⁻¹]) è una forza per unità di lunghezza della linea di contatto a tre fasi, che agisce parallelamente all'interfaccia latte–aria (si veda la figura 1).

ii. Si può mostrare[^2] che il volume di liquido displazato da un corpo parzialmente immerso è uguale al volume delimitato dalla superficie bagnata di quel corpo, da un cilindro verticale e dall'originale interfaccia aria–liquido orizzontale, ed è dato da

$$V_{dis} = \pi R^3\left(-\frac{h_c}{R}\sin^2(\varphi_c) + \frac{2}{3} - \cos(\varphi_c) + \frac{1}{3}\cos^3(\varphi_c)\right)$$

con $h_c = h(r_c)$.

2. [2 punti]: Mostrare che per piccole deformazioni dell'interfaccia (cioè $h_c \ll R$, $h'_c \ll 1$) questa espressione si può semplificare in

$$\sin(\varphi_c)\,h'_c = B\Sigma$$

con

$$\Sigma = \frac{2D-1}{3} - \frac{1}{2}\cos(\theta) + \frac{1}{6}\cos^3(\theta)$$

il peso risultante adimensionale dei Cheerios.

Ora si considerino due Cheerios galleggianti che si avvicinano l'uno all'altro. Ciascun Cheerio provoca una deformazione dell'interfaccia $h(r)$ nel proprio intorno. Questa deformazione è determinata dal bilancio tra le pressioni capillari e idrostatiche locali nel latte, $\gamma\nabla^2 h = \rho_m g h$. Si può mostrare che, di conseguenza, la forma dell'interfaccia vicino a un Cheerio isolato è approssimativamente data da

$$h(r) = -h'_c\,\sin(\varphi_c)\,R\,K_0\left(\frac{r}{L}\right)$$

dove $L = \sqrt{\gamma/\rho_m g}$ è la lunghezza capillare e $K_n(x)$ è la funzione di Bessel modificata di seconda specie di ordine $n$, che è reale e a valori positivi per $n \geq 0$, $x > 0$ e tende a zero per $|x| \to \infty$. Inoltre $\frac{dK_0}{dx} = -K_1(x)$. Nel seguito si può assumere che (al primo ordine) la presenza del Cheerio 1 non influisce sulla forma dell'interfaccia vicino al Cheerio 2, e viceversa.

3. [3 punti]: Mostrare che la variazione di energia potenziale gravitazionale del Cheerio 1 per l'interazione con l'interfaccia deformata causata dal Cheerio 2 è data da

$$E(\ell) = -2\pi\gamma R^2 B^2 \Sigma^2 K_0\left(\frac{\ell}{L}\right)$$

con $\ell$ la distanza orizzontale tra i centri dei due Cheerios.

4. [1 punto]: Determinare la forza di interazione orizzontale $F(\ell)$ tra i due Cheerios e spiegare perché si attrarranno a vicenda.

Si supponga ora che, accanto a un Cheerio, si faccia galleggiare con cura anche una puntina (con densità $\rho_p > \rho_m$, quindi il suo peso è sostenuto dalla forza di tensione superficiale) sulla superficie del latte. Si assuma che la puntina abbia le stesse proprietà di bagnatura del Cheerio (cioè lo stesso angolo di contatto con il latte).

5. [1 punto]: Se si avvicina questa puntina a un Cheerio, anche questi si attrarranno a vicenda e si agglomereranno? Perché (sì/no)?

Fine della domanda.

[^1]: Vella and Mahadevan, The "Cheerios effect", Am.J. Phys. 73 (9), 2005
[^2]: Keller, Surface tension force on a partly submerged body, Phys. Fluids 10(11), 1998

**Fonte:** [Question booklet (PDF)](https://plancks.uk/wp-content/uploads/2026/12/PLANCKS-2026-Eindhoven-Questions.pdf)

**Topic:** [[Fluid Mechanics|Meccanica dei fluidi]]
**Metodi:** [[Hydrostatic Equilibrium (metodo)|Equilibrio idrostatico]], [[Approximation & Series Expansion (metodo)|Approssimazione e sviluppo in serie]]
**Competenze:** [[Physical Reasoning (competenza)|Ragionamento fisico]]
**Objects:** [[Sphere (object)|Sfera]]



<span class="atom-split" id="q02" data-atom="q02" data-title="PLANCKS 2026 — Problema 2" data-tags="kg/prova,paese/International,comp/PLANCKS,tipo-gara/squadre,livello/universitario,difficolta/5,multidisciplina/mono,topic/wave-optics,argomento/ottica"></span>

<div class="qlang-switch" data-default="en"></div>



**Partial coherence and 3D imaging [10 marks]**

*Prof. Dr. Andrea Fiore*

Optical coherence tomography (oct) is a medical imaging technique based on the partial coherence of light. It allows resolving layers at different depths below the surface of a tissue, and it is for example used to make a cross-sectional image of the retina.

Consider the simplified oct system shown in figure 2.

![[_attachments/PLANCKS_2026/PLANCKS_2026_p6_f2.png]]

*Figure 2: A simplified oct system.*

The source is a light-emitting diode (led) which emits chaotic light with a power spectral density given by a single Lorentzian line centred at a wavelength $\lambda_0 = 1300\,\text{nm}$, with a full-width half-maximum of $10\,\text{nm}$. BS is a 50/50 beamsplitter with equal transmittance and reflectance, B is a perfect mirror and A1, A2 are two semireflecting interfaces (e.g. between different layers within a tissue) that we want to detect. To this aim we record the interferogram, i.e. the power measured by the detector as a function of the position $x$ of mirror B. A filter F centered at $1300\,\text{nm}$ with full-width half-maximum of $1\,\text{nm}$ can be placed on the optical path. D is a detector (in a real oct system it would be a camera).

First assume that A1 and B fully reflect and the filter F is not present. The power measured by the detector is proportional to the temporal average of the modulus square of the total electric field,

$$P_D \propto |E_A(t) + E_B(t + \tau)|^2 = \left\{ |E_A(t)|^2 + |E_B(t)|^2 + 2\text{Re}\left[\langle E_A^*(t) E_B(t + \tau)\rangle\right] \right\},$$

where $E_A$, $E_B$ are the fields reflected from mirrors A, B respectively, after propagation to the detector, and $\tau$ is the relative delay in the two arms, depending on the position $x$ of mirror B, as $\tau = -2x/c$ (having defined $x = 0$ as the position for which the optical path difference is zero). If the mirrors have a reflectivity of 1 we can set $E_A(t) = E_B(t) = AE_0(t)$, where $E_0(t)$ is the field at the input of the interferometer, and we retrieve the usual expression for a balanced interferometer

$$P_D \propto |A|^2 |E_0(t) + E(t + \tau)|^2$$

$$= 2|A|^2 |E_0(t)|^2 \left\{ 1 + \text{Re}\left[\frac{E_0^*(t) E_0(t + \tau)}{\langle|E_0(t)|^2\rangle}\right] \right\}$$

$$= 2|A|^2 |E_0(t)|^2 \left\{ 1 + \text{Re}[g^{(1)}(\tau)] \right\}$$

where $g^{(1)}(\tau)$ is the degree of first-order temporal coherence.

For a source with a Lorentzian spectrum it is given by

$$g^{(1)}(\tau) = e^{i\omega_0\tau} e^{-|\tau|/\tau_c}$$

where $\omega_0 = 2\pi\,c/\lambda_0$ is the central frequency and $\tau_c = \lambda_0^2/(\pi c \Delta\lambda_{\text{FWHM}})$ is the coherence time. Therefore for a balanced interferometer $P_D \propto 1 + \cos(\omega_0\tau) e^{-|\tau|/\tau_c}$ and the interference is nearly complete (the two fields can cancel each other giving a zero output power for certain delays).

1. [3 points]: Calculate the maximum visibility of the interferogram in the case where the interface A1 reflects 50% of the power and A2 does not reflect. The visibility is defined as $V = \frac{P_{\max} - P_{\min}}{P_{\max} + P_{\min}}$, where $P_{\max}$ and $P_{\min}$ are the maximum and minimum power measured by the detector when varying $x$.

2. [3 points]: Make a qualitative sketch of the interferogram in the case where both A1 and A2 reflect 50% of the power, their distance is $250\,\mu\text{m}$ and no filter is present.

3. [2 points]: How does the interferogram in 2. change if the filter F is inserted in the system at the position indicated in the figure?

4. [1 point]: If you need to increase the axial resolution (i.e. the minimum distance between A1 and A2 that can be measured), how would you change the source?

5. [1 point]: We now replace the led with a quantum source, which produces one photon at a time (single-photon source), with the same spectrum as the led. D is replaced with a single-photon detector. Discuss how the answers to questions 1., 2. and 3. will change.

End of question.

**Fonte:** [Question booklet (PDF)](https://plancks.uk/wp-content/uploads/2026/12/PLANCKS-2026-Eindhoven-Questions.pdf)

**Topic:** [[Wave Optics]]
**Metodi:** [[Interference & Diffraction Analysis (metodo)|Interference & Diffraction Analysis]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** —

<div class="qlang-split" data-lang="it"></div>

**Coerenza parziale e imaging 3D** [10 punti]

*Prof. Dr. Andrea Fiore*

La tomografia a coerenza ottica (oct) è una tecnica di imaging medico basata sulla coerenza parziale della luce. Permette di risolvere strati a diverse profondità sotto la superficie di un tessuto ed è per esempio usata per realizzare un'immagine trasversale della retina.

Si consideri il sistema oct semplificato mostrato nella figura 2.

![[_attachments/PLANCKS_2026/PLANCKS_2026_p6_f2.png]]

*Figura 2: Un sistema oct semplificato.*

La sorgente è un diodo emettitore di luce (led) che emette luce caotica con una densità spettrale di potenza data da una singola riga lorentziana centrata a una lunghezza d'onda $\lambda_0 = 1300\,\text{nm}$, con larghezza a mezza altezza di $10\,\text{nm}$. BS è un divisore di fascio 50/50 con trasmittanza e riflettanza uguali, B è uno specchio perfetto e A1, A2 sono due interfacce semiriflettenti (per esempio tra diversi strati all'interno di un tessuto) che si vuole rilevare. A questo scopo si registra l'interferogramma, cioè la potenza misurata dal detector in funzione della posizione $x$ dello specchio B. Un filtro F centrato a $1300\,\text{nm}$ con larghezza a mezza altezza di $1\,\text{nm}$ può essere inserito sul cammino ottico. D è un detector (in un reale sistema oct sarebbe una videocamera).

Si assuma prima che A1 e B riflettano totalmente e che il filtro F non sia presente. La potenza misurata dal detector è proporzionale alla media temporale del modulo quadro del campo elettrico totale,

$$P_D \propto |E_A(t) + E_B(t + \tau)|^2 = \left\{ |E_A(t)|^2 + |E_B(t)|^2 + 2\text{Re}\left[\langle E_A^*(t) E_B(t + \tau)\rangle\right] \right\},$$

dove $E_A$, $E_B$ sono i campi riflessi dagli specchi A, B rispettivamente, dopo la propagazione verso il detector, e $\tau$ è il ritardo relativo nei due bracci, che dipende dalla posizione $x$ dello specchio B, come $\tau = -2x/c$ (avendo definito $x = 0$ la posizione per cui la differenza di cammino ottico è nulla). Se gli specchi hanno riflettanza pari a 1 si può porre $E_A(t) = E_B(t) = AE_0(t)$, dove $E_0(t)$ è il campo all'ingresso dell'interferometro, e si ritorna alla solita espressione per un interferometro bilanciato

$$P_D \propto |A|^2 |E_0(t) + E(t + \tau)|^2$$

$$= 2|A|^2 |E_0(t)|^2 \left\{ 1 + \text{Re}\left[\frac{E_0^*(t) E_0(t + \tau)}{\langle|E_0(t)|^2\rangle}\right] \right\}$$

$$= 2|A|^2 |E_0(t)|^2 \left\{ 1 + \text{Re}[g^{(1)}(\tau)] \right\}$$

dove $g^{(1)}(\tau)$ è il grado di coerenza temporale di primo ordine.

Per una sorgente con uno spettro lorentziano è dato da

$$g^{(1)}(\tau) = e^{i\omega_0\tau} e^{-|\tau|/\tau_c}$$

dove $\omega_0 = 2\pi\,c/\lambda_0$ è la frequenza centrale e $\tau_c = \lambda_0^2/(\pi c \Delta\lambda_{\text{FWHM}})$ è il tempo di coerenza. Pertanto per un interferometro bilanciato $P_D \propto 1 + \cos(\omega_0\tau) e^{-|\tau|/\tau_c}$ e l'interferenza è quasi completa (i due campi possono annullarsi a vicenda dando una potenza di uscita nulla per determinati ritardi).

1. [3 punti]: Calcolare la visibilità massima dell'interferogramma nel caso in cui l'interfaccia A1 rifletta il 50% della potenza e A2 non rifletta. La visibilità è definita come $V = \frac{P_{\max} - P_{\min}}{P_{\max} + P_{\min}}$, dove $P_{\max}$ e $P_{\min}$ sono la potenza massima e minima misurata dal detector al variare di $x$.

2. [3 punti]: Realizzare uno schizzo qualitativo dell'interferogramma nel caso in cui sia A1 sia A2 riflettano il 50% della potenza, la loro distanza sia $250\,\mu\text{m}$ e non sia presente alcun filtro.

3. [2 punti]: Come cambia l'interferogramma del punto 2. se si inserisce il filtro F nel sistema nella posizione indicata in figura?

4. [1 punto]: Se fosse necessario aumentare la risoluzione assiale (cioè la distanza minima tra A1 e A2 che può essere misurata), come si cambierebbe la sorgente?

5. [1 punto]: Ora si sostituisce il led con una sorgente quantistica, che produce un fotone alla volta (sorgente a fotone singolo), con lo stesso spettro del led. D è sostituito con un detector a fotone singolo. Discutere come cambieranno le risposte alle domande 1., 2. e 3.

Fine della domanda.

**Fonte:** [Question booklet (PDF)](https://plancks.uk/wp-content/uploads/2026/12/PLANCKS-2026-Eindhoven-Questions.pdf)

**Topic:** [[Wave Optics|Ottica ondulatoria]]
**Metodi:** [[Interference & Diffraction Analysis (metodo)|Interferenza e diffrazione]]
**Competenze:** [[Physical Reasoning (competenza)|Ragionamento fisico]]
**Objects:** —



<span class="atom-split" id="q03" data-atom="q03" data-title="PLANCKS 2026 — Problema 3" data-tags="kg/prova,paese/International,comp/PLANCKS,tipo-gara/squadre,livello/universitario,difficolta/5,multidisciplina/mono,topic/oscillations-waves,argomento/onde-e-oscillazioni,object/pipe-tube"></span>

<div class="qlang-switch" data-default="en"></div>



WOODWIND INSTRUMENTS
By opening keyholes, the musician can create an open connection to the outside, somewhere in the instrument. In the ideal
situation, this forces the pressure at that point to be zero, effectively shortening the instrument and thus creating a higher
pitch. In practice however, the air inside the open keyhole, which is in between the tube and the ‘outside world’ also has
some mass, and thus some impedance.
8. [0.5 points]: Using the electrical analogy, argue that a realistic open keyhole acts as a high-pass filter.
On the one hand, this effect is annoying: high overtones will not correspond to the (first) open keyhole, instead they become
overtones of the lowest tone of the instrument. On the other hand, this effect is actively used at the ‘octave key’, which can
open a small hole (so large impedance), which suppresses only the lower notes, forcing the instrument to play one octave
higher.
End of question.
10

===== PAGE 11 =====
4
DEATH RACE PILOT
4
Death Race pilot [10 points]
Prof. Dr. Alexei Lyulin
A

**Fonte:** [Question booklet (PDF)](https://plancks.uk/wp-content/uploads/2026/12/PLANCKS-2026-Eindhoven-Questions.pdf)

**Topic:** [[Oscillations & Waves]]
**Metodi:** [[Wave Equation (metodo)|Wave Equation]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Pipe-Tube (object)|Pipe-Tube]]


<div class="qlang-split" data-lang="it"></div>

**Strumenti a fiato (legni) [10 punti]** — Bart Zonneveld

Questo problema riguarda la classe degli strumenti musicali a fiato detti «legni», in particolare il flauto traverso, il clarinetto e il sassofono.³ Analizzeremo come i diversi strumenti producono il loro suono. Il problema si basa sulla teoria del libro di Fletcher e Rossing «The Physics of Musical Instruments», che posso consigliare vivamente al fisico che suona (dopo la gara, naturalmente!).

Cominciamo analizzando la propagazione delle onde sonore nell'aria. Supponiamo che le fluttuazioni sia di densità sia di pressione siano piccole (quindi $\mathrm{d}\rho \ll \rho_0$ e $\mathrm{d}p \ll p_0$), così da considerare solo l'approssimazione di ordine più basso. Supponiamo inoltre che l'aria si comporti in modo adiabatico, seguendo quindi l'equazione adiabatica

$$pV^\gamma = \text{costante},$$

dove $\gamma$ è una costante che dipende dalle proprietà dell'aria.⁴

1. *[2 punti]*: Usa l'equazione adiabatica precedente e le leggi di Newton per ricavare l'equazione d'onda per la pressione

$$\frac{\partial^2 p}{\partial t^2} = c^2 \nabla^2 p,$$

ed esprimi la velocità del suono $c$ in funzione di $\gamma$, della densità (media) dell'aria $\rho_0$ e della pressione (media) dell'aria $p_0$. Qui $\nabla^2$ è l'operatore differenziale di Laplace, dato da

$$\frac{\partial^2}{\partial x^2} + \frac{\partial^2}{\partial y^2} + \frac{\partial^2}{\partial z^2}$$

in coordinate cartesiane, e da

$$\frac{\partial^2}{\partial r^2} + \frac{2}{r}\frac{\partial}{\partial r} + \frac{1}{r^2}\frac{\partial^2}{\partial \theta^2} + \frac{\cot(\theta)}{r^2}\frac{\partial}{\partial \theta} + \frac{\partial^2}{\partial \phi^2}$$

*Nota (fonte): nel PDF il laplaciano in coordinate sferiche è scritto senza il fattore $1/\sin^2\theta$ davanti al termine in $\phi$; riportato come nel PDF.*

in coordinate sferiche.

*Suggerimento:* segui un elemento infinitesimo d'aria mentre viene spostato e, di conseguenza, il suo volume fluttua per effetto delle fluttuazioni di pressione.

Verifichiamo ora l'ipotesi di comportamento adiabatico. Perché questa ipotesi sia valida, occorre che il trasferimento di calore sia piccolo, precisamente $\left|\frac{\partial Q}{\partial t}\right| \ll \rho_0 C_v \left|\frac{\partial T}{\partial t}\right|$.

2. *[1 punto]*: Usa il fatto che il trasferimento di calore $\left|\frac{\partial Q}{\partial t}\right|$ è proporzionale a $\nabla^2 T$ per mostrare che l'ipotesi adiabatica è valida al di sotto di una certa frequenza $\omega_0$.

In pratica questa frequenza di taglio è molto alta ($\approx 10^{10}$ Hz), quindi l'ipotesi adiabatica è sempre soddisfatta.

Ci concentriamo ora sui tre strumenti: il flauto traverso, il clarinetto e il sassofono. Tutti e tre hanno lungo il tubo dei fori che lo accorciano di fatto. Questi fori si possono chiudere con le dita o con le chiavi, ottenendo suoni più gravi. La nota più grave e i suoi armonici superiori sono quindi determinati dall'intera lunghezza dello strumento.

Ci sono 3 proprietà che rendono diversi gli strumenti:

i. Il flauto ha due estremità aperte, il che significa che a nessuna delle due estremità ci sono fluttuazioni di pressione. Il clarinetto e il sassofono sono aperti alla campana, in basso, ma chiusi in alto, il che significa che lì $\nabla p$ si annulla.

ii. Il flauto e il clarinetto hanno canne cilindriche, mentre il sassofono ha una canna conica.

iii. Il flauto usa uno spigolo vivo per creare le fluttuazioni, mentre il clarinetto e il sassofono usano un'ancia.

3. *[2,5 punti]*: Usa le prime due proprietà precedenti per mostrare che la nota più grave e i suoi armonici superiori di questi strumenti sono dati da:

- Flauto e sassofono: $f = \frac{cn}{2L}$
- Clarinetto: $f = \frac{c(2n-1)}{4L}$

Qui $L$ è la lunghezza dello strumento e $n = 1, 2, 3, \dots$ numera la nota più grave e i suoi armonici superiori.

*Suggerimento:* per il sassofono le note sono date da una soluzione a simmetria sferica $p(t, r)$ dell'equazione d'onda. La forma funzionale di questa soluzione si può indovinare facilmente, considerando che la potenza trasportata dalle fluttuazioni è proporzionale al quadrato delle fluttuazioni di pressione.

Abbiamo calcolato le frequenze di risonanza degli strumenti, ma resta la domanda di come lo strumento produca effettivamente queste frequenze. Considereremo solo le ance, lasciando da parte il flauto.

L'ancia ha una propria frequenza di risonanza, ma questa non è affatto la frequenza corretta per lo strumento.⁵ C'è quindi un altro meccanismo che fa sì che l'ancia crei le frequenze corrette.

L'ancia regola il flusso d'aria nello strumento in base alla differenza di pressione fra l'interno e l'esterno dello strumento: se la pressione interna è maggiore di quella esterna, l'ancia si piega verso l'esterno, aprendo di più il bocchino e aumentando quindi il flusso. Se invece la pressione interna è minore, l'ancia si piega verso l'interno, riducendo il flusso d'aria.⁶

4. *[1 punto]*: Spiega qualitativamente come questa proprietà porta l'ancia a produrre le frequenze corrette nello strumento.

Nel caso ideale, le onde sonore che scendono lungo lo strumento si riflettono perfettamente in fondo allo strumento.⁷ Questa riflessione è dovuta al cambiamento dell'impedenza acustica nel tubo, data da $Z = \frac{\rho c}{A}$, dove $A$ è l'area della sezione del tubo. Quando l'impedenza acustica cambia, una parte della potenza dell'onda viene riflessa. La frazione riflessa è data da $(Z_2 - Z_1)^2/(Z_2 + Z_1)^2$, dove $Z_1$ e $Z_2$ sono le impedenze prima e dopo il cambiamento.

In effetti, un approccio ingenuo sarebbe porre $A = \infty$ all'estremità dello strumento, ottenendo $Z_{\mathrm{end}} = 0$ e riflessione perfetta. In pratica $Z_{\mathrm{end}}$ sarà molto più piccola di $Z_{\mathrm{tube}}$, ma non nulla. Ciò significa comunque molta riflessione. Il clarinetto e il sassofono hanno entrambi in fondo una campana che aiuta l'adattamento di impedenza, riducendo un po' questa riflessione.

Approssimeremo in modo molto grossolano la campana dello strumento con un breve tubo di area doppia rispetto al tubo originale. In questo modello abbiamo quindi due cambiamenti di impedenza.

5. *[1,5 punti]*: Trascurando le riflessioni multiple e tenendo solo i termini lineari in $Z_{\mathrm{end}}$, mostra che in questo modello approssimato della campana lo strumento irradia $16/9$ volte la potenza dello strumento senza campana.

Il termine «impedenza» può ricordare l'elettronica. In effetti si può trovare un'analogia con i circuiti elettrici, in cui la pressione corrisponde al potenziale elettrico e il flusso d'aria alla corrente elettrica.

6. *[0,5 punti]*: La massa dell'aria in un tubo confinato si comporta come un «componente acustico» con impedenza (per unità di lunghezza) $Z = \frac{\rho c}{A}$. Nell'analogia elettrica, questo «componente» corrisponde a un resistore, a un condensatore o a un induttore? Spiega la risposta con argomenti fisici, quindi non solo in base alla fase complessa dell'impedenza.

7. *[1 punto]*: Quali sistemi fisici presenti in uno strumento a fiato, o collegati a esso, corrisponderebbero agli altri due componenti? Spiega le risposte.

Aprendo i fori delle chiavi, il musicista può creare un collegamento aperto verso l'esterno in qualche punto dello strumento. Nella situazione ideale questo impone che la pressione in quel punto sia nulla, accorciando di fatto lo strumento e creando quindi una nota più acuta. In pratica però anche l'aria dentro il foro aperto, che sta fra il tubo e il «mondo esterno», ha una certa massa e quindi una certa impedenza.

8. *[0,5 punti]*: Usando l'analogia elettrica, argomenta che un foro di chiave aperto reale si comporta come un filtro passa-alto.

Da un lato questo effetto è fastidioso: gli armonici acuti non corrispondono al (primo) foro aperto, ma diventano armonici della nota più grave dello strumento. Dall'altro lato questo effetto è sfruttato attivamente nella «chiave d'ottava», che può aprire un piccolo foro (quindi di grande impedenza), il quale sopprime solo le note più gravi, costringendo lo strumento a suonare un'ottava sopra.

**Fine del problema.**

*Note a piè di pagina del testo ufficiale:*
³ Contrariamente a quanto il nome potrebbe suggerire, i legni non sono necessariamente fatti di legno. In realtà la loro proprietà distintiva è che producono il suono facendo frangere l'aria contro uno spigolo vivo oppure usando un'ancia.
⁴ Per l'aria comune $\gamma \approx 1.4$, ma tieni $\gamma$ come parametro nelle tue soluzioni.
⁵ In realtà eccitare questa frequenza dà uno squittio acuto, che a volte si sente dai principianti. Scusate, vicini...
⁶ In alcuni casi bloccando del tutto il flusso.
⁷ Anche se questa riflessione ci serve per avere la risonanza, una riflessione perfetta significherebbe che il suono non arriva mai alle nostre orecchie!

**Fonte:** [Question booklet (PDF)](https://plancks.uk/wp-content/uploads/2026/12/PLANCKS-2026-Eindhoven-Questions.pdf)

**Topic:** [[Oscillations & Waves|Oscillazioni e onde]]
**Metodi:** [[Wave Equation (metodo)|Equazione d'onda]]
**Competenze:** [[Physical Reasoning (competenza)|Ragionamento fisico]]
**Objects:** [[Pipe-Tube (object)|Tubo]]



<span class="atom-split" id="q04" data-atom="q04" data-title="PLANCKS 2026 — Problema 4" data-tags="kg/prova,paese/International,comp/PLANCKS,tipo-gara/squadre,livello/universitario,difficolta/4,multidisciplina/mono,topic/newtonian-mechanics,argomento/meccanica"></span>

<div class="qlang-switch" data-default="en"></div>



Death Race pilot traveling at speed v0 suddenly sees a long, high wall across the road ahead. To avoid a collision, the pilot
can either
1. [1 point]: Slam on the brakes,
2. [2 points]: Simply swerve (without breaking) to the side (his trajectory will form a circle in this case), or
3. [7 points]: Swerve to the side while simultaneously breaking with the rear wheels. In this case, using steering, the
friction force which acts on the rear wheels, can change its direction. The pilot trajectory is still assumed to be circular.
Which of these three methods is more effective (and by how much?), i.e., which method would be preferable to avoid a
collision with the nearest obstacle? To estimate this efficiency, calculate, in each case, the distance L (from the wall) between
the start of the pilot action and the full stop of the auto. Total mass (pilot + car) is M. The coefficient of friction between
the wheels of the racer and the road is µ. Assume that the total weight (pilot + car) is equally distributed between front
and rear wheels.
End of question.
11

===== PAGE 12 =====
5
GRAVITATIONAL WAVES OF A BINARY SYSTEM
5

**Fonte:** [Question booklet (PDF)](https://plancks.uk/wp-content/uploads/2026/12/PLANCKS-2026-Eindhoven-Questions.pdf)

**Topic:** [[Newtonian Mechanics]]
**Metodi:** [[Kinematic Equations (metodo)|Kinematic Equations]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** —


<div class="qlang-split" data-lang="it"></div>

**Il pilota di Death Race [10 punti]** — Prof. Dr. Alexei Lyulin

Un pilota di Death Race che viaggia alla velocità $v_0$ vede all'improvviso, davanti a sé, un muro lungo e alto che sbarra la strada. Per evitare la collisione il pilota può:

1. *[1 punto]*: frenare di colpo,

2. *[2 punti]*: semplicemente sterzare di lato (senza frenare; in questo caso la sua traiettoria sarà una circonferenza), oppure

3. *[7 punti]*: sterzare di lato frenando contemporaneamente con le ruote posteriori. In questo caso, con lo sterzo, la forza d'attrito che agisce sulle ruote posteriori può cambiare direzione. Si suppone ancora che la traiettoria del pilota sia circolare.

Quale di questi tre metodi è più efficace (e di quanto?), cioè quale metodo sarebbe preferibile per evitare la collisione con l'ostacolo più vicino? Per stimare questa efficacia, calcola in ciascun caso la distanza $L$ (dal muro) fra l'inizio della manovra del pilota e l'arresto completo dell'auto. La massa totale (pilota + auto) è $M$. Il coefficiente d'attrito fra le ruote dell'auto e la strada è $\mu$. Supponi che il peso totale (pilota + auto) sia distribuito in parti uguali fra ruote anteriori e posteriori.

**Fine del problema.**

**Fonte:** [Question booklet (PDF)](https://plancks.uk/wp-content/uploads/2026/12/PLANCKS-2026-Eindhoven-Questions.pdf)

**Topic:** [[Newtonian Mechanics|Meccanica newtoniana]]
**Metodi:** [[Kinematic Equations (metodo)|Equazioni della cinematica]]
**Competenze:** [[Physical Reasoning (competenza)|Ragionamento fisico]]
**Objects:** —



<span class="atom-split" id="q05" data-atom="q05" data-title="PLANCKS 2026 — Problema 5" data-tags="kg/prova,paese/International,comp/PLANCKS,tipo-gara/squadre,livello/universitario,difficolta/5,multidisciplina/multi,topic/oscillations-waves,topic/gravitation,argomento/onde-e-oscillazioni,object/star"></span>

<div class="qlang-switch" data-default="en"></div>



Gravitational waves of a binary system [10 points]
Prof. Dr. Gijs Nelemans
One of the consequences of Einstein’s General Relativity (GR) theory is that waves in spacetime itself are possible: gravita-
tional waves (GW). In this exercise we will investigate some of the properties of these waves, in part by comparing them to
waves in a string, a concept that you should be familiar with. In GR, gravitational waves are caused by accelerated masses,
similar to the production of electromagnetic waves by accelerated charges. However, conservation considerations show that
only a changing mass quadrupole moment generates GW. Considering a sources consisting of two objects orbiting around a
common center of mass with masses m1, m2, separation a and angular frequency ω, the energy lost in the emission of GW
is given by
˙EGW = 32
5
G
c5 µ2a4ω6
with µ =
m1m2
m1+m2 .
1. [1 point]: Use Kepler’s third law to simplify this equation by eliminating a and use ω = πfGW to write it in terms of the
frequency of the GW (fGW ) that is twice the frequency of the binary. The combination of mass terms (m1m2)3/5/(m1+
m2)1/5 = M is called the chirp mass.
2. [1 point]: Derive the equation for the GW flux (energy per unit time per unit area) that passes through at distance d
of the source.
3. [2 points]: However, contrary to for instance CCD camera’s (such as in your phone), we don’t detect GW via the energy
in the waves, but we measure the distortion of spacetime, which essentially is the amplitude of the wave. We first recap
the case of waves in a string. Use dimensional analysis to derive how the energy of waves in a string depend on the
properties of the string (mass or density) and the wave (amplitude, frequency).
4. [2 points]: Discuss what is different in the case of GW and derive how for GW the energy depends on the properties
of the GW (amplitude, frequency). Derive what combination of natural constants (Gacb) should be the pre-factor to
make the units work out correctly.
5. [1.5 points]: Equate the energy flux at distance d to this energy flux in the GW to determine how the amplitude of
the GW (tradionally given in strain amplitude h = ∆L/L = A/L) depends on the properties of the source and the
distance.
6. [1 point]: Calculate the value of the strain for a number of different types of binary sources (note the different units
for distance!):
• The first detected GW source, GW150914 consisting of two black holes with masses m1, m2 = 36, 29 M⊙at
fGW = 100 Hz and d = 440 Mpc
• The first detected double neutron stars GW170817, with masses m1, m2 = 1.4, 1.3 M⊙at fGW = 100 Hz and
d = 40 Mpc
• A binary consisting of two white dwarfs, with masses m1, m2 = 0.6, 0.6 M⊙at fGW = 2 · 10-3 Hz and d = 10 kpc
• A binary consisting of two massive black holes, with masses m1, m2 = 106, 106 M⊙at fGW = 2 · 10-3 Hz and
d = 10 Gpc
For this question, you may use that 1 Pc = 3.0857 · 1016 m and M⊙= 1.988 · 1030 kg.
7. [1.5 points]: The first two were measured with detectors on Earth (the LIGO and Virgo detectors) that have arm
lengths of 4 and 3 km, but effective arm lengths (L) of order 500 km. Calculate the difference in armlength ∆L that
the GW cause in the detector and compare that to the wavelength of the lasers used (about 1 µm) and discuss how
challenging you think this is.
End of question.
12

===== PAGE 13 =====
6
THE PENROSE PROCESS
6
The Penrose process [10 points]
Dr. Beatrice Bonga
Rotating black holes have a special region called the ergoregion, which is located between the event horizon r+ = M +
√
M 2 -a2 and the ergosurface rerg = M +
p
M 2 -a2 cos2(θ), where M is the mass of the black hole and a = J/M describes
its spin (the expressions are given in Boyer-Lindquist coordinates). In this region spacetime is dragged so intensely that
staying stationary relative to observers far away is impossible. Within this region, all particles must rotate with the black
hole, and energy can be extracted through the Penrose process. You will explore this in this exercise.
Warm-up: the BH-Powered Circuit
Figure 3 illustrates a gedankenexperiment where a ring is lowered into the ergoregion of a spinning black hole. Rigid shafts
connect this ring to a magnet inside a wire coil far away.
1. [1 point]: Explain how in this set-up the light will turn on.
2. [0.5 points]: Identify the physical quantity being extracted from the black hole to power the lightbulb.
Figure 3: A gedankenexperiment in which the rotation of the black hole will turn on the light without directly touching it.
Figure taken from https://link.springer.com/book/10.1007/978-3-319-19000-6.
Penrose process
Penrose came up with the following thought experiment. Consider a particle with rest mass µ0 at rest at infinity (i.e.,
E(0) = µ0) confined to the equatorial plane and falling into the rotating black hole. The radial evolution of such a trajectory
is described by the following differential equation:
˙r2 = E2
µ2 + 2M
r3
aE
µ -L
µ
2
+ a2E2 -L2
µ2r2
-r2 + a2 -2Mr
r2
where the dot indicates a derivative with respect to the affine parameter along the trajectory, E is the energy of the particle,
L its angular momentum and µ its rest mass. At a turning point in its trajectory, r0, the particle decays into two products
with masses µfin. This is illustrated in Fig. 4.
13

===== PAGE 14 =====
6
THE PENROSE PROCESS
E0> 0
E2
E 1
Figure 4: Illustration of

**Fonte:** [Question booklet (PDF)](https://plancks.uk/wp-content/uploads/2026/12/PLANCKS-2026-Eindhoven-Questions.pdf)

**Topic:** [[Oscillations & Waves]], [[Gravitation]]
**Metodi:** [[Wave Equation (metodo)|Wave Equation]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Star (object)|Star]]


<div class="qlang-split" data-lang="it"></div>

**Onde gravitazionali di un sistema binario [10 punti]** — Prof. Dr. Gijs Nelemans

Una delle conseguenze della teoria della Relatività Generale (RG) di Einstein è che sono possibili onde nello spaziotempo stesso: le onde gravitazionali (OG). In questo esercizio studieremo alcune proprietà di queste onde, in parte confrontandole con le onde in una corda, un concetto che dovresti conoscere. Nella RG le onde gravitazionali sono prodotte da masse accelerate, in modo simile alla produzione di onde elettromagnetiche da parte di cariche accelerate. Considerazioni di conservazione mostrano però che solo un momento di quadrupolo di massa variabile genera OG. Considerando una sorgente formata da due oggetti di masse $m_1$, $m_2$ in orbita attorno al comune centro di massa, con separazione $a$ e frequenza angolare $\omega$, l'energia persa con l'emissione di OG è data da

$$\dot{E}_{GW} = \frac{32}{5}\frac{G}{c^5}\mu^2 a^4 \omega^6$$

con $\mu = \frac{m_1 m_2}{m_1 + m_2}$.

1. *[1 punto]*: Usa la terza legge di Keplero per semplificare questa equazione eliminando $a$, e usa $\omega = \pi f_{GW}$ per scriverla in funzione della frequenza delle OG ($f_{GW}$), che è il doppio della frequenza del sistema binario. La combinazione dei termini di massa $(m_1 m_2)^{3/5}/(m_1 + m_2)^{1/5} = \mathcal{M}$ si chiama massa di chirp.

2. *[1 punto]*: Ricava l'equazione del flusso di OG (energia per unità di tempo e per unità di area) che attraversa una superficie alla distanza $d$ dalla sorgente.

3. *[2 punti]*: Tuttavia, a differenza per esempio delle fotocamere CCD (come quella del tuo telefono), non riveliamo le OG tramite l'energia trasportata dalle onde, ma misuriamo la deformazione dello spaziotempo, che è essenzialmente l'ampiezza dell'onda. Riprendiamo prima il caso delle onde in una corda. Usa l'analisi dimensionale per ricavare come l'energia delle onde in una corda dipende dalle proprietà della corda (massa o densità) e dell'onda (ampiezza, frequenza).

4. *[2 punti]*: Discuti che cosa cambia nel caso delle OG e ricava come, per le OG, l'energia dipende dalle proprietà dell'onda (ampiezza, frequenza). Ricava quale combinazione di costanti naturali ($G^a c^b$) deve fare da fattore moltiplicativo perché le unità di misura tornino.

5. *[1,5 punti]*: Uguaglia il flusso di energia alla distanza $d$ a questo flusso di energia nelle OG per determinare come l'ampiezza delle OG (data tradizionalmente come ampiezza di deformazione, *strain*, $h = \Delta L/L = A/L$) dipende dalle proprietà della sorgente e dalla distanza.

6. *[1 punto]*: Calcola il valore della deformazione $h$ per alcuni tipi diversi di sorgenti binarie (attenzione alle diverse unità di misura della distanza!):

- La prima sorgente di OG rivelata, GW150914, formata da due buchi neri di masse $m_1, m_2 = 36, 29\,M_\odot$ a $f_{GW} = 100$ Hz e $d = 440$ Mpc
- La prima coppia di stelle di neutroni rivelata, GW170817, con masse $m_1, m_2 = 1.4, 1.3\,M_\odot$ a $f_{GW} = 100$ Hz e $d = 40$ Mpc
- Un sistema binario formato da due nane bianche, con masse $m_1, m_2 = 0.6, 0.6\,M_\odot$ a $f_{GW} = 2 \cdot 10^{-3}$ Hz e $d = 10$ kpc
- Un sistema binario formato da due buchi neri di grande massa, con masse $m_1, m_2 = 106, 106\,M_\odot$ a $f_{GW} = 2 \cdot 10^{-3}$ Hz e $d = 10$ Gpc

*Nota (fonte): il PDF stampa «106 $M_\odot$»; probabilmente $10^6\,M_\odot$ con l'esponente perso. Riportato come nel PDF.*

Per questa domanda puoi usare $1\ \mathrm{Pc} = 3.0857 \cdot 10^{16}$ m e $M_\odot = 1.988 \cdot 10^{30}$ kg.

7. *[1,5 punti]*: Le prime due sono state misurate con rivelatori a terra (i rivelatori LIGO e Virgo), che hanno bracci lunghi 4 e 3 km, ma lunghezze efficaci dei bracci ($L$) dell'ordine di 500 km. Calcola la differenza di lunghezza dei bracci $\Delta L$ che le OG producono nel rivelatore, confrontala con la lunghezza d'onda dei laser usati (circa $1\ \mu$m) e discuti quanto ritieni difficile questa misura.

**Fine del problema.**

**Fonte:** [Question booklet (PDF)](https://plancks.uk/wp-content/uploads/2026/12/PLANCKS-2026-Eindhoven-Questions.pdf)

**Topic:** [[Oscillations & Waves|Oscillazioni e onde]], [[Gravitation|Gravitazione]]
**Metodi:** [[Wave Equation (metodo)|Equazione d'onda]]
**Competenze:** [[Physical Reasoning (competenza)|Ragionamento fisico]]
**Objects:** [[Star (object)|Stella]]



<span class="atom-split" id="q06" data-atom="q06" data-title="PLANCKS 2026 — Problema 6" data-tags="kg/prova,paese/International,comp/PLANCKS,tipo-gara/squadre,livello/universitario,difficolta/5,multidisciplina/multi,topic/gravitation,topic/special-relativity,argomento/gravitazione-e-astrofisica,object/black-hole"></span>

<div class="qlang-switch" data-default="en"></div>



the Penrose process: one particle is on a geodesic trajectory arriving from far away and at its turning
point decays into two particles with E(1) > E(2).
3. [4 points]: Show that the energy of the escaping products is given by:
E(1) = µ0
2
"
1 +
s
2M
r0

1 -4µ2
fin
µ2
0
#
E(2) = µ0
2
"
1 -
s
2M
r0

1 -4µ2
fin
µ2
0
#
.
Hint: use angular momentum and energy conservation.
4. [3 points]: Derive the condition on r0 such that E(1) > E(0). If E(1) > E(0), what is the energy of the second particle
(E(2))?
5. [1.5 points]: Now let’s assume the particle decays into two photons (so that µfin = 0).
Show that the maximum
efficiency η = E(1)-E(0)
E(0)
for an extremal black hole (that is, a black hole that rotates at the maximum spin for which
a = M and r0 = r+) is
ηmax =
√
2 -1
2
.
End of question.
14

===== PAGE 15 =====
7
ROTATING ELASTIC CORD
7

**Fonte:** [Question booklet (PDF)](https://plancks.uk/wp-content/uploads/2026/12/PLANCKS-2026-Eindhoven-Questions.pdf)

**Topic:** [[Gravitation]], [[Special Relativity]]
**Metodi:** [[Energy Conservation Method (metodo)|Energy Conservation Method]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Black Hole (object)|Black Hole]]


<div class="qlang-split" data-lang="it"></div>

**Il processo di Penrose [10 punti]** — Dr. Beatrice Bonga

I buchi neri rotanti hanno una regione speciale, detta **ergoregione**, situata fra l'orizzonte degli eventi $r_+ = M + \sqrt{M^2 - a^2}$ e l'ergosuperficie $r_{\mathrm{erg}} = M + \sqrt{M^2 - a^2\cos^2(\theta)}$, dove $M$ è la massa del buco nero e $a = J/M$ ne descrive lo spin (le espressioni sono date in coordinate di Boyer-Lindquist). In questa regione lo spaziotempo è trascinato così intensamente che è impossibile restare fermi rispetto a osservatori lontani. All'interno di questa regione tutte le particelle devono ruotare insieme al buco nero, e si può estrarre energia tramite il processo di Penrose. È quello che studierai in questo esercizio.

**Riscaldamento: il circuito alimentato da un buco nero**

La Figura 3 illustra un esperimento mentale in cui un anello viene calato nell'ergoregione di un buco nero rotante. Aste rigide collegano questo anello a un magnete posto dentro una bobina di filo, lontano.

1. *[1 punto]*: Spiega come, in questa configurazione, la lampadina si accenderà.

2. *[0,5 punti]*: Individua la grandezza fisica che viene estratta dal buco nero per alimentare la lampadina.

*Figura 3 (nel PDF ufficiale; etichette: coil = bobina, shaft = asta, spinning black hole = buco nero rotante): un esperimento mentale in cui la rotazione del buco nero accende la lampadina senza toccarla direttamente. Figura tratta da https://link.springer.com/book/10.1007/978-3-319-19000-6.*

**Processo di Penrose**

Penrose ideò il seguente esperimento mentale. Si consideri una particella di massa a riposo $\mu_0$, ferma all'infinito (cioè $E^{(0)} = \mu_0$), vincolata al piano equatoriale e in caduta verso il buco nero rotante. L'evoluzione radiale di una tale traiettoria è descritta dalla seguente equazione differenziale:

$$\dot r^2 = \frac{E^2}{\mu^2} + \frac{2M}{r^3}\left(\frac{aE}{\mu} - \frac{L}{\mu}\right)^2 + \frac{a^2E^2 - L^2}{\mu^2 r^2} - \frac{r^2 + a^2 - 2Mr}{r^2}$$

dove il punto indica la derivata rispetto al parametro affine lungo la traiettoria, $E$ è l'energia della particella, $L$ il suo momento angolare e $\mu$ la sua massa a riposo. In un punto di inversione della sua traiettoria, $r_0$, la particella decade in due prodotti di massa $\mu_{\mathrm{fin}}$. Ciò è illustrato nella Fig. 4.

*Figura 4 (nel PDF ufficiale): illustrazione del processo di Penrose: una particella percorre una traiettoria geodetica arrivando da lontano e nel suo punto di inversione decade in due particelle con $E^{(1)} > E^{(2)}$.*

3. *[4 punti]*: Mostra che l'energia dei prodotti che sfuggono è data da:

$$E^{(1)} = \frac{\mu_0}{2}\left[1 + \sqrt{\frac{2M}{r_0}\left(1 - \frac{4\mu_{\mathrm{fin}}^2}{\mu_0^2}\right)}\right]$$

$$E^{(2)} = \frac{\mu_0}{2}\left[1 - \sqrt{\frac{2M}{r_0}\left(1 - \frac{4\mu_{\mathrm{fin}}^2}{\mu_0^2}\right)}\right].$$

*Suggerimento:* usa la conservazione del momento angolare e dell'energia.

4. *[3 punti]*: Ricava la condizione su $r_0$ perché $E^{(1)} > E^{(0)}$. Se $E^{(1)} > E^{(0)}$, qual è l'energia della seconda particella ($E^{(2)}$)?

5. *[1,5 punti]*: Supponiamo ora che la particella decada in due fotoni (quindi $\mu_{\mathrm{fin}} = 0$). Mostra che l'efficienza massima $\eta = \frac{E^{(1)} - E^{(0)}}{E^{(0)}}$ per un buco nero estremale (cioè un buco nero che ruota con lo spin massimo, per cui $a = M$ e $r_0 = r_+$) è

$$\eta_{\max} = \frac{\sqrt{2} - 1}{2}.$$

**Fine del problema.**

**Fonte:** [Question booklet (PDF)](https://plancks.uk/wp-content/uploads/2026/12/PLANCKS-2026-Eindhoven-Questions.pdf)

**Topic:** [[Gravitation|Gravitazione]], [[Special Relativity|Relatività ristretta]]
**Metodi:** [[Energy Conservation Method (metodo)|Conservazione dell'energia]]
**Competenze:** [[Physical Reasoning (competenza)|Ragionamento fisico]]
**Objects:** [[Black Hole (object)|Buco nero]]



<span class="atom-split" id="q07" data-atom="q07" data-title="PLANCKS 2026 — Problema 7" data-tags="kg/prova,paese/International,comp/PLANCKS,tipo-gara/squadre,livello/universitario,difficolta/5,multidisciplina/multi,topic/oscillations-waves,topic/newtonian-mechanics,argomento/onde-e-oscillazioni,object/rope-string"></span>

<div class="qlang-switch" data-default="en"></div>



Rotating elastic cord [10 points]
Prof. Dr. Alexei Lyulin
A bead of mass M is attached to the end of an elastic cord of mass m, whose length in the undeformed state is L0. The cord
with the bead rotates in a horizontal plane about an axis that passes through the other end of the cord with some angular
velocity ω. The bead slides on a smooth surface; the cord does not sag. The additional stretching of the cord due to a change
in its cross-sectional area S can be neglected. The cord obeys Hooke’s law for any deformation and its Young’s modulus is
given by E.
1. [7 points]: How does the distance L from the axis of rotation to the bead depend on the angular velocity ω?
2. [3 points]: Analyse this dependence for slow rotation (ω →0). Produce the equation from which the critical angular
velocity ωcr (when L →∞) can be calculated.
End of question.
15

===== PAGE 16 =====
8
WAVE FUNCTION COLLAPSE
8
Wave function collapse [10 points]
Prof. Dr. Gesa Welker
Researchers worldwide are trying to find the limits of Quantum Mechanics, for example by experimentally testing wave
function collapse models. We consider a mechanical resonator that is used in such an experiment. It can be described by the
Hamiltonian
H = ℏΩmˆb†ˆb + 1
2ℏΩm,
(2)
where Ωm is the mechanical resonance frequency of the fundamental resonator mode and ˆb† and ˆb are the phonon creation
and annihilation operators with
ˆb =
r
mΩm
2ℏ

ˆx +
i
mΩm
ˆp

(3)
and ˆb† its complex conjugate. m is the resonator mass.
1. [2 points]: Explain qualitatively (in 1-2 sentences) what wave function collapse is. Then name 2 potential causes of
wave function collapse. For each of those causes, what are the consequences for the foundations of Physics?
2. [3 points]: For some wave function collapse experiments, the resonator needs to be cooled into its quantum mechancial
ground state. Using the equipartition theorem, calculate the effective temperature that the resonator needs to have to
be in the quantum-mechanical ground state.
3. [3 points]: Using equation 3, calculate the amplitude of the resonator’s zero-point fluctuations. What are the implica-
tions of this value for measuring quantum-mechanical superpositions in position?
4. [2 points]: In some collapse models (e.g. the so-called CSL model), wave function collapse will create heat, which
shows up as extra noise in the displacement of the resonator. This noise can fluctuate and be different depending
on its frequency. Experiments therefore measure the mechanical noise spectrum of the resonator, see Figure 5 as an
example. The displacement noise spectral density is defined as the Fourier transform of the displacement autocorrelation
Figure 5: Mechanical noise spectrum of the resonator, graph adapted from arXiv:1303.0733v1
Sxx(ω) ≡
Z -∞
∞
⟨x(t)x(0)⟩eiωtdt
(4)
16

===== PAGE 17 =====
8

**Fonte:** [Question booklet (PDF)](https://plancks.uk/wp-content/uploads/2026/12/PLANCKS-2026-Eindhoven-Questions.pdf)

**Topic:** [[Oscillations & Waves]], [[Newtonian Mechanics]]
**Metodi:** [[Hooke's Law (metodo)|Hooke's Law]], [[Differential Equations (metodo)|Differential Equations]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Rope-String (object)|Rope-String]]


<div class="qlang-split" data-lang="it"></div>

**Corda elastica rotante [10 punti]** — Prof. Dr. Alexei Lyulin

Una perlina di massa $M$ è attaccata all'estremità di una corda elastica di massa $m$, la cui lunghezza a riposo (non deformata) è $L_0$. La corda con la perlina ruota in un piano orizzontale, con una certa velocità angolare $\omega$, attorno a un asse che passa per l'altra estremità della corda. La perlina scivola su una superficie liscia; la corda non si incurva. L'allungamento aggiuntivo della corda dovuto alla variazione della sua sezione $S$ si può trascurare. La corda segue la legge di Hooke per qualsiasi deformazione e il suo modulo di Young è $E$.

1. *[7 punti]*: Come dipende dalla velocità angolare $\omega$ la distanza $L$ fra l'asse di rotazione e la perlina?

2. *[3 punti]*: Analizza questa dipendenza per una rotazione lenta ($\omega \to 0$). Scrivi l'equazione da cui si può calcolare la velocità angolare critica $\omega_{\mathrm{cr}}$ (per cui $L \to \infty$).

**Fine del problema.**

**Fonte:** [Question booklet (PDF)](https://plancks.uk/wp-content/uploads/2026/12/PLANCKS-2026-Eindhoven-Questions.pdf)

**Topic:** [[Oscillations & Waves|Oscillazioni e onde]], [[Newtonian Mechanics|Meccanica newtoniana]]
**Metodi:** [[Hooke's Law (metodo)|Legge di Hooke]], [[Differential Equations (metodo)|Equazioni differenziali]]
**Competenze:** [[Physical Reasoning (competenza)|Ragionamento fisico]]
**Objects:** [[Rope-String (object)|Fune]]



<span class="atom-split" id="q08" data-atom="q08" data-title="PLANCKS 2026 — Problema 8" data-tags="kg/prova,paese/International,comp/PLANCKS,tipo-gara/squadre,livello/universitario,difficolta/5,multidisciplina/mono,topic/modern-quantum-physics,argomento/fisica-moderna"></span>

<div class="qlang-switch" data-default="en"></div>



WAVE FUNCTION COLLAPSE
How can you derive the variance of the mechanical displacement, ⟨x2⟩, from equation 4 and a measured mechanical
noise spectrum?
End of question.
17

===== PAGE 18 =====
9
OPTICAL WAVEGUIDING PRINCIPLES
9

**Fonte:** [Question booklet (PDF)](https://plancks.uk/wp-content/uploads/2026/12/PLANCKS-2026-Eindhoven-Questions.pdf)

**Topic:** [[Modern-Quantum Physics]]
**Metodi:** [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** —


<div class="qlang-split" data-lang="it"></div>

**Collasso della funzione d'onda [10 punti]** — Prof. Dr. Gesa Welker

Ricercatori di tutto il mondo cercano di trovare i limiti della Meccanica Quantistica, per esempio verificando sperimentalmente i modelli di collasso della funzione d'onda. Consideriamo un risonatore meccanico usato in un esperimento di questo tipo. Esso si può descrivere con l'hamiltoniana

$$
H = \hbar\Omega_m \hat{b}^\dagger \hat{b} + \frac{1}{2}\hbar\Omega_m, \tag{2}
$$

dove $\Omega_m$ è la frequenza di risonanza meccanica del modo fondamentale del risonatore e $\hat{b}^\dagger$ e $\hat{b}$ sono gli operatori di creazione e di distruzione dei fononi, con

$$
\hat{b} = \sqrt{\frac{m\Omega_m}{2\hbar}}\left(\hat{x} + \frac{i}{m\Omega_m}\hat{p}\right) \tag{3}
$$

e $\hat{b}^\dagger$ il suo complesso coniugato. $m$ è la massa del risonatore.

1. *[2 punti]*: Spiega qualitativamente (in 1-2 frasi) che cos'è il collasso della funzione d'onda. Poi indica 2 possibili cause del collasso della funzione d'onda. Per ciascuna di queste cause, quali sono le conseguenze per i fondamenti della Fisica?

2. *[3 punti]*: Per alcuni esperimenti sul collasso della funzione d'onda, il risonatore deve essere raffreddato fino al suo stato fondamentale quantomeccanico. Usando il teorema di equipartizione, calcola la temperatura efficace che il risonatore deve avere per trovarsi nello stato fondamentale quantomeccanico.

3. *[3 punti]*: Usando l'equazione 3, calcola l'ampiezza delle fluttuazioni di punto zero del risonatore. Quali sono le implicazioni di questo valore per la misura di sovrapposizioni quantomeccaniche nella posizione?

4. *[2 punti]*: In alcuni modelli di collasso (per esempio il cosiddetto modello CSL), il collasso della funzione d'onda produce calore, che si manifesta come rumore aggiuntivo nello spostamento del risonatore. Questo rumore può fluttuare ed essere diverso a seconda della frequenza. Gli esperimenti misurano quindi lo spettro del rumore meccanico del risonatore; vedi la Figura 5 come esempio. La densità spettrale del rumore di spostamento è definita come trasformata di Fourier dell'autocorrelazione dello spostamento

*Figura 5 (nel PDF ufficiale): spettro del rumore meccanico del risonatore, $S_{xx}(\omega)$ con un picco in $\Omega_m$; grafico adattato da arXiv:1303.0733v1.*

$$
S_{xx}(\omega) \equiv \int_{\infty}^{-\infty} \langle x(t)x(0)\rangle e^{i\omega t}\,\mathrm{d}t \tag{4}
$$

*Nota (fonte): nell'eq. (4) del PDF gli estremi di integrazione risultano invertiti rispetto alle equazioni precedenti; riportata come nel PDF. Risultato finale riportato come nel PDF.*

Come si può ricavare la varianza dello spostamento meccanico, $\langle x^2\rangle$, dall'equazione 4 e da uno spettro del rumore meccanico misurato?

**Fine del problema.**

**Fonte:** [Question booklet (PDF)](https://plancks.uk/wp-content/uploads/2026/12/PLANCKS-2026-Eindhoven-Questions.pdf)

**Topic:** [[Modern-Quantum Physics|Fisica moderna e quantistica]]
**Metodi:** [[Approximation & Series Expansion (metodo)|Approssimazione e sviluppo in serie]]
**Competenze:** [[Physical Reasoning (competenza)|Ragionamento fisico]]
**Objects:** —



<span class="atom-split" id="q09" data-atom="q09" data-title="PLANCKS 2026 — Problema 9" data-tags="kg/prova,paese/International,comp/PLANCKS,tipo-gara/squadre,livello/universitario,difficolta/4,multidisciplina/multi,topic/geometric-optics,topic/wave-optics,argomento/ottica"></span>

<div class="qlang-switch" data-default="en"></div>



Optical waveguiding principles [5 points]
Prof. Dr. Oded Raz
A planar optical waveguide has a core (film) refractive index nf. On one side (or symmetrically both sides, if you prefer)
the core is surrounded by N cladding layers.
The refractive index of cladding layer k is nk and its thickness is dk for
k = 1, 2, . . . , N. Beyond the last layer is a semi-infinite external medium (the ”outer cladding”) with refractive index nN+1.
The launch medium has reflective index n0 (often n0 = 1 for air).
Figure 6: An example of the setup.
Assume nf > nk for all cladding layers so that guidance by total internal reflection is possible. In the simplest single-cladding
case, the critical angle condition is θc = sin-1(n1/nf).
The beam enters the waveguide through the input facet at an angle θ0 (in medium n0) measured relative to the facet normal.
1. [1.5 points]: As a warmup, assume a single cladding layer. Using Snell’s law and total internal reflection, show that
the maximum acceptance half-angle satisties
θmax = sin-1


q
n2
f -n2
1
n0


and define the numerical aperture
NA = n0 sin(θmax) =
q
n2
f -n2
1.
(These are the standard ray-optics acceptance-angle/NA relations).
2. [3.5 points]: Now assume N cladding layers that are optically thick enough (or the field penetration is negligible) so
that no frustrated-tir tunneling occurs through the multilayer stack. In that case, the multilayer cladding behaves (for
confinement purposes) like an effective semi-infinite cladding whose index is the largest index encountered outside the
core:
nclad, max = max{n1, n2, . . . , nN+1}.
Show that a closed-form estimate for the acceptance angle is
θmax ≈sin-1


q
n2
f -n2
clad, max
n0


and therefore
NA ≈
q
n2
f -n2
clad, max.
End of question.
18

**Fonte:** [Question booklet (PDF)](https://plancks.uk/wp-content/uploads/2026/12/PLANCKS-2026-Eindhoven-Questions.pdf)

**Topic:** [[Geometric Optics]], [[Wave Optics]]
**Metodi:** [[Snell's Law (metodo)|Snell's Law]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** —


<div class="qlang-split" data-lang="it"></div>

**Principi della guida d'onda ottica [5 punti]** — Prof. Dr. Oded Raz

Una guida d'onda ottica planare ha un **nucleo** (film) di indice di rifrazione $n_f$. Da un lato (o simmetricamente da entrambi i lati, se preferisci) il nucleo è circondato da $N$ strati di rivestimento (*cladding*). L'indice di rifrazione dello strato di rivestimento $k$ è $n_k$ e il suo spessore è $d_k$, per $k = 1, 2, \dots, N$. Oltre l'ultimo strato c'è un mezzo esterno semi-infinito (il «rivestimento esterno») con indice di rifrazione $n_{N+1}$. Il mezzo di ingresso ha indice di rifrazione $n_0$ (spesso $n_0 = 1$ per l'aria).

*Figura 6 (nel PDF ufficiale): un esempio della configurazione (aria $n_0 = 1$, angolo di ingresso $\theta_0$, guida d'onda $n_f$, strati $n_1, n_2, n_3, \dots$).*

Supponi $n_f > n_k$ per tutti gli strati di rivestimento, così che sia possibile la guida per riflessione totale interna. Nel caso più semplice, con un solo strato di rivestimento, la condizione dell'angolo critico è $\theta_c = \sin^{-1}(n_1/n_f)$.

Il fascio entra nella guida d'onda attraverso la faccia di ingresso con un angolo $\theta_0$ (nel mezzo $n_0$) misurato rispetto alla normale alla faccia.

1. *[1,5 punti]*: Per riscaldarti, supponi un solo strato di rivestimento. Usando la legge di Snell e la riflessione totale interna, mostra che il **semiangolo massimo di accettanza** soddisfa

$$\theta_{\max} = \sin^{-1}\left(\frac{\sqrt{n_f^2 - n_1^2}}{n_0}\right)$$

e definisci l'apertura numerica

$$\mathrm{NA} = n_0 \sin(\theta_{\max}) = \sqrt{n_f^2 - n_1^2}.$$

(Sono le relazioni standard dell'ottica geometrica per l'angolo di accettanza e l'apertura numerica.)

2. *[3,5 punti]*: Supponi ora $N$ strati di rivestimento abbastanza spessi otticamente (o con penetrazione del campo trascurabile) da non avere effetto tunnel per riflessione totale frustrata attraverso la pila multistrato. In tal caso il rivestimento multistrato si comporta (ai fini del confinamento) come un rivestimento semi-infinito efficace il cui indice è il massimo indice che si incontra fuori dal nucleo:

$$n_{\mathrm{clad,\,max}} = \max\{n_1, n_2, \dots, n_{N+1}\}.$$

Mostra che una stima in forma chiusa dell'angolo di accettanza è

$$\theta_{\max} \approx \sin^{-1}\left(\frac{\sqrt{n_f^2 - n_{\mathrm{clad,\,max}}^2}}{n_0}\right)$$

e quindi

$$\mathrm{NA} \approx \sqrt{n_f^2 - n_{\mathrm{clad,\,max}}^2}.$$

**Fine del problema.**

**Fonte:** [Question booklet (PDF)](https://plancks.uk/wp-content/uploads/2026/12/PLANCKS-2026-Eindhoven-Questions.pdf)

**Topic:** [[Geometric Optics|Ottica geometrica]], [[Wave Optics|Ottica ondulatoria]]
**Metodi:** [[Snell's Law (metodo)|Legge di Snell]]
**Competenze:** [[Physical Reasoning (competenza)|Ragionamento fisico]]
**Objects:** —
