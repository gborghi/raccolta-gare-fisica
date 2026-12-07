---
title: APhO 2004 — Sperimentale
tipo: prova
tags:
  - kg/prova
  - paese/asia
  - comp/APhO
---
<div class="atom-reader" data-prova="apho_2004_exp"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="APhO 2004 — Sperimentale — Quesito 1" data-tags="kg/prova,paese/Asia,comp/APhO,topic/magnetism,argomento/elettromagnetismo,difficolta/4,multidisciplina/mono,object/magnet,object/coil,topic/electromagnetism"></span>

<div class="qlang-switch" data-default="en"></div>



### Hall effect and magnetoresistivity effect

#### Apparatus and materials

1. Three digital multimeters.
2. A Hall sensor with four pins MNPQ (M in black wire, N yellow wire, P red wire, Q green wire), fixed on a printed circuit, a pair of conductors leading to M, N; another pair of conductors leading to P, Q.
3. A permanent magnet in the shape of a disk, of radius $r = 14\ \text{mm}$, of thickness $t = 4\ \text{mm}$. The magnetization is perpendicular to the surface of the disk. The value $B_0$ (in Tesla) of the magnetic field at the surface of the magnet is written on the magnet's surface.

   *During the experiment, keep the magnet far away from the Hall sensor whenever you do not use it.*
4. A coil of $N$ turns is wound on a core having the shape of a toroid, made of a ferromagnetic material. The average diameter of the core is $\rho = 25\ \text{mm}$. The toroid has a gap of width $d = 3\ \text{mm}$.
5. A box with two independent 1.5 V dry cells. The cell connected in series to a 10 kΩ variable resistor, called *battery 1*, is used to supply the current to the Hall sensor. The second cell, called *battery 2*, is used to supply the current to the coil only during the measurement.
6. A protractor with a small hole at its center.
7. A piece of plexiglass with a small needle fixed on it.
8. A holder for the printed circuit with the Hall sensor.
9. A small piece of plastic used to fix the sensor on the needle.
10. Conductors with negligible resistance.
11. Graph papers.

> [!figure] Figure 1 — Apparatus layout
> ![[APhO_2004_exp_Q1_p1_f1.png]]
> Numbered items: 1 — digital multimeters; 2 — protractor; 3 — magnet; 4 — printed circuit with the Hall sensor; 5 — box with the two dry cells; 6 — plexiglass with the needle; 7 — graph paper; 8 — holder for the printed circuit; 9 — sensor mount. A 10 kΩ variable resistor is indicated at the top left.

#### Experiment

##### I. Introduction

###### 1. The magnetoresistivity effect and the Hall effect.

Consider a conductor sample in the shape of a parallelepiped of length $a$, width $b$ and thickness $c$ (see Figure 2). The current $I$ flows along the direction of $a$. If the sample is placed in a magnetic field $\vec{B}$, the magnetic field affects the resistance $R$ of the sample. This effect is called the **magneto-resistivity effect (MRE)**. Let $\Delta R$ be the increase of the resistance $R$ of the sample, $R_0$ the value of the resistance in the absence of a magnetic field, then the magnitude of the MRE is defined by the ratio $\Delta R / R_0$.

> [!figure] Figure 2 — Sample geometry
> ![[APhO_2004_exp_Q1_p2_f1.png]]

Assume that the applied magnetic field is uniform and the magnetic induction vector $\vec{B}$ is parallel to the top face of the sample as shown in Figure 2. If the charge carriers in the sample are electrons, the Lorentz force will bend them upward, and the top face of the sample will be charged negatively. This effect is called the **Hall effect**. The voltage appearing between electrodes M (on the top face) and N (on the bottom face) is called the **Hall voltage**. This can be measured by use of a voltmeter.

The potential difference measured between the electrodes M and N is given by

$$
U_{MN} = U_H + V_{MN} \tag{1}
$$

where $U_H$ is the Hall voltage, $V_{MN}$ is the potential difference in the absence of a magnetic field due to some undesired effects (the electrodes M and N being not exactly opposite to each other, etc.).

Normally, the Hall voltage $U_H$ is proportional to $I\,B\,\sin\theta$, and the magnitude of the MRE is proportional to $B^2\sin^2\theta$, where $\theta$ is the angle between vector $\vec{B}$ and the current direction. But when the sample has a non regular shape, the dependence of $U_H$ and $\Delta R / R$ on $B\sin\theta$ may be more complicated.

