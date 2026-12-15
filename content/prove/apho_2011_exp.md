---
title: APhO 2011 — Sperimentale
tipo: prova
tags:
  - kg/prova
  - paese/asia
  - comp/APhO
description: >-
  APhO 2011 — Sperimentale: 2 quesiti (Asia, Internazionale). Argomenti
  principali: Circuits, Electromagnetic Induction, Geometric Optics.
---
<div class="atom-reader" data-prova="apho_2011_exp"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="APhO 2011 — Sperimentale — Quesito 1" data-tags="kg/prova,paese/Asia,comp/APhO,topic/electromagnetic-induction,argomento/elettromagnetismo,difficolta/4,multidisciplina/mono,object/solenoid,object/coil,topic/circuits"></span>

<div class="qlang-switch" data-default="en"></div>



**Experimental Question 1: Levitation of Conductors in an Oscillating Magnetic Field**

In an oscillating magnetic field of sufficient strength, levitation of a metal conductor becomes possible. The levitation occurs due to a non-zero mean magnetic force exerted on currents in the conductor. The currents are induced by the alternating field itself. The Lorentz force doesn't average to zero because of a phase shift between the current oscillations and the magnetic field oscillations. This phase shift is a result of the self-inductance of the current loops within the conductor.

In this experiment, we study this phenomenon and deduce the self-inductance of an aluminum ring from measuring the vertical force applied to it by a solenoid with an oscillating current. For measurement convenience, the mean force on the ring will be directed downwards, so levitation will not be observed.

On your desk, you have the following items (Figure 1):

1. An AC power supply operating on 50 Hz. The power supply has two pairs of terminals. The two smaller sockets (1a) supply a voltage of about 24 V; use these only for running current through the solenoid. The two larger sockets (1b) supply a voltage of about 0.7 V. The power supply is turned on only when the green button (1c) is pressed — this is in order to prevent overheating the system by accidentally leaving the current on, as further explained below. The red light bulb indicates when the power supply is on.

2. A cylindrically symmetric solenoid filled with iron rods. The solenoid is connected to the 24 V terminals of the power supply. The solenoid can be raised and lowered using a long screw. The screw's vertical step is $h = 1.41\ \text{mm}$.

3.–5. Three metal rings made of exactly the same material (an alloy of aluminum). One ring is closed. The second ring is identical to the first except for a short segment which was removed, making the ring open. The third ring is also open, and is much thinner than the first two.

6.–7. Two multimeters. They will be used as a voltmeter and an ammeter. The AC voltmeter's sensitivity is 0.1 mV. The ammeter can measure currents of up to 20 A (also in AC mode). **Note:** in AC mode, the multimeters display the RMS (root-mean-square) of the measured quantity, i.e. the amplitude divided by $\sqrt{2}$. See Figures 3 and 4 for detailed instructions.

8. A battery-powered digital scale with sensitivity 0.01 g. When the scale experiences a rapidly oscillating force, it displays the time-averaged force. **Note:** the scale has a "tare" option, which calibrates its reading under a given weight to zero. See Figure 2.

9. An $8\ \text{cm} \times 7\ \text{cm} \times 7\ \text{cm}$ polystyrene block which can be used as a stand for the rings.

10. Electric wires with various connectors.

11. A ruler.

12. Millimeter graph paper.

13. A desktop lamp which can be turned on or off for your convenience.

**Caution:** when the closed ring is exposed to the solenoid's magnetic field, a large current flows through it, heating it up. As a consequence, the ring's electrical properties may change slightly. To avoid this, don't run a current through the solenoid for long periods of time.

The earth's gravity field in Tel Aviv is $g = 9.80 \pm 0.01\ \text{N/kg}$.

> [!figure] Figure 1 — Summary of the equipment
> ![[APhO_2011_exp_Q1_p2_f1.png]]
> (1) 50 Hz power supply; (1a) 24 V terminals; (1b) 0.7 V terminals; (1c) Power button. (2) Solenoid on a vertical screw. (3) Broad closed ring. (4) Broad open ring. (5) Thin open ring. (6) Voltmeter. (7) Ammeter. (8) Scale. (9) Polystyrene block. (10) Wires.

> [!figure] Figure 2 — The digital scale
> ![[APhO_2011_exp_Q1_p2_f2.png]]
> (1) On/Off button. (2) "Tare" button — sets the current weight as 0.

> [!figure] Figure 3 — The voltmeter
> ![[APhO_2011_exp_Q1_p3_f3.png]]
> (1) On/Off button. (2) The dial is set to 200 mV AC. (3) Connect your wires to the "COM" and "V/Ω" terminals.

> [!figure] Figure 4 — The ammeter
> ![[APhO_2011_exp_Q1_p4_f4.png]]
> (1) On/Off button. (2) The dial is set to 20 mA / 20 A AC. (3) Connect your wires to the "COM" and "A" terminals.

### Theory (1.3 points)

Consider a conducting ring of radius $r$ placed in the solenoid's magnetic field. The symmetry axes of the solenoid and the ring coincide. Denote the ring's inductance by $L$, its resistance by $R$, and the angular frequency of the solenoid's current by $\omega$. Define $z$ as the coordinate along the common symmetry axis of the solenoid and the ring.

In this part only, you may neglect the small effect of the ring's magnetic field on the solenoid and the iron. Also, neglect the thickness of the ring.

In this part, we'll use Faraday's law, and the magnetic version of Gauss's law:

- **Faraday's law:** The induced EMF (electromotive force) on a loop generated by a changing magnetic flux is $\epsilon = -d\Phi_{\mathrm{B}}/dt$.
- **The magnetic Gauss law:** the total magnetic flux through a closed surface is zero.

A current loop placed in a cylindrically symmetric magnetic field $\vec{B}$ experiences a total force

