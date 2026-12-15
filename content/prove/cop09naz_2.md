---
title: OII 2009 Nazionale
tipo: prova
tags:
  - kg/prova
description: >-
  OII 2009 Nazionale: 4 quesiti (Italia). Argomenti principali: Geometric
  Optics, Astrophysics, Conservation of Momentum.
---
<div class="atom-reader" data-prova="cop09naz_2"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="OII 2009 Nazionale — Problema 1" data-tags="kg/prova,nazione/italia,tipo-gara/individuale,livello/nazionale,difficolta/4,multidisciplina/bi,topic/astrophysics,topic/geometric-optics,object/mirror,object/satellite,object/star"></span>

<div class="qlang-switch" data-default="it"></div>



**La Luna di Galileo** — 75 Punti

Nella prima giornata del *Dialogo sui massimi sistemi* Galileo contrasta l'idea che la superficie della Luna sia riflettente (tersa) come uno specchio, affermando che in quel caso la Luna dovrebbe apparire scura e non chiara. Dice Salviati:

> Conforme è sicuramente la Luna alla Terra nella figura, la quale indubitabilmente è sferica, come di necessità si conclude dal vedersi il suo disco perfettamente circolare […]. Secondariamente, ella è, come la Terra, per se stessa oscura ed opaca, per la quale opacità è atta a ricevere ed a ripercuotere il lume del Sole, il che, quando ella non fusse tale, far non potrebbe.
>
> Noi cerchiamo, signor Simplicio, se per fare una reflession di lume simile a quello che ci vien dalla Luna, sia necessario che la superficie da cui vien la reflessione sia così tersa e liscia come di uno specchio, o pur sia più accomodata una superficie non tersa e non liscia, ma aspra e mal pulita. Ora, quando a noi venisser due reflessioni, una più lucida e l'altra meno, da due superficie opposteci, io vi domando, qual delle due superficie voi credete che si rappresentasse a gli occhi nostri più chiara e qual più oscura.

*(Citazione da: G. Galilei, *Dialogo sopra i due massimi sistemi del mondo*, Giornata prima, in *Le opere di Galileo Galilei*, Edizione Nazionale a cura di A. Favaro, vol. VII, Firenze 1897, pp. 87 e 96.)*

Si ipotizzi dunque che la superficie della Luna sia di forma perfettamente sferica e riflettente come uno specchio; in fase di plenilunio — cioè quando Sole, Terra e Luna sono approssimativamente allineati in questo ordine — guardando la Luna si vedrebbe l'immagine virtuale del Sole, prodotta da uno specchio sferico.

1. Quale sarebbe, in questa situazione, il diametro angolare dell'immagine (virtuale) del Sole prodotta dalla Luna, per un osservatore terrestre?

2. Stimando che porzione di superficie lunare apparirebbe luminosa, vista da Terra al momento del plenilunio, come vedrebbe la Luna un osservatore terrestre?

La scala delle magnitudini stellari — storicamente legata alla prima classificazione fatta da Tolomeo — è una funzione logaritmica del flusso luminoso raccolto dal rivelatore; più precisamente:

$$m(\Phi) = m_0 - 2{,}5 \log_{10}(\Phi/\Phi_0)$$

dove $m_0$ è la magnitudine di riferimento di una stella il cui flusso luminoso sia $\Phi_0$; notare che quanto più un oggetto è luminoso tanto minore è la magnitudine (che può assumere anche valori negativi); notare anche che la differenza tra le magnitudini di due oggetti è legata al rapporto inverso dei rispettivi flussi luminosi. Così mentre Vega ($\alpha$ Lyrae) ha magnitudine circa 0, la stella più luminosa dopo il Sole (Sirio, $\alpha$ Canis Majoris) ha magnitudine $-1{,}45$, Venere può arrivare a magnitudine $-4{,}9$ e il Sole ha magnitudine (integrata*) $-26{,}74$.

