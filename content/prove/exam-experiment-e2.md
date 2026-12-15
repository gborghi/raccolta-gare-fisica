---
title: IPhO 2024 — Sperimentale — E2
tipo: prova
tags:
  - kg/prova
  - paese/international
  - comp/IPhO
description: >-
  IPhO 2024 — Sperimentale — E2: 1 quesito (International, Internazionale).
  Argomenti principali: Geometric Optics, Oscillations & Waves, Wave Optics.
---
<div class="atom-reader" data-prova="exam-experiment-e2"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="IPhO 2024 — Sperimentale — E2 — Quesito 1" data-tags="kg/prova,paese/International,comp/IPhO,tipo-gara/individuale,livello/internazionale,difficolta/5,multidisciplina/multi,topic/wave-optics,topic/geometric-optics,topic/oscillations-e-waves,argomento/onde-e-oscillazioni,object/lens,object/screen"></span>

<div class="qlang-switch" data-default="it"></div>



## Diffrazione da gradini di fase (10 punti)

### La scatola del materiale

Figura 1. La scatola del materiale.
Figura 2. Interno della scatola, vista dall’alto.

Per liberare l’apparato si svitano le astine bianche di plastica nel verso indicato sopra. La piattaforma principale si estrae dalla scatola come nella figura 3. Poi si tolgono gli O-ring rossi di plastica indicati nella figura 2, e uno per uno gli altri componenti. Gli strumenti si prendono dalle parti metalliche o dalla superficie esterna.

Figura 3. Estrazione della piattaforma principale dalla scatola.
Figura 4. L’apparato e i suoi componenti.

### L’apparato, in dettaglio

1. La piattaforma principale comprende:
   - (a) una base orizzontale;
   - (b) un goniometro bianco rotante, che si ruota con la manopola bianca di plastica accanto. Un riferimento sulla piastra metallica serve a leggere l’angolo (figura 4-1);
   - (c) una piastra circolare con 4 fori quadrati, per il contenitore di un liquido incognito;
   - (d) un laser rosso e (e) lenti convesse che ingrandiscono la figura di diffrazione, montate sulle pareti ai due lati della piattaforma: l’altezza si regola con le manopole in cima;
   - (f) quattro risalti sulla parete interna del goniometro, che tengono i porta-vetrini.
2. Porta-vetrini S1 (2.1) e S2 (2.2). Ciascuno poggia sulla piastra metallica circolare, concentrica con il goniometro, e i quattro risalti (figura 4-1f) lo tengono fermo. S1 ha un pezzo nero che regge un vetrino da microscopio sottile. Il bordo inferiore del vetrino è libero, e il laser lo può illuminare. S2 è analogo a S1: l’unica differenza è che regge un vetrino spesso.
3. Lo schermo di osservazione si può mettere a qualunque distanza dall’apparato.
4. Il contenitore del liquido incognito, tolta la carta adesiva di protezione, si appoggia sui fori quadrati al centro del goniometro (figura 4-1c). L’effetto delle pareti del contenitore sulla figura di diffrazione è trascurabile.
5. Il liquido rosa, nella bottiglia sul banco, ha un indice di rifrazione incognito.
6. La scheda elettronica del laser si accende collegando il laser alla scheda e la scheda al power bank. L’interruttore On/Off della scheda accende e spegne il laser. L’intensità si regola con la manopola della corrente, sulla scheda. Tenerla a un livello che non dia fastidio agli occhi.
7. Power bank e cavi elettrici.

Avvertenze.

1. Non toccare la lente di vetro né i vetrini: le impronte alterano la misura, e i vetrini sono sottili e si rompono facilmente.
2. Non bere il liquido incognito.
3. Non guardare il laser in faccia.

### Teoria

Se il fascio laser incide sul bordo di un vetrino trasparente, tra la parte che attraversa il vetrino e la parte che non lo attraversa nasce una differenza di fase. Ne risulta una figura di diffrazione, con le righe parallele al bordo del vetrino (figura 5).

Figura 5. Figura di diffrazione teorica (a sinistra) e figura osservata in laboratorio (a destra).

Si prenda la direzione del fascio come asse $z$ (figura 6). All’inizio il vetrino sta nel piano $x$-$y$ e il bordo orizzontale coincide con l’asse $x$: l’angolo della figura 6 è nullo. La differenza di fase tra le due parti del fascio è allora

