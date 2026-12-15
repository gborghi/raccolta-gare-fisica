---
title: IZhO 2026
tipo: prova
tags:
  - kg/prova
  - anno/2026
  - paese/Kazakhstan
  - comp/IZhO
  - cluster/Rotational Dynamics
description: 'IZhO 2026: 1 quesito (Kazakhstan). Argomenti principali: Rotational Dynamics.'
---
<div class="atom-reader" data-prova="izho-2026-physexp_eng"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="IZhO 2026 — Quesito 1" data-tags="kg/prova,paese/Kazakhstan,comp/IZhO,cluster/Rotational Dynamics,topic/rotational-dynamics"></span>

<div class="qlang-switch" data-default="en"></div>



**Torsion: Construction of the Potential Curve**

*Experimental competition — January 12, 2026 (XXII IZhO). The Experimental competition consists of one problem. This part of the competition lasts 4 hours.*

The behavior of mechanical systems with one degree of freedom is completely determined by the dependence of the system's potential energy on the coordinate, the graph of which is called the potential curve. In many cases, a theoretical calculation of this dependence can be complicated and sometimes even impossible. In such situations, the potential curve can be obtained on the basis of experimental data.

In this work, you are required to determine the dependence of the potential energy on the coordinate for the free rotation of a metal rod suspended by two vertical threads. During all experiments, keep the thread length $l$ and the distance between them $h$ constant.

![[IZhO-2026-PhysExp_eng_p2_f1.png]]

To carry out the measurements, use the following procedure. Starting from the initial position, when the threads are vertical (1), rotate the rod by half a turn (2), so that the threads come into contact. Then continue rotating the rod so that the threads are twisted, making the required number of full turns $N$ (3). After that, rotate the rod by an additional quarter turn and release it. Start the stopwatch only when, during unwinding, the rod again reaches position (3). After that, measure the time for the required number of rotation turns until position (4). In the calculations, assume that the angular velocity of the rod in the initial position (3) is zero, despite the additional quarter turn.

![[IZhO-2026-PhysExp_eng_p2_f2.png]]

In this problem, two interrelated coordinates are used: $N$ – the number of turns during the twisting of the threads, counted from the lower position of the rod (2) upward; $k$ – the number of turns made by the rod during the unwinding of the threads, counted from position (3) at $N = 30$ downward. The unit of measurement for the coordinates is "one turn." Accordingly, the unit of velocity $V$ is "number of turns per second," with dimension $[V] = \text{s}^{-1}$. As a measure of energy, the square of the velocity $E = V^2$ is used, which is proportional to the rotational kinetic energy of the rod. Let us call the unit of energy in this case $[E] = \text{s}^{-2}$ – ***Ku*** (Kazakhstani unit). The potential energy of the rod is taken to be zero at position (3) for $N = 30$, unless another "zero" position is specified.

### Part 1. Theoretical Introduction

The mass of the rod is $m_1 = 50.0$ g, and the mass of one nut is $m_2 = 6.4$ g.

**1.1** Express the energy unit ***Ku*** in joules and calculate its numerical value.

During the measurements, you need to measure the times $t(k)$ over which the rod makes $k$ turns. Let this dependence be approximately described by the formula

$$t(k) = Ak^{\alpha},$$

where $A, \alpha$ are constants.

**1.2** Derive a formula for calculating the velocity $V(k)$ and kinetic energy $E(k)$ in ***Ku*** units as a function of the coordinate $k$, which may be formally treated as continuous. Express them in terms of the parameters $A$, $\alpha$, and $k$.

Let the potential energy $U$ be taken as zero at position (2), and let its dependence on the coordinate $N$ be approximately described by the formula:

$$U(N) = BN^{\beta}.$$

Denote by $T$ the time required for the rod to unwind from the initial position (3) to the lower position (4). Under these conditions, the approximate dependence $T(N)$ is given by the formula %% Kepler: nel PDF la formula di T(N) non è stampata (la frase finisce qui; più avanti, in 4.4, compare T(N) = GN^γ). %%