$$F(t) = -2\pi r I(t)\, B_r(t)$$

where $I$ is the current in the loop, and $B_r$ is the radial component (in the direction of the loop's radius) of the external magnetic field in the loop's vicinity. The positive direction of the force $F$ is downwards — in the $z$ direction. The positive direction of the current $I$ is shown in Figure 5.

**a. (0.2 pts.)** Consider an oscillating external magnetic flux $\Phi_{\mathrm{B}}(t) = \sqrt{2}\,\Phi_{\mathrm{B}}^{\mathrm{rms}}\sin(\omega t)$ through the ring. Find $\epsilon(t)$ — the EMF induced by the given flux only, and $I(t)$ — the current induced in the ring, as functions of $\Phi_{\mathrm{B}}^{\mathrm{rms}}$, $L$, $R$, $\omega$ and $t$.

*Hint:* The EMF amplitude $\epsilon_0$ and the current amplitude $I_0$ on an AC circuit element with both resistance and inductance are related by $\epsilon_0 = I_0\sqrt{\omega^2 L^2 + R^2}$, and the current is delayed by a phase $\delta = \tan^{-1}\dfrac{\omega L}{R}$ with respect to the EMF.

**b. (0.6 pts.)** Find $B_r$ in terms of $r$ and $\dfrac{d}{dz}\Phi_{\mathrm{B}}$, where $z$ is the coordinate along the axis perpendicular to the ring's plane.

**c. (0.5 pts.)** Show that $\langle F \rangle = \alpha\, \dfrac{L}{(R^2 + \omega^2 L^2)} \cdot \dfrac{d(\epsilon_{rms})^2}{dz}$, where $\langle F \rangle$ is the time averaged value of $F$, $\epsilon^{rms}(z)$ is the RMS (root-mean-square, i.e., amplitude divided by $\sqrt{2}$) of the EMF on a loop at height $z$. Find the constant $\alpha$ (if you do not find $\alpha$, in later parts, take the magnitude of $\alpha$ to be 1).

*Hint:* you may find the following identities useful:
$$\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta$$
$$\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta$$
$$\langle(\sin(\omega t))^2\rangle = \langle(\cos(\omega t))^2\rangle = \frac{1}{2}$$

> [!figure] Figure 5 — The metal ring in the solenoid's magnetic field
> ![[APhO_2011_exp_Q1_p4_f5.png]]

### Measurements (5.1 points)

In all of the following measurements and analysis, take into account that results with higher precision will receive higher grades. In all of your measurements and results, specify error estimations.

#### Resistance measurements (2.6 points)

In this part, you should use the 0.7 V terminals of the AC power supply. Using the supplied wires to short-circuit the two 0.7 V terminals should result in a current of $5\ \text{A} - 15\ \text{A}$, depending on the contacts. Note that the three shorter wires achieve a better contact with the ammeter than the two longer ones. **CAUTION:** Don't use the 24 V terminals, to avoid overheating the components.

**d. (1.3 pts.)** Find the resistance $R_{thin}$ of the thin ring. Draw your circuit on the answer form.

*Hint:* the resistance of each of the rings is much smaller than $0.1\ \Omega$. For the thin ring, you can neglect the inductive impedance with respect to the resistance.

**e. (1.3 pts.)** Find the resistance $R$ of the closed ring. Make additional measurements as necessary.

#### Measurements of the induced EMF (1.5 points)

**f. (1.5 pts.)** Connect the solenoid to the 24 V terminals of the power supply. Place the broad open ring so that its axis coincides with the axis of the solenoid. Measure the induced EMF $\epsilon_{rms}$ on the ring at different heights $z$, i.e., at different distances from the solenoid. Record your measurements in the provided table on the answer form. Plot a graph of $\epsilon_{rms}$ as a function of $z$ (with a trend line).

#### Measurements of the force (1 point)

**g. (1 pt.)** Place the broad closed ring so that its axis coincides with the axis of the solenoid. Measure the time-averaged magnetic force $\langle F \rangle$ on the ring at different heights $z$, i.e. at different distances from the solenoid. Record your measurements in the provided table on the answer form.

### Analysis (3.6 points)

**h. (1.4 pts.)** Find the absolute value of the derivative $\left|\dfrac{d\epsilon_{rms}^2}{dz}\right|$ of $\epsilon_{rms}^2$ with respect to $z$, for values of $z$ where you measured the force in part (g). Record your values in the provided table on the answer form. Error estimations are not required in this part.

**i. (2.2 pts.)** Analyze your results using a linear graph to find $L$ — the inductance of the closed ring. You may use the fact that $R = R_{thin}$.

*Note:* Despite the noticeable thickness of the closed ring, the formula you derived in part (c) still applies with a high accuracy. Use it as an operational definition for the inductance of a broad ring.

*Hint:* When the ring is too close to the iron, the measurements will be distorted. Try to avoid this complication in your analysis.

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1sHzch13bDGOpTwr0xZPsCqvB8PPdPMqV/view)
**Topic:** [[Electromagnetic Induction]], [[Circuits]]
**Metodi:** [[Faraday's Law of Induction (metodo)|Faraday's Law of Induction]], [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Graph Linearization (metodo)|Graph Linearization]], [[Error Propagation (metodo)|Error Propagation]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Measurement & Instrumentation (competenza)|Measurement & Instrumentation]], [[Graph Linearization (competenza)|Graph Linearization]], [[Error Propagation (competenza)|Error Propagation]]
**Objects:** [[Solenoid (object)|Solenoid]], [[Coil (object)|Coil]]


<div class="qlang-split" data-lang="it"></div>

**Domanda sperimentale 1: Levitazione dei conduttori in un campo magnetico oscillante**