The Hall effect is used to fabricate a device for measuring the magnetic field. This device is called the **Hall sensor**. For a Hall sensor, the expression of $U_H$ is given by:

$$
U_H = \alpha\,I\,B\,\sin\theta \tag{2}
$$

where $\alpha$ is, by definition, the sensitivity of the Hall sensor.

##### II. The measuring sample

The measuring sample in this experiment is a commercial Hall sensor. It consists of a small thin semiconductor plate covered with plastic, with 4 ohmic electrodes, leading to the pins M, N, P, Q (see Figure 3). It is used in this experiment to study both the MRE and the Hall effect.

> [!figure] Figure 3 — Commercial Hall sensor (pin layout)
> ![[APhO_2004_exp_Q1_p2_f2.png]]

Place the sensor in the magnetic field and use an ohmmeter to measure the resistance between pins M and N, we can deduce the magnitude of the MRE. Set a current ($I \sim 1\ \text{mA}$) flowing from P to Q, we can study the Hall effect by measuring the voltage between M and N with a millivoltmeter.

##### III. Experiment

###### 1. Determination of the sensitivity $\alpha$ of the Hall sensor

Set the current through the sensor $I \sim 1\ \text{mA}$. Keep the distance between the sensor and the centre of the surface of the magnet $y = 2\ \text{cm}$. Adjust the orientation of the magnet to obtain maximal value of the Hall voltage. Measure the Hall voltage with some values of $I$ and determine the sensitivity $\alpha$ of the Hall sensor.

For a magnet having the shape of a disk of radius $r$, thickness $t$, the magnetic field at a point situated on its axis at a distance $y$ from the center of the disk surface with $y \gg t$ is given by the expression

$$
B(y) = \frac{1}{2}B_0\left[\frac{y+t}{\sqrt{(y+t)^2 + r^2}} - \frac{y}{\sqrt{y^2 + r^2}}\right] \tag{1}
$$

where $B_0$ is the magnetic induction at the surface of the magnet. The value of $B_0$ is given on the surface of the magnet.

**[2.0 pts]**

###### 2. Study of the dependence of $U_H$ on angle $\theta$ between $\vec{B}$ and the current direction.

Set the current through the sensor $I \sim 1\ \text{mA}$. Keep the distance between the sensor and the centre of the surface of the magnet $y = 2\ \text{cm}$. Put the magnet on the protractor so that the plane of the magnet is perpendicular to the line connecting the sensor and centre of the magnet.

a. Draw a sketch of the experimental arrangement.

b. Tabulate the values of $U_H$ for $\theta$ in the range of $-90^\circ \le \theta \le 90^\circ$.

c. Verify the proportionality between $U_H$ and $\sin\theta$ by using a graph plotted in an appropriate way.

**[2.5 pts]**

###### 3. Study of the dependence of $\Delta R / R$ on $B$, for $\vec{B}$ perpendicular to the sample plane.

The MRE is significant only at sufficiently strong magnetic field. So it is recommended to use a magnetic field as strong as possible.

a. Draw a sketch of the experimental arrangement and explain the principle of the measurements.

b. Perform measurements and tabulate the data.

c. Assume that $\Delta R / R \sim B^k$, determine the value of $k$ by using a graph plotted in an appropriate way. Estimate the maximal deviation of the obtained value of $k$.

**[4.0 pts]**

###### 4. Determination of the relative permeability $\mu$ of the ferromagnetic materials of the core of the toroidal coil

Determine the relative permeability $\mu$ of the core material at the measured current intensity $I$ by following this guidance step by step:

- Put the Hall sensor into the gap on the core.
- Connect the coil and an ammeter to *battery 2*. Use only the inputs COM and 20A of the ammeter in this case.
- Measure the current $I$ in the coil and the magnetic field $B$ in the gap.
- Calculate the value of $\mu$.

You can use the following relation:

$$\frac{B\,(\rho - d)}{\mu} + B\,d = 4\pi\cdot 10^{-7}\,N\,I$$

**[1.5 pts]**

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1rEjE481wZfPcB4nfl8SNy2T7pErzOgfe/view)
**Topic:** [[Magnetism]], [[Electromagnetism]]
**Metodi:** [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Lorentz Force Analysis (metodo)|Lorentz Force Analysis]], [[Graph Linearization (metodo)|Graph Linearization]], [[Error Propagation (metodo)|Error Propagation]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Measurement & Instrumentation (competenza)|Measurement & Instrumentation]], [[Graph Linearization (competenza)|Graph Linearization]], [[Error Propagation (competenza)|Error Propagation]]
**Objects:** [[Magnet (object)|Magnet]], [[Coil (object)|Coil]]