$$
\phi_0=\frac{2\pi h}{\lambda}(n-N), \tag{1}
$$

dove $h$ è lo spessore del vetrino, $\lambda$ la lunghezza d’onda del laser, $N$ l’indice di rifrazione del mezzo circostante e $n$ l’indice del vetrino.

Figura 6. Schema del fascio laser, del vetrino e dello schermo.

Se si ruota il vetrino attorno all’asse $y$, in modo che la normale alla superficie formi un angolo $\theta$ con il fascio incidente, un calcolo semplice dà

$$
\phi=\frac{2\pi h}{\lambda}\left(\sqrt{n^{2}-N^{2}\sin^{2}\theta}-N\cos\theta\right). \tag{2}
$$

La differenza di fase dipende da $\theta$. Se si varia l’angolo con continuità, la differenza di fase cresce con continuità e la figura cambia; quando la differenza di fase raggiunge $2\pi$, la figura torna quella iniziale. Questo ciclo completo è uno spostamento di frangia. La figura 7 ne mostra le fasi: da sinistra a destra, la differenza di fase vale $\phi$, $\phi+4\pi/9$, $\phi+6\pi/9$, $\phi+10\pi/9$, $\phi+14\pi/9$, $\phi+2\pi$.

Figura 7. Fasi successive dello spostamento di frangia, sullo schermo e secondo la previsione teorica.

Si parte da $\theta=0$ e si aumenta l’angolo a poco a poco. Dopo $m$ spostamenti di frangia, corrispondenti a una rotazione fino a $\theta=\theta_m$,

$$
\phi=\frac{2\pi h}{\lambda}\left(\sqrt{n^{2}-N^{2}\sin^{2}\theta_m}-N\cos\theta_m\right)=2\pi m+\phi_0, \tag{3}
$$

ossia

$$
m=\frac{h}{\lambda}\left(\sqrt{n^{2}-N^{2}\sin^{2}\theta_m}-N\cos\theta_m\right)-\frac{\phi_0}{2\pi}. \tag{4}
$$

Note.

1. L’incertezza va calcolata solo sui risultati finali di ogni parte, e riportata ogni volta che sul foglio delle risposte compare il segno $\pm$.
2. La calcolatrice fornita può dare la pendenza e l’intercetta sull’asse verticale.
3. La regressione $r$ è un numero tra $1$ e $-1$: dice quanto i dati si dispongono su una retta. Se $|r|=1$, i punti stanno tutti sulla retta.

Se pendenza $B$ e intercetta $A$ si ottengono con la calcolatrice in modo lineare, le incertezze sono

$$\Delta B=B\sqrt{\frac{1}{(n-2)}\left(\frac{1}{r^{2}}-1\right)},\qquad\Delta A=\Delta B\sqrt{\overline{x^{2}}},$$

dove $n$ è il numero di punti e $\overline{x^{2}}$ è la media dei quadrati di $X$. L’incertezza sulla pendenza e sull’intercetta si calcola solo con queste formule.

## Parte A. Spessore del vetrino sottile S1 (2,0 punti)

Per i punti seguenti, l’indice di rifrazione dei componenti di vetro (S1, S2) è $n=1{,}51$, quello dell’aria è $N=1{,}00$, e la lunghezza d’onda del laser rosso è $\lambda=650\,\mathrm{nm}$. Su questi valori non si riporta incertezza.

Accendere il laser. Mettere il porta-vetrino S1 sul goniometro e regolare l’altezza del laser in modo che illumini il bordo inferiore del vetrino. Poi regolare l’altezza della lente finché sullo schermo si vede la figura di diffrazione: quell’altezza è circa quella del fascio. Le frange sono orizzontali. La figura 8 mostra l’apparato in funzione per la parte A. Ruotare lentamente il goniometro e osservare lo spostamento delle frange.

Figura 8. Apparato in funzione (parte A).

**A-1.** Partendo da zero gradi, ruotare il goniometro fino a 70 gradi. Contare gli spostamenti di frangia e annotare l’angolo $\theta_m$ che corrisponde a ciascun numero $m$ di spostamenti. Almeno 25 punti, e compilare la tabella. (0,8 pt)

