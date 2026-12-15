---
title: Spagna 2019
tipo: prova
tags:
  - kg/prova
  - anno/2019
  - paese/Spagna
  - comp/Spagna
  - cluster/Onde e Oscillazioni
description: 'Spagna 2019: 1 quesito. Argomenti principali: Circuits, Geometric Optics.'
---
<div class="atom-reader" data-prova="2019-prueba_experimental_2019"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="Spagna 2019 — Quesito 1" data-tags="kg/prova,paese/Spagna,comp/Spagna,cluster/Onde e Oscillazioni,object/battery,object/resistor,object/pipe-tube,topic/geometric-optics,topic/circuits"></span>

<div class="qlang-switch" data-default="es"></div>



**Prueba experimental: Absorción de luz por un filtro neutro**

**Objetivo**

En ocasiones interesa reducir la intensidad de un haz de luz, para lo que puede emplearse un filtro comercial de gelatina. Cuando un haz de luz de intensidad $I_0$ incide sobre una de las caras planas del filtro, parte de la luz se transmite y emerge por la otra cara con una intensidad inferior $I_1$.

La intensidad luminosa se ve reducida en un factor $T$, menor que la unidad, denominado **transmitancia** del filtro:

$$T = \frac{I_1}{I_0} \quad (1)$$

El objetivo de esta prueba experimental es determinar la transmitancia de un filtro neutro (con $T$ aproximadamente independiente de la longitud de onda en el visible) por dos procedimientos diferentes.

**Modelo teórico**

Teniendo en cuenta (1), cuando el haz de luz atraviesa un conjunto de $n$ filtros iguales, la intensidad transmitida final es:

$$I_n = T^n I_0 \quad (2)$$

Esta intensidad transmitida se mide con un fotodetector. Supondremos que la diferencia de potencial $V$ entre sus terminales de salida es directamente proporcional a dicha intensidad. En consecuencia, la expresión (2) se transforma en:

$$V_n = T^n V_0 \quad (3)$$

donde $V_n$ es la lectura del voltímetro cuando se interponen $n$ filtros.

**Procedimiento experimental**

El sistema consta de dos circuitos: el primero está formado por una pila, una resistencia y un led que actúa como emisor de luz, y el segundo lo constituye otro led, que actúa como fotodetector, conectado a un polímetro en función de voltímetro. Los dos circuitos se acoplan ópticamente mediante un tubo para mantener fija la distancia entre emisor y detector y apantallar la luz ambiente. El tubo tiene una ranura transversal en la que se colocan los filtros.

**Primer procedimiento para determinar $T$**

Sin ningún filtro en la ranura del tubo ($n = 0$) se anota el valor indicado por el voltímetro, $V_0$. Se coloca un filtro en la ranura ($n = 1$) y se toma la medida $V_1$, etc. hasta acumular ocho filtros. Los resultados son:

| $n$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| $V_n$ (mV) | 277 | 192 | 131 | 89 | 60 | 40 | 26 | 17 | 11 |

a) Transforma la expresión (3) para obtener una dependencia lineal entre una función de $V_n$ y $n$. (Ayuda: toma logaritmos en (3).)

b) Representa gráficamente en papel milimetrado los puntos correspondientes a esta dependencia lineal, con $n$ en abscisas.

c) Determina la pendiente $p$ de la recta que mejor se ajuste a esos puntos.

d) A partir del resultado anterior, deduce el valor de la transmitancia de un filtro, $T$.

e) Haz una estimación de la incertidumbre de $T$.

**Segundo procedimiento para determinar $T$**

La transmitancia de un filtro también puede determinarse a partir de dos medidas consecutivas con $n$ y $n+1$ filtros. Teniendo en cuenta (3), es evidente que:

$$T = \frac{V_{n+1}}{V_n} \quad (4)$$

f) Aplicando (4) a parejas consecutivas de las nueve medidas $V_0, V_1 \dots V_8$, calcula los ocho valores correspondientes de $T$.

g) Mediante un tratamiento estadístico, calcula el valor más fiable de la transmitancia $T$ de un filtro, y su margen de incertidumbre.

<!--fig:start-->
![[_attachments/2019 prueba_experimental_2019/2019 prueba_experimental_2019_p1_f1.png]]
*Light beam through gelatine filter: I0 to I1*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2019 prueba_experimental_2019/2019 prueba_experimental_2019_p1_f2.png]]
*Circuit: LED emitter, LED detector, voltmeter*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2019 prueba_experimental_2019/2019 prueba_experimental_2019_p2_f3.png]]
*Optical coupling tube with filter slot*
<!--fig:end-->