<div class="qlang-split" data-lang="it"></div>

### Effetto Hall ed effetto magnetoresistivo

#### Apparato e materiali

1. Tre multimetri digitali.
2. Un sensore a effetto Hall con quattro pin MNPQ (M nel filo nero, N nel filo giallo, P nel filo rosso, Q nel filo verde), fissato su un circuito stampato, una coppia di conduttori che portano a M, N; un'altra coppia di conduttori che portano a P, Q.
3. Un magnete permanente a forma di disco, con raggio $r = 14\ \text{mm}$ e spessore $t = 4\ \text{mm}$. La magnetizzazione è perpendicolare alla superficie del disco. Il valore $B_0$ (in Tesla) del campo magnetico sulla superficie del magnete è riportato sulla superficie del magnete.

*Durante l'esperimento, tieni il magnete ben lontano dal sensore di Hall ogni volta che non lo utilizzi.* 4. Una bobina con $N$ spire è avvolta su un nucleo a forma di toroide, realizzato in materiale ferromagnetico. Il diametro medio del nucleo è $\rho = 25\ \text{mm}$. Il toroide presenta un interstizio di larghezza $d = 3\ \text{mm}$. 5. Una scatola contenente due pile secche indipendenti da 1,5 V. La pila collegata in serie a un reostato variabile da 10 kΩ, denominata *batteria 1*, serve a fornire la corrente al sensore di Hall. La seconda pila, denominata *batteria 2*, serve a fornire la corrente alla bobina solo durante la misurazione. 6. Un semicerchio graduato con un piccolo foro al centro. 7. Un pezzo di plexiglass con un piccolo ago fissato sopra. 8. Un supporto per il circuito stampato con il sensore di Hall. 9. Un piccolo pezzo di plastica usato per fissare il sensore sull'ago. 10. Conduttori con resistenza trascurabile. 11. Fogli millimetrati.

> [!figure] Figura 1 — Disposizione dell'apparecchiatura > ![[APhO_2004_exp_Q1_p1_f1.png]] > Elementi numerati: 1 — multimetri digitali; 2 — goniometro; 3 — magnete; 4 — circuito stampato con il sensore di Hall; 5 — scatola con le due pile a secco; 6 — plexiglass con l'ago; 7 — carta millimetrata; 8 — supporto per il circuito stampato; 9 — supporto del sensore. In alto a sinistra è indicato un resistore variabile da 10 kΩ.

#### Esperimento

##### I. Introduzione

###### 1. L'effetto magnetoresistivo e l'effetto Hall.

Si consideri un campione conduttore a forma di parallelepipedo, di lunghezza $a$, larghezza $b$ e spessore $c$ (vedi Figura 2). La corrente $I$ fluisce lungo la direzione di $a$. Se il campione viene collocato in un campo magnetico $\vec{B}$, il campo magnetico influisce sulla resistenza $R$ del campione. Questo effetto è chiamato **effetto magnetoresistivo (MRE)**. Sia $\Delta R$ l'aumento della resistenza $R$ del campione e $R_0$ il valore della resistenza in assenza di campo magnetico; allora l'entità dell'MRE è definita dal rapporto $\Delta R / R_0$.

> [!figure] Figura 2 — Geometria di esempio > ![[APhO_2004_exp_Q1_p2_f1.png]]

Si assuma che il campo magnetico applicato sia uniforme e che il vettore di induzione magnetica $\vec{B}$ sia parallelo alla faccia superiore del campione, come mostrato nella Figura 2. Se i portatori di carica nel campione sono elettroni, la forza di Lorentz li devierà verso l'alto e la faccia superiore del campione risulterà carica negativamente. Questo effetto è chiamato **effetto Hall**. La tensione che compare tra gli elettrodi M (sulla faccia superiore) e N (sulla faccia inferiore) è chiamata **tensione di Hall**. Essa può essere misurata mediante un voltmetro.

La differenza di potenziale misurata tra gli elettrodi M e N è data da

$$
U_{MN} = U_H + V_{MN} \tag{1}
$$