**1.3** Express the exponent $\gamma$ in terms of the exponent $\beta$.

### Part 2. Study of the Law of Motion

Set the rod in the initial position (3) with $N = 30$. Release the rod and use a stopwatch with lap memory to record the times $t(k)$ during which the rod makes $k$ turns from the initial position. Perform the measurements in the range $k = 0$ to $30$, taking data every three turns.

**2.1** Enter the measured values $t(k)$ into Table 1.

**2.2** Plot the graph of the law of motion $k(t)$.

To calculate the rod's velocity from the experimental data, use the symmetric formula

$$V(k) = \frac{6}{t(k+3) - t(k-3)}.$$

**2.3** Using the experimental data, calculate the values of the kinetic energy $E(k)$ for all measured values of the coordinate $k$. Enter the results into Table 1 in the column "$E(k)$ (exp.)."

**2.4** Plot the resulting dependence $E(k)$. Label it as No. 1.

**2.5** Write down the formula for the potential energy of the rod $U(k)$, expressing it in terms of $E(k)$.

**2.6** Plot the dependence of $t(k)$ on the number of turns $k$ using a logarithmic scale.

**2.7** Calculate the values of the parameters $A$ and $\alpha$, and estimate their uncertainties.

**2.8** Using the obtained values of the parameters $A$ and $\alpha$, calculate the kinetic energy values $E(k)$ in accordance with Section 1.2. Enter the results into Table 1 in the column "$E(k)$ (theor.)."

**2.9** Plot the calculated dependence of the rod's kinetic energy $E(k)$ on the same graph as in Section 2.4. Label it as No. 2.

### Part 3. Step-by-Step Probing

In this part, estimation of uncertainties is not required. To determine the parameters of the dependences, use the graphical method.

The smaller the interval, the more accurately the approximate (fitting) formulas describe the motion. In this part of the work, you are required to study the motion of the rod over small intervals of variation of the coordinate $N$, the boundaries of which are specified in the ***Writing Sheets***. The larger value corresponds to the initial position. For each interval, you must measure the law of motion, namely, the times during which the rod makes $k = 10$ turns from the initial position. Within each given interval of the coordinate $N$, the coordinate $k$ varies from 1 to 10. Perform the measurements with a step $\Delta k = 1$. Use a stopwatch with lap memory and record the time after each turn of the rod.

For each interval, assume that the obtained dependence $t(k)$ can be approximately described by the function $t(k) = Ak^{\alpha}$ with its own values of the parameters $A$ and $\alpha$, which you must determine. For each of the specified intervals, perform the following tasks.

**3.1** Measure the values of the times $t(k)$ during which the rod makes $k$ turns from the initial position.

**3.2** Plot the dependence $t(k)$ on the prepared sections of the ***Writing Sheets*** using a logarithmic scale.

**3.3** Draw a smoothing straight line through the last six points (for values of $k$ from 5 to 10).

**3.** Using the constructed linear graph, determine the values of the parameters $A$ and $\alpha$, indicating the formulas used for their calculation. %% Kepler: numerato «3.» nel PDF (sarebbe 3.4). %%

**3.5** Calculate the change in the kinetic energy of the rod $E_{5-10} = E(10) - E(5)$ as the coordinate $k$ changes from 5 to 10. Provide the formula used to calculate this quantity.

Summarize the obtained results. To this end, assume that the rod unwinds from the initial position $N = 30$.

**3.6** Using the data obtained in this part, calculate the values of the rod's kinetic energy $E(k)$ after $k = 5, 10, 15, 20, 25$, and 30 turns. Plot, on the graph from Section 2.4, the dependence obtained in this part. Label it as No. 3.

### Part 4. Unwinding Time

In this part, you are required to investigate the dependence of the total unwinding time $T(N)$ of the rod on the initial value $N$ until the lower position (4).

**4.1** Measure the dependence of the total unwinding time $T(N)$ of the rod on the number of turns $N$ for $N = 5, 10, 15, 20, 25, 30..$