**A-2.** Tracciare il grafico adatto. (0,3 pt)

**A-3.** Determinare la pendenza $B$ e l’intercetta $A$ sull’asse verticale. (0,1 pt)

**A-4.** Dalla pendenza, determinare lo spessore del vetrino sottile. (0,8 pt)

## Parte B. Spessore del vetrino spesso S2 (1,6 punti)

Tornare all’apparato della parte A, con il porta-vetrino S2 al posto di S1.

**B-1.** Ripetere A-1 per $\theta$ tra 0 e 20 gradi, con almeno 15 punti. (0,6 pt)

**B-2.** Se $\theta_m$ nella (4) è abbastanza piccolo, sviluppare la relazione fino all’ordine $\theta_m^{2}$ e ricavare una relazione lineare tra il numero di spostamenti di frangia e $\theta_m^{2}$. Si assuma $N=1{,}00$. (0,1 pt)

**B-3.** Tracciare il grafico adatto. (0,2 pt)

**B-4.** Determinare la pendenza e l’intercetta sull’asse verticale. (0,1 pt)

**B-5.** Dalla pendenza, determinare lo spessore del vetrino spesso. (0,6 pt)

## Parte C. Indice $N$ con il vetrino spesso S2 (1,6 punti)

Versare il liquido incognito nel contenitore. Mettere il contenitore al centro del goniometro e riappoggiare con cura il porta-vetrino S2, in modo che il vetrino sia immerso nel liquido. Regolare l’altezza del laser e del vetrino così che il fascio incida sul confine tra il vetrino e il liquido circostante. Sullo schermo compare di nuovo una figura di diffrazione.

**C-1.** Ripetere B-1: 15 punti, fino a 20 gradi. (0,6 pt)

**C-2.** Ripetere B-2 per $N$ arbitrario. (0,1 pt)

**C-3.** Tracciare il grafico adatto. (0,2 pt)

**C-4.** Determinare la pendenza e l’intercetta verticale. (0,1 pt)

**C-5.** Determinare l’indice di rifrazione $N$ del liquido incognito. (0,6 pt)

## Parte D. Indice $N$ con il vetrino sottile S1 (4,8 punti)

Mettere il porta-vetrino S1 al posto di S2, dentro il liquido incognito.

**D-1.** Ripetere A-1 in questo caso: 25 punti, fino a 70 gradi. (0,7 pt)

**D-2.** Con un calcolo semplice, eliminare $\phi_0$ dalle equazioni (1) e (4) e ottenere una relazione della forma

$$N(n-N)+uN=w.$$

Esprimere $u$ e $w$ in funzione di $m$, $n$, $h$, $\lambda$ e $\theta$. (0,8 pt)

**D-3.** Con la calcolatrice, determinare $u$ e $w$. (1,2 pt)

**D-4.** Tracciare $w$ in funzione di $u$. (0,3 pt)

**D-5.** Nel grafico precedente, individuare la regione lineare e calcolare la pendenza e l’intercetta sull’asse verticale. (0,2 pt)

**D-6.** Determinare l’indice di rifrazione, prima dalla pendenza ($N_B$) e poi dall’intercetta verticale ($N_A$). (1,6 pt)

**Topic:** [[Wave Optics]], [[Geometric Optics]], [[Oscillations & Waves]]
**Metodi:** [[Interference & Diffraction Analysis (metodo)|Interference & Diffraction Analysis]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]], [[Graph Linearization (metodo)|Graph Linearization]], [[Error Propagation (metodo)|Error Propagation]], [[Experimental Data Analysis (metodo)|Experimental Data Analysis]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Graph Linearization (competenza)|Graph Linearization]], [[Error Propagation (competenza)|Error Propagation]]
**Objects:** [[Lens (object)|Lens]], [[Screen (object)|Screen]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/17-SZiVC15ZucSpgKWcmYSvlEH8wpqP35/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/1rXDeByc2qcVpXGel1A4kTtANPn9saQvG/view)


<div class="qlang-split" data-lang="en"></div>

Reaction from Phase Steps (10 points) The Equipment Box Figure 1: The equipment box Figure 2: Inside the box, top view Points: 20 Time: 5.0 Hours IPhO 2024 Experiment, English (Official) Page 11 of 21