dove $U_H$ è la tensione di Hall, $V_{MN}$ è la differenza di potenziale in assenza di campo magnetico dovuta ad alcuni effetti indesiderati (gli elettrodi M e N non essendo esattamente opposti l'uno all'altro, ecc.).

Normalmente, la tensione di Hall $U_H$ è proporzionale a $I\,B\,\sin\theta$, e l'ampiezza dell'MRE è proporzionale a $B^2\sin^2\theta$, dove $\theta$ è l'angolo tra il vettore $\vec{B}$ e la direzione della corrente. Ma quando il campione ha una forma non regolare, la dipendenza di $U_H$ e $\Delta R / R$ da $B\sin\theta$ può essere più complessa.

L'effetto Hall viene utilizzato per realizzare un dispositivo per misurare il campo magnetico. Questo dispositivo è chiamato **sensore Hall**. Per un sensore Hall, l'espressione di $U_H$ è data da:

$$
U_H = \alpha\,I\,B\,\sin\theta \tag{2}
$$

dove $\alpha$ è, per definizione, la sensibilità del sensore Hall.

##### II. Il campione di misurazione

Il campione di misura in questo esperimento è un sensore di Hall commerciale. È costituito da una piccola piastra semiconduttrice sottile ricoperta di plastica, dotata di 4 elettrodi ohmici collegati ai pin M, N, P, Q (vedi Figura 3). In questo esperimento viene utilizzato per studiare sia l'MRE sia l'effetto Hall.

> [!figure] Figura 3 — Sensore Commercial Hall (disposizione dei pin) > ![[APhO_2004_exp_Q1_p2_f2.png]]

Posizionare il sensore nel campo magnetico e utilizzare un ohmmetro per misurare la resistenza tra i pin M e N; possiamo dedurre l'entità dell'MRE. Impostare una corrente ($I \sim 1\ \text{mA}$) che scorre da P a Q; possiamo studiare l'effetto Hall misurando la tensione tra M e N con un millivoltmetro.

##### III. Esperimento

###### 1. Determinazione della sensibilità $\alpha$ del sensore di Hall

Imposta la corrente che attraversa il sensore $I \sim 1\ \text{mA}$. Mantieni la distanza tra il sensore e il centro della superficie del magnete $y = 2\ \text{cm}$. Regola l'orientamento del magnete per ottenere il valore massimo della tensione di Hall. Misura la tensione di Hall per alcuni valori di $I$ e determina la sensibilità $\alpha$ del sensore di Hall.

Per un magnete a forma di disco di raggio $r$ e spessore $t$, il campo magnetico in un punto situato sull'asse del disco a una distanza $y$ dal centro della superficie del disco, con $y \gg t$, è dato dall'espressione

$$
B(y) = \frac{1}{2}B_0\left[\frac{y+t}{\sqrt{(y+t)^2 + r^2}} - \frac{y}{\sqrt{y^2 + r^2}}\right] \tag{1}
$$

dove $B_0$ è l'induzione magnetica sulla superficie dell'imane. Il valore di $B_0$ è fornito sulla superficie dell'imane.

**[2,0 punti]**

###### 2. Studio della dipendenza di $U_H$ dall'angolo $\theta$ tra $\vec{B}$ e la direzione della corrente.

Imposta la corrente che passa attraverso il sensore $I \sim 1\ \text{mA}$. Mantieni la distanza tra il sensore e il centro della superficie del magnete $y = 2\ \text{cm}$. Posiziona il magnete sul trasportatore di angoli in modo che il piano del magnete sia perpendicolare alla linea che congiunge il sensore e il centro del magnete.

a. Disegna uno schizzo della disposizione sperimentale.

b. Tabulare i valori di $U_H$ per $\theta$ nell'intervallo di $-90^\circ \le \theta \le 90^\circ$.

c. Verificare la proporzionalità tra $U_H$ e $\sin\theta$ utilizzando un grafico tracciato in modo appropriato.

**[2,5 punti]**

###### 3. Studio della dipendenza di $\Delta R / R$ da $B$, con $\vec{B}$ perpendicolare al piano del campione.

L'MRE è significativo solo in presenza di un campo magnetico sufficientemente intenso. Pertanto, si raccomanda di utilizzare un campo magnetico il più intenso possibile.

a. Disegna uno schizzo della disposizione sperimentale e spiega il principio delle misurazioni.

b. Eseguire le misurazioni e tabulare i dati.

