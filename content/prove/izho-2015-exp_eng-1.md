---
title: IZhO 2015
tipo: prova
tags:
  - kg/prova
  - anno/2015
  - paese/Kazakhstan
  - comp/IZhO
  - cluster/Circuits
description: >-
  IZhO 2015: 1 quesito (Kazakhstan). Argomenti principali: Circuits,
  Thermodynamics.
---
<div class="atom-reader" data-prova="izho-2015-exp_eng-1"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="IZhO 2015 — Quesito 1" data-tags="kg/prova,paese/Kazakhstan,comp/IZhO,cluster/Circuits,topic/circuits,topic/thermodynamics"></span>

<div class="qlang-switch" data-default="en"></div>



**Resistance of graphite (15 points)**

*Experimental competition — 14 January 2015. The experimental competition consists of one problem and lasts 3 hours.*

**Instruments and equipment:** graphite rod, multimeter, power source (battery 4.5 V), fixed resistors 1.0 Ohm and 10 Ohm, variable resistor (use the sharp edge of the plastic ruler for its adjustment), connecting wires, stopwatch, vessel with snow.

> **Warning! Be careful, since the graphite rod is very fragile and may be easily broken. Connect it to a circuit with the clips called the "crocodile".**

Graphite electrical resistance $R_g$ depends on its temperature. One can approximate that this dependence is linear

$$R_g = R_0(1 + \alpha\Delta T),$$

wherein $\Delta T$ denotes the temperature difference between the room and the rod, $R_0$ is the resistance of the graphite rod at room temperature, $\alpha$ stands for the temperature coefficient of graphite resistance.

**The room temperature will be announced during the experimental competition.**

It can also be assumed that the power of the heat dissipated into the ambient air is proportional to the temperature difference between the rod and the air

$$P = \beta\Delta T,$$

where $\beta$ is the heat transfer coefficient.

### Part 1. The current-voltage characteristic of a graphite rod

![[IZhO-2015-Exp_eng-1_p2_f1.png]]

**1.1** Use the multimeter (in this paragraph, use it in the mode of resistance measurements) to determine which of its pins corresponds to the sliding lead (indicated in the figure by 2).

**1.2** Measure the dependence of the current through the graphite rod, which is placed in the air, on the voltage across it.

For the measurements, use the multimeter in the mode of voltmeter since it works very unstable in the mode of ammeter. To measure current, use the resistor of 1.0 ohms. To change the current in a circuit use the variable resistor. Bear in mind that when the current flows through the rod it takes some time for the temperature to change. After changing the value of the variable resistor by turning its knob, you should wait at least 30-40 seconds before taking the readings.

**1.2.1** Draw schematically an electrical circuit that you used for taking measurements.

**1.2.2** Plot the graph of the dependence obtained. Derive a theoretical formula that describes this dependence.

**1.2.3** Calculate the electric resistivity of graphite at room temperature. Estimate its experimental error. The relative error of each resistor is 5%. The rod diameter is $d = 1.0 \pm 0.05\ \mathrm{mm}$. To measure the length the graph paper may be used.

**1.2.4** Show theoretically that in the steady state the electrical resistance of the graphite rod depends linearly on the power $P$ released in it due to the current flow

$$R_g = R_0(1 + \gamma P). \qquad (1)$$

**1.2.5** Using the obtained experimental data, calculate the dependence of the resistance of the graphite rod on the power $R_g(P)$. Plot the corresponding graph.

**1.2.6** Using the corresponding graph write down a range of powers for which formula (1) holds. Evaluate the value of $\gamma$ for this particular range. Error estimation is not required.

**1.3** Measure the dependence of the current through the graphite rod on the voltage across it $I(U)$, when the rod is immersed into the melting snow.

**1.3.1** Plot the graph of the obtained dependence.

**1.3.2** Evaluate the temperature coefficient of graphite resistance and estimate its experimental error $\Delta\alpha$.

### Part 2. Cooling of the graphite rod

To measure small changes in resistance it is preferable to use a bridge circuit (see. Fig.). One of the wires connected to the battery can be placed in two positions:
1 – measurement mode;
2 – heating mode.