To release the setup, you need to unscrew the white plastic fastening rods in the direction indicated on the top. You can pull out the main platform from the box as shown in Figure 3. After this, remove the red plastic O-rings indicated in Figure 2 and remove the other components inside the box one by one. To remove the instruments, hold them by their metallic parts or by their outer surface. Figure 3: Extracting the main platform from the box. Points: 20 Time: 5.0 Hours IPhO 2024 Experiment, English (Official) Page 12 of 21

Figure 4: The experimental setup and its components The setup (Details) Points: 20 Time: 5.0 Hours IPhO 2024 Experiment, English (Official) Page 13 of 21

1. The main platform of the experimental setup, which consists of:
(a) A horizontal base.
(b) A white rotating protractor: it can be rotated using the white plastic knob next to it. A reference
The mark on the metallic plate can be used to read the angle (see Figure 4-1).
(c) A circular plate with 4 square holes to hold the container of an unknown liquid.
(d) A red laser and (e) convex lenses for magnifying the diffraction pattern, installed on the walls at
The two sides of the platform: their height can be adjusted by turning the knobs at the top. (f) Four protrusions on the inner wall of the protractor to hold the glass pieces’ holders. 2. Holders S1 (2.1) and S2 (2.2): each Holder stands on the circular metallic plate concentric with protractor and the four protrusions (Figure 4-1f) keep it fixed. The S1 holder includes a black piece which holds a thin microscope slide. The lower edge of the slide is completely free and laser light can be shone onto it. The S2 Holder is quite similar to S1, the only difference being that it holds a thick microscope slide. 3. The observation screen: it can be placed at any distance from the setup. 4. The unknown liquid container: after removing the protective adhesive paper, it can be placed on the square holes in the middle of the protractor (Figure 4-1c). The effect of container walls on the diffraction pattern is negligible. 5. The pink liquid, inside the bottle on your desk, has an unknown refractive index. 6. The laser electronic board: it can be turned on by connecting the laser to the board (and the board to the power bank). Use the On/O switch on the board to turn the laser on or off. The intensity of the laser light can be adjusted by turning the current adjuster knob on the electronic board. Set the intensity of the laser to a level at which your eyes are comfortable. 7. Power bank and electrical cables. Please take note of the following: 1. Do not touch the glass lens and the microscope slides at all, because your fingerprints can affect the results of your experiment, and the slides are rather thin and can easily break. 2. Do not drink the unknown liquid. Points: 20 Time: 5.0 Hours IPhO 2024 Experiment, English (Official) Page 14 of 21

3. Do not look directly into the laser.
Theory When a laser beam is shone at the edge of a transparent slide, a phase difference is introduced between the part that travels through the slide and the part that does not. This phase difference results in a diffraction pattern, the lines of which are parallel to the edge of the slide (see Figure 5). Figure 5: A theoretical diffraction pattern (left), and the diffraction pattern observed in the lab (right). Let us take the direction of the beam as the z-direction (see Figure 6), and at first, we'll assume that the slide is in the x-y plane and its horizontal edge coincides with the x-axis (i.e. the angle in Figure 6 is equal to zero). In this case the phase difference between the two parts of the beam clearly is: (1) where is the thickness of the slide, is the wavelength of the laser beam, is the refractive index of the environment, and is the refractive index of the transparent slide. $\phi0$ = $2\pi h$ $\lambda$ (n $-N$) h $\lambda$ N n Points: 20 Time: 5.0 Hours IPhO 2024 Experiment, English (Official) Page 15 of 21

Figure 6: Schematic of the laser beam, the slide, and the screen. If we rotate the slide around the y-axis so that the normal to the surface of the slide makes an angle of with the incident beam, a simple calculation gives the following formula for the phase di erence (2) Hence the phase di erence is a function of . If we continuously change this angle, the phase di erence increases continuously and the shape of the pattern changes, but when the phase di erence reaches , the pattern reverts to its initial shape. We call this full cycle one fringe shift. Figure 7 displays the various stages of one fringe shift. $\theta$ $\phi$ = $2\pi h$ $\lambda (\sqrt{}n2 -N$ 2 sin2 $\theta -N$ cos $\theta$) $\theta$ $2\pi$ Points: 20 Time: 5.0 Hours IPhO 2024 Experiment, English (Official) Page 16 of 21