**Topic:** [[Geometric Optics]], [[Circuits]]
**Metodi:** [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Graph Linearization (metodo)|Graph Linearization]], [[Statistical Averaging (metodo)|Statistical Averaging]], [[Error Propagation (metodo)|Error Propagation]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Graph Linearization (competenza)|Graph Linearization]]
**Objects:** [[Battery (object)|Battery]], [[Resistor (object)|Resistor]], [[Pipe-Tube (object)|Pipe/Tube]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/19HeIsyvGYADA4dv3ehZ9-7UzOHwlpfsr/view)


<div class="qlang-split" data-lang="it"></div>

**Prova sperimentale: assorbimento della luce da parte di un filtro neutro**

**Obiettivo**

A volte è utile ridurre l'intensità di un fascio di luce; a tale scopo si può utilizzare un filtro in gelatina disponibile in commercio. Quando un fascio di luce di intensità $I_0$ incide su una delle facce piane del filtro, una parte della luce viene trasmessa ed esce dall'altra faccia con un'intensità inferiore, $I_1$.

L'intensità luminosa viene ridotta di un fattore $T$, minore di uno, denominato **trasmittanza** del filtro:

$$T = \frac{I_1}{I_0} \quad (1)$$

L'obiettivo di questa prova sperimentale è determinare la trasmittanza di un filtro neutro (con $T$ approssimativamente indipendente dalla lunghezza d'onda nel visibile) mediante due procedimenti diversi.

**Modello teorico**

Tenendo conto di (1), quando il fascio di luce attraversa un insieme di $n$ filtri identici, l'intensità trasmessa finale è:

$$I_n = T^n I_0 \quad (2)$$

Questa intensità trasmessa viene misurata con un fotodettore. Si supporrà che la differenza di potenziale $V$ tra i suoi terminali di uscita sia direttamente proporzionale a tale intensità. Di conseguenza, l'espressione (2) si trasforma in:

$$V_n = T^n V_0 \quad (3)$$

dove $V_n$ è la lettura del voltmetro quando vengono interposti $n$ filtri.

**Procedimento sperimentale**

Il sistema è costituito da due circuiti: il primo è formato da una pila, una resistenza e un LED che funge da emettitore di luce; il secondo è costituito da un altro LED, che funge da fotodetettore, collegato a un multimetro impiegato come voltmetro. I due circuiti sono accoppiati otticamente mediante un tubo, per mantenere fissa la distanza tra emettitore e rilevatore e per schermare la luce ambientale. Il tubo presenta una fenditura trasversale in cui vengono inseriti i filtri.

**Prima procedura per determinare $T$**

Senza alcun filtro nella fessura del tubo ($n = 0$), si registra il valore indicato dal voltmetro, $V_0$. Si colloca un filtro nella fessura ($n = 1$) e si effettua la misurazione $V_1$, ecc., fino ad accumulare otto filtri. I risultati sono:

| $n$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| $V_n$ (mV) | 277 | 192 | 131 | 89 | 60 | 40 | 26 | 17 | 11 |

a) Trasforma l'espressione (3) per ottenere una dipendenza lineare tra una funzione di $V_n$ e $n$. (Aiuto: prendi i logaritmi nell'espressione (3).)

b) Rappresenta graficamente su carta millimetrata i punti corrispondenti a questa dipendenza lineare, con $n$ in ascisse.

c) Determina la pendenza $p$ della retta che meglio si adatta a quei punti.

d) A partire dal risultato precedente, determina il valore della trasmittanza di un filtro, $T$.

e) Fai una stima dell'incertezza di $T$.

Seconda procedura per determinare $T$

La trasmittanza di un filtro può essere determinata anche a partire da due misurazioni consecutive con filtri $n$ e $n+1$. Tenendo conto di (3), è evidente che:

$$T = \frac{V_{n+1}}{V_n} \quad (4)$$

f) Applicando (4) a coppie consecutive delle nove misure $V_0, V_1 \dots V_8$, calcola i corrispondenti otto valori di $T$.

g) Mediante un trattamento statistico, calcola il valore più affidabile della trasmittanza $T$ di un filtro, e la sua fascia di incertezza.

<!--fig:start-->
![[_attachments/2019 prueba_experimental_2019/2019 prueba_experimental_2019_p1_f1.png]]
*Raggio di luce attraverso un filtro di gelatina: I0 a I1*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2019 prueba_experimental_2019/2019 prueba_experimental_2019_p1_f2.png]]
*Circuito: emettitore LED, rilevatore LED, voltmetro*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2019 prueba_experimental_2019/2019 prueba_experimental_2019_p2_f3.png]]
*Tubo di accoppiamento ottico con fessura per filtro*
<!--fig:end-->

