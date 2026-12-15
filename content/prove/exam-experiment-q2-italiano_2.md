---
title: IPhO 2021 — Sperimentale — Q2
tipo: prova
tags:
  - kg/prova
  - paese/international
  - comp/IPhO
description: >-
  IPhO 2021 — Sperimentale — Q2: 1 quesito (International, Internazionale).
  Argomenti principali: Circuits, Modern-Quantum Physics, Thermodynamics.
---
<div class="atom-reader" data-prova="exam-experiment-q2-italiano_2"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="IPhO 2021 — Sperimentale — Q2 — Quesito 1" data-tags="kg/prova,paese/International,comp/IPhO,tipo-gara/individuale,livello/internazionale,difficolta/5,multidisciplina/multi,topic/circuits,topic/thermodynamics,topic/modern-quantum-physics,argomento/meccanica"></span>

<div class="qlang-switch" data-default="it"></div>



Experiment
Q2-1
Italiano (Italy)
Light Emitting Diode (LED) (10 punti)
Questo esperimento è progettato per investigare le proprietà elettriche e termiche dei LED. Per le misurazioni della temperatura del PCB si dovrebbero utilizzare i coefficienti ottenuti nella sezione Esperimento-1
B.1. Il circuito elettrico usato in questo esperimento è mostrato in Fig. 2.1. Per l’uso della strumentazione
vedi la descrizione del problema 1.
Figura 2.1. Apparato sperimentale per lo studio sperimentale del LED. Il LED è alimentato con
corrente costante (continua o pulsata) a un potenziale diretto misurato con un voltmetro ad
alta impedenza. Le parti dell’esperimento relative al riscaldamento e alla misura della temperatura sono condotte come nell’Esperimento 1. L’equilibrio termico viene mantenuto tra tutti
i componenti sul circuito stampato (PCB).
I LED sono tipicamente alimentati con una corrente costante, a differenza di una alimentazione a differenza di potenziale costante utilizzata per le lampade a incandescenza. La differenza di potenziale dei
LED dipende dalla corrente impostata e dalla temperatura del substrato semiconduttore. L’espressione
matematica delle caratteristiche volt-ampere è complicata e dipende da parametri fisici e tecnologici,
che di solito non sono noti. Di conseguenza in questo esperimento studieremo la dipendenza bidimensionale della differenza di potenziale dalla corrente del LED e dalla temperatura del substrato del LED
TJ:
ULED = function(ILED, TJ).
La resistenza termica tra il semiconduttore del LED e il PCB è calcolata in questo modo (per valori differenti della corrente (ILED)):
$\Delta T$
P
= (TJ $-TPCB$)
P
.
Attenzione: il LED può essere alimentato in corrente continua o mediante brevi impulsi di corrente. In
quest’ultimo caso si assume che la durata dell’impulso sia abbastanza breve da evitare il surriscaldamento del LED (per esempio un impulso di durata di 1 ms con misure intervallate di almeno 100 ms), e
si assume che in questa modalità di alimentazione TJ = TPCB . Operando in modalità continua TJ > TPCB e
la resistenza termica $\Delta T$
Ppuò essere calcolata.
Part A. Caratteristica Volt-Ampere a differenti temperature (5.0 punti)
La relazione approssimata tra la differenza di potenziale e la temperatura è la seguente: T(U) =
3500
$9.9-ln($ 1
$U-0.3$), dove Tè in Kelvin e Uin volt.

