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

Strumenti a fiato [10 punti]. 1. [2] Dall'equazione adiabatica e dalle leggi di Newton, l'equazione d'onda per la pressione. 3. [2,5] Dalle prime due proprietà, la nota più grave e i suoi ipertoni. 5. [1,5] Trascurando le riflessioni multiple e tenendo solo i termini lineari in $Z_{\mathrm{end}}$, mostrare il risultato per lo strumento indicato. 6. [0,5] La massa d'aria in un tubo confinato è un componente acustico di impedenza (per unità di lunghezza) come nel PDF. 8. [0,5] Con l'analogia elettrica, un foro di chiave aperto realistico si comporta da filtro passa-alto. Le formule spezzate non sono riscritte.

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

Pilota di Death Race [10 punti]. Il pilota deve evitare l'ostacolo. 2. [2] Sterzare senza frenare: la traiettoria è un arco di circonferenza. 3. [7] Sterzare e insieme frenare con le ruote posteriori; con lo sterzo, la traiettoria è quella del PDF. Le formule spezzate non sono riscritte.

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

Onde gravitazionali di un sistema binario [10 punti]. 3. [2] A differenza di un CCD, non si rivela l'onda gravitazionale tramite l'energia nel modo indicato. 4. [2] Che cosa cambia per l'onda gravitazionale, e come l'energia dipende dalle proprietà indicate. 5. [1,5] Uguagliare il flusso di energia a distanza $d$ al flusso nell'onda, e ricavare come l'ampiezza dipende da quelle grandezze. 7. [1,5] I primi due eventi sono stati misurati da rivelatori a terra (LIGO e Virgo) con bracci della lunghezza indicata nel PDF. Le formule spezzate non sono riscritte.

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

Il processo di Penrose [10 punti]. 2. [0,5] Quale grandezza fisica viene estratta dal buco nero per alimentare la lampadina. 3. [4] Mostrare che l'energia dei prodotti che sfuggono è data dall'espressione stampata. 4. [3] La condizione su $r_0$ perché $E^{(1)}>E^{(0)}$. Se vale, qual è l'energia della seconda particella. 5. [1,5] La particella decade in due fotoni ($\mu_{\mathrm{fin}}=0$). Le formule spezzate non sono riscritte.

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

Corda elastica in rotazione [10 punti]. 1. [7] Come dipende da $\omega$ la distanza $L$ fra l'asse di rotazione e la perlina. 2. [3] Il limite di rotazione lenta ($\omega\to 0$), e l'equazione da cui si ricava la velocità angolare critica. Le formule spezzate non sono riscritte.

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

Collasso della funzione d'onda [10 punti]. 1. [2] In una o due frasi, che cos'è il collasso della funzione d'onda, e due cause possibili. 2. [3] In alcuni esperimenti il risonatore va raffreddato nel suo stato fondamentale quantistico. 3. [3] Dall'equazione 3, l'ampiezza delle fluttuazioni di punto zero del risonatore, e che cosa implica. 4. [2] In alcuni modelli (per esempio CSL) il collasso produce calore. Le formule spezzate non sono riscritte.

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

Principi di guida d'onda ottica [5 punti]. Una guida planare ha un nucleo (film) di indice $n_f$. Da un lato, o in modo simmetrico dai due, il nucleo è circondato da $N$ strati di cladding, di indice $n_k$ e spessore $d_k$. Oltre l'ultimo strato c'è un mezzo esterno semi-infinito di indice $n_{N+1}$. Il mezzo di lancio ha indice $n_0$ (spesso $1$ per l'aria). Si assume $n_f>n_k$ per tutti i cladding, così è possibile la guida per riflessione totale. Nel caso di un solo cladding, $\theta_c=\sin^{-1}(n_1/n_f)$. 1. [1,5] Con un solo cladding, dalla legge di Snell e dalla riflessione totale, mostrare la condizione stampata. Le formule spezzate non sono riscritte. Il PDF non contiene le soluzioni e non nomina una città.

**Fonte:** [Question booklet (PDF)](https://plancks.uk/wp-content/uploads/2026/12/PLANCKS-2026-Eindhoven-Questions.pdf)

**Topic:** [[Geometric Optics|Ottica geometrica]], [[Wave Optics|Ottica ondulatoria]]
**Metodi:** [[Snell's Law (metodo)|Legge di Snell]]
**Competenze:** [[Physical Reasoning (competenza)|Ragionamento fisico]]
**Objects:** —
