---
title: PLANCKS 2019 — Odense
tipo: prova
tags:
  - kg/prova
  - paese/international
  - comp/PLANCKS
description: >-
  PLANCKS 2019 — Odense: 10 quesiti (International, Universitario). Argomenti
  principali: Thermodynamics, Modern-Quantum Physics, Gravitation.
---
<div class="atom-reader" data-prova="plancks_2019"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="PLANCKS 2019 — Odense — Quesito 1" data-tags="kg/prova,paese/International,comp/PLANCKS,topic/thermodynamics,argomento/termodinamica,difficolta/5,multidisciplina/multi,object/gas,topic/chemistry"></span>

<div class="qlang-switch" data-default="en"></div>



**Mono- and Multilayer adsorption**

Adsorption of molecules from the gas phase and onto a solid surface represents an important class of problems in surface physics. To model the process, some assumptions are usually made:

1. The surface has a finite number of identical adsorption sites into which molecules can adsorb.
2. The adsorbed molecules do not interact.
3. Binding is reversible.

First we consider adsorption to form a monolayer on the surface. That is, the formation of multilayers is not allowed. Here $N_0$ is the number of empty surface sites and $N_1$ is the number of occupied sites. The partial pressure of the adsorbate in the gas phase is $p$. The rate constant for adsorption is $k_a$ and the rate constant for desorption is $k_d$. The equilibrium constant is $K = k_a/k_d$.

![[PLANCKS_2019_p1_f1.png]]
*Monolayer adsorption (Langmuir isotherm).*

![[PLANCKS_2019_p1_f2.png]]
*Multilayer adsorption (BET isotherm).*

The rate of adsorption is: $r_a = k_a p N_0$
The rate of desorption is: $r_d = k_d N_1$

**(a, 2 points)** Assume that adsorption has reached equilibrium. Derive an expression for the monolayer surface coverage $\Theta$ in terms of $K$ and $p$. Note that $\Theta$ is defined as the fraction of surface sites occupied by adsorbates:

$$\Theta = \frac{N_1}{N_{\text{sites}}}$$

where $N_{\text{ad}}$ is the number of surface sites having adsorbates and $N_{\text{sites}}$ is the total number of surface sites.

**(b, 2 points)** What is $\Theta$ in the limiting situations of high and low pressures $p$? What is the characteristic pressure $p_{1/2}$ where half of the surface sites are occupied?

Next we consider the situation where adsorbing molecules can form multilayers on the surface.[^1] We define $N_i$ as the number of surface sites having exactly $i$ adsorbates. The same assumptions (1-3) as above are used. In addition we assume that: the rate constants ($k'_a$ and $k'_d$) for adsorption and desorption into the top layer of the surface; (1) determine the equilibrium constant $K' = k'_a/k'_d$ for these top layers and they describe the adsorbate-adsorbate interactions. We therefore define two new rate constants $k'_a$ and $k'_d$ to describe the adsorbate-adsorbate interactions. The equilibrium constant for adsorbate-adsorbate interactions is $K' = k'_a/k'_d$.

[^1]: The model for multilayer adsorption is called the BET isotherm after Stephen Brunauer, Paul Hugh Emmett and Edward Teller: "Adsorption of Gases in Multimolecular Layers", J. Am. Chem. Soc. 1938, 60(2) pp 309-319. DOI = 10.1021/ja01269a023

**(c, 2 points)** Using a recursive argument show that $N_i$ can be written in terms of $N_0$. Show specifically that for $i > 1$:

$$N_i = c(K'p)^i N_0 = c z^i N_0$$

where we have defined $z = K'p$.

**(d, 2 points)** Next we are interested in finding the surface coverage $\Theta$ for multilayer adsorption, where $\Theta = \frac{N_{\text{ad}}}{N_{\text{sites}}}$, with the multilayer definition of $N_{\text{ad}}$. For multilayer adsorption the total number of adsorbed molecules is given as:

$$N_{\text{ad}} = N_1 + 2N_2 + 3N_3 + \ldots = \sum_{i=1}^{\infty} i N_i$$

The total number of surface sites is the sum of sites having all possible numbers of layers (including empty sites):

$$N_{\text{sites}} = N_0 + N_1 + N_2 + N_3 + \ldots = \sum_{i=0}^{\infty} N_i$$

Find expressions for $N_{\text{ad}}$ and $N_{\text{sites}}$ for multilayer adsorption.
Determine the coverage $\Theta$ for multilayer adsorption.

**(e, 2 points)** Give a physical interpretation of the quantities $K'$ and $z$.

**Fonte:** [Testo (PDF) — p.2](https://drive.google.com/file/d/1xKKsuEJdOfO3yw8ACv5XdQhhEeZe6OMX/view)
**Topic:** [[Thermodynamics]], [[Chemistry]]
**Metodi:** [[Statistical Averaging (metodo)|Statistical Averaging]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]], [[Conservation Laws (metodo)|Conservation Laws]], [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Gas (object)|Gas]]


<div class="qlang-split" data-lang="it"></div>

**Adsorbimento monostrato e multistrato**

L'adsorbimento di molecole dalla fase gassosa su una superficie solida rappresenta una classe importante di problemi nella fisica delle superfici. Per modellare il processo, di solito si formulano alcune ipotesi:

1. La superficie presenta un numero finito di siti di adsorbimento identici, nei quali le molecole possono adsorbirsi.
2. Le molecole adsorbite non interagiscono.
3. Il legame è reversibile.

Innanzitutto si considera l'adsorbimento per formare un monostrato sulla superficie. Vale a dire che non è consentita la formazione di multilayer. Qui $N_0$ è il numero di siti superficiali vuoti e $N_1$ è il numero di siti occupati. La pressione parziale dell'adsorbato in fase gassosa è $p$. La costante di velocità dell'adsorbimento è $k_a$ e la costante di velocità della desorbzione è $k_d$. La costante di equilibrio è $K = k_a/k_d$.

![[PLANCKS_2019_p1_f1.png]]
*Adsorbimento monostrato (isoterma di Langmuir).*

![[PLANCKS_2019_p1_f2.png]]
*Adsorbimento multistrato (isoterma di BET).*

La velocità di adsorbimento è: $r_a = k_a p N_0$ La velocità di desorbimento è: $r_d = k_d N_1$

**(a, 2 punti)** Si supponga che l'adsorbimento abbia raggiunto l'equilibrio. Si ricavi un'espressione per la copertura superficiale a monostrato $\Theta$ in funzione di $K$ e $p$. Si noti che $\Theta$ è definito come la frazione di siti superficiali occupati dagli adsorbati:

$$\Theta = \frac{N_1}{N_{\text{sites}}}$$

dove $N_{\text{ad}}$ è il numero di siti superficiali che presentano adsorbati e $N_{\text{sites}}$ è il numero totale di siti superficiali.

**(b, 2 punti)** Che cos'è $\Theta$ nelle situazioni limite di alte e basse pressioni $p$? Qual è la pressione caratteristica $p_{1/2}$ a cui la metà dei siti superficiali è occupata?

Successivamente, consideriamo la situazione in cui le molecole adsorbenti possono formare multistrati sulla superficie.[^1] Definiamo $N_i$ come il numero di siti superficiali che presentano esattamente $i$ adsorbati. Si utilizzano le stesse ipotesi (1-3) di quelle sopra indicate. Inoltre, supponiamo che: le costanti cinetiche ($k'_a$ e $k'_d$) per l'adsorbimento e il desorbimento nello strato superiore della superficie; (1) determinino la costante di equilibrio $K' = k'_a/k'_d$ per questi strati superiori e descrivano le interazioni tra adsorbati. Definiamo pertanto due nuove costanti cinetiche, $k'_a$ e $k'_d$, per descrivere le interazioni tra adsorbati. La costante di equilibrio per le interazioni tra adsorbati è $K' = k'_a/k'_d$.

[^1]: Il modello per l'adsorbimento multistrato è chiamato isoterma BET, dal nome di Stephen Brunauer, Paul Hugh Emmett ed Edward Teller: "Adsorption of Gases in Multimolecular Layers", J. Am. Chem. Soc. 1938, 60(2) pp 309-319. DOI = 10.1021/ja01269a023

**(c, 2 punti)** Utilizzando un argomento ricorsivo, dimostra che $N_i$ può essere espresso in termini di $N_0$. Dimostra in particolare che per $i > 1$:

$$N_i = c(K'p)^i N_0 = c z^i N_0$$

dove abbiamo definito $z = K'p$.

**(d, 2 punti)** Successivamente, siamo interessati a determinare la copertura superficiale $\Theta$ per l'adsorbimento multilivello, dove $\Theta = \frac{N_{\text{ad}}}{N_{\text{sites}}}$, con la definizione multilivello di $N_{\text{ad}}$. Per l'adsorbimento multilivello, il numero totale di molecole adsorbite è dato da:

$$N_{\text{ad}} = N_1 + 2N_2 + 3N_3 + \ldots = \sum_{i=1}^{\infty} i N_i$$

Il numero totale di siti superficiali è la somma dei siti che presentano tutti i possibili numeri di strati (inclusi i siti vuoti):

$$N_{\text{sites}} = N_0 + N_1 + N_2 + N_3 + \ldots = \sum_{i=0}^{\infty} N_i$$

Trova le espressioni per $N_{\text{ad}}$ e $N_{\text{sites}}$ nell'adsorbimento a più strati. Determina il grado di copertura $\Theta$ nell'adsorbimento a più strati.

**(e, 2 punti)** Fornisci un'interpretazione fisica delle grandezze $K'$ e $z$.

**Fonte:** [Testo (PDF) — p.2](https://drive.google.com/file/d/1xKKsuEJdOfO3yw8ACv5XdQhhEeZe6OMX/view)
**Topic:** [[Thermodynamics]], [[Chemistry]]
**Metodi:** [[Statistical Averaging (metodo)|Statistical Averaging]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]], [[Conservation Laws (metodo)|Conservation Laws]], [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Gas (object)|Gas]]



<span class="atom-split" id="q02" data-atom="q02" data-title="PLANCKS 2019 — Odense — Quesito 2" data-tags="kg/prova,paese/International,comp/PLANCKS,topic/modern-quantum-physics,argomento/fisica-moderna,difficolta/5,multidisciplina/multi,object/photon,object/mirror,topic/wave-optics"></span>

<div class="qlang-switch" data-default="en"></div>



**Quantum Optics**

The quantum behavior of light can be observed in extremely simple optics experiments, with probably the simplest being a single beamsplitter. An important consequence of the quantization of light is that single quanta of light - photons - can not simply be split in half in a linear beamsplitter. Quantum mechanics instead describes the probabilities of each individual photon emerging from one of the beamsplitter outputs. This is and already leads to observable results revealing the quantum statistics of photons and allows us to understand the classical Mach-Zehnder interferometer in terms of single photons.

### Exercise 1: The classical beamsplitter

A beamsplitter is simply a partially reflective mirror, where each of the two input ports is broken into a transmitted and a reflected part, as shown in the figure. We consider a lossless beamsplitter with classical inputs $E_1$ and $E_3$. The outputs are then given by

$$
E_2 = RE_1 + TE_3,\qquad E_4 = TE_1 + RE_3,\tag{1}
$$

where $E_i$ are the (complex) amplitudes of the input and output light fields, $R$ is the reflection coefficient, and $T$ the transmission coefficient.

![[PLANCKS_2019_p2_f1.png]]

Energy conservation requires that $|E_1|^2 + |E_3|^2 = |E_2|^2 + |E_4|^2$. Note, that here we consider the intensities, while the reflection and transmission coefficients are defined relative to the field amplitudes.

a) *(1 point)* Show that energy conservation for the case of only one input light field (i.e. $|E_3| = 0$) leads to $|R|^2 + |T|^2 = 1$.

b) *(1 point)* Show that the case of equal field strengths on both inputs (i.e. $E_1 = E_3 = E$) leads to the condition $RT^* + TR^* = 0$.

c) *(1 point)* Show that the above condition leads to an additional phase shift of $\pi/2$ between the fields of the transmitted and reflected components.