c. Si assuma che $\Delta R / R \sim B^k$, si determini il valore di $k$ utilizzando un grafico tracciato in modo appropriato. Si stimi la deviazione massima del valore ottenuto per $k$.

**[4,0 punti]**

###### 4. Determinazione della permeabilità relativa $\mu$ dei materiali ferromagnetici del nucleo della bobina toroidale

Determinare la permeabilità relativa $\mu$ del materiale del nucleo all'intensità di corrente misurata $I$ seguendo passo passo queste indicazioni:

- Inserisci il sensore Hall nello spazio tra i nuclei.
- Collegare la bobina e un amperometro a *batteria 2*. In questo caso, utilizzare solo gli ingressi COM e 20A dell'amperometro.
- Misurare la corrente $I$ nella bobina e il campo magnetico $B$ nello spazio interpolare.
- Calcola il valore di $\mu$.

Puoi utilizzare la seguente relazione:

$$\frac{B\,(\rho - d)}{\mu} + B\,d = 4\pi\cdot 10^{-7}\,N\,I$$

**[1,5 punti]**

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1rEjE481wZfPcB4nfl8SNy2T7pErzOgfe/view)
**Topic:** [[Magnetism]], [[Electromagnetism]]
**Metodi:** [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Lorentz Force Analysis (metodo)|Lorentz Force Analysis]], [[Graph Linearization (metodo)|Graph Linearization]], [[Error Propagation (metodo)|Error Propagation]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Measurement & Instrumentation (competenza)|Measurement & Instrumentation]], [[Graph Linearization (competenza)|Graph Linearization]], [[Error Propagation (competenza)|Error Propagation]]
**Objects:** [[Magnet (object)|Magnet]], [[Coil (object)|Coil]]



<span class="atom-split" id="q02" data-atom="q02" data-title="APhO 2004 — Sperimentale — Quesito 2" data-tags="kg/prova,paese/Asia,comp/APhO,topic/circuits,argomento/elettromagnetismo,difficolta/4,multidisciplina/mono,object/resistor,object/capacitor,object/inductor,topic/electromagnetism"></span>

<div class="qlang-switch" data-default="en"></div>



### Black box

#### Apparatus and materials

1. A double beam oscilloscope.
2. A function generator capable to generate sine, triangle and square waves over the 0.02 Hz to 2 MHz range.
3. A "Black box" with two groups of connectors: the ABCD group and A'B'C'D' group. Besides, there are also two connectors for the standard resistor $R_n = 5\ \text{k}\Omega$, which is isolated from the two groups.
4. Conductors of negligible resistance.
5. Graph paper.

> **Warning:** You are not allowed to open the black box.

#### Experiment

In the black box, there are two groups of passive elements (that are elements of the types: resistor $R$, capacitor $C$ or inductor (induction coil) $L$). The first group consists of three elements $Z_1$, $Z_2$, $Z_3$, connected in a star circuit as shown in Figure 1. The elements are led out to the connectors A, B, C and D, with A — the common connector of the ABCD group. The second group consists of three elements $Z'_1$, $Z'_2$, $Z'_3$ connected in the same manner to connectors A', B', C' and D', with A' — the common connector of the A'B'C'D' group (see Figure 2).

> [!figure] Figure 1 — First group (ABCD star)
> ![[APhO_2004_exp_Q2_p1_f1.png]]

> [!figure] Figure 2 — Second group (A'B'C'D' star)
> ![[APhO_2004_exp_Q2_p1_f2.png]]

1. By using the oscilloscope and the function generator, determine the type and the parameter (that is resistance of $R$, capacity of $C$, inductivity of $L$) of each of the elements $Z_1$, $Z_2$, $Z_3$ and $Z'_1$, $Z'_2$, $Z'_3$.

   **[5.0 pts]**