In un campo magnetico oscillante di intensità sufficiente, diventa possibile la levitazione di un conduttore metallico. La levitazione si verifica a causa di una forza magnetica media diversa da zero esercitata sulle correnti presenti nel conduttore. Le correnti sono indotte dallo stesso campo alternato. La forza di Lorentz non ha media nulla a causa di uno sfasamento tra le oscillazioni della corrente e le oscillazioni del campo magnetico. Questo sfasamento è conseguenza dell'autoinduttanza dei circuiti di corrente all'interno del conduttore.

In questo esperimento, studiamo questo fenomeno e deduciamo l'autoinduttanza di un anello di alluminio misurando la forza verticale che un solenoide con corrente oscillante esercita sull'anello. Per comodità di misurazione, la forza media sull'anello sarà diretta verso il basso, quindi non si osserverà la levitazione.

Sulla tua scrivania, hai i seguenti oggetti (Figura 1):

1. Un alimentatore in corrente alternata che funziona a 50 Hz. L'alimentatore dispone di due coppie di morsetti. Le due prese più piccole (1a) forniscono una tensione di circa 24 V; utilizzarle solo per far passare la corrente attraverso la bobina. Le due prese più grandi (1b) forniscono una tensione di circa 0,7 V. L'alimentatore si accende solo quando si preme il pulsante verde (1c): ciò serve a evitare il surriscaldamento del sistema dovuto al fatto che la corrente venga lasciata attiva per errore, come spiegato più avanti. La lampadina rossa indica quando l'alimentatore è acceso.

2. Una solenoide a simmetria cilindrica riempita di barre di ferro. La solenoide è collegata ai morsetti da 24 V dell'alimentatore. La solenoide può essere sollevata e abbassata mediante una vite lunga. Il passo verticale della vite è $h = 1.41\ \text{mm}$.

3.–5. Tre anelli metallici realizzati con esattamente lo stesso materiale (una lega di alluminio). Un anello è chiuso. Il secondo anello è identico al primo, tranne per un breve tratto che è stato rimosso, rendendo l'anello aperto. Anche il terzo anello è aperto ed è molto più sottile dei primi due.

6.–7. Due multimetri. Saranno utilizzati come voltmetro e amperometro. La sensibilità del voltmetro in corrente alternata è di 0,1 mV. L'amperometro può misurare correnti fino a 20 A (anche in modalità CA). **Nota:** in modalità CA, i multimetri visualizzano il valore efficace (RMS) della grandezza misurata, cioè l'ampiezza divisa per $\sqrt{2}$. Per le istruzioni dettagliate, vedere le figure 3 e 4.

8. Una bilancia digitale a batteria con sensibilità di 0,01 g. Quando la bilancia subisce una forza che oscilla rapidamente, visualizza la forza media nel tempo. **Nota:** la bilancia dispone di un'opzione di "tara", che calibra a zero la lettura sotto un determinato peso. Vedere la Figura 2.

9. Un blocco di polistirene $8\ \text{cm} \times 7\ \text{cm} \times 7\ \text{cm}$ che può essere utilizzato come supporto per gli anelli.

10. Cavi elettrici con vari connettori.

11. Un righello.

12. Carta millimetrata.

13. Una lampada da tavolo che può essere accesa o spenta per comodità tua.

**Attenzione:** quando l'anello chiuso è esposto al campo magnetico della solenoide, attraverso di esso scorre una corrente elevata, che lo riscalda. Di conseguenza, le proprietà elettriche dell'anello possono variare leggermente. Per evitare ciò, non far scorrere corrente nella solenoide per periodi prolungati.

Il campo gravitazionale terrestre a Tel Aviv è $g = 9.80 \pm 0.01\ \text{N/kg}$.

> [!figure] Figura 1 — Riepilogo dell'attrezzatura > ![[APhO_2011_exp_Q1_p2_f1.png]] > (1) Alimentazione a 50 Hz; (1a) Morsetti a 24 V; (1b) Morsetti a 0,7 V; (1c) Pulsante di accensione. (2) Solenoide su una vite verticale. (3) Anello chiuso largo. (4) Anello aperto largo. (5) Anello aperto sottile. (6) Voltmetro. (7) Amperometro. (8) Scala. (9) Blocco di polistirene. (10) Cavi.

> [!figure] Figura 2 — La bilancia digitale > ![[APhO_2011_exp_Q1_p2_f2.png]] > (1) Pulsante On/Off. (2) Pulsante "Tara" — imposta il peso attuale a 0.

> [!figure] Figura 3 — Il voltmetro > ![[APhO_2011_exp_Q1_p3_f3.png]] > (1) Pulsante On/Off. (2) La manopola è impostata su 200 mV AC. (3) Collegare i cavi ai morsetti "COM" e "V/Ω".

> [!figure] Figura 4 — L'amperometro > ![[APhO_2011_exp_Q1_p4_f4.png]] > (1) Pulsante On/Off. (2) La manopola è impostata su 20 mA / 20 A in corrente alternata. (3) Collegare i cavi ai morsetti "COM" e "A".

### Teoria (1,3 punti)

Si consideri un anello conduttore di raggio $r$ collocato nel campo magnetico della solenoide. Gli assi di simmetria della solenoide e dell'anello coincidono. Si indichi con $L$ l'induttanza dell'anello, con $R$ la sua resistenza e con $\omega$ la pulsazione della corrente della solenoide. Si definisca $z$ come la coordinata lungo l'asse di simmetria comune della solenoide e dell'anello.

Solo in questa parte, puoi trascurare il piccolo effetto del campo magnetico dell'anello sulla solenoide e sul ferro. Puoi inoltre trascurare lo spessore dell'anello.

In questa parte, utilizzeremo la legge di Faraday e la versione magnetica della legge di Gauss:

- **Legge di Faraday:** La forza elettromotrice indotta in un circuito chiuso generata da un flusso magnetico variabile è $\epsilon = -d\Phi_{\mathrm{B}}/dt$.
- **Legge di Gauss per il magnetismo:** il flusso magnetico totale attraverso una superficie chiusa è nullo.

Una maglia di corrente posta in un campo magnetico a simmetria cilindrica $\vec{B}$ subisce una forza totale

$$F(t) = -2\pi r I(t)\, B_r(t)$$

Dove $I$ è la corrente nel circuito, e $B_r$ è la componente radiale (nella direzione del raggio del circuito) del campo magnetico esterno nelle vicinanze del circuito. Il verso positivo della forza $F$ è verso il basso — nel verso $z$. Il verso positivo della corrente $I$ è mostrato nella Figura 5.

**a. (0,2 punti)** Si consideri un flusso magnetico esterno oscillante $\Phi_{\mathrm{B}}(t) = \sqrt{2}\,\Phi_{\mathrm{B}}^{\mathrm{rms}}\sin(\omega t)$ che attraversa l'anello. Si determinino $\epsilon(t)$ — la forza elettromotrice indotta unicamente dal flusso dato — e $I(t)$ — la corrente indotta nell'anello — in funzione di $\Phi_{\mathrm{B}}^{\mathrm{rms}}$, $L$, $R$, $\omega$ e $t$.

*Suggerimento:* L'ampiezza della f.e.m. $\epsilon_0$ e l'ampiezza della corrente $I_0$ in un elemento di un circuito in corrente alternata dotato sia di resistenza sia di induttanza sono legate da $\epsilon_0 = I_0\sqrt{\omega^2 L^2 + R^2}$, e la corrente è ritardata di una fase $\delta = \tan^{-1}\dfrac{\omega L}{R}$ rispetto alla f.e.m.

**b. (0,6 punti)** Determina $B_r$ in funzione di $r$ e $\dfrac{d}{dz}\Phi_{\mathrm{B}}$, dove $z$ è la coordinata lungo l'asse perpendicolare al piano dell'anello.

**c. (0,5 punti)** Dimostra che $\langle F \rangle = \alpha\, \dfrac{L}{(R^2 + \omega^2 L^2)} \cdot \dfrac{d(\epsilon_{rms})^2}{dz}$, dove $\langle F \rangle$ è il valore temporale medio di $F$ e $\epsilon^{rms}(z)$ è il valore RMS (root-mean-square, cioè l'ampiezza divisa per $\sqrt{2}$) della forza elettromotrice su un anello a un'altezza di $z$. Trova la costante $\alpha$ (se non trovi $\alpha$, nelle parti successive, considera il modulo di $\alpha$ pari a 1).

*Suggerimento:* potresti trovare utili le seguenti identità: $$\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta$$ $$\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta$$ $$\langle(\sin(\omega t))^2\rangle = \langle(\cos(\omega t))^2\rangle = \frac{1}{2}$$

> [!figure] Figura 5 — L'anello metallico nel campo magnetico della solenoide > ![[APhO_2011_exp_Q1_p4_f5.png]]

### Misure (5,1 punti)

In tutte le misurazioni e le analisi che seguono, tieni presente che i risultati con precisione maggiore riceveranno voti più alti. In tutte le tue misurazioni e nei tuoi risultati, specifica le stime degli errori.

#### Misurazioni della resistenza (2,6 punti)

In questa parte, si dovrebbero utilizzare i morsetti da 0,7 V dell'alimentatore in corrente alternata. Utilizzando i fili forniti per mettere in cortocircuito i due morsetti da 0,7 V, si dovrebbe ottenere una corrente di $5\ \text{A} - 15\ \text{A}$, a seconda dei contatti. Si noti che i tre fili più corti garantiscono un contatto migliore con l'amperometro rispetto ai due fili più lunghi. **ATTENZIONE:** Non utilizzare i morsetti da 24 V, per evitare il surriscaldamento dei componenti.

**d. (1,3 punti)** Determina la resistenza $R_{thin}$ dell'anello sottile. Disegna il tuo circuito sul modulo di risposta.

*Suggerimento:* la resistenza di ciascuno degli anelli è molto inferiore a $0.1\ \Omega$. Per l'anello sottile, si può trascurare l'impedenza induttiva rispetto alla resistenza.

**e. (1,3 punti)** Determina la resistenza $R$ dell'anello chiuso. Effettua misurazioni aggiuntive se necessario.

#### Misurazioni della forza elettromotrice indotta (1,5 punti)

**f. (1,5 punti)** Collegare la bobina elettromagnetica ai morsetti da 24 V dell'alimentatore. Posizionare l'anello ampiamente aperto in modo che il suo asse coincida con l'asse della bobina elettromagnetica. Misurare la f.e.m. indotta $\epsilon_{rms}$ sull'anello a diverse altezze $z$, cioè a diverse distanze dalla bobina elettromagnetica. Registrare le misurazioni nella tabella fornita sul foglio delle risposte. Tracciare un grafico di $\epsilon_{rms}$ in funzione di $z$ (con una linea di tendenza).

#### Misurazioni della forza (1 punto)

**g. (1 pt.)** Posiziona l'anello chiuso largo in modo che il suo asse coincida con l'asse della solenoide. Misura la forza magnetica media nel tempo $\langle F \rangle$ sull'anello a diverse altezze $z$, cioè a diverse distanze dalla solenoide. Registra le tue misurazioni nella tabella fornita sul foglio delle risposte.

### Analisi (3,6 punti)

**h. (1,4 punti)** Determina il valore assoluto della derivata $\left|\dfrac{d\epsilon_{rms}^2}{dz}\right|$ di $\epsilon_{rms}^2$ rispetto a $z$, per i valori di $z$ ai quali hai misurato la forza nella parte (g). Registra i tuoi valori nella tabella fornita sul foglio delle risposte. In questa parte non sono richieste stime degli errori.

**i. (2,2 punti)** Analizza i tuoi risultati utilizzando un grafico lineare per trovare $L$ — l'induttanza dell'anello chiuso. Puoi avvalerti del fatto che $R = R_{thin}$.

*Nota:* Nonostante lo spessore notevole dell'anello chiuso, la formula che hai ricavato nella parte (c) resta applicabile con elevata accuratezza. Utilizzala come definizione operativa dell'induttanza di un anello largo.

*Suggerimento:* Quando l'anello è troppo vicino al ferro, le misurazioni risulteranno distorte. Cerca di evitare questa complicazione nella tua analisi.

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1sHzch13bDGOpTwr0xZPsCqvB8PPdPMqV/view)
**Topic:** [[Electromagnetic Induction]], [[Circuits]]
**Metodi:** [[Faraday's Law of Induction (metodo)|Faraday's Law of Induction]], [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Graph Linearization (metodo)|Graph Linearization]], [[Error Propagation (metodo)|Error Propagation]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Measurement & Instrumentation (competenza)|Measurement & Instrumentation]], [[Graph Linearization (competenza)|Graph Linearization]], [[Error Propagation (competenza)|Error Propagation]]
**Objects:** [[Solenoid (object)|Solenoid]], [[Coil (object)|Coil]]