3. Calcolare la magnitudine integrata della Luna sempre nell'ipotesi che la sua superficie fosse perfettamente sferica e riflettente, trattando l'immagine virtuale del Sole come una sorgente che emette la stessa quantità di luce in ogni direzione (cioè isotropa).

In realtà la magnitudine integrata della Luna è maggiore di quella trovata sopra perché la luce viene in parte assorbita. Nel caso della Luna occorre anche tenere presente che la superficie non diffonde la luce solare in modo uniforme (isotropo) così che al plenilunio la superficie appare circa 6 volte più luminosa della media.

In astronomia si chiama **albedo** di un corpo opaco (pianeta, satellite, asteroide...), la frazione di luce incidente che non viene assorbita dalla superficie. Se poi l'assorbimento nel visibile è indipendente dalla lunghezza d'onda, come grosso modo accade per la Luna, una superficie illuminata dal Sole appare bianca quando il suo albedo è uguale a uno, di colore grigio chiaro, medio, scuro, al decrescere dell'albedo, fino al nero quando l'albedo è pari a zero.

4. Nelle ipotesi dette, sapendo che la magnitudine integrata della Luna al plenilunio è uguale a $-12{,}7$, se ne stimi l'albedo e si dica di che colore è la superficie lunare.

**Dati:** Distanza Terra–Luna $D = 384\,000\ \text{km}$, pari a circa $1/400$ della distanza Terra–Sole; diametro angolare apparente del Sole e della Luna visti da Terra (sono circa uguali): $\varepsilon \approx 32'$.

*Per le sorgenti estese la magnitudine integrata è quella che avrebbe una sorgente puntiforme che emettesse la stessa quantità di luce.

---

**Topic:** [[Astrophysics]], [[Geometric Optics]]
**Metodi:** [[Ray Tracing (metodo)|Ray Tracing]], [[Order-of-Magnitude Estimation (metodo)|Order-of-Magnitude Estimation]], [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Mirror (object)|Mirror]], [[Satellite (object)|Satellite]], [[Star (object)|Star]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1btDpMJcBYrR_j10hqAfKrA9W9skJQFue/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/1KYrLQCYFAmoEljGQ_b1iwf5PJpPGiwO1/view)


<div class="qlang-split" data-lang="en"></div>

**Galileo's Moon** — 75 Points

On the first day of the *Dialogue Concerning the Two Chief World Systems*, Galileo opposes the idea that the surface of the Moon is reflective (polished) like a mirror, stating that in that case the Moon should appear dark and not bright. Salviati says:

> Conforme è sicuramente la Luna alla Terra nella figura, la quale indubitabilmente è sferica, come di necessità si conclude dal vedersi il suo disco perfettamente circolare […]. Secondariamente, ella è, come la Terra, per se stessa oscura ed opaca, per la quale opacità è atta a ricevere ed a ripercuotere il lume del Sole, il che, quando ella non fusse tale, far non potrebbe.
>
> Noi cerchiamo, signor Simplicio, se per fare una reflession di lume simile a quello che ci vien dalla Luna, sia necessario che la superficie da cui vien la reflessione sia così tersa e liscia come di uno specchio, o pur sia più accomodata una superficie non tersa e non liscia, ma aspra e mal pulita. Ora, quando a noi venisser due reflessioni, una più lucida e l'altra meno, da due superficie opposteci, io vi domando, qual delle due superficie voi credete che si rappresentasse a gli occhi nostri più chiara e qual più oscura.

> *[English translation, literal:]*
>
> *The Moon surely conforms to the Earth in shape, which is undoubtedly spherical, as is necessarily concluded from seeing its disc perfectly circular […]. Secondly, it is, like the Earth, in itself dark and opaque, and by this opacity it is able to receive and to throw back the light of the Sun, which, if it were not such, it could not do.*
>
> *We are inquiring, Signor Simplicio, whether, to produce a reflection of light similar to that which comes to us from the Moon, it is necessary that the surface from which the reflection comes should be as polished and smooth as that of a mirror, or whether a surface that is not polished and not smooth, but rough and badly polished, is more suitable. Now, if two reflections came to us, one brighter and the other less so, from two surfaces set before us, I ask you which of the two surfaces you think would present itself to our eyes as brighter and which as darker.*