### Exercise 2: The QM beamsplitter in braket notation

We now consider the case where the input into the beamsplitter are single photons. Two photon sources, A and B, emit photons into the respective input modes of the beamsplitter, and two detectors, C and D detect photons in the respective output modes. Since the photons are non-interacting and independent of each other, we need to assign each photon $j$ an individual state vector $|x\rangle_j$ where their state $x$ expresses the mode X it is located in. The overall state for $n$ incoming photons in mode A would thus be

$$
|\psi^{(n)}\rangle = |a\rangle_1 |a\rangle_2 \cdots |a\rangle_n,\tag{1}
$$

while a state with photon 1 in mode A and photon 2 in mode B would be

$$
|\psi^{(2)}\rangle = |a\rangle_1 |b\rangle_2,\tag{2}
$$

which is not identical to photon 1 in mode B and photon 2 in mode A

$$
|\psi^{(2)}\rangle = |b\rangle_1 |a\rangle_2.\tag{3}
$$

The beam splitter either transmits or reflects each single photon, with the reflection and transmission coefficients now determining the probability of each outcome. For the case of a loss-free 50/50 beam splitter the output for single photons emitted in mode A and B, described by $|a\rangle$ and $|b\rangle$ respectively, is

$$
|a\rangle \xrightarrow{BS} \frac{1}{\sqrt{2}} (|c\rangle + i|d\rangle),\tag{4}
$$

$$
|b\rangle \xrightarrow{BS} \frac{1}{\sqrt{2}} (i|c\rangle + |d\rangle).\tag{5}
$$

The factors of $i = \sqrt{-1}$ originate from the phase shift induced on reflected photons which you proved in the last exercise.

![[PLANCKS_2019_p2_f2.png]]

a) *(2 points)* For the following input states, calculate the output state and the probabilities of specific detection events:
- (a) A single photon in mode A: $|\psi^{(1)}\rangle = |a\rangle$. What is the probability of detecting the photon on counter C? And on counter D?
- (b) Two photons in mode A: $|\psi^{(2)}\rangle = |a\rangle_1 |a\rangle_2$. What is the probability of detecting both photons on counter C? On counter D? What is the probability of detecting one photon on each counter?

b) *(2 points)* Consider the following input states with one photon in each input mode:
- (a) two distinguishable photons $|\psi^{(2)}\rangle = |a\rangle_1 |b\rangle_2$;
- (b) two indistinguishable bosonic photons $|\psi^{(2)}\rangle = \frac{1}{\sqrt{2}}(|a\rangle_1 |b\rangle_2 + |b\rangle_1 |a\rangle_2)$;
- (c) a superposition of two 'fermionic' photons $|\psi^{(2)}\rangle = \frac{1}{\sqrt{2}}(|a\rangle_1 |b\rangle_2 - |b\rangle_1 |a\rangle_2)$.

Calculate the output state for each input state and determine the probabilities of detecting both photons on detector C, both on detector D, and one photon on each detector.

### Exercise 3: Hong-Ou-Mandel experiment

The experiment you discussed in the previous exercise was first performed by Hong, Ou and Mandel in 1987. As shown in the figure, they let two photons, one in each input mode, on the beamsplitter.

![[PLANCKS_2019_p2_f3.png]]
*Figure 1: Left: Schematic of the Hong-Ou-Mandel experiment. Right: Plot of the first observation of the Hong-Ou-Mandel dip (C. K. Hong, Z. Y. Ou, and L. Mandel, Phys. Rev. Lett. 59, 2044, 1987).*

The experiment had an additional parameter, namely the distance between source A and the beamsplitter. This allowed to change the relative arrival time of the two photons on the beamsplitter. In their data original plot, shown in the figure, this corresponds to what is shown on the x-axis. A beamsplitter position of slightly more than 300 $\mu m$ meant that the photons arrived exactly at the same time, while a change of this position would shift the arrival time. A relative earlier or later than the one from source B. With this setup, they could measure the probability to detect a coincidence between the photons as a function of the delay length (equivalent to delay time). Coincidence means that one photon each is detected on each detector simultaneously.

As you can see in the figure the number of this photon coincidence experiment shows a strong dip when the photons arrive within a certain time window. This is now known as the Hong-Ou-Mandel dip.

a) *(1 point)* Consider the experimental result shown in the figure. What does the observed dip in the coincidences tell about the quantum statistics of photons when you compare it to your results from exercises 1 b) and 2 b)?

b) *(1 point)* The Hong-Ou-Mandel experiment is nowadays used as an important tool in quantum optics, e.g. to determine the quality of single-photon emitters. In such experiments, only a single source is used, with the first photon sent to input A being delayed, e.g. in a long optical fiber, so that it coincides with the second photon (from the same source) sent to input B. Again, this relative delay is varied as in the original experiment, and a dip is measured as function of the delay time. What do you think decides the width (in time - or distance as in the plot above) of this dip?

c) *(1 point)* How does the Hong-Ou-Mandel dip fit together with the statement that photons are non-interacting particles?

**Fonte:** [Testo (PDF) — p.4](https://drive.google.com/file/d/1xKKsuEJdOfO3yw8ACv5XdQhhEeZe6OMX/view)
**Topic:** [[Modern-Quantum Physics]], [[Wave Optics]]
**Metodi:** [[Superposition Principle (metodo)|Superposition Principle]], [[Interference & Diffraction Analysis (metodo)|Interference & Diffraction Analysis]], [[Conservation of Energy (metodo)|Conservation of Energy]], [[Photon Energy Relation (metodo)|Photon Energy Relation]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Photon (object)|Photon]], [[Mirror (object)|Mirror]]


<div class="qlang-split" data-lang="it"></div>

**Ottica quantistica**

Il comportamento quantistico della luce può essere osservato in esperimenti ottici estremamente semplici, tra i quali probabilmente il più semplice è costituito da un unico divisore di fascio. Una conseguenza importante della quantizzazione della luce è che i singoli quanti di luce, cioè i fotoni, non possono semplicemente essere divisi a metà in un divisore di fascio lineare. La meccanica quantistica, invece, descrive le probabilità che ciascun singolo fotone emerga da una delle uscite del divisore di fascio. Ciò è già sufficiente a produrre risultati osservabili che rivelano la statistica quantistica dei fotoni e ci permettono di comprendere l'interferometro di Mach-Zehnder classico in termini di singoli fotoni.

### Esercizio 1: Il divisore di fascio classico

Un divisore di fascio è semplicemente uno specchio parzialmente riflettente, in cui ciascuna delle due porte di ingresso viene suddivisa in una parte trasmessa e una riflessa, come mostrato nella figura. Consideriamo un divisore di fascio privo di perdite con ingressi classici $E_1$ e $E_3$. Le uscite sono quindi date da

$$
E_2 = RE_1 + TE_3,\qquad E_4 = TE_1 + RE_3,\tag{1}
$$

dove $E_i$ sono le ampiezze (complesse) dei campi luminosi di ingresso e di uscita, $R$ è il coefficiente di riflessione e $T$ il coefficiente di trasmissione.

![[PLANCKS_2019_p2_f1.png]]

La conservazione dell'energia richiede che $|E_1|^2 + |E_3|^2 = |E_2|^2 + |E_4|^2$. Si noti che qui si considerano le intensità, mentre i coefficienti di riflessione e di trasmissione sono definiti in relazione alle ampiezze del campo.

a) *(1 punto)* Dimostrare che la conservazione dell'energia, nel caso di un unico campo luminoso in ingresso (ossia $|E_3| = 0$), porta a $|R|^2 + |T|^2 = 1$.

b) *(1 punto)* Dimostrare che il caso in cui le intensità di campo sono uguali su entrambi gli ingressi (ossia $E_1 = E_3 = E$) porta alla condizione $RT^* + TR^* = 0$.

c) *(1 punto)* Dimostrare che la condizione sopra indicata comporta uno spostamento di fase aggiuntivo pari a $\pi/2$ tra i campi delle componenti trasmessa e riflessa.

### Esercizio 2: Il divisore di fascio QM in notazione a parentesi di bra-ket

Ora consideriamo il caso in cui gli ingressi dello splitter di fascio siano fotoni singoli. Due sorgenti di fotoni, A e B, emettono fotoni nei rispettivi modi di ingresso dello splitter di fascio, e due rivelatori, C e D, rilevano i fotoni nei rispettivi modi di uscita. Poiché i fotoni non interagiscono tra loro e sono indipendenti l'uno dall'altro, dobbiamo assegnare a ciascun fotone $j$ un vettore di stato individuale $|x\rangle_j$, in cui il loro stato $x$ esprime il modo X in cui esso si trova. Lo stato complessivo per $n$ fotoni in ingresso nel modo A sarebbe dunque

$$
|\psi^{(n)}\rangle = |a\rangle_1 |a\rangle_2 \cdots |a\rangle_n,\tag{1}
$$

mentre uno stato con il fotone 1 nello stato A e il fotone 2 nello stato B sarebbe

$$
|\psi^{(2)}\rangle = |a\rangle_1 |b\rangle_2,\tag{2}
$$

che non è identico al fotone 1 nella modalità B e al fotone 2 nella modalità A

$$
|\psi^{(2)}\rangle = |b\rangle_1 |a\rangle_2.\tag{3}
$$

Il divisore di fascio trasmette o riflette ciascun singolo fotone, e ora i coefficienti di riflessione e di trasmissione determinano la probabilità di ciascun esito. Nel caso di un divisore di fascio 50/50 privo di perdite, l'uscita per i singoli fotoni emessi nei modi A e B, descritti rispettivamente da $|a\rangle$ e $|b\rangle$, è

$$
|a\rangle \xrightarrow{BS} \frac{1}{\sqrt{2}} (|c\rangle + i|d\rangle),\tag{4}
$$

$$
|b\rangle \xrightarrow{BS} \frac{1}{\sqrt{2}} (i|c\rangle + |d\rangle).\tag{5}
$$

I fattori di $i = \sqrt{-1}$ derivano dallo spostamento di fase indotto sui fotoni riflessi, che hai dimostrato nell'ultimo esercizio.

![[PLANCKS_2019_p2_f2.png]]

a) *(2 punti)* Per i seguenti stati di ingresso, calcolare lo stato di uscita e le probabilità di eventi di rilevamento specifici:
- (a) Un singolo fotone nello stato modale A: $|\psi^{(1)}\rangle = |a\rangle$. Qual è la probabilità di rilevare il fotone sul contatore C? E sul contatore D?
- (b) Due fotoni nello stato A: $|\psi^{(2)}\rangle = |a\rangle_1 |a\rangle_2$. Qual è la probabilità di rilevare entrambi i fotoni sul contatore C? Sul contatore D? Qual è la probabilità di rilevare un fotone su ciascun contatore?

b) *(2 punti)* Si considerino i seguenti stati in ingresso, con un fotone in ciascuna modalità di ingresso:
- (a) due fotoni distinguibili $|\psi^{(2)}\rangle = |a\rangle_1 |b\rangle_2$;
- (b) due fotoni bosonici indistinguibili $|\psi^{(2)}\rangle = \frac{1}{\sqrt{2}}(|a\rangle_1 |b\rangle_2 + |b\rangle_1 |a\rangle_2)$;
- (c) una sovrapposizione di due fotoni 'fermionici' $|\psi^{(2)}\rangle = \frac{1}{\sqrt{2}}(|a\rangle_1 |b\rangle_2 - |b\rangle_1 |a\rangle_2)$.

Calcola lo stato di uscita per ciascuno stato di ingresso e determina le probabilità di rilevare entrambi i fotoni sul rivelatore C, entrambi sul rivelatore D e un fotone su ciascun rivelatore.

### Esercizio 3: esperimento di Hong-Ou-Mandel

L'esperimento di cui avete discusso nell'esercizio precedente fu eseguito per la prima volta da Hong, Ou e Mandel nel 1987. Come mostrato nella figura, essi fecero incidere sul divisore di fascio due fotoni, uno in ciascuna modalità di ingresso.