<span class="atom-split" id="q02" data-atom="q02" data-title="APhO 2011 — Sperimentale — Quesito 2" data-tags="kg/prova,paese/Asia,comp/APhO,topic/wave-optics,argomento/ottica,difficolta/4,multidisciplina/multi,object/diffraction-grating,object/mirror,object/screen,topic/geometric-optics"></span>

<div class="qlang-switch" data-default="en"></div>



**Experimental Question 2: An Optical "Black Box"**

TV and computer screens have advanced significantly in recent years. Today, most displays consist of a color LCD filter matrix and a uniform white backlight source. In this experiment, we will study a sample of plastic material which was considered for use as an ingredient in the backlight illumination of LCD screens.

### Equipment

On your desk, you have the following items (see Figure 1):

1. The sample — a piece of plastic material fixed in a slide frame. The sample is sensitive — do not touch it. To adjust the sample's position, use its holder and stand.

2. A holder and stand for the slide frame. The stand includes a handle which can be used for fine rotations of the sample. Do not remove the slide frame from its holder.

3. A white LED flashlight. The flashlight can be turned on and off using a button at its rear end. Do not confuse it with the laser (see Figure 2).

4. A red laser pointer. The laser is marked with a warning label. Do not confuse it with the white flashlight (see Figure 2). The laser may be turned on and off by moving its black cap back and forth. Don't try to remove the cap — it may be dangerous, and you may break the laser. The laser's battery will weaken after about an hour — do not keep it turned on longer than necessary. The laser's wavelength is $\lambda = 652\ \text{nm} \pm 2\ \text{nm}$.

5. A single stand to be used for the two light sources. At the start of the experiment, the flashlight is fixed to the stand, while the laser lies on the desk.

6. A white screen on wooden legs, covered with millimeter graph paper. There is a hole near the middle of the screen. You are allowed to make markings on the screen.

7. A wooden stake that can be moved back and forth on a wooden bench. You are allowed to make markings on the bench.

8. A tape measure.

9. A ruler.

10. Millimeter graph paper.

11. A desktop lamp which can be turned on or off for your convenience.

> **LASER SAFETY:**
> 1. Do not stare into the laser beam!
> 2. Beware of reflections from metallic surfaces.
> 3. Do not point the laser at others.
> 4. Do not try to repair or disassemble the laser.
>
> Call a supervisor if you require assistance.

> [!figure] Figure 1 — Summary of the equipment
> ![[APhO_2011_exp_Q2_p2_f1.png]]
> (1) The plastic sample. (2) Sample holder and stand. (3) White LED flashlight. (4) Red laser. (5) Stand for light source. (6) Screen covered with millimeter graph paper. (7) Wooden stake on bench. (8) Tape measure.

> [!figure] Figure 2 — Close-up of the two light sources
> ![[APhO_2011_exp_Q2_p2_f2.png]]
> (3) White flashlight. (4) Red laser.

### Part I — Theory (0.4 points)

**a. (0.4 pts.)** A light ray is reflected from two mirrors which meet at an angle $\varphi$ (Figure 3). Find the angle $\gamma$ between the incoming and outgoing rays. Assume that all light rays lie in the plane perpendicular to the mirrors' intersection line.

> [!figure] Figure 3 — A light ray reflected from two mirrors
> ![[APhO_2011_exp_Q2_p3_f3.png]]

### Part II — Measurements with white light (6.1 points)

Using the white flashlight as your light source, you may observe both the transmission and the reflection properties of the sample. Figure 4 illustrates the suggested setups for both types of observation. *Note:* you may observe different results when illuminating the two sides of the sample.

**CAUTION:** For viewing transmitted light, you will have to look directly into the flashlight beam through the sample. Don't do this with the laser! Also, avoid looking directly into the flashlight itself for long periods of time.

> [!figure] Figure 4 — Suggested observation setups for white light
> ![[APhO_2011_exp_Q2_p3_f4.png]]
> Transmission: Eye — Sample — White flashlight. Reflection: White flashlight — Sample — Screen.

**b. (0.5 pts.)** Figure 5 illustrates schematically four possibilities for the sample's microscopic structure. $n$ stands for the refractive index of the plastic. Choose the structure that best fits your observations. *Note:* the 5 periods shown in the figure are for illustration only. In reality, $d$ is small, and the sample contains many periods.