2. Connect five points B, C, B', C' and D' together. We obtain a new black box with terminals DD'A' (called DD'A').

   a. Draw the electric circuit of this black box.

   b. Apply a sine wave from the generator to connectors D and A'. Plot a graph of the ratio of the voltage amplitudes
   $$K = \frac{U_{D'A'}}{U_{DA'}}$$
   and the phase shift $\varphi$ between these voltages as functions of the frequency $f$ of the signal.

   c. The graphs possess a particular point at a certain frequency $f_0$. Determine the value of the frequency $f_0$, the ratio
   $$K = \frac{U_{D'A'}}{U_{DA'}}$$
   and the phase shift $\varphi$ at this frequency.

   d. Derive the relation between $f_0$ and the parameters of the elements in the black box and calculate the values of $f_0$.

   **[5.0 pts]**

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1sNQtX47X5S6mbhrXZ51AsfPxM_IhJSK_/view)
**Topic:** [[Circuits]], [[Electromagnetism]]
**Metodi:** [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Equivalent Circuit Reduction (metodo)|Equivalent Circuit Reduction]], [[Kirchhoff's Laws (metodo)|Kirchhoff's Laws]], [[Graph Linearization (metodo)|Graph Linearization]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Measurement & Instrumentation (competenza)|Measurement & Instrumentation]], [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Resistor (object)|Resistor]], [[Capacitor (object)|Capacitor]], [[Inductor (object)|Inductor]]


<div class="qlang-split" data-lang="it"></div>

### Scatola nera

#### Apparato e materiali

1. Un oscilloscopio a doppio raggio.
2. Un generatore di funzioni in grado di generare segnali sinusoidali, triangolari e quadri a una frequenza compresa tra 0,02 Hz e 2 MHz.
3. Una "scatola nera" con due gruppi di connettori: il gruppo ABCD e il gruppo A'B'C'D'. Inoltre, ci sono anche due connettori per la resistenza standard $R_n = 5\ \text{k}\Omega$, che è isolata dai due gruppi.
4. Conduttori di resistenza trascurabile.
5. Carta millimetrata.

> **Avvertenza:** Non è consentito aprire la scatola nera.

#### Esperimento

Nella scatola nera ci sono due gruppi di elementi passivi (elementi dei tipi: resistore $R$, condensatore $C$ o induttore (bobina d'induzione) $L$). Il primo gruppo è costituito da tre elementi $Z_1$, $Z_2$, $Z_3$, collegati in configurazione a stella come mostrato nella Figura 1. Gli elementi sono portati ai connettori A, B, C e D, con A come connettore comune del gruppo ABCD. Il secondo gruppo è costituito da tre elementi $Z'_1$, $Z'_2$, $Z'_3$, collegati allo stesso modo ai connettori A', B', C' e D', con A' come connettore comune del gruppo A'B'C'D' (vedi Figura 2).

> [!figure] Figura 1 — Primo gruppo (stella ABCD) > ![[APhO_2004_exp_Q2_p1_f1.png]]

> [!figure] Figura 2 — Secondo gruppo (stella A'B'C'D') > ![[APhO_2004_exp_Q2_p1_f2.png]]

1. Utilizzando l'oscilloscopio e il generatore di funzioni, determinare il tipo e il parametro (ossia la resistenza di $R$, la capacità di $C$, l'induttività di $L$) di ciascuno degli elementi $Z_1$, $Z_2$, $Z_3$ e $Z'_1$, $Z'_2$, $Z'_3$.

**[5,0 punti]**

2. Collega tra loro i cinque punti B, C, B', C' e D'. Si ottiene una nuova scatola nera con i terminali DD'A' (denominata DD'A').

a. Disegna il circuito elettrico di questa scatola nera.

b. Applicare un'onda sinusoidale proveniente dal generatore ai connettori D e A'. Tracciare un grafico del rapporto tra le ampiezze delle tensioni.
$$K = \frac{U_{D'A'}}{U_{DA'}}$$ e lo sfasamento $\varphi$ tra queste tensioni in funzione della frequenza $f$ del segnale.

c. I grafici possiedono un punto particolare a una certa frequenza $f_0$. Determinare il valore della frequenza $f_0$, il rapporto
$$K = \frac{U_{D'A'}}{U_{DA'}}$$ e lo spostamento di fase $\varphi$ a questa frequenza.

d. Deriva la relazione tra $f_0$ e i parametri degli elementi nella scatola nera, e calcola i valori di $f_0$.

**[5,0 punti]**

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1sNQtX47X5S6mbhrXZ51AsfPxM_IhJSK_/view)
**Topic:** [[Circuits]], [[Electromagnetism]]
**Metodi:** [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Equivalent Circuit Reduction (metodo)|Equivalent Circuit Reduction]], [[Kirchhoff's Laws (metodo)|Kirchhoff's Laws]], [[Graph Linearization (metodo)|Graph Linearization]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Measurement & Instrumentation (competenza)|Measurement & Instrumentation]], [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Resistor (object)|Resistor]], [[Capacitor (object)|Capacitor]], [[Inductor (object)|Inductor]]