![[PLANCKS_2019_p2_f3.png]]
*Figura 1: A sinistra: schema dell'esperimento di Hong-Ou-Mandel. A destra: grafico della prima osservazione del minimo di Hong-Ou-Mandel (C. K. Hong, Z. Y. Ou e L. Mandel, Phys. Rev. Lett. 59, 2044, 1987).*

L'esperimento aveva un parametro aggiuntivo, ossia la distanza tra la sorgente A e il divisore di fascio. Ciò permetteva di modificare il tempo di arrivo relativo dei due fotoni sul divisore di fascio. Nel grafico originale dei loro dati, mostrato nella figura, ciò corrisponde a quanto rappresentato sull'asse x. Una posizione del divisore di fascio di poco superiore a 300 $\mu m$ significava che i fotoni arrivavano esattamente nello stesso istante, mentre una variazione di questa posizione avrebbe spostato il tempo di arrivo, rendendolo relativamente precedente o successivo a quello proveniente dalla sorgente B. Con questa configurazione, potevano misurare la probabilità di rilevare una coincidenza tra i fotoni in funzione della lunghezza del ritardo (equivalente al tempo di ritardo). Per coincidenza si intende che su ciascun rivelatore viene rilevato un fotone contemporaneamente.

Come si può vedere nella figura, il numero di questo esperimento di coincidenza dei fotoni presenta un forte abbassamento quando i fotoni arrivano entro una certa finestra temporale. Oggi questo fenomeno è noto come abbassamento di Hong-Ou-Mandel.

a) *(1 punto)* Si consideri il risultato sperimentale mostrato nella figura. Cosa indica il calo osservato nelle coincidenze riguardo alla statistica quantistica dei fotoni, quando lo si confronta con i risultati ottenuti negli esercizi 1 b) e 2 b)?

b) *(1 punto)* Oggigiorno l'esperimento Hong-Ou-Mandel è utilizzato come strumento importante in ottica quantistica, ad esempio per determinare la qualità degli emettitori di singoli fotoni. In tali esperimenti si utilizza una sola sorgente: il primo fotone inviato all'ingresso A viene ritardato, ad esempio in una lunga fibra ottica, in modo che coincida con il secondo fotone (della stessa sorgente) inviato all'ingresso B. Ancora una volta, questo ritardo relativo viene variato come nell'esperimento originale, e si misura un minimo in funzione del tempo di ritardo. Secondo te, cosa determina l'ampiezza (in tempo, oppure in distanza come nel grafico sopra) di questo minimo?

c) *(1 punto)* In che modo la dip Hong-Ou-Mandel si concilia con l'affermazione secondo cui i fotoni sono particelle non interagenti?

**Fonte:** [Testo (PDF) — p.4](https://drive.google.com/file/d/1xKKsuEJdOfO3yw8ACv5XdQhhEeZe6OMX/view)
**Topic:** [[Modern-Quantum Physics]], [[Wave Optics]]
**Metodi:** [[Superposition Principle (metodo)|Superposition Principle]], [[Interference & Diffraction Analysis (metodo)|Interference & Diffraction Analysis]], [[Conservation of Energy (metodo)|Conservation of Energy]], [[Photon Energy Relation (metodo)|Photon Energy Relation]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Photon (object)|Photon]], [[Mirror (object)|Mirror]]



<span class="atom-split" id="q03" data-atom="q03" data-title="PLANCKS 2019 — Odense — Quesito 3" data-tags="kg/prova,paese/International,comp/PLANCKS,topic/modern-quantum-physics,argomento/fisica-moderna,difficolta/5,multidisciplina/multi,object/electron,object/nucleus,topic/magnetism"></span>

<div class="qlang-switch" data-default="en"></div>



**Radical pair spin chemistry**

Consider a "radical pair" which consist of two unpaired electronic spins, where one of the electrons is coupled to a spin-1/2 nucleus through one hyperfine interaction tensor $A$. The radical pair is subject to an external magnetic field $\vec{B}$. The overall spin state of the two unpaired electronic spins can be either singlet ($S = 0$) or triplet ($T$). The Hamiltonian for the system is given by

$$
\hat{H} = \mu_B g(\vec{B} \cdot \vec{S}_1) + \mu_B g(\vec{B} \cdot \vec{S}_2) + \mu_B (\vec{S}_1 \cdot A \cdot \vec{I})\tag{1}
$$

when the possible dipole-dipole and exchange interactions in the spin-system are neglected. $\vec{I} = (I_x, I_y, I_z)$, is the spin operator of the nucleus, $\vec{S}_{1,2} = (S_x, S_y, S_z)$ are the electron spin operators and $A$ is the hyperfine interaction tensor.

**(Q1)** *(1 point)* What are the possible values of the total spin?

**(Q2)** *(2 points)* Define all possible basis eigenfunctions $\psi_i$, $i = 1, 2, \ldots, 8$ that are eigenfunctions of the total spin, to describe the quantum states of the radical pair.

**(Q3)** *(2 points)* State the conditions at which a transition between a singlet and triplet state of the radical pair is possible.

**(Q4)** *(1 point)* Check numerically if this condition is satisfied for the anisotropic hyperfine tensor, where the $A_{zz} = 16\, G$ is the only non-zero component. The external magnetic field strength is to be 0.5 G.

**(Q5)** *(3 points)* Now consider the radical pair "prepared" initially in the singlet state, estimate the characteristic time needed for it to be converted into one of the triplet states.

**Fonte:** [Testo (PDF) — p.7](https://drive.google.com/file/d/1xKKsuEJdOfO3yw8ACv5XdQhhEeZe6OMX/view)
**Topic:** [[Modern-Quantum Physics]], [[Magnetism]]
**Metodi:** [[Symmetry Argument (metodo)|Symmetry Argument]], [[Superposition Principle (metodo)|Superposition Principle]], [[Physical Modeling (metodo)|Physical Modeling]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Electron (object)|Electron]], [[Nucleus (object)|Nucleus]]


<div class="qlang-split" data-lang="it"></div>

**Cimica radicale della rotazione di coppie**

Considera una "coppia radicale" che consiste in due spin elettronici non accoppiati, dove uno degli elettroni è accoppiato a un nucleo spin-1/2 attraverso un tensore di interazione iperfino $A$. La coppia radicale è soggetta a un campo magnetico esterno $\vec{B}$. Lo stato di spin complessivo dei due giri elettronici non abbinati può essere singolo ($S = 0$) o triplet ($T$). Il Hamiltonian per il sistema è dato da

$$
\hat{H} = \mu_B g(\vec{B} \cdot \vec{S}_1) + \mu_B g(\vec{B} \cdot \vec{S}_2) + \mu_B (\vec{S}_1 \cdot A \cdot \vec{I})\tag{1}
$$

quando le possibili interazioni di dipolo-dipolo e di scambio nel sistema di spin sono trascurate. $\vec{I} = (I_x, I_y, I_z)$, è l'operatore di spin del nucleo, $\vec{S}_{1,2} = (S_x, S_y, S_z)$ sono gli operatori di spin degli elettroni e $A$ è il tensore di interazione iperfino.

**(Q1)** *(1 punto) * Quali sono i valori possibili del giro totale?

**(Q2)** *(2 punti) * Definire tutte le possibili funzioni proprie di base $\psi_i$, $i = 1, 2, \ldots, 8$ che sono funzioni proprie dello spin totale, per descrivere gli stati quantistici della coppia radicale.

**(Q3)** *(2 punti) * Indicare le condizioni in cui è possibile una transizione tra uno stato singolo e uno stato triplet della coppia radicale.

**(Q4)** *(1 punto) * Controllare numericamente se questa condizione è soddisfatta per il tensore iperfino anisotropo, dove il $A_{zz} = 16\, G$ è l'unico componente non zero. La forza del campo magnetico esterno deve essere di 0,5 G.

**(Q5)** *(3 punti) * Ora consideriamo la coppia radicale "preparata" inizialmente nello stato singlet, stimare il tempo caratteristico necessario per essere convertita in uno degli stati triplet.

**Fonte:** [Testo (PDF) — p.7](https://drive.google.com/file/d/1xKKsuEJdOfO3yw8ACv5XdQhhEeZe6OMX/view)
**Topic:** [[Modern-Quantum Physics]], [[Magnetism]]
**Metodi:** [[Symmetry Argument (metodo)|Symmetry Argument]], [[Superposition Principle (metodo)|Superposition Principle]], [[Physical Modeling (metodo)|Physical Modeling]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Electron (object)|Electron]], [[Nucleus (object)|Nucleus]]



<span class="atom-split" id="q04" data-atom="q04" data-title="PLANCKS 2019 — Odense — Quesito 4" data-tags="kg/prova,paese/International,comp/PLANCKS,topic/special-relativity,argomento/fisica-moderna,difficolta/5,multidisciplina/multi,object/planet,object/star,topic/gravitation"></span>

<div class="qlang-switch" data-default="en"></div>



**Relativistic Orbit**

It is well known that planets move in elliptical orbits around the sun and the derivation of the orbit equation is a standard exercise in classical mechanics. However, if the effects of special relativity are taken into account, the orbit is a rotating ellipse of the form

$$\frac{1}{r} = \frac{1}{r_0}\left[1 + \varepsilon \cos(\alpha(\theta - \theta_0))\right],$$

where $\alpha = 1$ corresponds to the classical result.

- *(1 point)* Show that for small velocities the relativistic kinetic energy (perhaps up to a constant) of a body of mass $m$ can be approximated by $\frac{mv^2}{2}$.

- *(1 point)* Using the result from the previous point, write down the relativistic Lagrangian for the sun-planet system.

- *(5 points)* Derive the above equation for the orbit and express $\alpha$ and $r_0$ in terms of fundamental constants of the trajectory (such as energy, angular momentum, etc.).

- *(3 points)* Given that the mean radius of the orbit of Mercury is $58 \times 10^6\,\text{km}$ and that its orbital period is 88 days, calculate the shift in the angular coordinate of the perihelion (orbit point nearest to the sun) over a century.

![[PLANCKS_2019_p4_f1.png]]

**Fonte:** [Testo (PDF) — p.8](https://drive.google.com/file/d/1xKKsuEJdOfO3yw8ACv5XdQhhEeZe6OMX/view)
**Topic:** [[Special Relativity]], [[Gravitation]]
**Metodi:** [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]], [[Relativistic Energy-Momentum (metodo)|Relativistic Energy-Momentum]], [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Kepler's Laws (metodo)|Kepler's Laws]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Planet (object)|Planet]], [[Star (object)|Star]]


<div class="qlang-split" data-lang="it"></div>

**Orbita relativa**

È noto che i pianeti si muovono in orbite ellitte intorno al Sole e la derivazione dell'equazione orbitale è un esercizio standard nella meccanica classica. Tuttavia, se si prendono in considerazione gli effetti della relatività speciale, l'orbita è un'ellisse rotante della forma

$$\frac{1}{r} = \frac{1}{r_0}\left[1 + \varepsilon \cos(\alpha(\theta - \theta_0))\right],$$

in cui $\alpha = 1$ corrisponde al risultato classico.

- *(1 punto) * Mostra che per piccole velocità l'energia cinetica relativistica (forse fino a una costante) di un corpo di massa $m$ può essere approssimata da $\frac{mv^2}{2}$.

- *(1 punto) * Usando il risultato del punto precedente, scrivete il Lagrangiano relativistico per il sistema solare-planetario.

- *(5 punti) * Derivare l'equazione di cui sopra per l'orbita ed esprimere $\alpha$ e $r_0$ in termini di costanti fondamentali della traiettoria (come energia, impulso angolare, ecc.).

- *(3 punti) * Dato che il raggio medio dell'orbita di Mercurio è $58 \times 10^6\,\text{km}$ e che il suo periodo orbitale è di 88 giorni, calcolare il spostamento della coordinata angolare del perielione (punto orbitale più vicino al Sole) nel corso di un secolo.

![[PLANCKS_2019_p4_f1.png]]