> [!figure] Figure 5 — Different possibilities for the sample's structure
> ![[APhO_2011_exp_Q2_p4_f5.png]]
> (A) Symmetric triangular grooves (period $d$, angle $\varphi$). (B) Symmetric grooves with flat tops (groove width $d/2$, period $d$, angle $\varphi$). (C) Asymmetric sawtooth with flat tops (width $d/2$, period $d$, angle $\varphi$). (D) Asymmetric sawtooth (blazed) profile (period $d$, angle $\varphi$).

**c. (0.8 pts.)** Find the angle $\varphi$ for the sample and estimate its error.

**d. (0.5 pts.)** When a perpendicular white light beam is incident on the sample from one of its sides, the following faint pattern can be observed in the transmitted light, slightly to the right from the source (Figure 6). "R", "G" and "B" stand for red, green and blue respectively. *Note:* this pattern may be difficult to observe, and measurements on it are not required.

> [!figure] Figure 6 — Faint pattern near the light source
> ![[APhO_2011_exp_Q2_p4_f6.png]]
> Repeated "BGR" colored groups to the right of the source.

Further to the right you may observe a much brighter pattern (Figure 7):

> [!figure] Figure 7 — Bright pattern farther to the right from the light source
> ![[APhO_2011_exp_Q2_p5_f7.png]]
> A single bright "R G B" sequence.

Choose the correct option:

- **A.** All the colored patterns result from interference.
- **B.** All the colored patterns result from the dependence of $n$ on the wavelength.
- **C.** The patterns depicted in Figure 6 result from interference, while the pattern depicted in Figure 7 results from dependence of $n$ on the wavelength.
- **D.** The patterns depicted in Figure 6 result from the dependence of $n$ on the wavelength, while the pattern depicted in Figure 7 results from interference.

**e. (1.4 pts.)** With the white light set up as in part (d), measure the deflection angle $\delta_0$ of violet light (at the far blue end of the spectrum) for the dominant peak depicted in Figure 7. The deflection angle is defined in Figure 8. Record all intermediate measurements. Provide error estimates.

> [!figure] Figure 8 — The deflection angle $\delta_0$
> ![[APhO_2011_exp_Q2_p5_f8.png]]
> Light incident perpendicularly on the sample is transmitted and deflected by an angle $\delta_0$ from the original direction.

**f. (1.4 pts.)** Illumination of the sample at different angles of incidence results in different deflection angles for the dominant transmitted peaks. Measure the minimal deflection angle $\delta_{min}$ of the dominant peak for transmitted violet light (there is only one such minimal angle). Record all intermediate measurements. Provide error estimates.

**g. (0.8 pts.)** Using the angle $\varphi$ from part (c), express the refraction index $n$ of the sample in terms of either $\delta_0$ or $\delta_{min}$. You may use the reversibility of light propagation and the fact that there is only one minimal angle $\delta_{min}$.

**h. (0.7 pts.)** Find the refraction index $n_v$ of the sample for violet light and its error estimate.

### Part III — Laser measurements (3.5 points)

Remove the flashlight from the light-source stand, and replace it with the laser. You can use the white screen to view both transmission and reflection patterns, as illustrated in Figure 9. The laser has a limited battery life — do not keep it turned on longer than necessary. When aligning the components, it may help to rotate the laser around its axis.

**WARNING:** Do not look directly into the laser beam or its reflections! Do not look at the laser light through the sample — use the provided screen.

> [!figure] Figure 9 — Suggested observation setups for laser light
> ![[APhO_2011_exp_Q2_p6_f9.png]]
> Transmission: Laser — Sample — Screen. Reflection: Laser/Sample — Screen.

Observe the alternating pattern of bright and dim fringes on the screen as you slightly rotate the sample. The dimming of some of the fringes is due to destructive interference between different regions of each "tooth" on the sample.

**i. (1 pt.)** Use one of the setups in Figure 9, with the sample illuminated perpendicularly by the laser beam. Record the deflection angles $\theta$ of the observed fringes as a function of the fringe number $m$. Define the center of the pattern as $m = 0$. Use the provided table on the answer form. Record all intermediate measurements. Provide error estimations.

**j. (1.5 pts.)** Using a linear graph, find the spacing $d$ between two adjacent "teeth" of the sample. Error bars on the graph are not required. Provide error estimation for $d$.

**k. (1 pt.)** Using the formula you derived in part (g), find the refraction index $n_r$ of the sample for the laser's red wavelength. Record any additional measurements. Provide error estimates. **WARNING:** Do not look through the sample! Use the provided screen.

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1of7jcP2HZZDtYK_VjhNIG5oREaPHISMU/view)
**Topic:** [[Wave Optics]], [[Geometric Optics]]
**Metodi:** [[Interference & Diffraction Analysis (metodo)|Interference & Diffraction Analysis]], [[Snell's Law (metodo)|Snell's Law]], [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Graph Linearization (metodo)|Graph Linearization]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Measurement & Instrumentation (competenza)|Measurement & Instrumentation]], [[Graph Linearization (competenza)|Graph Linearization]], [[Error Propagation (competenza)|Error Propagation]]
**Objects:** [[Diffraction Grating (object)|Diffraction Grating]], [[Mirror (object)|Mirror]], [[Screen (object)|Screen]]


<div class="qlang-split" data-lang="it"></div>

**Domanda sperimentale 2: Una "scatola nera" ottica**

Gli schermi televisivi e quelli dei computer sono notevolmente migliorati negli ultimi anni. Oggi, la maggior parte dei display è costituita da una matrice di filtri LCD a colori e da una sorgente di retroilluminazione bianca uniforme. In questo esperimento, studieremo un campione di materiale plastico che era stato preso in considerazione per l'uso come componente nell'illuminazione di retroilluminazione degli schermi LCD.