**4.2** Estimate the uncertainty in the measurement of the unwinding time for $N = 10$. To do this, perform at least five measurements of this time.

**4.3** Plot the obtained dependence $T(N)$ using a logarithmic scale.

**4.4** Assuming that this dependence is described by the formula $T(N) = GN^{\gamma}$, determine the exponent $\gamma$ in this formula.

**4.5** Using the obtained value of the exponent $\gamma$, calculate the value of the exponent $\beta$ in the formula for the dependence of the potential energy on the coordinate, $U = BN^{\beta}$.

Assume that the unwinding of the rod starts from the position $N = 30$.

**4.6** Calculate the values of the rod's kinetic energy $E(k)$ after $k = 5, 10, 15, 20, 25, 30$ turns. Provide the formulas that you used to calculate $E(k)$.

Choose the value of the coefficient $B$ in the formula $U = BN^{\beta}$ such that the value of the kinetic energy at $k = 30$ coincides with the value of this energy calculated in Section 3.6.

**4.7** Plot, on the graph from Section 2.4, the dependence obtained in this part. Label it as No. 4.

*Table 1 and the Writing Sheets are not in the official PDF. The stopwatch used is described in [[prove/instruction_stopwatch_eng#q01|istruzioni dei cronometri FS-810 e FS-830]].*

**Topic:** [[Rotational Dynamics]]
**Metodi:** [[Energy Conservation Method (metodo)|Energy Conservation Method]], [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Graph Linearization (metodo)|Graph Linearization]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Graph Linearization (competenza)|Graph Linearization]]
**Risposta:** **valori della soluzione ufficiale (sperimentale): 1.1) con a = 25 cm e h = 15 cm, 1 Ku ≈ 6.35·10⁻³ J · 1.2) V(k) = k^(1−α)/(αA), E(k) = V² = (k^(1−α)/(αA))² · 1.3) γ = 1 − β/2 · 2.5) U(k) = −E(k) · 2.7) α = 0.684 ± 0.006, ln A = 1.50 ± 0.02, A = 4.48 Ku, ΔA = ±0.07 Ku · 3.4) per gli intervalli 35–25, 30–20, 25–15, 20–10, 15–5, 10–0: α = 0.672, 0.664, 0.680, 0.672, 0.676, 0.648 e A = 4.482, 4.807, 4.953, 5.366, 5.930, 7.029 · 3.5) E₅₋₁₀ = E(10) − E(5) = (10^(1−α)/(αA))² − (5^(1−α)/(αA))² = 0.182, 0.172, 0.138, 0.127, 0.100, 0.094 Ku · 3.6) E(k) per k = 5, 10, 15, 20, 25, 30: 0.182, 0.354, 0.492, 0.619, 0.719, 0.814 Ku · 4.4) γ = 0.45 · 4.5) β = 2(1 − γ) = 1.10 · 4.6) E′(k) = U′(30) − U′(N − k) con U′ = N^β, normalizzata con E(30) = 0.814 Ku: E(k) per k = 5, 10, 15, 20, 25, 30: 0.149, 0.294, 0.436, 0.572, 0.702, 0.814 Ku**


<div class="qlang-split" data-lang="it"></div>

**Torsione: Costruzione della curva del potenziale**

*Gara sperimentale — 12 gennaio 2026 (XXII IZhO). La gara sperimentale consiste in un unico problema. Questa parte della gara dura 4 ore.*

Il comportamento dei sistemi meccanici a un grado di libertà è interamente determinato dalla dipendenza dell'energia potenziale del sistema dalla coordinata, il cui grafico è chiamato curva potenziale. In molti casi, il calcolo teorico di tale dipendenza può risultare complicato e talvolta persino impossibile. In tali situazioni, la curva potenziale può essere ottenuta sulla base di dati sperimentali.

In questo lavoro, si deve determinare la dipendenza dell'energia potenziale dalla coordinata per la rotazione libera di una sbarra metallica sospesa mediante due fili verticali. Durante tutti gli esperimenti, mantenere costanti la lunghezza del filo $l$ e la distanza tra i fili $h$.