**Fonte:** [Testo (PDF) — p.8](https://drive.google.com/file/d/1xKKsuEJdOfO3yw8ACv5XdQhhEeZe6OMX/view)
**Topic:** [[Special Relativity]], [[Gravitation]]
**Metodi:** [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]], [[Relativistic Energy-Momentum (metodo)|Relativistic Energy-Momentum]], [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Kepler's Laws (metodo)|Kepler's Laws]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Planet (object)|Planet]], [[Star (object)|Star]]



<span class="atom-split" id="q05" data-atom="q05" data-title="PLANCKS 2019 — Odense — Quesito 5" data-tags="kg/prova,paese/International,comp/PLANCKS,topic/thermodynamics,argomento/termodinamica,difficolta/5,multidisciplina/multi,topic/elasticity-e-materials"></span>

<div class="qlang-switch" data-default="en"></div>



**Polymers and Rubber**

In the following exercise, we will introduce the statistical physics of polymer molecules and use it to make predictions for the force-extension relation for a rubber band. A polymer molecule is a linear chain of monomers. Rubber is a material where a large number of polymers are chemically cross-linked into one large molecule.

### Exercise 1: Pulling a single polymer molecule

We can model a polymer molecule as a random walk consisting of $N$ steps each of length $b$. Lets say one end of the polymer starts at the origin of our coordinate system, then the probability for finding the other end of the polymer at $\mathbf{R} = (x, y, z)$ is given by the Gaussian distribution

$$P(x, y, z; N) = \left(\frac{3}{2\pi N b^2}\right)^{\frac{3}{2}} \exp\left(-\frac{3(x^2 + y^2 + z^2)}{2 N b^2}\right)$$

1. *(1 point)* Derive expressions for the 1D and 3D mean-square extension, i.e. the moments $\langle x^2 \rangle$ and $\langle R^2 \rangle = \langle x^2 + y^2 + z^2 \rangle$.

2. *(1 point)* Calculate the average spatial size (the root-mean-square root-to-end distance) and compare it to the contour length of the polymer $L = bN$. The latter is the maximal length we can pull the polymer. For polyisoprene (synthetic rubber) typical numbers are $N = 20000$ and $b = 8\,\text{Å}$.

Imagine we perform an AFM experiment, where we have fixed one end of our polymer on a substrate and the other end of the polymer on the AFM cantilever, such that we control the end-to-end vector $\mathbf{R}$. Simultaneously, we can measure the force $F(\mathbf{R})$ the polymer generates on the cantilever. In a statistically physical sense the parameter is defined by $\mathbf{R}$, while the inside contained probability is then $P(x, y, z)$. Because the probability (up to a normalization) is the number of states, that exactly has the specified end-to-end distance.

3. *(1 point)* Derive an expression for the (Helmholtz) free energy $A(\mathbf{R})$. Neglect the internal energy $U$, as well as all terms independent of $\mathbf{R}$. Finally, show the polymer force is entropic and is given by

$$F(\mathbf{R}) = \frac{3kT}{Nb^2}\mathbf{R}.$$

### Exercise 2: Deformation free energy density

We assume the cross-linking process takes place in the undeformed state. To model it, we assume all the strands in the network are formed with end-to-end distances $\mathbf{R} = (x, y, z)$ sampled from the Gaussian distribution $P(x, y, z; N_x)$, where the simplicity we assume all strands in the network are the number of steps $N_x$.

When we subsequently deform the material, we assume each strand experiences a homogeneous affine deformation such that the end-to-end vector $(x, y, z)$ is transformed to $(\lambda_x x, \lambda_y y, \lambda_z z)$. But the internal monomers in the polymer remains free to move. Furthermore, since rubber is incompressible all deformations conserve volume. Assuming we arbitrarily pull in the x direction, then the equation ratios are simply given by $\lambda_x = \lambda$, and $\lambda_y = \lambda_z = \lambda^{-\frac{1}{2}}$.

1. *(1 point)* Use the mean-square end-to-end distance of a deformed strand $\langle \lambda_x^2 x^2 + \lambda_y^2 y^2 + \lambda_z^2 z^2 \rangle$ using the results of the previous exercise. (Hint: averages in the deformed state are simply the same as in the undeformed state.) Use the value for the shear modulus $\mu = \rho_x kT$, where $\rho_x$ is the number of strands per unit volume, which is the Schwarzschild radius in the case of non-rotating black holes. Express your answer in terms of the density $\rho_s$ and the shear modulus. For poly-isoprene (synthetic rubber) typical values: $M_0 = 113\,\text{g/mol}$, and each strand consists of $N_x = 44$ steps. We assume the material is at room temperature.

### Exercise 3: Force-extension for a rubber band

The force $F(\lambda)$ we required to pull the rubber band to maintain a length $L_n(\lambda)$ or equivalently extension $\lambda$ is

$$F(\lambda) = \frac{d(V f(\lambda))}{d L_n(\lambda)}$$

where $V$ denotes the volume of the rubber band, and the free energy density is $f(\lambda) = L_x \mathbf{R}$, the energy per unit volume. Then $L_n(\lambda)$ relation for a length $L_{x1}$ is the undeformed length and $L_n(\lambda)$ is the deformed length.

1. *(1 point)* Find the force-extension relation by considering an isotropic incompressible model. Similarly, such a pair can be created spontaneously with an energy cost Eq(7) for each defect.

2. *(1 point)* Derive an expression for the free energy of such a pair of defects, and find the temperature above which defect pairs unbind spontaneously.

3. *(1 point)* Many experiments show the unbinding of strength $+1$ and $-1$. The total topological strength of the system is then zero and the two defects can unbind. Similarly, such a pair can be created spontaneously with an energy cost Eq(7) for each defect. (NB. assume we are far from the large deformation regime limit.)

The above considerations for a single point-defect can easily be generalized to a multi-defect system, where the defect solutions can be added and so can their strengths. An example is shown in Figure 4.

Nothing is confining the defects to a particular place on the lattice, so they are free to move.

4. *(1 point)* Calculate the translational entropy of a single defect.

Now, consider a pair of defects of strength $+1$ and $-1$. The total topological strength of the system is thus zero and the two defects can unbind. Similarly, such a pair can be created spontaneously with an energy cost Eq(7) for each defect.

5. *(1 point)* Derive an expression for the free energy of such a pair of defects, and find the temperature above which defect pairs unbind spontaneously.

This is now known as the Joule effect.