### Equipaggiamento

Sulla tua scrivania, hai i seguenti oggetti (vedi Figura 1):

1. Il campione: un pezzo di materiale plastico fissato in una montatura per vetrini. Il campione è delicato: non toccarlo. Per regolare la posizione del campione, utilizzare il suo supporto e il suo piedistallo.

2. Un supporto e un piedistallo per il telaio della lamina. Il piedistallo comprende una maniglia che può essere utilizzata per effettuare rotazioni fini del campione. Non rimuovere il telaio della lamina dal suo supporto.

3. Una torcia elettrica a LED bianco. La torcia può essere accesa e spenta premendo un pulsante situato all'estremità posteriore. Non confonderla con il laser (vedi Figura 2).

4. Un puntatore laser rosso. Il laser è contrassegnato da un'etichetta di avvertimento. Non confonderlo con la torcia elettrica bianca (vedi Figura 2). È possibile accendere e spegnere il laser spostando avanti e indietro il suo cappuccio nero. Non cercare di rimuovere il cappuccio: potrebbe essere pericoloso e potresti rompere il laser. La batteria del laser si indebolirà dopo circa un'ora: non tenerlo acceso più a lungo del necessario. La lunghezza d'onda del laser è $\lambda = 652\ \text{nm} \pm 2\ \text{nm}$.

5. Un unico supporto da utilizzare per le due sorgenti luminose. All'inizio dell'esperimento, la torcia elettrica viene fissata al supporto, mentre il laser giace sulla scrivania.

6. Uno schermo bianco su gambe di legno, ricoperto di carta millimetrata. Vicino al centro dello schermo c'è un foro. È consentito fare segni sullo schermo.

7. Un picchetto di legno che può essere spostato avanti e indietro su una panca di legno. È consentito apporre segni sulla panca.

8. Un metro a nastro.

9. Un righello.

10. Carta millimetrata.

11. Una lampada da tavolo che può essere accesa o spenta per comodità tua.

> **SICUREZZA DEL LASER:** > 1. Non fissare il raggio laser! > 2. Fai attenzione ai riflessi sulle superfici metalliche. > 3. Non puntare il laser verso gli altri. > 4. Non tentare di riparare o smontare il laser. > > Chiama un supervisore se hai bisogno di assistenza.

> [!figure] Figura 1 — Riassunto dell'attrezzatura > ![[APhO_2011_exp_Q2_p2_f1.png]] > (1) Il campione di plastica. (2) Supporto e stativo per il campione. (3) Torcia a LED bianco. (4) Laser rosso. (5) Stativo per la sorgente luminosa. (6) Schermo ricoperto di carta millimetrata. (7) Picchetto di legno sul banco. (8) Metro a nastro.

> [!figure] Figura 2 — Dettaglio delle due sorgenti luminose > ![[APhO_2011_exp_Q2_p2_f2.png]] > (3) Torcia bianca. (4) Laser rosso.

### Parte I — Teoria (0,4 punti)

**a. (0,4 punti)** Un raggio di luce viene riflesso da due specchi che si incontrano formando un angolo $\varphi$ (Figura 3). Determinare l'angolo $\gamma$ tra il raggio incidente e il raggio uscente. Si assuma che tutti i raggi di luce giacciano nel piano perpendicolare alla linea d'intersezione dei specchi.

> [!figure] Figura 3 — Un raggio di luce riflesso da due specchi > ![[APhO_2011_exp_Q2_p3_f3.png]]

### Parte II — Misure con luce bianca (6,1 punti)

Utilizzando la torcia bianca come fonte luminosa, è possibile osservare sia le proprietà di trasmissione sia quelle di riflessione del campione. La Figura 4 illustra le configurazioni suggerite per entrambi i tipi di osservazione. *Nota:* illuminando i due lati del campione, si possono osservare risultati diversi.

**ATTENZIONE:** Per osservare la luce trasmessa, dovrai guardare direttamente nel fascio della torcia elettrica attraverso il campione. Non farlo con il laser! Inoltre, evita di guardare direttamente nella torcia elettrica stessa per lunghi periodi di tempo.

> [!figure] Figura 4 — Configurazioni di osservazione suggerite per la luce bianca > ![[APhO_2011_exp_Q2_p3_f4.png]] > Trasmissione: Occhio — Campione — Torcia elettrica bianca. Riflessione: Torcia elettrica bianca — Campione — Schermo.

**b. (0,5 punti)** La Figura 5 illustra schematicamente quattro possibilità per la struttura microscopica del campione. $n$ indica l'indice di rifrazione della plastica. Scegli la struttura che meglio si adatta alle tue osservazioni. *Nota:* i 5 periodi mostrati nella figura sono solo a scopo illustrativo. In realtà, $d$ è piccolo e il campione contiene molti periodi.

> [!figure] Figura 5 — Diverse possibilità per la struttura del campione > ![[APhO_2011_exp_Q2_p4_f5.png]] > (A) Scanalature triangolari simmetriche (periodo $d$, angolo $\varphi$). (B) Scanalature simmetriche con sommità piatte (larghezza della scanalatura $d/2$, periodo $d$, angolo $\varphi$). (C) Dente di sega asimmetrico con sommità piatte (larghezza $d/2$, periodo $d$, angolo $\varphi$). (D) Profilo a dente di sega asimmetrico (blazed) (periodo $d$, angolo $\varphi$).

**c. (0,8 punti)** Determina l'angolo $\varphi$ per il campione e stima il suo errore.

**d. (0,5 punti)** Quando un fascio di luce bianca perpendicolare incide sul campione da uno dei suoi lati, nella luce trasmessa si può osservare il seguente debole motivo, leggermente a destra della sorgente (Figura 6). "R", "G" e "B" indicano rispettivamente il rosso, il verde e il blu. *Nota:* questo motivo può essere difficile da osservare e non sono richieste misurazioni su di esso.