*Source: G. Galilei, Dialogue Concerning the Two Chief World Systems, First Day, in Le opere di Galileo Galilei, Edizione Nazionale, ed. A. Favaro, vol. VII, Florence 1897, pp. 87 and 96.*

Let us therefore suppose that the surface of the Moon is perfectly spherical in shape and reflective like a mirror; at full moon — that is, when Sun, Earth and Moon are approximately aligned in this order — looking at the Moon one would see the virtual image of the Sun, produced by a spherical mirror.

1. What would be, in this situation, the angular diameter of the (virtual) image of the Sun produced by the Moon, for an observer on Earth?

2. Estimating what portion of the lunar surface would appear bright, seen from Earth at the moment of full moon, how would an observer on Earth see the Moon?

The scale of stellar magnitudes — historically linked to the first classification made by Ptolemy — is a logarithmic function of the luminous flux collected by the detector; more precisely:

$$m(\Phi) = m_0 - 2.5 \log_{10}(\Phi/\Phi_0)$$

where $m_0$ is the reference magnitude of a star whose luminous flux is $\Phi_0$; note that the brighter an object is, the smaller the magnitude (which can also take negative values); note also that the difference between the magnitudes of two objects is related to the inverse ratio of the respective luminous fluxes. Thus, while Vega ($\alpha$ Lyrae) has magnitude about 0, the brightest star after the Sun (Sirius, $\alpha$ Canis Majoris) has magnitude $-1.45$, Venus can reach magnitude $-4.9$ and the Sun has (integrated*) magnitude $-26.74$.

3. Calculate the integrated magnitude of the Moon, still under the hypothesis that its surface were perfectly spherical and reflective, treating the virtual image of the Sun as a source that emits the same amount of light in every direction (that is, isotropic).

In reality the integrated magnitude of the Moon is greater than the one found above because the light is partly absorbed. In the case of the Moon one must also keep in mind that the surface does not scatter sunlight uniformly (isotropically), so that at full moon the surface appears about 6 times brighter than average.

In astronomy, the **albedo** of an opaque body (planet, satellite, asteroid...) is the fraction of incident light that is not absorbed by the surface. If, moreover, the absorption in the visible is independent of the wavelength, as roughly happens for the Moon, a surface illuminated by the Sun appears white when its albedo is equal to one, of light, medium or dark grey colour as the albedo decreases, down to black when the albedo is equal to zero.

4. Under the stated hypotheses, knowing that the integrated magnitude of the Moon at full moon is equal to $-12.7$, estimate its albedo and say what colour the lunar surface is.

**Data:** Earth–Moon distance $D = 384\,000\ \text{km}$, equal to about $1/400$ of the Earth–Sun distance; apparent angular diameter of the Sun and of the Moon as seen from Earth (they are about equal): $\varepsilon \approx 32'$.

*For extended sources, the integrated magnitude is the one that a point source emitting the same amount of light would have.

**Topic:** [[Astrophysics]], [[Geometric Optics]]
**Metodi:** [[Ray Tracing (metodo)|Ray Tracing]], [[Order-of-Magnitude Estimation (metodo)|Order-of-Magnitude Estimation]], [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Mirror (object)|Mirror]], [[Satellite (object)|Satellite]], [[Star (object)|Star]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1btDpMJcBYrR_j10hqAfKrA9W9skJQFue/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/1KYrLQCYFAmoEljGQ_b1iwf5PJpPGiwO1/view)



<span class="atom-split" id="q02" data-atom="q02" data-title="OII 2009 Nazionale — Problema 2" data-tags="kg/prova,nazione/italia,tipo-gara/individuale,livello/nazionale,difficolta/4,multidisciplina/bi,topic/geometric-optics,topic/wave-optics"></span>