**Fonte:** [Testo (PDF) — p.9](https://drive.google.com/file/d/1xKKsuEJdOfO3yw8ACv5XdQhhEeZe6OMX/view)
**Topic:** [[Thermodynamics]], [[Elasticity & Materials]]
**Metodi:** [[Statistical Averaging (metodo)|Statistical Averaging]], [[Stress-Strain Analysis (metodo)|Stress-Strain Analysis]], [[Physical Modeling (metodo)|Physical Modeling]], [[Calculus-Integration (metodo)|Calculus-Integration]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** —


<div class="qlang-split" data-lang="it"></div>

**Polimeri e gomma**

Nell'esercizio seguente introdurremo la fisica statistica delle molecole polimeriche e la utilizzeremo per formulare previsioni sulla relazione tra forza ed allungamento per un elastico. Una molecola polimerica è una catena lineare di monomeri. La gomma è un materiale in cui un gran numero di polimeri è reticolato chimicamente per formare una singola molecola di grandi dimensioni.

### Esercizio 1: Tirare una singola molecola polimerica

Possiamo modellare una molecola polimerica come una camminata aleatoria composta da $N$ passi, ciascuno di lunghezza $b$. Supponiamo che un'estremità del polimero parta dall'origine del nostro sistema di coordinate; allora la probabilità di trovare l'altra estremità del polimero in $\mathbf{R} = (x, y, z)$ è data dalla distribuzione gaussiana.

$$P(x, y, z; N) = \left(\frac{3}{2\pi N b^2}\right)^{\frac{3}{2}} \exp\left(-\frac{3(x^2 + y^2 + z^2)}{2 N b^2}\right)$$

1. *(1 punto)* Deriva le espressioni per l'estensione quadratica media in 1D e in 3D, cioè i momenti $\langle x^2 \rangle$ e $\langle R^2 \rangle = \langle x^2 + y^2 + z^2 \rangle$.

2. *(1 punto)* Calcola la dimensione spaziale media (la radice quadrata della media dei quadrati della distanza dalla radice all'estremità) e confrontala con la lunghezza del contorno del polimero $L = bN$. Quest'ultima è la lunghezza massima a cui possiamo allungare il polimero. Per il poliisoprene (gomma sintetica), i valori tipici sono $N = 20000$ e $b = 8\,\text{Å}$.

Immagina di condurre un esperimento di AFM, in cui fissiamo un'estremità del nostro polimero su un substrato e l'altra estremità del polimero sula leva dell'AFM, in modo da controllare il vettore estremità-estremità $\mathbf{R}$. Simultaneamente, possiamo misurare la forza $F(\mathbf{R})$ che il polimero genera sulla leva. In senso fisico-statistico, il parametro è definito da $\mathbf{R}$, mentre la probabilità contenuta all'interno è poi $P(x, y, z)$. Poiché la probabilità (a meno di una normalizzazione) è il numero di stati che hanno esattamente la distanza estremità-estremità specificata.

3. *(1 punto)* Deriva un'espressione per l'energia libera (di Helmholtz) $A(\mathbf{R})$. Trascura l'energia interna $U$, nonché tutti i termini indipendenti da $\mathbf{R}$. Infine, mostra che la forza del polimero è entropica e che è data da

$$F(\mathbf{R}) = \frac{3kT}{Nb^2}\mathbf{R}.$$

### Esercizio 2: Densità di energia libera di deformazione

Si assume che il processo di reticolazione avvenga nello stato non deformato. Per modellarlo, si assume che tutti i filamenti della rete siano formati con distanze testa-coda $\mathbf{R} = (x, y, z)$ campionate dalla distribuzione gaussiana $P(x, y, z; N_x)$; per semplicità, si assume che tutti i filamenti della rete abbiano il numero di passi $N_x$.

Quando successivamente deformiamo il materiale, supponiamo che ciascun filamento subisca una deformazione affine omogenea tale che il vettore estremo-estremo $(x, y, z)$ venga trasformato in $(\lambda_x x, \lambda_y y, \lambda_z z)$. Tuttavia, i monomeri interni nel polimero restano liberi di muoversi. Inoltre, poiché la gomma è incompressibile, tutte le deformazioni conservano il volume. Supponendo di tirare arbitrariamente nella direzione x, allora i rapporti delle equazioni sono semplicemente dati da $\lambda_x = \lambda$ e $\lambda_y = \lambda_z = \lambda^{-\frac{1}{2}}$.

1. *(1 punto)* Utilizzare la distanza estremo-estremo quadratica media di un filamento deformato $\langle \lambda_x^2 x^2 + \lambda_y^2 y^2 + \lambda_z^2 z^2 \rangle$ servendosi dei risultati dell'esercizio precedente. (Suggerimento: le medie nello stato deformato sono semplicemente uguali a quelle nello stato non deformato.) Utilizzare il valore del modulo di taglio $\mu = \rho_x kT$, dove $\rho_x$ è il numero di filamenti per unità di volume, che nel caso dei buchi neri non rotanti corrisponde al raggio di Schwarzschild. Esprimere la risposta in termini della densità $\rho_s$ e del modulo di taglio. Per il poli-isoprene (gomma sintetica), i valori tipici sono $M_0 = 113\,\text{g/mol}$, e ciascun filamento è costituito da $N_x = 44$ passi. Si assume che il materiale sia a temperatura ambiente.

### Esercizio 3: Forza-allungamento per un elastico

La forza $F(\lambda)$ che abbiamo richiesto per tirare l'elastico al fine di mantenere una lunghezza $L_n(\lambda)$ o, equivalentemente, una deformazione $\lambda$ è

$$F(\lambda) = \frac{d(V f(\lambda))}{d L_n(\lambda)}$$

Dove $V$ denota il volume dell'elastico, e la densità di energia libera è $f(\lambda) = L_x \mathbf{R}$, l'energia per unità di volume. Allora la relazione $L_n(\lambda)$ per una lunghezza $L_{x1}$ è la lunghezza non deformata e $L_n(\lambda)$ è la lunghezza deformata.

1. *(1 punto)* Determina la relazione forza-allungamento considerando un modello isotropo e incomprimibile. Analogamente, una tale coppia può formarsi spontaneamente con un costo energetico Eq(7) per ogni difetto.

2. *(1 punto)* Deriva un'espressione per l'energia libera di una tale coppia di difetti e determina la temperatura al di sopra della quale le coppie di difetti si separano spontaneamente.

3. *(1 punto)* Molti esperimenti mostrano il distacco della forza $+1$ e di quella $-1$. La forza topologica totale del sistema è quindi nulla e i due difetti possono separarsi. Analogamente, una tale coppia può essere creata spontaneamente con un costo energetico Eq(7) per ciascun difetto. (NB: si assuma di trovarsi lontano dal limite del regime delle grandi deformazioni.)

Le considerazioni sopra esposte per un singolo difetto puntiforme possono essere facilmente generalizzate a un sistema a più difetti, in cui le soluzioni relative ai difetti possono essere sommate, così come le loro intensità. Un esempio è mostrato nella Figura 4.

Nulla confina i difetti in un punto specifico della reticolatura, quindi possono muoversi liberamente.

4. *(1 punto)* Calcolare l'entropia traslazionale di un singolo difetto.

Ora, si consideri una coppia di difetti di resistenza $+1$ e $-1$. La resistenza topologica totale del sistema è quindi nulla e i due difetti possono separarsi. Analogamente, una tale coppia può essere creata spontaneamente con un costo energetico Eq(7) per ciascun difetto.

5. *(1 punto)* Deriva un'espressione per l'energia libera di una tale coppia di difetti e determina la temperatura al di sopra della quale le coppie di difetti si separano spontaneamente.

Ora è noto come effetto Joule.

**Fonte:** [Testo (PDF) — p.9](https://drive.google.com/file/d/1xKKsuEJdOfO3yw8ACv5XdQhhEeZe6OMX/view)
**Topic:** [[Thermodynamics]], [[Elasticity & Materials]]
**Metodi:** [[Statistical Averaging (metodo)|Statistical Averaging]], [[Stress-Strain Analysis (metodo)|Stress-Strain Analysis]], [[Physical Modeling (metodo)|Physical Modeling]], [[Calculus-Integration (metodo)|Calculus-Integration]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** —



<span class="atom-split" id="q06" data-atom="q06" data-title="PLANCKS 2019 — Odense — Quesito 6" data-tags="kg/prova,paese/International,comp/PLANCKS,topic/thermodynamics,argomento/termodinamica,difficolta/5,multidisciplina/multi,topic/mathematics"></span>

<div class="qlang-switch" data-default="en"></div>



**Topological phase transition in the 2D YX-model**

In 2016 the Noble Prize in Physics was awarded to three British physicists John Kosterlitz, David Thouless and Duncan Haldane for their work on topological phases of matter and topological phase transitions, which have had major impact on many areas of physics. In this exercise we will go through some simple considerations in a statistical mechanical setting to illuminate some characteristics of topological phase transitions. Topological defects in physical systems emerges as point or string-like structures in the low-temperature "ordered" state of systems which possess continuous symmetry, e.g. ferro-magnets, nematic liquid crystals, magnetic liquids and superconductors. The relevant topological defects depend on the symmetry and the dimension of space, but the simplest examples are found in 2D ferromagnets. The standard O(2) symmetric model of ferro-magnetism on a regular 2D lattice (XY-model) takes the form

$$
\mathcal{H} = -\frac{J}{2}\sum_{\langle ij \rangle} \vec{S}_i \vec{S}_j,\tag{2}
$$

where each lattice site $i = 1, \ldots, N$ is equipped with the variable $\vec{S}_i = (\cos(\theta_i), \sin(\theta_i)) \in S^1$, $\theta_i$ is the angle between $\vec{S}_i$ and the x-axis. $J > 0$ is the nearest neighbor coupling strength.

**Problem 1:** *2 points* Show that at low temperatures Eq.(2) can be approximated by a continuum model

$$
\mathcal{H} \approx \frac{K}{2}\frac{1}{a} = \frac{K}{2}\int d^2x \partial_\mu \theta(x)\partial_\mu \theta(x),\tag{3}
$$

where $\vec{x} = (x_1, x_2)$ and $\partial_\mu \theta = \frac{\partial \theta}{\partial x_\mu}, \mu = 1, 2$. $A$ is the area, $z$ is the lattice coordination number and $K = \frac{J}{a}$, where $z$ is a geometrical factor of order unity depending on the lattice considered. Furthermore, Eq.(3) has a short distance cut-off $a$ which is the lattice spacing.

**Problem 2:** *2 points* Verify that the energetically most favorable configurations of the angle field $\theta(\vec{x})$ at low temperatures obey:

$$
\partial_\mu \partial_\mu \theta(x) = \nabla^2 \theta(x) = 0\tag{4}
$$

As $\theta(\vec{x})$ obey the 2D Laplace equation, - it is a harmonic field. $\theta = \text{constant}$ is clearly a solution of Eq.(4), consistent with our expectation at $T = 0$. Show $N$ is possible we want in general expect that the associated angle field $\theta$ along a closed curve $C$ obey

$$\oint_C d\theta = \oint_C \partial_\mu \theta dx_\mu = 2\pi q,\qquad q \in \mathbb{Z}$$

If $q = 0$, $\theta(\vec{x})$ is regular (analytic) inside the curve $C$. If $q \neq 0$ there is at least one (non-analytic) singular point of $\theta(\vec{x})$ inside $C$. $q$ is called the topological index or strength, which is the analytic property. Let us assume that $q$ is located at the origin (encircling Origo (0,0)). One can convince yourself in general of this by considering a defect at a particular place on the lattice, so they are free to move. Using polar coordinates we have $x = r\cos\phi$, $y = r\sin\phi$ and $\nabla^2\theta(\vec{x}) = 0$ ... In these coordinates we have $\nabla\theta = \frac{\partial\theta}{\partial r}\hat{r} + \frac{1}{r}\frac{\partial\theta}{\partial\phi}\hat{\phi}$, where

$$\vec{e}_\phi = (-\sin(\phi), \cos(\phi))\quad\text{and}\quad \nabla^2\theta(x) = \frac{\partial^2\theta}{\partial r^2} + \frac{1}{r}\frac{\partial\theta}{\partial r} + \frac{1}{r^2}\frac{\partial^2\theta}{\partial\phi^2}.$$

**Problem 3:** *1 point* Show that

$$
\theta(x_1, x_2) = \theta_0 + q\phi(x_1, x_2) = \theta_0 + q\tan^{-1}(x_2/x_1)\tag{6}
$$

is a solution of Eq.(3) in $\mathbb{R}^2/0$ which satisfy Eq.(5).

The resulting textures of $\vec{S}$ is shown in Figure 2 for $\theta_0 = 0$ and $q = -1, 1, 2$.

![[PLANCKS_2019_p6_f1.png]]
*Figure 2: Examples of textures for defects with strength: $q = -1, 1, 2$ respectively.*

**Problem 4:** *1 point* In Figure 3 is shown the texture associated with two point defects. What is the strength of the two defects?

The energy associated with these particle-like defect textures:

$$
\mathcal{H} = \frac{K}{2}\int_0^R \int_0^{2\pi} r\, dr\, d\phi (\nabla\theta)^2 = \pi q^2 K \ln(R/a)\tag{7}
$$

where $R$ represents the system size, i.e. $\pi R^2 = A$.

![[PLANCKS_2019_p6_f2.png]]
*Figure 3: Textures for 2 more defects.*

**Problem 5:** *1 point* Evaluate the self-energy of a defect of strength $q$. (i.e. show that eq. 7 holds) and explain why so $|q| = 1$ defects are dominating the system.

The above considerations for a single point-defect can easily be generalized to a multi-defect system, where the defect solutions can be added and so can their strengths. An example is shown in Figure 4.

![[PLANCKS_2019_p6_f3.png]]
*Figure 4: $(\cos(\phi(x_1, x_2)), \sin(\phi(x_1, x_2)))$ field for $\phi(x_1, x_2) = \frac{\pi}{2} + \tan^{-1}((x_2 + 12)/(x_1 + 10)) - 3\tan^{-1}((x_2 + 5)/(x_1 - 13)) + 2\tan^{-1}((x_2 - 1)/(x_1 - 10))$.*

Nothing is confining the defects to a particular place on the lattice, so they are free to move.

**Problem 6:** *1 point* Calculate the translational entropy of a single defect.

Now, consider a pair of defects of strength $+1$ and $-1$. The total topological strength of the system is thus zero and the two defects can unbind. Similarly, such a pair can be created spontaneously with an energy cost Eq(7) for each defect.

**Problem 7:** *2 points* Derive an expression for the free energy of such a pair of defects, and find the temperature above which defect pairs unbind spontaneously.

Kosterlitz and Thouless (1973) argued that above this temperature the spontaneous creation and proliferation of defects will lead to a complete disordering of the system and an infinite order phase transition.

**Not a problem:** *0 points* What does it mean for a transition to be infinite order?

**Fonte:** [Testo (PDF) — p.11](https://drive.google.com/file/d/1xKKsuEJdOfO3yw8ACv5XdQhhEeZe6OMX/view)
**Topic:** [[Thermodynamics]], [[Mathematics]]
**Metodi:** [[Symmetry Argument (metodo)|Symmetry Argument]], [[Calculus-Integration (metodo)|Calculus-Integration]], [[Differential Equations (metodo)|Differential Equations]], [[Statistical Averaging (metodo)|Statistical Averaging]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** —


<div class="qlang-split" data-lang="it"></div>

Transizione di fase topologica nel modello YX bidimensionale

Nel 2016 il Premio Nobel per la Fisica è stato assegnato a tre fisici britannici, John Kosterlitz, David Thouless e Duncan Haldane, per il loro lavoro sulle fasi topologiche della materia e sulle transizioni di fase topologiche, che hanno avuto un impatto rilevante su molti ambiti della fisica. In questo esercizio esamineremo alcune semplici considerazioni in un contesto di meccanica statistica al fine di chiarire alcune caratteristiche delle transizioni di fase topologiche. I difetti topologici nei sistemi fisici emergono come strutture puntiformi o a forma di stringa nello stato "ordinato" a bassa temperatura dei sistemi dotati di simmetria continua, ad esempio ferromagneti, cristalli liquidi nematici, fluidi magnetici e superconduttori. I difetti topologici rilevanti dipendono dalla simmetria e dalla dimensione dello spazio, ma gli esempi più semplici si trovano nei ferromagneti bidimensionali. Il modello standard di ferromagnetismo con simmetria O(2) su una rete regolare bidimensionale (modello XY) assume la forma

$$
\mathcal{H} = -\frac{J}{2}\sum_{\langle ij \rangle} \vec{S}_i \vec{S}_j,\tag{2}
$$

dove ogni sito del reticolo $i = 1, \ldots, N$ è dotato della variabile $\vec{S}_i = (\cos(\theta_i), \sin(\theta_i)) \in S^1$, $\theta_i$ è l'angolo tra $\vec{S}_i$ e l'asse x. $J > 0$ è l'intensità di accoppiamento tra i vicini più prossimi.

**Problema 1:** *2 punti* Dimostrare che a basse temperature l'Eq.(2) può essere approssimata mediante un modello continuo.

$$
\mathcal{H} \approx \frac{K}{2}\frac{1}{a} = \frac{K}{2}\int d^2x \partial_\mu \theta(x)\partial_\mu \theta(x),\tag{3}
$$

dove $\vec{x} = (x_1, x_2)$ e $\partial_\mu \theta = \frac{\partial \theta}{\partial x_\mu}, \mu = 1, 2$. $A$ è l'area, $z$ è il numero di coordinazione del reticolo e $K = \frac{J}{a}$, dove $z$ è un fattore geometrico dell'ordine dell'unità che dipende dal reticolo considerato. Inoltre, l'Eq.(3) presenta un cut-off a breve distanza $a$, che è il parametro reticolare.

**Problema 2:** *2 punti* Verificare che le configurazioni energeticamente più favorevoli del campo angolare $\theta(\vec{x})$ a basse temperature soddisfino:

$$
\partial_\mu \partial_\mu \theta(x) = \nabla^2 \theta(x) = 0\tag{4}
$$

Poiché $\theta(\vec{x})$ soddisfano l'equazione di Laplace in 2D, - si tratta di un campo armonico. $\theta = \text{constant}$ è chiaramente una soluzione dell'Eq.(4), in linea con la nostra aspettativa in $T = 0$. Dimostrare che $N$ è possibile: in generale, vogliamo aspettarci che il campo angolare associato $\theta$ lungo una curva chiusa $C$ soddisfi

$$\oint_C d\theta = \oint_C \partial_\mu \theta dx_\mu = 2\pi q,\qquad q \in \mathbb{Z}$$

Se $q = 0$, $\theta(\vec{x})$ è regolare (analitico) all'interno della curva $C$. Se $q \neq 0$, all'interno di $C$ vi è almeno un punto singolare (non analitico) di $\theta(\vec{x})$. $q$ è chiamato indice topologico o intensità, che è la proprietà analitica. Supponiamo che $q$ sia situato all'origine (circondando Origo (0,0)). In generale, si può convincersi di ciò considerando un difetto in un punto specifico del reticolo, cosicché essi sono liberi di muoversi. Utilizzando le coordinate polari, abbiamo $x = r\cos\phi$, $y = r\sin\phi$ e $\nabla^2\theta(\vec{x}) = 0$ ... In queste coordinate, abbiamo $\nabla\theta = \frac{\partial\theta}{\partial r}\hat{r} + \frac{1}{r}\frac{\partial\theta}{\partial\phi}\hat{\phi}$, dove

$$\vec{e}_\phi = (-\sin(\phi), \cos(\phi))\quad\text{and}\quad \nabla^2\theta(x) = \frac{\partial^2\theta}{\partial r^2} + \frac{1}{r}\frac{\partial\theta}{\partial r} + \frac{1}{r^2}\frac{\partial^2\theta}{\partial\phi^2}.$$

**Problema 3:** *1 punto* Dimostra che

$$
\theta(x_1, x_2) = \theta_0 + q\phi(x_1, x_2) = \theta_0 + q\tan^{-1}(x_2/x_1)\tag{6}
$$

È una soluzione dell'Eq.(3) in $\mathbb{R}^2/0$ che soddisfa l'Eq.(5).

Le texture risultanti di $\vec{S}$ sono mostrate nella Figura 2 per $\theta_0 = 0$ e $q = -1, 1, 2$.

![[PLANCKS_2019_p6_f1.png]]
*Figura 2: Esempi di texture per difetti con intensità: $q = -1, 1, 2$ rispettivamente.*

**Problema 4:** *1 punto* Nella Figura 3 è mostrata la texture associata a due difetti puntiformi. Qual è l'intensità dei due difetti?

L'energia associata a queste texture di difetto simili a particelle:

$$
\mathcal{H} = \frac{K}{2}\int_0^R \int_0^{2\pi} r\, dr\, d\phi (\nabla\theta)^2 = \pi q^2 K \ln(R/a)\tag{7}
$$

dove $R$ rappresenta la dimensione del sistema, cioè $\pi R^2 = A$.

![[PLANCKS_2019_p6_f2.png]]
*Figura 3: Texture per altri 2 difetti.*

**Problema 5:** *1 punto* Valuta l'autoenergia di un difetto di intensità $q$. (Cioè, dimostra che la eq. 7 vale) e spiega perché così tanti difetti $|q| = 1$ dominano il sistema.

Le considerazioni sopra esposte per un singolo difetto puntuale possono essere facilmente generalizzate a un sistema a più difetti, in cui le soluzioni relative ai difetti possono essere sommate, così come le loro intensità. Un esempio è mostrato nella Figura 4.

![[PLANCKS_2019_p6_f3.png]]
*Figura 4: campo $(\cos(\phi(x_1, x_2)), \sin(\phi(x_1, x_2)))$ per $\phi(x_1, x_2) = \frac{\pi}{2} + \tan^{-1}((x_2 + 12)/(x_1 + 10)) - 3\tan^{-1}((x_2 + 5)/(x_1 - 13)) + 2\tan^{-1}((x_2 - 1)/(x_1 - 10))$.*

Nulla confina i difetti in un punto specifico del reticolo, quindi possono muoversi liberamente.

**Problema 6:** *1 punto* Calcolare l'entropia traslazionale di un singolo difetto.

Ora, si consideri una coppia di difetti di intensità $+1$ e $-1$. La forza topologica totale del sistema è quindi nulla e i due difetti possono separarsi. Analogamente, una tale coppia può essere creata spontaneamente con un costo energetico Eq(7) per ciascun difetto.

**Problema 7:** *2 punti* Deriva un'espressione per l'energia libera di una tale coppia di difetti e determina la temperatura al di sopra della quale le coppie di difetti si separano spontaneamente.

Kosterlitz e Thouless (1973) sostennero che, al di sopra di questa temperatura, la creazione spontanea e la proliferazione di difetti condurranno a un completo disordine del sistema e a una transizione di fase dell'ordine infinita.

**Nessun problema:** *0 punti* Cosa significa che una transizione è di ordine infinito?

**Fonte:** [Testo (PDF) — p.11](https://drive.google.com/file/d/1xKKsuEJdOfO3yw8ACv5XdQhhEeZe6OMX/view)
**Topic:** [[Thermodynamics]], [[Mathematics]]
**Metodi:** [[Symmetry Argument (metodo)|Symmetry Argument]], [[Calculus-Integration (metodo)|Calculus-Integration]], [[Differential Equations (metodo)|Differential Equations]], [[Statistical Averaging (metodo)|Statistical Averaging]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** —



<span class="atom-split" id="q07" data-atom="q07" data-title="PLANCKS 2019 — Odense — Quesito 7" data-tags="kg/prova,paese/International,comp/PLANCKS,topic/nuclear-particle-physics,argomento/fisica-moderna,difficolta/5,multidisciplina/multi,object/electron,topic/nuclear-e-particle-physics,topic/electromagnetism"></span>

<div class="qlang-switch" data-default="en"></div>



**Higgs Mechanism**

A long range force like the electromagnetic force is mediated by massless gauge bosons. A force like the weak force is short range and its strength decreases exponentially with the distance. The mediating gauge bosons are massive. While the electromagnetic force is connected to the Coulomb potential, the weak force can be derived from the Yukawa potential

$$
V^{Yuk}(r) = \frac{e^{-\frac{r}{r_0}}r}{4\pi r}\tag{8}
$$

where $M$ is the mass of the mediating gauge boson. The Yukawa potential is the solution of the Klein-Gordon equation for a scalar potential with a pointlike source at the origin.

The Higgs mechanism allows to introduce masses for gauge bosons without destroying the underlying gauge symmetry.

The mechanism can be illustrated by looking at the example of a superconductor. An electromagnetic field entering a superconductor is exponentially suppressed. This effect is the so-called Meißner-Ochsenfeld effect.

The relation between a magnetic field $\vec{B}$ and the superconducting current density $\vec{j}_s$ is given by the London equation:

$$
\nabla \times \vec{j}_s = -\frac{(2e)^2 n_s}{m_s c}\vec{B}\tag{9}
$$

where $n_s = \frac{1}{2}n_e$ is the number density of the Cooper pairs $n_e$, the number density of the electrons associated to the superconductivity. The mass of a Cooper pair is denoted by $m_s = 2m_e$ and $m_e$ is the mass of the electron.

a) *(2 points)* Assume a static case with

$$
\frac{\partial \vec{E}}{\partial t} = 0\tag{10}
$$

and use the Maxwell's equations (in SI units) to derive

$$
\nabla^2 \vec{B} = \frac{\mu_0 (2e)^2 n_s}{m_s c}\vec{B}\tag{11}
$$

where $\lambda$ is the penetration depth.

b) *(3 points)* Assume a magnetic field in z-direction with its absolute value depending on $x$, $\vec{B} = B(x)\vec{e}_z$, and find a solution to the differential equation resulting from Eq. (11) with the boundary condition that $\vec{B}$ is vanishing for $x \to \infty$.

c) *(1 point)* Compare the given Yukawa potential and the found solution for the $\vec{B}$ field and guess a relation between the penetration length $\lambda$ and the mass $M$.

d) *(3 points)* Show that the vector potential $\vec{A}$ with $\vec{B} = \nabla \times \vec{A}$ in Coulomb gauge ($\nabla \cdot \vec{A} = 0$) fulfills

$$
-\nabla^2 \vec{A} = \mu_0 \vec{j}_s\tag{12}
$$

Now, using the knowledge from before show that the time-independent Proca equation for a massive vector field,

$$
\left[-\nabla^2 + \mu_0 \left(\frac{c}{4}M\right)^2\right]\vec{A} = 0,\tag{13}
$$

is fulfilled assuming an appropriate gauge (specify what you choose). Remark: This procedure can also be done for the time-dependent case where the vector potential fulfils the inhomogeneous wave equation

$$
\left[\frac{1}{c^2}\frac{\partial^2}{\partial t^2} - \nabla^2\right]\vec{A} = \vec{j}_s,\tag{14}
$$

which corresponds to the photons having mass.

e) *(2 points)* In the framework of the Higgs mechanism, it is assumed that there is a vacuum field that suppresses the in principal long range field of the weak force exponentially, analogously to what happens in the principle Image range field of the electromagnetic force. The $W$ and $Z$ boson have "effective" masses.

In natural units ($\hbar = c = \mu_0 = 1$), we can write the current $\vec{j}$ in the massive gauge boson case with the gauge field $\vec{A}$ as

$$
\vec{j} = -g^2 v^2 \vec{A}\tag{16}
$$

where $g$ is the coupling strength and $v$ is the minimum (vacuum) of the potential

$$
V = \mu v^2 + \lambda v^4,\qquad \lambda > 0\tag{17}
$$

where $\mu$ and $\lambda$ are real parameters of the Higgs potential and $\phi$ is the Higgs field. Which condition needs $\mu^2$ to fulfil so that a non-vanishing $v$ exists? What is the measured mass of the gauge boson? (You may use relations that have been useful before for relating the two pictures, the one of the mass and the one of the surface current.)

**Fonte:** [Testo (PDF) — p.14](https://drive.google.com/file/d/1xKKsuEJdOfO3yw8ACv5XdQhhEeZe6OMX/view)
**Topic:** [[Nuclear & Particle Physics]], [[Electromagnetism]]
**Metodi:** [[Differential Equations (metodo)|Differential Equations]], [[Wave Equation (metodo)|Wave Equation]], [[Dimensional Analysis (metodo)|Dimensional Analysis]], [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Electron (object)|Electron]]


<div class="qlang-split" data-lang="it"></div>

**Meccanismo di Higgs**

Una forza a lungo raggio come la forza elettromagnetica è mediata da bosoni di gauge privi di massa. Una forza come la forza debole è a corto raggio e la sua intensità diminuisce esponenzialmente con la distanza. I bosoni di gauge mediatori sono dotati di massa. Mentre la forza elettromagnetica è legata al potenziale di Coulomb, la forza debole può essere ricavata dal potenziale di Yukawa.

$$
V^{Yuk}(r) = \frac{e^{-\frac{r}{r_0}}r}{4\pi r}\tag{8}
$$

dove $M$ è la massa del bosone di gauge mediato. Il potenziale di Yukawa è la soluzione dell'equazione di Klein-Gordon per un potenziale scalare con una sorgente puntiforme all'origine.

Il meccanismo di Higgs consente di introdurre masse per i bosoni di gauge senza distruggere la simmetria di gauge sottostante.

Il meccanismo può essere illustrato considerando l'esempio di un superconduttore. Un campo elettromagnetico che penetra in un superconduttore viene soppresso in modo esponenziale. Questo effetto è il cosiddetto effetto Meißner-Ochsenfeld.

La relazione tra un campo magnetico $\vec{B}$ e la densità di corrente superconduttiva $\vec{j}_s$ è data dall'equazione di London:

$$
\nabla \times \vec{j}_s = -\frac{(2e)^2 n_s}{m_s c}\vec{B}\tag{9}
$$

dove $n_s = \frac{1}{2}n_e$ è la densità numerica delle coppie di Cooper $n_e$, la densità numerica degli elettroni associati alla superconduttività. La massa di una coppia di Cooper è indicata con $m_s = 2m_e$ e $m_e$ è la massa dell'elettrone.

a) *(2 punti)* Si assuma un caso statico con

$$
\frac{\partial \vec{E}}{\partial t} = 0\tag{10}
$$

e utilizzare le equazioni di Maxwell (in unità SI) per ricavare

$$
\nabla^2 \vec{B} = \frac{\mu_0 (2e)^2 n_s}{m_s c}\vec{B}\tag{11}
$$

dove $\lambda$ è la profondità di penetrazione.

b) *(3 punti)* Si assuma un campo magnetico nella direzione z il cui valore assoluto dipende da $x$ e $\vec{B} = B(x)\vec{e}_z$, e si determini una soluzione dell'equazione differenziale che deriva dall'Eq. (11) con la condizione al contorno secondo cui $\vec{B}$ tende a zero per $x \to \infty$.

c) *(1 punto)* Confronta il potenziale di Yukawa dato e la soluzione trovata per il campo $\vec{B}$, e ipotizza una relazione tra la lunghezza di penetrazione $\lambda$ e la massa $M$.

d) *(3 punti)* Dimostrare che il potenziale vettore $\vec{A}$ con $\vec{B} = \nabla \times \vec{A}$ nel gauge di Coulomb ($\nabla \cdot \vec{A} = 0$) soddisfa