Experiment
Q2-2
Italiano (Italy)
Misura e riporta in grafico Corrente vs Differenza di potenziale del LED per valori della temperatura
variabili dalla temperatura ambiente a 80 $^{\circ}C$ in modalità pulsata.
A.1
Misura e riporta in grafico la dipendenza ILED_pulsato(ULED_pulsato, T) nell’intervallo
tra 3 mA e 50 mA a temperatura ambiente, e 40, 60, e 80 $^{\circ}C$. Traccia le curve
sullo stesso grafico.
2.5pt
A.2
Nel foglio risposte, compila la tabella con i valori di ULED_pulsato a 3, 10, 20, e 40
mA di corrente erogata ILED_pulsato a temperatura ambiente, 40, 60, e 80 $^{\circ}C$.
1.0pt
A.3
Riporta in grafico i punti principali di ULED_pulsato(ILED_pulsato, T) (quelli indicati nella domanda A.2) e calcola (approssima graficamente) la dipendenza lineare del
coefficiente di temperatura $(\Delta U(I)/\Delta T$) a 3, 10, 20, e 40 mA.
1.5pt
Parte B. Misura della caratteristica Volt-Ampere del LED per corrente di alimentazione
continua 3.5 punti)
B.1
Misura e riporta in grafico la relazione ILED_continuo(ULED_continuo) nell’intervallo da
3 mA a 50 mA con il riscaldatore spento nel regime di alimentazione continuo.
Scrivi inoltre nel foglio risposte i valori di ULED_continuo, temperatura del PCB (termostato ) TPCB, e la differenza $\Delta U=$ ULED_pulsato $-ULED_continuo$ a 3, 10, 20, e 40
mA.
1.5pt
B.2
Poiché la resistenza dei LED non è costante (dipende dalla corrente), viene utilizzato il termine Resistenza Dinamica ed espresso come dU
dI. Utilizzando il grafico
(B.1), stimare il reciproco della resistenza dinamica del LED 1/( dU
dI) =
dI
dU. Nel
foglio delle risposte, scrivi i valori di dI
dUa 3, 10, 20 e 40 mA. Disegna le tangenti
dI
dUin questi punti del grafico.
0.5pt
B.3
Calcola e riporta in grafico la differenza $\Delta T(P$) tra la temperatura del semiconduttore del LED in modalità continua (TJ) e la temperatura del PCB (TPCB) come
funzione della potenza elettrica (a 3, 10, 20, e 40 mA). Calcola (approssimando graficamente) la resistenza termica lineare del LED $\Delta T$
P, e scrivi il valore nel
foglio risposte.
Nota: Assumi che tutta l’energia elelttrica consumata dal LED sia convertita in
calore e che l’energia luminosa emessa sia trascurabile.
1.5pt
Parte C. Calcolo della corrente di deriva del LED dovuta alla temperatura. (1.5 punti)
Nell’introduzione è stato detto che i LED sono tipicamente alimentati a corrente costante, ma non a
differenza di potenziale costante. Supponi che si decida di alimentare il LED al valore nominale di corrente
di 20 mA con il valore della differenza di potenziale che hai misurato per la corrente di 20 mA nella parte
B.1.

Experiment
Q2-3
Italiano (Italy)
C.1
Utilizzando la caratteristica del LED determinata nella parte B, stima la reale
corrente che fluisce nel LED se la differenza di potenziale è mantenuta costante
(differenza di potenziale misurata in B.1, U(20mA)), ma la temperatura del PCB
è a 0 $^{\circ}C$ e 40 $^{\circ}C$.
1.5pt

<!--fig:start-->
**p.1** — Circuito elettrico con LED e apparato termico PCB
![[_attachments/exam-experiment-Q2-italiano_2/exam-experiment-Q2-italiano_2_p1_f1.png]]
<!--fig:end-->

**Topic:** [[Circuits]], [[Thermodynamics]], [[Modern-Quantum Physics]]
**Metodi:** [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Graph Linearization (metodo)|Graph Linearization]], [[First Law of Thermodynamics (metodo)|First Law of Thermodynamics]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Graph Linearization (competenza)|Graph Linearization]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** —
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/16yhRuI2jX6QMR5wSbR1kgZ8_Evq1G8Tt/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/1XQJ924hStEhE452AhCosejFW74UsiSbM/view)


<div class="qlang-split" data-lang="en"></div>

Experiment Q2-1 Italiano (Italy) Light Emitting Diode (LED) (10 points) This experiment is designed to investigate the electrical and thermal properties of LEDs. For measurements of the PCB temperature, the coefficients obtained in the Experiment-1 section should be used.
B.1. The electrical circuit used in this experiment is shown in Fig. 2.1. For the use of the instrumentation
See the description of Problem 1. Figure 2.1. Experimental setup for the experimental study of the LED. The LED is supplied with a constant current (DC or pulsed) at a forward voltage measured with a high-impedance voltmeter. The parts of the experiment relating to heating and temperature measurement are carried out as in Experiment 1. Thermal equilibrium is maintained among all components on the printed circuit board (PCB). LEDs are typically powered with a constant current, unlike the constant-potential supply used for incandescent lamps. The voltage across an LED depends on the set current and on the temperature of the semiconductor substrate. The mathematical expression for the volt-ampere characteristics is complicated and depends on physical and technological parameters, which are usually unknown. Consequently, in this experiment we will study the two-dimensional dependence of the LED voltage on the LED current and on the LED substrate temperature TJ: ULED = function(ILED, TJ). The thermal resistance between the LED semiconductor and the PCB is calculated as follows (for different values of the current (ILED)): $\Delta T$ P = (TJ $-TPCB$) P . Note: the LED can be powered with DC or with short current pulses. In the latter case, it is assumed that the pulse duration is short enough to prevent the LED from overheating (for example, a pulse of 1 ms duration with measurement intervals of at least 100 ms), and it is assumed that in this supply mode TJ = TPCB . When operating in continuous mode, TJ > TPCB and the thermal resistance $\Delta T$ P can be calculated. Part A. Volt-Ampere Characteristic at Different Temperatures (5.0 points) The approximate relationship between the voltage and the temperature is as follows: T(U) = 3500 $9.9-ln($ 1 $U-0.3$), where T is in Kelvin and U is in volts.