![[IZhO-2015-Exp_eng-1_p3_f1.png]]

By turning the knob of the variable resistor, it can be ensured that the voltage across the voltmeter is equal to zero (or close to it). In this case the bridge is called balanced. Take resistor of 10 ohms as a resistor $R_1$.

If you change the resistance $R_g$ of the graphite rod, the voltage across the voltmeter turns non zero. In this case it can be shown independently (you do not need to do that), that <u>the voltage across the voltmeter is proportional to the change in the resistance of the graphite rod.</u>

**2.1** Without heating the rod, place the battery wire in the measurement mode (position 1). Use the knob of the variable resistor to make the multimeter readings close to zero (as close as possible).

Quickly switch the same battery wire in position 2, heat the rod by waiting for at least 1 minute. Then quickly switch the battery wire back in position 1 and measure the dependence of voltage on time.

**2.2** Plot the dependence obtained.

**2.3** If the rod is connected to a DC voltage source, but its temperature differs from the stationary one $\bar{T}$, then the change of temperature $T$ over time $t$ is approximately governed by the equation

$$\frac{dT}{dt} = -\frac{1}{\tau}\left(T - \bar{T}\right).$$

Using the experimental data verify the validity of this equation. Calculate the value of the characteristic time $\tau$ of thermal equilibration. Error estimation is not required.

**Topic:** [[Circuits]], [[Thermodynamics]]
**Metodi:** [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Graph Linearization (metodo)|Graph Linearization]], [[Error Propagation (metodo)|Error Propagation]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Graph Linearization (competenza)|Graph Linearization]], [[Measurement & Instrumentation (competenza)|Measurement & Instrumentation]]


<div class="qlang-split" data-lang="it"></div>

**Resistenza del grafite (15 punti)**

*Gara sperimentale — 14 gennaio 2015. La gara sperimentale consiste in un unico problema e dura 3 ore.*

**Strumenti e attrezzature:** asta di grafite, multimetro, fonte di alimentazione (batteria da 4,5 V), resistori fissi da 1,0 ohm e 10 ohm, resistore variabile (per la regolazione, utilizzare il bordo affilato del righello di plastica), fili di collegamento, cronometro, recipiente con neve.

> **Attenzione! Fai attenzione, poiché la barretta di grafite è molto fragile e può rompersi facilmente. Collegala a un circuito usando le pinze chiamate "crocodile".**

La resistenza elettrica della grafite $R_g$ dipende dalla sua temperatura. Si può approssimare il fatto che questa dipendenza sia lineare.

$$R_g = R_0(1 + \alpha\Delta T),$$

dove $\Delta T$ indica la differenza di temperatura tra la stanza e la barra, $R_0$ è la resistenza della barra di grafite a temperatura ambiente, $\alpha$ rappresenta il coefficiente termico di resistenza del grafite.

La temperatura ambiente sarà annunciata durante la competizione sperimentale.

Si può inoltre supporre che la potenza del calore dissipato nell'aria ambiente sia proporzionale alla differenza di temperatura tra la barra e l'aria.

$$P = \beta\Delta T,$$

dove $\beta$ è il coefficiente di trasferimento di calore.

### Parte 1. Caratteristica corrente-tensione di una barra di grafite

![[IZhO-2015-Exp_eng-1_p2_f1.png]]

**1.1** Utilizzare il multimetro (in questo paragrafo, impiegarlo in modalità di misura della resistenza) per determinare quale dei suoi pin corrisponde al conduttore scorrevole (indicato nella figura con 2).

**1.2** Misurare la dipendenza della corrente che attraversa la barra di grafite, posta nell'aria, dalla tensione ai suoi capi.

Per le misurazioni, utilizzare il multimetro in modalità voltmetro, poiché in modalità amperometro funziona in modo molto instabile. Per misurare la corrente, utilizzare una resistenza da 1,0 ohm. Per modificare la corrente in un circuito, utilizzare la resistenza variabile. Tenere presente che, quando la corrente scorre attraverso la sbarra, occorre un certo tempo perché la temperatura cambi. Dopo aver modificato il valore della resistenza variabile girando la sua manopola, bisogna attendere almeno 30-40 secondi prima di effettuare le letture.