Figure 7: Various stages of fringe shift as seen on the screen in the lab and as predicted theoretically (from left to right, each figure has phase difference equal to $\phi$, $\phi+4\pi/9$, $\phi+6\pi/9$, $\phi+10\pi/9$, $\phi+14\pi/9$, $\phi+2\pi$). We can start from and gradually increase the angle. After such fringe shifts corresponding to a rotation by , we will have: (3) or: (4) Important note: 1. You only need to calculate the uncertainty in the final results of each part (Errors need to be calculated and reported whenever the sign is present in the answer sheet). 2. You can use the provided calculator to find the slope and the vertical axis intercept of the curves. $\theta$ = 0 m $\theta$ = $\theta m$ $\phi$ = $2\pi h$ $\lambda (\sqrt{}n2 -N$ 2 sin2 $\theta m -N$ cos $\theta m$) = $2\pi m$ + $\phi0$ m = h $\lambda (\sqrt{}n2 -N$ 2 sin2 $\theta m -N$ cos $\theta m$) $-\phi0$ $2\pi$ $\pm$ Points: 20 Time: 5.0 Hours IPhO 2024 Experiment, English (Official) Page 17 of 21

3. Note:
Regression, r, is a number between 1 and -1 showing how much the data can be fitted to a line. If |r|=1 it means data are completely on a line. In case we’re calculating slope (B) and intercept (A) using a calculator in linear mode, we can use these formulas below in order to calculate their uncertainty: Which is number of data points we’ve got, and is average of square of X. You must calculate uncertainty of the slope and the intercept only by the formulas above. Part A: Thickness of the thin slide (S1) (2.0 points) For the following tasks, take the refractive index of the glass components (S1, S2) to be and that of air to be . Take the wavelength of the red laser to be , and ignore any uncertainty in these values. Turn on the laser. Place the S1 Holder on the protractor, and adjust the height of the laser such that it shines on the bottom edge of the microscope slide. Then adjust the height of the lens until you can observe the diffraction pattern on the screen (this height should almost be equal to the height of the laser beam). Note that the fringes in the diffraction pattern are horizontal. Figure 8 shows the experimental setup for part A. Now slowly turn the protractor and observe the fringe shift. $\Delta B$ = $B\sqrt{}$ 1 $(n-2$) ( 1 r2 $-1$) $\Delta A$ = $\Delta B\sqrt{}x2$ n x2 1. 51 1. 00 650 nm Points: 20 Time: 5.0 Hours IPhO 2024 Experiment, English (Official) Page 18 of 21

Figure 8: experimental setup in operation (part A) A-1 Starting from zero degrees, rotate the protractor and go up to 70 degrees. Observe the number of fringe shifts and record the angle corresponding to each fringe shift count. Take at least 25 data points and fill out the table. 0.8 pt A-2 Draw an appropriate graph. 0.3 pt A-3 Find the slope (B) and the vertical-axis intercept (A). 0.1 pt A-4 Using the slope, find the thickness of the thin slide. 0.8 pt $\theta m$ m Points: 20 Time: 5.0 Hours IPhO 2024 Experiment, English (Official) Page 19 of 21

Part B: Thickness of the thick slide (S2) (1.6 points) Return to the setup for Part A using the S2 Holder instead of the S1 Holder. B-1 Repeat task A-1 for between 0 and 20 degrees and record at least 15 data points. 0.6 pt B-2 Assuming in Equation 4 is small enough, expand t

**Topic:** [[Wave Optics]], [[Geometric Optics]], [[Oscillations & Waves]]
**Metodi:** [[Interference & Diffraction Analysis (metodo)|Interference & Diffraction Analysis]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]], [[Graph Linearization (metodo)|Graph Linearization]], [[Error Propagation (metodo)|Error Propagation]], [[Experimental Data Analysis (metodo)|Experimental Data Analysis]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Graph Linearization (competenza)|Graph Linearization]], [[Error Propagation (competenza)|Error Propagation]]
**Objects:** [[Lens (object)|Lens]], [[Screen (object)|Screen]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/17-SZiVC15ZucSpgKWcmYSvlEH8wpqP35/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/1rXDeByc2qcVpXGel1A4kTtANPn9saQvG/view)