![[IZhO-2026-PhysExp_eng_p2_f1.png]]

Per effettuare le misurazioni, seguire la procedura seguente. Partendo dalla posizione iniziale, quando le filettature sono verticali (1), ruotare la barra di mezzo giro (2), in modo che le filettature entrino in contatto. Poi continuare a ruotare la barra in modo che le filettature si avvolgano, compiendo il numero richiesto di giri completi $N$ (3). Successivamente, ruotare la barra di un quarto di giro in più e rilasciarla. Avviare il cronometro solo quando, durante lo svolgimento, la barra raggiunge di nuovo la posizione (3). Dopodiché, misurare il tempo necessario per compiere il numero richiesto di giri di rotazione fino alla posizione (4). Nei calcoli, si assuma che la velocità angolare della barra nella posizione iniziale (3) sia nulla, nonostante il quarto di giro in più.

![[IZhO-2026-PhysExp_eng_p2_f2.png]]

In questo problema si utilizzano due coordinate interconnesse: $N$ – il numero di giri durante la torsione dei fili, contati a partire dalla posizione inferiore dell'asta (2) verso l'alto; $k$ – il numero di giri compiuti dall'asta durante lo svolgimento dei fili, contati a partire dalla posizione (3) a $N = 30$ verso il basso. L'unità di misura delle coordinate è "un giro". Di conseguenza, l'unità di velocità $V$ è "numero di giri al secondo", con dimensione $[V] = \text{s}^{-1}$. Come misura dell'energia, si utilizza il quadrato della velocità $E = V^2$, che è proporzionale all'energia cinetica rotazionale dell'asta. Chiamiamo l'unità di energia in questo caso $[E] = \text{s}^{-2}$ – ***Ku*** (unità kazaka). Si assume che l'energia potenziale dell'asta sia nulla nella posizione (3) per $N = 30$, a meno che non venga specificata un'altra posizione di "zero".

### Parte 1. Introduzione teorica

La massa della sbarra è di $m_1 = 50.0$ g, e la massa di una dado è di $m_2 = 6.4$ g.

**1.1** Esprimi l'unità di energia ***Ku*** in joule e calcola il suo valore numerico.

Durante le misurazioni, è necessario misurare i tempi $t(k)$ durante i quali l'asta compie $k$ giri. Si supponga che questa dipendenza sia descritta approssimativamente dalla formula

$$t(k) = Ak^{\alpha},$$

dove $A, \alpha$ sono costanti.

**1.2** Deriva una formula per calcolare la velocità $V(k)$ e l'energia cinetica $E(k)$ in unità ***Ku*** in funzione della coordinata $k$, che può essere trattata formalmente come continua. Esprimi tali grandezze in termini dei parametri $A$, $\alpha$ e $k$.

Si assuma che l'energia potenziale $U$ sia nulla nella posizione (2), e si consideri che la sua dipendenza dalla coordinata $N$ sia approssimativamente descritta dalla formula:

$$U(N) = BN^{\beta}.$$

Si indichi con $T$ il tempo necessario affinché la sbarra si srotoli dalla posizione iniziale (3) alla posizione inferiore (4). In queste condizioni, la dipendenza approssimata $T(N)$ è data dalla formula %% Kepler: nel PDF la formula di T(N) non è stampata (la frase finisce qui; più avanti, in 4.4, compare T(N) = GN^γ). %%

**1.3** Esprimi l'esponente $\gamma$ in funzione dell'esponente $\beta$.

### Parte 2. Studio della legge del moto

Posiziona la sbarra nella posizione iniziale (3) con $N = 30$. Rilascia la sbarra e utilizza un cronometro con memoria dei giri per registrare i tempi $t(k)$ durante i quali la sbarra compie $k$ giri a partire dalla posizione iniziale. Esegui le misurazioni nell'intervallo da $k = 0$ a $30$, raccogliendo i dati ogni tre giri.

**2.1** Inserire i valori misurati $t(k)$ nella Tabella 1.