<div class="qlang-switch" data-default="it"></div>



**Fasci colorati** — 50 Punti

Un fascio di luce perfettamente collimato e del diametro di $1{,}00\ \text{mm}$ incide con angolo di incidenza $\theta_i = 50°00'$ dall'aria su una lastra piana di vetro di spessore $t = 100\ \text{mm}$, e subisce una rifrazione per cui nel vetro si propaga con angolo di rifrazione $\theta_r$. L'indice di rifrazione $n$ del vetro dipende dalla lunghezza d'onda $\lambda$ della radiazione nel vuoto secondo la relazione:

$$n = a + \frac{b}{\lambda^2}$$

dove $a$ e $b$ sono costanti. L'indice di rifrazione dell'aria si può porre uguale a 1.

Se il fascio di luce proviene da un laser ad argon di lunghezza d'onda nel vuoto $\lambda = 546{,}1\ \text{nm}$, si osserva che l'indice di rifrazione del vetro vale $1{,}480$, mentre usando un laser a semiconduttore con lunghezza d'onda nel vuoto $\lambda = 689{,}4\ \text{nm}$, l'indice di rifrazione del vetro risulta $1{,}452$.

1. Nel caso del laser ad argon, calcolare la lunghezza d'onda, la velocità di propagazione e la frequenza della radiazione nel vetro.

Si utilizza poi, al posto dei laser, un fascio di luce bianca con le stesse caratteristiche geometriche ma di lunghezza d'onda nel vuoto compresa fra 400 e 750 nm. La radiazione subisce allora una dispersione, e dopo aver attraversato lo spessore della lastra emerge in un'area di forma allungata.

2. Trovare l'indice di rifrazione del vetro ai due estremi, rosso e violetto, della radiazione bianca.

3. Calcolare la distanza tra i punti centrali in cui — dopo la lastra — emergono la luce rossa e quella violetta; quanto è la dimensione massima dell'area allungata che riceve luce sulla superficie posteriore della lastra di vetro?

Un osservatore — accertatosi di non correre rischi (*) — vuol esaminare la propagazione della luce ponendo la pupilla di un occhio esattamente sull'asse:
- (a) del fascio riflesso dalla prima superficie;
- (b) del fascio trasmesso dalla lastra;
- (c) del fascio che riemerge dalla lastra dallo stesso lato della sorgente, dopo essersi riflesso sulla seconda superficie della lastra.

4. Dire che cosa vede l'osservatore in ciascuno dei tre casi.

5. Negli stessi tre casi, dire se, mantenendo sempre la pupilla dell'occhio al centro esatto dei fasci, si nota qualche variazione di colore a seconda che la pupilla sia adattata a poca luce (diametro circa $6\ \text{mm}$) oppure a molta luce (diametro circa $2\ \text{mm}$). Si giustifichino le risposte nei singoli casi.

**Dato numerico:** per la velocità della luce nel vuoto si utilizzi il valore più accurato: $c = 2{,}997 \times 10^8\ \text{m\,s}^{-1}$.

(*) ATTENZIONE: MAI guardare in questo modo il fascio di un laser (anche di un piccolo puntatore) né quello di una luce intensa!

---