> [!figure] Figura 6 — Motivo tenue vicino alla sorgente luminosa > ![[APhO_2011_exp_Q2_p4_f6.png]] > Gruppi colorati "BGR" ripetuti a destra della sorgente.

Più a destra, potete osservare un pattern molto più luminoso (Figura 7):

> [!figure] Figura 7 — Motivo luminoso più a destra rispetto alla sorgente luminosa > ![[APhO_2011_exp_Q2_p5_f7.png]] > Una singola sequenza luminosa "R G B".

Scegli l'opzione corretta:

- **A.** Tutti i motivi colorati sono il risultato dell'interferenza.
- **B.** Tutti i motivi colorati derivano dalla dipendenza di $n$ dalla lunghezza d'onda.
- **C.** I motivi raffigurati nella Figura 6 derivano dall'interferenza, mentre il motivo raffigurato nella Figura 7 deriva dalla dipendenza di $n$ dalla lunghezza d'onda.
- **D.** I pattern raffigurati nella Figura 6 derivano dalla dipendenza di $n$ dalla lunghezza d'onda, mentre il pattern raffigurato nella Figura 7 deriva dall'interferenza.

**e. (1,4 punti)** Con la luce bianca predisposta come nella parte (d), misura l'angolo di deviazione $\delta_0$ della luce viola (all'estremità blu più estrema dello spettro) per il picco dominante raffigurato nella Figura 7. L'angolo di deviazione è definito nella Figura 8. Registra tutte le misurazioni intermedie. Fornisci stime degli errori.

> [!figure] Figura 8 — L'angolo di deviazione $\delta_0$ > ![[APhO_2011_exp_Q2_p5_f8.png]] > La luce che incide perpendicolarmente sul campione viene trasmessa e deviata di un angolo $\delta_0$ rispetto alla direzione originale.

**f. (1,4 punti)** L'illuminazione del campione con angoli di incidenza diversi comporta angoli di deviazione differenti per i picchi trasmessi dominanti. Misura l'angolo di deviazione minimo $\delta_{min}$ del picco dominante per la luce violetta trasmessa (esiste un solo angolo minimo di questo tipo). Registra tutte le misurazioni intermedie. Fornisci stime degli errori.

**g. (0,8 punti)** Utilizzando l'angolo $\varphi$ della parte (c), esprimi l'indice di rifrazione $n$ del campione in funzione di $\delta_0$ oppure di $\delta_{min}$. Puoi avvalerti della reversibilità della propagazione della luce e del fatto che esiste un unico angolo minimo $\delta_{min}$.

**h. (0,7 punti)** Determinare l'indice di rifrazione $n_v$ del campione per la luce violetta e la stima dell'errore associato.

### Parte III — Misure laser (3,5 punti)

Rimuovi la torcia elettrica dal supporto della sorgente luminosa e sostituiscila con il laser. Puoi utilizzare lo schermo bianco per osservare sia i pattern di trasmissione sia quelli di riflessione, come illustrato nella Figura 9. La durata della batteria del laser è limitata: non tenerlo acceso più a lungo del necessario. Durante l'allineamento dei componenti, può essere utile ruotare il laser attorno al proprio asse.

**ATTENZIONE:** Non guardare direttamente il fascio laser né i suoi riflessi! Non guardare la luce laser attraverso il campione: utilizzare lo schermo fornito.

> [!figure] Figura 9 — Configurazioni di osservazione suggerite per la luce laser > ![[APhO_2011_exp_Q2_p6_f9.png]] > Trasmissione: Laser — Campione — Schermo. Riflessione: Laser/Campione — Schermo.

Osserva il motivo alternato di frange chiare e scure sullo schermo mentre ruoti leggermente il campione. L'attenuazione di alcune frange è dovuta all'interferenza distruttiva tra diverse regioni di ciascun "dente" del campione.

**i. (1 pt.)** Utilizzare una delle configurazioni riportate nella Figura 9, con il campione illuminato perpendicolarmente dal fascio laser. Registrare gli angoli di deviazione $\theta$ delle frange osservate in funzione del numero di frange $m$. Definire il centro del pattern come $m = 0$. Utilizzare la tabella fornita sul modulo delle risposte. Registrare tutte le misurazioni intermedie. Fornire le stime degli errori.

**j. (1,5 punti)** Utilizzando un grafico lineare, determina la distanza $d$ tra due "denti" adiacenti del campione. Non è necessario riportare le barre d'errore sul grafico. Fornisci una stima dell'errore per $d$.

**k. (1 pt.)** Utilizzando la formula che hai ricavato nella parte (g), determina l'indice di rifrazione $n_r$ del campione per la lunghezza d'onda rossa del laser. Registra eventuali misurazioni aggiuntive. Fornisci le stime degli errori. **ATTENZIONE:** Non guardare attraverso il campione! Usa lo schermo fornito.

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1of7jcP2HZZDtYK_VjhNIG5oREaPHISMU/view)
**Topic:** [[Wave Optics]], [[Geometric Optics]]
**Metodi:** [[Interference & Diffraction Analysis (metodo)|Interference & Diffraction Analysis]], [[Snell's Law (metodo)|Snell's Law]], [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Graph Linearization (metodo)|Graph Linearization]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Measurement & Instrumentation (competenza)|Measurement & Instrumentation]], [[Graph Linearization (competenza)|Graph Linearization]], [[Error Propagation (competenza)|Error Propagation]]
**Objects:** [[Diffraction Grating (object)|Diffraction Grating]], [[Mirror (object)|Mirror]], [[Screen (object)|Screen]]