**2.2** Traccia il grafico della legge del moto $k(t)$.

Per calcolare la velocità della barra a partire dai dati sperimentali, utilizzare la formula simmetrica.

$$V(k) = \frac{6}{t(k+3) - t(k-3)}.$$

**2.3** Utilizzando i dati sperimentali, calcolare i valori dell'energia cinetica $E(k)$ per tutti i valori misurati della coordinata $k$. Inserire i risultati nella Tabella 1, nella colonna "$E(k)$ (exp.)".

**2.4** Traccia il grafico della dipendenza risultante $E(k)$. Etichettala come n. 1.

**2.5** Scrivi la formula per l'energia potenziale della sbarra $U(k)$, esprimendola in termini di $E(k)$.

**2.6** Rappresenta graficamente la dipendenza di $t(k)$ dal numero di spire $k$ utilizzando una scala logaritmica.

**2.7** Calcolare i valori dei parametri $A$ e $\alpha$, e stimare le loro incertezze.

**2.8** Utilizzando i valori ottenuti dei parametri $A$ e $\alpha$, calcolare i valori dell'energia cinetica $E(k)$ in conformità con la Sezione 1.2. Inserire i risultati nella Tabella 1, nella colonna "$E(k)$ (teor.)".

**2.9** Rappresenta graficamente, sullo stesso grafico della Sezione 2.4, la dipendenza calcolata dell'energia cinetica della sbarra $E(k)$. Etichettalo come n. 2.

### Parte 3. Sondaggio Passo Passo

In questa parte, non è richiesta la stima delle incertezze. Per determinare i parametri delle dipendenze, utilizzare il metodo grafico.

Più piccolo è l'intervallo, più accuratamente le formule approssimate (di adattamento) descrivono il moto. In questa parte del lavoro, è richiesto di studiare il moto della sbarra negli intervalli piccoli di variazione della coordinata $N$, i cui limiti sono specificati nelle ***Schede di scrittura***. Il valore più grande corrisponde alla posizione iniziale. Per ogni intervallo, si deve misurare la legge del moto, ossia i tempi durante i quali la sbarra compie $k = 10$ giri a partire dalla posizione iniziale. All'interno di ciascun intervallo assegnato della coordinata $N$, la coordinata $k$ varia da 1 a 10. Eseguire le misurazioni con un passo $\Delta k = 1$. Utilizzare un cronometro con memoria dei giri e registrare il tempo dopo ogni giro della sbarra.

Per ciascun intervallo, si assuma che la dipendenza ottenuta $t(k)$ possa essere descritta approssimativamente dalla funzione $t(k) = Ak^{\alpha}$, con i propri valori dei parametri $A$ e $\alpha$, che è necessario determinare. Per ciascuno degli intervalli specificati, svolgere i seguenti compiti.

**3.1** Misurare i valori dei tempi $t(k)$ durante i quali la sbarra compie $k$ giri a partire dalla posizione iniziale.

**3.2** Rappresenta graficamente la dipendenza di $t(k)$ rispetto alle sezioni predisposte dei ***Fogli di Scrittura*** utilizzando una scala logaritmica.

**3.3** Traccia una linea retta di smussamento passante per gli ultimi sei punti (per i valori di $k$ da 5 a 10).

**3.** Utilizzando il grafo lineare costruito, determinare i valori dei parametri $A$ e $\alpha$, indicando le formule utilizzate per il loro calcolo. %% Kepler: numerato «3.» nel PDF (sarebbe 3.4). %%

**3.5** Calcolare la variazione dell'energia cinetica della barra $E_{5-10} = E(10) - E(5)$ quando la coordinata $k$ varia da 5 a 10. Fornire la formula utilizzata per calcolare questa grandezza.

Riassumi i risultati ottenuti. A tal fine, supponi che la sbarra si svolga dalla posizione iniziale $N = 30$.

**3.6** Utilizzando i dati ottenuti in questa parte, calcolare i valori dell'energia cinetica della sbarra $E(k)$ dopo $k = 5, 10, 15, 20, 25$ e dopo 30 giri. Sul grafico della Sezione 2.4, riportare la dipendenza ottenuta in questa parte. Etichettarla come n. 3.