**1.2.1** Disegna in modo schematico un circuito elettrico che hai utilizzato per effettuare misurazioni.

**1.2.2** Traccia il grafico della dipendenza ottenuta. Deriva una formula teorica che descriva questa dipendenza.

**1.2.3** Calcolare la resistività elettrica del grafite a temperatura ambiente. Stimare il suo errore sperimentale. L'errore relativo di ciascun resistore è del 5%. Il diametro della sbarra è $d = 1.0 \pm 0.05\ \mathrm{mm}$. Per misurare la lunghezza si può utilizzare la carta millimetrata.

**1.2.4** Dimostrare teoricamente che, in regime stazionario, la resistenza elettrica della barra di grafite dipende linearmente dalla potenza $P$ dissipata al suo interno a causa del flusso di corrente

$$R_g = R_0(1 + \gamma P). \qquad (1)$$

**1.2.5** Utilizzando i dati sperimentali ottenuti, calcolare la dipendenza della resistenza della barra di grafite dalla potenza $R_g(P)$. Tracciare il grafico corrispondente.

**1.2.6** Utilizzando il grafico corrispondente, scrivi un intervallo di potenze per cui vale la formula (1). Calcola il valore di $\gamma$ per questo intervallo specifico. Non è richiesta la stima dell'errore.

**1.3** Misurare la dipendenza della corrente che attraversa la barra di grafite dalla tensione ai suoi capi $I(U)$, quando la barra è immersa nella neve in fusione.

**1.3.1** Traccia il grafico della dipendenza ottenuta.

**1.3.2** Valutare il coefficiente termico della resistenza del grafite e stimare il suo errore sperimentale $\Delta\alpha$.

### Parte 2. Raffreddamento della barra di grafite

Per misurare piccole variazioni di resistenza, è preferibile utilizzare un circuito a ponte (vedi fig.). Uno dei fili collegati alla batteria può essere posizionato in due modi: 1 – modalità di misura; 2 – modalità di riscaldamento.

![[IZhO-2015-Exp_eng-1_p3_f1.png]]

Ruotando la manopola del resistore variabile, si può garantire che la tensione ai capi del voltmetro sia uguale a zero (o prossima a zero). In questo caso, il ponte viene definito bilanciato. Si prenda un resistore da 10 ohm come resistore $R_1$.

Se si modifica la resistenza $R_g$ della barra di grafite, la tensione ai capi del voltmetro diventa diversa da zero. In questo caso si può dimostrare in modo indipendente (non è necessario farlo) che <u>la tensione ai capi del voltmetro è proporzionale alla variazione della resistenza della barra di grafite.</u>

**2.1** Senza riscaldare la sbarra, porta il filo della batteria in modalità di misura (posizione 1). Usa la manopola del resistore variabile per portare le letture del multimetro vicino a zero (il più possibile vicino).

Sposta rapidamente lo stesso filo della batteria in posizione 2, riscalda la sbarretta attendendo almeno 1 minuto. Poi riporta rapidamente il filo della batteria in posizione 1 e misura la dipendenza della tensione dal tempo.

**2.2** Traccia il grafico della dipendenza ottenuta.

**2.3** Se la sbarra è collegata a una sorgente di tensione continua, ma la sua temperatura differisce da quella stazionaria $\bar{T}$, allora la variazione di temperatura $T$ nel tempo $t$ è approssimativamente governata dall'equazione

$$\frac{dT}{dt} = -\frac{1}{\tau}\left(T - \bar{T}\right).$$

Utilizzando i dati sperimentali, verifica la validità di questa equazione. Calcola il valore del tempo caratteristico $\tau$ di equilibrazione termica. Non è richiesta la stima dell'errore.

**Topic:** [[Circuits]], [[Thermodynamics]]
**Metodi:** [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Graph Linearization (metodo)|Graph Linearization]], [[Error Propagation (metodo)|Error Propagation]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Graph Linearization (competenza)|Graph Linearization]], [[Measurement & Instrumentation (competenza)|Measurement & Instrumentation]]