$$
-\nabla^2 \vec{A} = \mu_0 \vec{j}_s\tag{12}
$$

Ora, utilizzando le conoscenze acquisite in precedenza, dimostra che l'equazione di Proca indipendente dal tempo per un campo vettoriale massivo,

$$
\left[-\nabla^2 + \mu_0 \left(\frac{c}{4}M\right)^2\right]\vec{A} = 0,\tag{13}
$$

Si soddisfa assumendo un calibro appropriato (specificare la scelta effettuata). Osservazione: questa procedura può essere applicata anche al caso dipendente dal tempo in cui il potenziale vettore soddisfa l'equazione d'onda non omogenea.

$$
\left[\frac{1}{c^2}\frac{\partial^2}{\partial t^2} - \nabla^2\right]\vec{A} = \vec{j}_s,\tag{14}
$$

che corrisponde al fatto che i fotoni abbiano massa.

e) *(2 punti)* Nel quadro del meccanismo di Higgs, si assume l'esistenza di un campo del vuoto che sopprime in modo esponenziale il campo a lungo raggio, in linea di principio, della forza debole, in modo analogo a quanto accade nel campo a raggio d'immagine principale della forza elettromagnetica. I bosoni $W$ e $Z$ hanno masse "effettive".

In unità naturali ($\hbar = c = \mu_0 = 1$), possiamo scrivere la corrente $\vec{j}$ nel caso del bosone di gauge massivo con il campo di gauge $\vec{A}$ come