**Topic:** [[Geometric Optics]], [[Circuits]]
**Metodi:** [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Graph Linearization (metodo)|Graph Linearization]], [[Statistical Averaging (metodo)|Statistical Averaging]], [[Error Propagation (metodo)|Error Propagation]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Graph Linearization (competenza)|Graph Linearization]]
**Objects:** [[Battery (object)|Battery]], [[Resistor (object)|Resistor]], [[Pipe-Tube (object)|Pipe/Tube]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/19HeIsyvGYADA4dv3ehZ9-7UzOHwlpfsr/view)

<div class="qlang-split" data-lang="en"></div>

**Experimental test: Light absorption by a neutral-density filter**

**Objective**

Sometimes it is desirable to reduce the intensity of a light beam, and a commercial gelatin filter can be used for this purpose. When a light beam of intensity $I_0$ strikes one of the flat faces of the filter, part of the light is transmitted and emerges from the other face with a lower intensity $I_1$.

The luminous intensity is reduced by a factor $T$, which is less than unity and is called the filter's **transmittance**:

$$T = \frac{I_1}{I_0} \quad (1)$$

The purpose of this experimental test is to determine the transmittance of a neutral filter (with $T$ approximately independent of wavelength in the visible range) by two different methods.

Theoretical Model

Taking (1) into account, when the light beam passes through a set of $n$ identical filters, the final transmitted intensity is:

$$I_n = T^n I_0 \quad (2)$$

This transmitted intensity is measured with a photodetector. We will assume that the potential difference $V$ between its output terminals is directly proportional to said intensity. Consequently, expression (2) becomes:

$$V_n = T^n V_0 \quad (3)$$

where $V_n$ is the voltmeter reading when $n$ filters are inserted.

**Experimental procedure**

The system consists of two circuits: the first comprises a battery, a resistor, and an LED that acts as a light emitter; the second consists of another LED, which acts as a photodetector, connected to a multimeter operating as a voltmeter. The two circuits are optically coupled by means of a tube to keep the distance between the emitter and the detector fixed and to shield out ambient light. The tube has a transverse slot in which the filters are placed.

First procedure for determining $T$

With no filter in the tube slot ($n = 0$), the value indicated by the voltmeter, $V_0$, is recorded. A filter is placed in the slot ($n = 1$), and the measurement $V_1$ is taken, and so on until eight filters have been accumulated. The results are:

| $n$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| $V_n$ (mV) | 277 | 192 | 131 | 89 | 60 | 40 | 26 | 17 | 11 |

a) Transform expression (3) to obtain a linear dependence between a function of $V_n$ and $n$. (Hint: take logarithms in (3).)

b) Graphically represent on graph paper the points corresponding to this linear relationship, with $n$ on the abscissas.

c) Determine the slope $p$ of the line that best fits those points.

d) Based on the previous result, deduce the value of the transmittance of a filter, $T$.

e) Estimate the uncertainty of $T$.

Second Procedure for Determining $T$

The transmittance of a filter can also be determined from two consecutive measurements with $n$ and $n+1$ filters. Taking (3) into account, it is evident that:

$$T = \frac{V_{n+1}}{V_n} \quad (4)$$

f) Applying (4) to consecutive pairs of the nine measurements $V_0, V_1 \dots V_8$, calculate the corresponding eight values of $T$.

g) Using statistical treatment, calculate the most reliable value of the transmittance $T$ of a filter, along with its uncertainty interval.

<!--fig:start-->
![[_attachments/2019 prueba_experimental_2019/2019 prueba_experimental_2019_p1_f1.png]]
*Light beam through gelatin filter: I0 to I1*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2019 prueba_experimental_2019/2019 prueba_experimental_2019_p1_f2.png]]
*Circuit: LED emitter, LED detector, voltmeter*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2019 prueba_experimental_2019/2019 prueba_experimental_2019_p2_f3.png]]
*Optical coupling tube with filter slot*
<!--fig:end-->

**Topic:** [[Geometric Optics]], [[Circuits]]
**Metodi:** [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Graph Linearization (metodo)|Graph Linearization]], [[Statistical Averaging (metodo)|Statistical Averaging]], [[Error Propagation (metodo)|Error Propagation]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Graph Linearization (competenza)|Graph Linearization]]
**Objects:** [[Battery (object)|Battery]], [[Resistor (object)|Resistor]], [[Pipe-Tube (object)|Pipe/Tube]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/19HeIsyvGYADA4dv3ehZ9-7UzOHwlpfsr/view)