Experiment Q2-2 Italiano (Italy): Measure and plot Current vs. Potential Difference for the LED for temperature values varying from ambient temperature to 80 $^{\circ}C$ in pulsed mode.
A.1
Measure and plot the dependence ILED_pulsato(ULED_pulsato, T) in the range from 3 mA to 50 mA at ambient temperature, and at 40, 60, and 80 $^{\circ}C$. Plot the curves on the same graph. 2.5pt
A.2
On the answer sheet, complete the table with the values of ULED_pulsato at 3, 10, 20, and 40 mA of delivered current ILED_pulsato at ambient temperature, 40, 60, and 80 $^{\circ}C$. 1.0pt
A.3
Plot on a graph the main points of ULED_pulsato(ILED_pulsato, T) (those indicated in question A.2) and calculate (approximate graphically) the linear dependence of the temperature coefficient $(\Delta U(I)/\Delta T$) at 3, 10, 20, and 40 mA. 1.5 pts Part B. Measurement of the volt-ampere characteristic of the LED for a continuous supply current (3.5 points)
B.1
Measure and plot the ILED_continuo(ULED_continuo) relationship in the range from 3 mA to 50 mA with the heater off in continuous supply mode. Also write in the answer sheet the values of ULED_continuo, PCB temperature (thermostat) TPCB, and the difference $\Delta U=$ ULED_pulsato $-ULED_continuo$ at 3, 10, 20, and 40 mA. 1.5pt
B.2
Since the resistance of LEDs is not constant (it depends on the current), the term Dynamic Resistance is used and expressed as dU/dI. Using graph (B.1), estimate the reciprocal of the LED's dynamic resistance: 1/(dU/dI) = dI/dU. On the answer sheet, write the values of dI/dU at 3, 10, 20, and 40 mA. Draw the tangents dI/dU at these points on the graph. 0.5 pt
B.3
Calculate and plot on a graph the difference $\Delta T(P$) between the temperature of the LED semiconductor in continuous mode (TJ) and the PCB temperature (TPCB) as a function of electrical power (at 3, 10, 20, and 40 mA). Calculate (by graphical approximation) the linear thermal resistance of the LED $\Delta T$ P, and write the value in the answer sheet. Note: Assume that all the electrical energy consumed by the LED is converted into heat and that the emitted light energy is negligible. 1.5 pt Part C. Calculation of the LED drift current due to temperature. (1.5 points) In the introduction, it was stated that LEDs are typically driven at constant current rather than at constant potential difference. Suppose it is decided to drive the LED at the nominal current value of 20 mA using the potential difference value that you measured for the 20 mA current in part
B.1.

Experiment Q2-3 Italian (Italy)
C.1
Using the LED characteristic determined in Part B, estimate the actual current flowing through the LED if the potential difference is kept constant (potential difference measured in B.1, U(20mA)), but the PCB temperature is at 0 $^{\circ}C$ and 40 $^{\circ}C$. 1.5pt

<!--fig:start-->
**p.1** — Electrical circuit with LED and PCB thermal device
![[_attachments/exam-experiment-Q2-italiano_2/exam-experiment-Q2-italiano_2_p1_f1.png]]
<!--fig:end-->

**Topic:** [[Circuits]], [[Thermodynamics]], [[Modern-Quantum Physics]]
**Metodi:** [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Graph Linearization (metodo)|Graph Linearization]], [[First Law of Thermodynamics (metodo)|First Law of Thermodynamics]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Graph Linearization (competenza)|Graph Linearization]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** —
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/16yhRuI2jX6QMR5wSbR1kgZ8_Evq1G8Tt/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/1XQJ924hStEhE452AhCosejFW74UsiSbM/view)