$$
\vec{j} = -g^2 v^2 \vec{A}\tag{16}
$$

dove $g$ è l'intensità di accoppiamento e $v$ è il minimo (a vuoto) del potenziale

$$
V = \mu v^2 + \lambda v^4,\qquad \lambda > 0\tag{17}
$$

dove $\mu$ e $\lambda$ sono parametri reali del potenziale di Higgs e $\phi$ è il campo di Higgs. Quale condizione deve soddisfare $\mu^2$ affinché esista un $v$ non nullo? Qual è la massa misurata del bosone di gauge? (Puoi utilizzare relazioni che sono state utili in precedenza per mettere in relazione i due quadri, quello della massa e quello della corrente di superficie.)

**Fonte:** [Testo (PDF) — p.14](https://drive.google.com/file/d/1xKKsuEJdOfO3yw8ACv5XdQhhEeZe6OMX/view)
**Topic:** [[Nuclear & Particle Physics]], [[Electromagnetism]]
**Metodi:** [[Differential Equations (metodo)|Differential Equations]], [[Wave Equation (metodo)|Wave Equation]], [[Dimensional Analysis (metodo)|Dimensional Analysis]], [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Electron (object)|Electron]]



<span class="atom-split" id="q08" data-atom="q08" data-title="PLANCKS 2019 — Odense — Quesito 8" data-tags="kg/prova,paese/International,comp/PLANCKS,topic/astrophysics,argomento/gravitazione-e-astrofisica,difficolta/5,multidisciplina/multi,object/black-hole,topic/gravitation"></span>

<div class="qlang-switch" data-default="en"></div>



**Black Hole Picture**

In this problem, we will explore the recently unveiled image of the black hole M87*, recorded by the Event Horizon Telescope collaboration.

1. *(2 points)* Use Newtonian mechanics, together with the information that the speed of light in a universal "speed limit", to derive the radius of a black hole. Do not use Special or General Relativity here.

   Compare to the correct result from General Relativity, which says that in radial coordinates (so-called Schwarzschild coordinates), the radius of a black hole of mass $M$ is given by $r_{\text{Sch}} = \frac{2GM}{c^2}$, where $G = 7 \cdot 10^{-11}\,m^3/kg^2$ is the Newton constant, and $c = 3 \cdot 10^8\,m/s$ is the speed of light. Can you provide an argument why your result, even though it makes use of the wrong assumptions, gives roughly the correct answer? (hint: it might be useful to think about units to find an answer.)

2. *(1 point)* The black hole has a "shadow" (dark region in the center of the image) because it "traps" light inside its event horizon, which is the Schwarzschild radius in the case of non-rotating black holes.

   Explain the existence of a light ring (the bright region around the shadow), based on the effect that massive compact objects act as "gravitational lenses", i.e., they bend light. In your explanation, take into account that the horizon (for $r = r_s$ for a non-spinning black hole) acts like the surface of an object (so it absorbs the light - it is not a surface in which light rays stay at constant $r$.

3. *(1 point)* To estimate the size of the shadow of the black hole, you need the information about the mass of M87*. From the data which is now available it is roughly $M_{M87} = 6.5 \times 10^9 M_{\odot}$, where $M_{\odot}$ is the mass of the sun, which is $M_{\odot} = 2 \times 10^{30}$. Finally, take into account the information that the EHT observes at a wavelength of $\lambda \approx 1\,\text{mm}$, and that for a telescope of dish size $L$ the resolution it can achieve is given by $\lambda/L$. Discuss your result in view of the fact that the EHT actually uses a collection of telescopes, located at the South Pole, in South America, North America and Europe.

4. *(2 points)* Observing the shadow of a black hole provides an unprecedented way of testing Einstein's theory of General Relativity (GR), because observing the shadow and comparing to predictions from GR tests gravity in the so-called "strong-field regime". Think about a way of quantifying this and compare to how "strong" gravity is in the solar system, where many observational tests of General Relativity already exist. (For a rough comparison, it might be useful to use the radius of the sun, $r_\odot \approx 7 \cdot 10^8\,m$.)

![[PLANCKS_2019_p8_f1.png]]
*Figure 5: Image of M87\*, Event Horizon Telescope Collaboration (The Astrophysical Journal Letters,875,L1(17pp), 2019 April 10).*

**Fonte:** [Testo (PDF) — p.16](https://drive.google.com/file/d/1xKKsuEJdOfO3yw8ACv5XdQhhEeZe6OMX/view)
**Topic:** [[Astrophysics]], [[Gravitation]]
**Metodi:** [[Order-of-Magnitude Estimation (metodo)|Order-of-Magnitude Estimation]], [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Dimensional Analysis (metodo)|Dimensional Analysis]], [[Energy Conservation Method (metodo)|Energy Conservation Method]]
**Competenze:** [[Estimation & Approximation (competenza)|Estimation & Approximation]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Unit Conversion (competenza)|Unit Conversion]]
**Objects:** [[Black Hole (object)|Black Hole]]


<div class="qlang-split" data-lang="it"></div>

**Immagine del buco nero**

In questo problema, esploreremo l'immagine del buco nero M87*, resa nota di recente, registrata dalla collaborazione Event Horizon Telescope.

1. *(2 punti)* Utilizza la meccanica newtoniana, insieme all'informazione secondo cui la velocità della luce costituisce un "limite di velocità" universale, per ricavare il raggio di un buco nero. Qui non utilizzare la relatività ristretta né quella generale.

Confrontalo con il risultato corretto della relatività generale, secondo cui in coordinate radiali (le cosiddette coordinate di Schwarzschild), il raggio di un buco nero di massa $M$ è dato da $r_{\text{Sch}} = \frac{2GM}{c^2}$, dove $G = 7 \cdot 10^{-11}\,m^3/kg^2$ è la costante di Newton e $c = 3 \cdot 10^8\,m/s$ è la velocità della luce. Riesci a fornire un argomento per spiegare perché il tuo risultato, pur facendo uso di ipotesi errate, dia una risposta approssimativamente corretta? (Suggerimento: potrebbe essere utile riflettere sulle unità di misura per trovare una risposta.)

2. *(1 punto)* Il buco nero ha un'"ombra" (una regione scura al centro dell'immagine) perché "intrappola" la luce all'interno del proprio orizzonte degli eventi, che nel caso dei buchi neri non rotanti corrisponde al raggio di Schwarzschild.

Spiega l'esistenza di un anello luminoso (la regione brillante intorno all'ombra) sulla base dell'effetto per cui gli oggetti compatti massicci agiscono come "lenti gravitazionali", cioè deviano la luce. Nella tua spiegazione, tieni conto che l'orizzonte (per $r = r_s$ in un buco nero non rotante) agisce come la superficie di un oggetto (quindi assorbe la luce: non è una superficie in cui i raggi di luce mantengono costante l'$r$).

3. *(1 punto)* Per stimare le dimensioni dell'ombra del buco nero, è necessaria l'informazione sulla massa di M87*. Dai dati attualmente disponibili, essa è approssimativamente $M_{M87} = 6.5 \times 10^9 M_{\odot}$, dove $M_{\odot}$ è la massa del Sole, pari a $M_{\odot} = 2 \times 10^{30}$. Infine, si tenga conto del fatto che l'EHT osserva a una lunghezza d'onda di $\lambda \approx 1\,\text{mm}$ e che, per un telescopio con diametro dello specchio di $L$, la risoluzione che può raggiungere è data da $\lambda/L$. Discutete il vostro risultato alla luce del fatto che l'EHT utilizza in realtà una rete di telescopi situati al Polo Sud, in Sud America, in Nord America e in Europa.

4. *(2 punti)* Osservare l'ombra di un buco nero offre un modo senza precedenti per mettere alla prova la teoria della relatività generale (GR) di Einstein, poiché osservare l'ombra e confrontarla con le previsioni della GR consente di mettere alla prova la gravità nel cosiddetto "regime a campo forte". Pensa a un modo per quantificare questo aspetto e confrontalo con la "forza" della gravità nel Sistema Solare, dove esistono già molti test osservativi della relatività generale. (Per un confronto approssimativo, potrebbe essere utile usare il raggio del Sole, $r_\odot \approx 7 \cdot 10^8\,m$.)

![[PLANCKS_2019_p8_f1.png]]
*Figura 5: Immagine di M87\*, Event Horizon Telescope Collaboration (The Astrophysical Journal Letters, 875, L1 (17 pp), 10 aprile 2019).*

**Fonte:** [Testo (PDF) — p.16](https://drive.google.com/file/d/1xKKsuEJdOfO3yw8ACv5XdQhhEeZe6OMX/view)
**Topic:** [[Astrophysics]], [[Gravitation]]
**Metodi:** [[Order-of-Magnitude Estimation (metodo)|Order-of-Magnitude Estimation]], [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Dimensional Analysis (metodo)|Dimensional Analysis]], [[Energy Conservation Method (metodo)|Energy Conservation Method]]
**Competenze:** [[Estimation & Approximation (competenza)|Estimation & Approximation]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Unit Conversion (competenza)|Unit Conversion]]
**Objects:** [[Black Hole (object)|Black Hole]]