**Topic:** [[Geometric Optics]], [[Wave Optics]]
**Metodi:** [[Snell's Law (metodo)|Snell's Law]], [[Ray Tracing (metodo)|Ray Tracing]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** —
**Fonte:** [Testo (PDF) — p.2](https://drive.google.com/file/d/1btDpMJcBYrR_j10hqAfKrA9W9skJQFue/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/1KYrLQCYFAmoEljGQ_b1iwf5PJpPGiwO1/view)


<div class="qlang-split" data-lang="en"></div>

**Colored Bands** — 50 Points

A perfectly collimated light beam with a diameter of $1{,}00\ \text{mm}$ strikes a flat glass plate of thickness $t = 100\ \text{mm}$ from air at an angle of incidence $\theta_i = 50°00'$ and undergoes refraction, so that within the glass it propagates at a refraction angle of $\theta_r$. The refractive index $n$ of the glass depends on the wavelength $\lambda$ of the radiation in vacuum according to the relation:

$$n = a + \frac{b}{\lambda^2}$$

where $a$ and $b$ are constants. The refractive index of air can be taken as 1.

If the light beam comes from an argon laser with a vacuum wavelength of $\lambda = 546{,}1\ \text{nm}$, it is observed that the refractive index of the glass is $1{,}480$, whereas when a semiconductor laser with a vacuum wavelength of $\lambda = 689{,}4\ \text{nm}$ is used, the refractive index of the glass is $1{,}452$.

1. For the argon laser, calculate the wavelength, the propagation speed, and the frequency of the radiation in glass.

Then, instead of lasers, a beam of white light is used; it has the same geometric characteristics but a wavelength in vacuum ranging from 400 to 750 nm. The radiation then undergoes dispersion, and after passing through the thickness of the plate, it emerges in an elongated area.

2. Find the refractive index of the glass at the two extremes—red and violet—of white radiation.

3. Calculate the distance between the central points at which, after the plate, the red and violet light emerge; what is the maximum size of the elongated area on the rear surface of the glass plate that receives light?

An observer—having made sure that they are not taking any risks (*)—wants to examine the propagation of light by placing the pupil of one eye exactly on the axis:
- (a) of the beam reflected by the first surface;
- (b) of the beam transmitted by the plate;
- (c) of the beam that emerges from the plate on the same side as the source after reflecting off the second surface of the plate.

4. State what the observer sees in each of the three cases.

5. In the same three cases, state whether, while always keeping the pupil of the eye exactly at the center of the beams, any colour variation is observed depending on whether the pupil is adapted to low light (diameter approximately $6\ \text{mm}$) or to bright light (diameter approximately $2\ \text{mm}$). Justify the answers in each individual case.

**Numerical value:** For the speed of light in a vacuum, use the most accurate value: $c = 2{,}997 \times 10^8\ \text{m\,s}^{-1}$.

(*) WARNING: NEVER look at a laser beam (even that of a small pointer) or at the beam of a bright light in this way!

---

**Topic:** [[Geometric Optics]], [[Wave Optics]]
**Metodi:** [[Snell's Law (metodo)|Snell's Law]], [[Ray Tracing (metodo)|Ray Tracing]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** —
**Fonte:** [Testo (PDF) — p.2](https://drive.google.com/file/d/1btDpMJcBYrR_j10hqAfKrA9W9skJQFue/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/1KYrLQCYFAmoEljGQ_b1iwf5PJpPGiwO1/view)



<span class="atom-split" id="q03" data-atom="q03" data-title="OII 2009 Nazionale — Problema 3" data-tags="kg/prova,nazione/italia,tipo-gara/individuale,livello/nazionale,difficolta/4,multidisciplina/bi,topic/newtonian-mechanics,topic/conservation-of-momentum,object/cart,object/ball,object/magnet"></span>

<div class="qlang-switch" data-default="it"></div>



**Il volo della pallina** — 75 Punti

Su un piano orizzontale, un carrello si muove con attrito trascurabile verso destra, sotto l'azione di una forza costante $\vec{F}$ orizzontale, di modulo non noto. Sul carrello c'è un'asta verticale su cui è montata un'elettrocalamita che sorregge una pallina di acciaio. La massa delle ruote è trascurabile.

L'elettrocalamita può essere azionata a distanza con un telecomando e dunque la pallina può essere fatta cadere a piacimento. In un certo istante del moto, si aziona il telecomando e si osserva la pallina cadere ad una distanza $x_0$ dal piede dell'asta.

Sono note:
- la distanza tra la pallina e il carrello: $h_0 = 25{,}0\ \text{cm}$;
- la massa del carrello: $M = 200{,}0\ \text{g}$;
- la massa della pallina: $m = 40{,}0\ \text{g}$;
- $x_0 = 10{,}0\ \text{cm}$.

1. Da questi dati determinare il valore numerico dell'accelerazione del carrello prima ($a$) e dopo ($a'$) il rilascio della pallina.

La velocità del carrello al momento del rilascio della pallina sia $v_0 = 1{,}50\ \text{m\,s}^{-1}$.

2. Sapendo che l'urto della pallina sul carrello è completamente anelastico e che dura $5\ \text{ms}$, determinare la velocità del carrello al termine dell'urto.

L'esperimento viene ripetuto eliminando la forza esterna e inclinando il tavolo di un angolo $\alpha$ rispetto all'orizzontale, tale che il sistema carrello+pallina, a causa della gravità, senta una forza $\vec{F}'$ parallela al piano, di modulo uguale alla forza $\vec{F}$. Il dispositivo di rilascio lascia cadere la pallina nell'istante in cui il carrello inizia a muoversi.

3. Dire se — ed eventualmente come — cambia il punto in cui la pallina cade sul piano del carrello.

4. Determinare la velocità del carrello subito dopo l'impatto con la pallina, supponendo che anche in questo caso l'urto duri $5\ \text{ms}$.

---

**Topic:** [[Newtonian Mechanics]], [[Conservation of Momentum]]
**Metodi:** [[Kinematic Equations (metodo)|Kinematic Equations]], [[Impulse-Momentum Theorem (metodo)|Impulse-Momentum Theorem]], [[Free-Body Diagram (metodo)|Free-Body Diagram]], [[Conservation of Momentum (metodo)|Conservation of Momentum]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Cart (object)|Cart]], [[Ball (object)|Ball]], [[Magnet (object)|Magnet]]
**Fonte:** [Testo (PDF) — p.3](https://drive.google.com/file/d/1btDpMJcBYrR_j10hqAfKrA9W9skJQFue/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/1KYrLQCYFAmoEljGQ_b1iwf5PJpPGiwO1/view)


<div class="qlang-split" data-lang="en"></div>

The ball flight of the ball

On a horizontal plane, a cart moves with negligible right-hand friction under the action of a constant horizontal force $\vec{F}$ of unknown shape. On the cart is a vertical axle mounted on which an electrocalamite holds a steel ball. The mass of the wheels is negligible.

The electrocamite can be remotely operated with a remote control and thus the ball can be dropped at will. At a certain moment of the motorcycle, the remote control is actuated and the ball is observed falling at a distance $x_0$ from the foot of the axle.

They are known:
- the distance between the ball and the cart: $h_0 = 25{,}0\ \text{cm}$;
- the mass of the cart: $M = 200{,}0\ \text{g}$;
- ball mass: $m = 40{,}0\ \text{g}$;
- $x_0 = 10{,}0\ \text{cm}$.

1. From these data determine the numerical value of the cart acceleration before ($a$) and after ($a'$) the ball is released.

The cart speed at the time of release of the ball shall be $v_0 = 1{,}50\ \text{m\,s}^{-1}$.

2. Knowing that the ball's impact on the cart is completely ring-like and lasts $5\ \text{ms}$, determine the cart's speed at the end of the impact.

The experiment is repeated by eliminating the external force and tilting the table at an angle $\alpha$ from the horizontal, such that the cart + ball system, due to gravity, feels a force $\vec{F}'$ parallel to the plane, of a modulus equal to the force $\vec{F}$. The release device drops the ball the moment the cart starts moving.

3. Say if and how  possibly changes the point where the ball falls on the cart plane.

4. Determine the speed of the cart immediately after impact with the ball, assuming that the impact is $5\ \text{ms}$ strong again.

---

**Topic:** [[Newtonian Mechanics]], [[Conservation of Momentum]]
**Metodi:** [[Kinematic Equations (metodo)|Kinematic Equations]], [[Impulse-Momentum Theorem (metodo)|Impulse-Momentum Theorem]], [[Free-Body Diagram (metodo)|Free-Body Diagram]], [[Conservation of Momentum (metodo)|Conservation of Momentum]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Cart (object)|Cart]], [[Ball (object)|Ball]], [[Magnet (object)|Magnet]]
**Fonte:** [Testo (PDF) — p.3](https://drive.google.com/file/d/1btDpMJcBYrR_j10hqAfKrA9W9skJQFue/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/1KYrLQCYFAmoEljGQ_b1iwf5PJpPGiwO1/view)



<span class="atom-split" id="q04" data-atom="q04" data-title="OII 2009 Nazionale — Problema 4" data-tags="kg/prova,nazione/italia,tipo-gara/individuale,livello/nazionale,difficolta/4,multidisciplina/mono,topic/electrostatics,object/atom,object/electron"></span>

<div class="qlang-switch" data-default="it"></div>



**Atomo di Litio... alla Thomson** — 100 Punti

Gli studi sulla struttura della materia svolti nell'ultima parte dell'Ottocento mostravano che un atomo contiene un certo numero $Z$ di elettroni pari, circa, alla metà del suo peso atomico $A$. Essendo elettricamente neutro, inoltre, un atomo deve contenere delle cariche positive in numero uguale alle cariche negative. Dai valori di densità tipici dei solidi, dal peso atomico e conoscendo il numero di Avogadro, si poteva stimare la dimensione del raggio atomico.

A cavallo tra otto e novecento, il dibattito sulla struttura atomica era centrato sulla questione della distribuzione delle cariche elettriche in un atomo. J. J. Thomson propose un modello dell'atomo in cui gli elettroni, puntiformi e carichi negativamente, sono localizzati all'interno di una distribuzione continua di carica positiva avente forma sferica di raggio pari al raggio atomico. A causa della loro mutua repulsione, gli elettroni si distribuiscono all'interno dell'atomo in posizioni diverse. Nello stato fondamentale gli elettroni sono fermi nella loro posizione di equilibrio.

Le previsioni di questo modello hanno trovato conferma solo in un limitato insieme di fatti sperimentali, tuttavia il valore storico ed esemplificativo del modello lo rende abbastanza interessante da essere trattato in un problema di elettrostatica.

Secondo il modello di Thomson, un atomo di litio ha 3 elettroni immersi in una sfera omogenea di carica avente carica totale uguale a quella degli elettroni, ma di segno opposto, in modo che l'atomo sia neutro.

1. La densità del litio è $\rho = 0{,}53\ \text{g\,cm}^{-3}$, la massa di una mole di litio è $M = 6{,}941\ \text{g}$. Una stima ragionevole delle dimensioni dell'atomo di litio si ottiene considerando che ogni atomo ha a disposizione lo spazio di una celletta cubica il cui spigolo dà il diametro della sfera carica. Supposto questo, stimare il raggio $R$ di un atomo di litio.

2. Ricavare l'andamento del campo elettrico e del potenziale di una distribuzione sferica di carica positiva, di valore totale $3e$ e raggio $R$, in tutti i punti dello spazio. Valutarne il valore a distanza $r = R$ e tracciare i grafici del modulo del campo e del potenziale in funzione della distanza $r$ dal centro della sfera.

3. Calcolare, secondo il modello di Thomson, a che distanza dal centro della distribuzione positiva si trovano gli elettroni del litio nei due stati di equilibrio possibili e quando l'atomo è ionizzato una volta. Per effettuare i calcoli si assuma che il raggio $R$ della distribuzione omogenea di carica sia lo stesso per l'atomo neutro e per lo ione.

4. Determinare quanta energia è stata fornita all'atomo di litio per ionizzarlo una volta a partire dallo stato con gli elettroni equidistanti tra loro (configurazione di energia totale più bassa).

**Nota:** si consideri che, per formare la sfera di carica positiva, è stata spesa un'energia nota $U_0$ il cui valore numerico, se serve, si calcola utilizzando la relazione:

$$U_0 = \frac{27\, e^2}{20\,\varepsilon_0\, R}$$

**Topic:** [[Electrostatics]]
**Metodi:** [[Gauss's Law (metodo)|Gauss's Law]], [[Electric Potential Method (metodo)|Electric Potential Method]], [[Symmetry Argument (metodo)|Symmetry Argument]], [[Energy Conservation Method (metodo)|Energy Conservation Method]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]]
**Objects:** [[Atom (object)|Atom]], [[Electron (object)|Electron]]
**Fonte:** [Testo (PDF) — p.4](https://drive.google.com/file/d/1btDpMJcBYrR_j10hqAfKrA9W9skJQFue/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/1KYrLQCYFAmoEljGQ_b1iwf5PJpPGiwO1/view)


<div class="qlang-split" data-lang="en"></div>

The Lithium atom is a chemical element. The following table shows the results of the tests:

Studies on the structure of matter in the late 19th century showed that an atom contains a certain number of electrons $Z$ equal to about half its atomic weight $A$. Furthermore, as an atom is electrically neutral, it must contain positive charges equal to negative charges. From the typical density values of solids, from the atomic weight and knowing Avogadro's number, the size of the atomic radius could be estimated.

Between the eighth and ninth centuries, the debate over atomic structure centered on the question of the distribution of electric charges in an atom. J. J. Thomson proposed a model of the atom in which electrons, point shaped and negatively charged, are located within a continuous distribution of positive charge having a spherical shape of radius equal to the atomic radius. Because of their mutual repulsion, electrons are distributed within the atom in different positions. In the fundamental state the electrons are stationary in their equilibrium position.

The predictions of this model have been confirmed only in a limited set of experimental facts, however the historical and exemplary value of the model makes it interesting enough to be treated in an electrostatic problem.

According to Thomson's model, a lithium atom has 3 electrons immersed in a homogeneous charge sphere with a total charge equal to that of the electrons, but of the opposite sign, so that the atom is neutral.

1. The lithium density is $\rho = 0{,}53\ \text{g\,cm}^{-3}$, the mass of a mole of lithium is $M = 6{,}941\ \text{g}$. A reasonable estimate of the size of the lithium atom is obtained by considering that each atom has the space of a cubic cell whose spindle gives the diameter of the charged sphere. Assuming this, estimate the radius $R$ of a lithium atom.

2. Find the electric field trend and potential of a spherical positive charge distribution, with total value $3e$ and radius $R$, at all points in space. Assess its distance $r = R$ and plot the field module and potential graphs in terms of the distance $r$ from the centre of the sphere.

3. Calculate, according to Thomson's model, how far from the center of the positive distribution are lithium electrons in the two possible equilibrium states and when the atom is ionized once. For the purposes of calculations, the radius $R$ of the homogeneous charge distribution is assumed to be the same for the neutral atom and the ion.

4. Determine how much energy has been provided to the lithium atom to ionize it once it has started from the state with the electrons equidistant from each other (lower total energy configuration).

**Note:** is assumed to have been spent to form the positive charge sphere a known energy $U_0$ whose numerical value, if necessary, is calculated using the ratio:

$$U_0 = \frac{27\, e^2}{20\,\varepsilon_0\, R}$$

**Topic:** [[Electrostatics]]
**Metodi:** [[Gauss's Law (metodo)|Gauss's Law]], [[Electric Potential Method (metodo)|Electric Potential Method]], [[Symmetry Argument (metodo)|Symmetry Argument]], [[Energy Conservation Method (metodo)|Energy Conservation Method]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]]
**Objects:** [[Atom (object)|Atom]], [[Electron (object)|Electron]]
**Fonte:** [Testo (PDF) — p.4](https://drive.google.com/file/d/1btDpMJcBYrR_j10hqAfKrA9W9skJQFue/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/1KYrLQCYFAmoEljGQ_b1iwf5PJpPGiwO1/view)