### Parte 4. Tempo di rilassamento

In questa parte, è richiesto di indagare la dipendenza del tempo totale di svolgimento $T(N)$ della sbarra dal valore iniziale $N$ fino alla posizione inferiore (4).

**4.1** Misurare la dipendenza del tempo totale di svolgimento $T(N)$ della sbarra dal numero di giri $N$ per $N = 5, 10, 15, 20, 25, 30..$

**4.2** Stimare l'incertezza nella misurazione del tempo di svolgimento per $N = 10$. A tale scopo, effettuare almeno cinque misurazioni di tale tempo.

**4.3** Tracciare il grafico della dipendenza ottenuta $T(N)$ utilizzando una scala logaritmica.

**4.4** Ipotizzando che questa dipendenza sia descritta dalla formula $T(N) = GN^{\gamma}$, determina l'esponente $\gamma$ in questa formula.

**4.5** Utilizzando il valore ottenuto per l'esponente $\gamma$, calcolare il valore dell'esponente $\beta$ nella formula per la dipendenza dell'energia potenziale dalla coordinata, $U = BN^{\beta}$.

Si assuma che lo svolgimento della sbarra inizi dalla posizione $N = 30$.

**4.6** Calcola i valori dell'energia cinetica della sbarra $E(k)$ dopo $k = 5, 10, 15, 20, 25, 30$ giri. Indica le formule che hai utilizzato per calcolare $E(k)$.

Scegli il valore del coefficiente $B$ nella formula $U = BN^{\beta}$ in modo che il valore dell'energia cinetica in $k = 30$ coincida con il valore di tale energia calcolato nella Sezione 3.6.

**4.7** Rappresenta sul grafico della Sezione 2.4 la dipendenza ottenuta in questa parte. Etichettala come n. 4.

*La Tabella 1 e i Fogli di Scrittura non sono presenti nel PDF ufficiale. Il cronometro utilizzato è descritto in [[prove/instruction_stopwatch_eng#q01|istruzioni dei cronometri FS-810 e FS-830]].*

**Topic:** [[Rotational Dynamics]]
**Metodi:** [[Energy Conservation Method (metodo)|Energy Conservation Method]], [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Graph Linearization (metodo)|Graph Linearization]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Graph Linearization (competenza)|Graph Linearization]]
**Risposta:** **valori della soluzione ufficiale (sperimentale): 1.1) con a = 25 cm e h = 15 cm, 1 Ku ≈ 6.35·10⁻³ J · 1.2) V(k) = k^(1−α)/(αA), E(k) = V² = (k^(1−α)/(αA))² · 1.3) γ = 1 − β/2 · 2.5) U(k) = −E(k) · 2.7) α = 0.684 ± 0.006, ln A = 1.50 ± 0.02, A = 4.48 Ku, ΔA = ±0.07 Ku · 3.4) per gli intervalli 35–25, 30–20, 25–15, 20–10, 15–5, 10–0: α = 0.672, 0.664, 0.680, 0.672, 0.676, 0.648 e A = 4.482, 4.807, 4.953, 5.366, 5.930, 7.029 · 3.5) E₅₋₁₀ = E(10) − E(5) = (10^(1−α)/(αA))² − (5^(1−α)/(αA))² = 0.182, 0.172, 0.138, 0.127, 0.100, 0.094 Ku · 3.6) E(k) per k = 5, 10, 15, 20, 25, 30: 0.182, 0.354, 0.492, 0.619, 0.719, 0.814 Ku · 4.4) γ = 0.45 · 4.5) β = 2(1 − γ) = 1.10 · 4.6) E′(k) = U′(30) − U′(N − k) con U′ = N^β, normalizzata con E(30) = 0.814 Ku: E(k) per k = 5, 10, 15, 20, 25, 30: 0.149, 0.294, 0.436, 0.572, 0.702, 0.814 Ku**