<span class="atom-split" id="q09" data-atom="q09" data-title="PLANCKS 2019 — Odense — Quesito 9" data-tags="kg/prova,paese/International,comp/PLANCKS,topic/modern-quantum-physics,argomento/fisica-moderna,difficolta/5,multidisciplina/multi,object/electron,topic/magnetism"></span>

<div class="qlang-switch" data-default="en"></div>



**Solid State Physics**

The Fermi surface of a material is given by

$$\varepsilon(\mathbf{k}) = \hbar^2\left(\frac{k_x^2 + k_y^2}{m^*} + \frac{k_z^2}{2m^*}\right)$$

where $m^*$ and $2m^*$ are effective masses and $\mathbf{k} = (k_x, k_y, k_z)$ is the wavevector of the electron.

We consider an electron on the Fermi surface in the point $\mathbf{k}^0 = (k_x^0, k_y^0, k_z^0)$.

a) *(1 point)* Determine the velocity vector for the electron $\mathbf{v} = \frac{1}{\hbar}\nabla_\mathbf{k}\varepsilon(\mathbf{k})$ ($\nabla_k$ being the gradient with respect to $\mathbf{v}$).

An electric field $\mathbf{E} = (E, 0, 0)$ is applied.

b) *(2 points)* Determine the direction and magnitude for the acceleration of the electron.

Now the direction of the electric field is changed to $\mathbf{E} = \left(\frac{E}{\sqrt{2}}, 0, \frac{E}{\sqrt{2}}\right)$.

c) *(2 points)* Determine the new direction and magnitude for the acceleration of the electron.

Now the electric field $\mathbf{E} = \mathbf{0}$ and is replaced by a magnetic field $\mathbf{B} = (B, 0, 0)$.

d) *(3 points)* Show that

$$\frac{dk_x}{dt} = 0\;;\quad \frac{dk_y}{dt} = -\omega_1 dk_z;\quad \frac{dk_z}{dt} = \omega_2 dk_y$$

and determine $\omega_1$ and $\omega_2$.

e) *(2 points)* Show from the result in d) that the electron oscillates in a plane perpendicular to $\mathbf{B}$ and determine the frequency of the oscillation.

**Fonte:** [Testo (PDF) — p.18](https://drive.google.com/file/d/1xKKsuEJdOfO3yw8ACv5XdQhhEeZe6OMX/view)
**Topic:** [[Modern-Quantum Physics]], [[Magnetism]]
**Metodi:** [[Lorentz Force Analysis (metodo)|Lorentz Force Analysis]], [[Vector Decomposition (metodo)|Vector Decomposition]], [[Differential Equations (metodo)|Differential Equations]], [[Simple Harmonic Motion Analysis (metodo)|Simple Harmonic Motion Analysis]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Electron (object)|Electron]]


<div class="qlang-split" data-lang="it"></div>

**Fisica dello stato solido**

La superficie di Fermi di un materiale è data da

$$\varepsilon(\mathbf{k}) = \hbar^2\left(\frac{k_x^2 + k_y^2}{m^*} + \frac{k_z^2}{2m^*}\right)$$

dove $m^*$ e $2m^*$ sono le masse efficaci e $\mathbf{k} = (k_x, k_y, k_z)$ è il vettore d'onda dell'elettrone.

Consideriamo un elettrone sulla superficie di Fermi nel punto $\mathbf{k}^0 = (k_x^0, k_y^0, k_z^0)$.

a) *(1 punto)* Determina il vettore velocità per l'elettrone $\mathbf{v} = \frac{1}{\hbar}\nabla_\mathbf{k}\varepsilon(\mathbf{k})$ ($\nabla_k$ essendo il gradiente rispetto a $\mathbf{v}$).

Viene applicato un campo elettrico $\mathbf{E} = (E, 0, 0)$.

b) *(2 punti)* Determina la direzione e il modulo dell'accelerazione dell'elettrone.

Ora la direzione del campo elettrico viene modificata in $\mathbf{E} = \left(\frac{E}{\sqrt{2}}, 0, \frac{E}{\sqrt{2}}\right)$.

c) *(2 punti)* Determina la nuova direzione e l'entità dell'accelerazione dell'elettrone.

Ora il campo elettrico $\mathbf{E} = \mathbf{0}$ viene sostituito da un campo magnetico $\mathbf{B} = (B, 0, 0)$.

d) *(3 punti)* Dimostrare che

$$\frac{dk_x}{dt} = 0\;;\quad \frac{dk_y}{dt} = -\omega_1 dk_z;\quad \frac{dk_z}{dt} = \omega_2 dk_y$$

e determina $\omega_1$ e $\omega_2$.

e) *(2 punti)* A partire dal risultato di d), dimostra che l'elettrone oscilla in un piano perpendicolare a $\mathbf{B}$ e determina la frequenza dell'oscillazione.

**Fonte:** [Testo (PDF) — p.18](https://drive.google.com/file/d/1xKKsuEJdOfO3yw8ACv5XdQhhEeZe6OMX/view)
**Topic:** [[Modern-Quantum Physics]], [[Magnetism]]
**Metodi:** [[Lorentz Force Analysis (metodo)|Lorentz Force Analysis]], [[Vector Decomposition (metodo)|Vector Decomposition]], [[Differential Equations (metodo)|Differential Equations]], [[Simple Harmonic Motion Analysis (metodo)|Simple Harmonic Motion Analysis]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Electron (object)|Electron]]



<span class="atom-split" id="q10" data-atom="q10" data-title="PLANCKS 2019 — Odense — Quesito 10" data-tags="kg/prova,paese/International,comp/PLANCKS,topic/thermodynamics,argomento/termodinamica,difficolta/5,multidisciplina/mono,topic/mathematics"></span>

<div class="qlang-switch" data-default="en"></div>



**Freezing Front**

In this problem we consider the freezing of water in a lake. When the temperature drops sufficiently the water begins to freeze and we wish to investigate the ice thickness with time.

The thickness of the ice is controlled by the rate at which the heat flow through the ice removes the latent heat released during solidification. We assume that the entire body of water has a constant temperature of $0\,^\circ\text{C}$, while the air above the freezing front is at a constant temperature $T_\infty$ and that the freezing temperature, $T_m$, and the temperature distribution in the ice is linear. The temperature at the surface is constant, $T_0$. At time $t$ the freezing front is at a distance, $X(t)$.

(a) *2 points* Obtain an expression for the rate of latent heat release of the liquid-solid transition.

(b) *2 points* Use the law of heat conduction to obtain an expression for the rate of flow of heat through the ice.

(c) *3 points* Hence show that the position of the freezing front is given by

$$
X(t) = \sqrt{2Kt}\tag{18}
$$

and find a formula for the constant K.

An analytic solution exists for this model

$$X(t) = 2\lambda\sqrt{\alpha t}$$

where $\alpha = \frac{k}{\rho c}$ and $\lambda$ is the solution of the transcendental equation

$$\lambda e^{\lambda^2}\text{erf}(\lambda) = \frac{c(T_m - T_0)}{L\sqrt{\pi}}\qquad\text{with}\qquad \text{erf}(\lambda) = \frac{2}{\sqrt{\pi}}\int_0^\lambda e^{-u^2}\,du$$

(d) *2 points* Use a first order approximation to find an expression for $\lambda^2$ and show that this also leads to the approximation (18).

(e) *1 point* This problem is set in terms of the freezing of water, how appropriate would it be as a first model for the solidification of molten steel?

**Parameters**

$k$ Thermal conductivity, $W\,m^{-1}\,K^{-1}$
$L$ Specific latent heat of fusion, $J\,\text{kg}^{-1}$
$\rho$ Density, $\text{kg}\,m^{-3}$
$c$ Specific heat capacity, $J\,\text{kg}^{-1}\,K^{-1}$

| Values (in SI units) | ice | steel |
|---|---|---|
| $T_m$ | 273 | 1650 |
| $\rho$ | 900 | 7900 |
| $L$ | $3.3 \cdot 10^5$ | $2.7 \cdot 10^5$ |
| $c$ | 2100 | 450 |
| $k$ | 2.2 | 40 |

**Fonte:** [Testo (PDF) — p.19](https://drive.google.com/file/d/1xKKsuEJdOfO3yw8ACv5XdQhhEeZe6OMX/view)
**Topic:** [[Thermodynamics]], [[Mathematics]]
**Metodi:** [[First Law of Thermodynamics (metodo)|First Law of Thermodynamics]], [[Differential Equations (metodo)|Differential Equations]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]], [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** —


<div class="qlang-split" data-lang="it"></div>

**Fronte freddo**

In questo problema consideriamo il congelamento dell'acqua in un lago. Quando la temperatura scende abbastanza, l'acqua inizia a congelare e vogliamo studiare l'andamento dello spessore del ghiaccio nel tempo.

Lo spessore del ghiaccio è controllato dalla velocità con cui il flusso di calore che attraversa il ghiaccio rimuove il calore latente rilasciato durante la solidificazione. Si assume che l'intero corpo d'acqua abbia una temperatura costante pari a $0\,^\circ\text{C}$, mentre l'aria sopra il fronte di congelamento abbia una temperatura costante pari a $T_\infty$, e che la temperatura di congelamento, $T_m$, e la distribuzione della temperatura nel ghiaccio siano lineari. La temperatura in superficie è costante, $T_0$. Al tempo $t$, il fronte di congelamento si trova a una distanza di $X(t)$.

(a) *2 punti* Ottenere un'espressione per la velocità di rilascio del calore latente della transizione liquido-solido.

(b) *2 punti* Utilizzare la legge della conduzione termica per ottenere un'espressione per la portata di calore che attraversa il ghiaccio.

(c) *3 punti* Di conseguenza, dimostrare che la posizione del fronte di congelamento è data da

$$
X(t) = \sqrt{2Kt}\tag{18}
$$

e trova una formula per la costante K.

Per questo modello esiste una soluzione analitica.

$$X(t) = 2\lambda\sqrt{\alpha t}$$

dove $\alpha = \frac{k}{\rho c}$ e $\lambda$ sono la soluzione dell'equazione trascendente

$$\lambda e^{\lambda^2}\text{erf}(\lambda) = \frac{c(T_m - T_0)}{L\sqrt{\pi}}\qquad\text{with}\qquad \text{erf}(\lambda) = \frac{2}{\sqrt{\pi}}\int_0^\lambda e^{-u^2}\,du$$

(d) *2 punti* Utilizzare un'approssimazione del primo ordine per trovare un'espressione per $\lambda^2$ e dimostrare che ciò porta anche all'approssimazione (18).

(e) *1 punto* Questo problema è formulato in termini di congelamento dell'acqua: quanto sarebbe appropriato come primo modello per la solidificazione dell'acciaio fuso?

**Parametri**

$k$ Conduttività termica, $W\,m^{-1}\,K^{-1}$ $L$ Calore latente specifico di fusione, $J\,\text{kg}^{-1}$ $\rho$ Densità, $\text{kg}\,m^{-3}$ $c$ Calore specifico, $J\,\text{kg}^{-1}\,K^{-1}$

| Valori (in unità SI) | ghiaccio | acciaio |
|---|---|---|
| $T_m$ | 273 | 1650 |
| $\rho$ | 900 | 7900 |
| $L$ | $3.3 \cdot 10^5$ | $2.7 \cdot 10^5$ |
| $c$ | 2100 | 450 |
| $k$ | 2.2 | 40 |

**Fonte:** [Testo (PDF) — p.19](https://drive.google.com/file/d/1xKKsuEJdOfO3yw8ACv5XdQhhEeZe6OMX/view)
**Topic:** [[Thermodynamics]], [[Mathematics]]
**Metodi:** [[First Law of Thermodynamics (metodo)|First Law of Thermodynamics]], [[Differential Equations (metodo)|Differential Equations]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]], [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** —
