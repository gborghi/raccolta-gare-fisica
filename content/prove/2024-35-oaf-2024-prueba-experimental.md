---
title: Spagna 2024
tipo: prova
tags:
  - kg/prova
  - anno/2024
  - paese/Spagna
  - comp/Spagna
  - cluster/Gravitazione e Astrofisica
description: >-
  Spagna 2024: 1 quesito. Argomenti principali: Elasticity & Materials,
  Newtonian Mechanics, Oscillations & Waves.
---
<div class="atom-reader" data-prova="2024-35-oaf-2024-prueba-experimental"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="Spagna 2024 — Quesito 1" data-tags="kg/prova,paese/Spagna,comp/Spagna,cluster/Gravitazione e Astrofisica,object/spring,topic/oscillations-e-waves,topic/newtonian-mechanics,topic/elasticity-e-materials"></span>

<div class="qlang-switch" data-default="es"></div>



**Problema experimental. Medir la masa de un astronauta**

En una nave que orbita alrededor de la Tierra no se puede usar una báscula para pesar a los astronautas, debido a que se experimenta una sensación de ingravidez. Por ello, la masa de los astronautas en la estación espacial ISS se mide con un aparato que se basa en el movimiento vibratorio armónico, denominado Body Mass Measurement Device. Cuando el astronauta se coloca en él, el aparato inicia un movimiento vibratorio y mide el periodo de oscilación, a partir del cual se determina la masa del astronauta.

**Modelo teórico.**

Si se coloca una masa $M$ sobre un resorte ideal (sin masa) de constante elástica $k$ y se le da un pequeño empujón vertical, $M$ oscila armónicamente con un periodo

$$T = 2\pi\sqrt{\frac{M}{k}}, \quad (1)$$

de donde se puede obtener el valor de $M$ en función de $T$,

$$M = \frac{k}{4\pi^2}T^2. \quad (2)$$

Por tanto, si se conoce $k$ y se mide $T$ con un cronómetro, es inmediato determinar $M$.

Los muelles reales tienen una masa $m$, no siempre despreciable frente a la masa $M$. Podría pensarse que, como la masa del resorte también oscila, el periodo de oscilación vendría dado por la misma expresión (1) sustituyendo $M$ por $M+m$. Pero esta idea no es correcta. Para comprenderlo, basta pensar que cada espira del resorte oscila con una amplitud diferente, desde la espira superior que lo hace con la misma amplitud que $M$, hasta la inferior que prácticamente no se mueve. Esto hace intuir una contribución parcial de $m$ a la masa efectiva oscilante, es decir que

$$T = 2\pi\sqrt{\frac{M + \alpha m}{k}}, \quad (3)$$

donde $\alpha$ es una constante menor que la unidad, en principio desconocida.

**Montaje experimental.**

En la figura 1 se muestra una fotografía del dispositivo de medida de la masa corporal del que va provisto la ISS, en el que se observa cómo debe sujetarse el astronauta debido a la ausencia de gravedad. Se muestra también un modelo simplificado del dispositivo: una plataforma de masa $M_p$ está sujeta a un muelle de masa $m$. A esta plataforma se sujeta la masa $M_a$ del astronauta, de modo que la masa suspendida será $M = M_p + M_a$.

Se separa la plataforma de la posición de equilibrio y se suelta, produciéndose la oscilación. Para calibrar el dispositivo es preciso determinar los valores de $k$ y $\alpha$, a partir de medidas de $T$ para diversos valores de $M_a$, mediante la relación que se obtiene de la ecuación (3),

$$M_a = \frac{k}{4\pi^2}T^2 - (M_p + \alpha m). \quad (4)$$

**Preguntas.**

En un experimento de calibración del Body Mass Measurement Device se miden los valores del periodo de oscilación $T$ cuando se colocan en el dispositivo cuerpos de masa $M_a$:

| $M_a$ (kg) | $T$ (s) |
|---|---|
| 0 | 0,71 |
| 20 | 1,58 |
| 40 | 2,03 |
| 60 | 2,38 |
| 80 | 2,80 |
| 100 | 3,04 |

a) Elabora una tabla de valores para los puntos $(x, y) = (T^2, M_a)$, y represéntalos gráficamente en el papel milimetrado.

b) Determina el valor de la pendiente $p$ de la recta que mejor se ajusta a estos puntos.

c) A partir de la pendiente $p$ y de la expresión (4) deduce el valor de la constante elástica del muelle, $k$.

d) Haz una estimación razonada de la incertidumbre $\Delta p$ de la pendiente obtenida en el apartado b).

e) Teniendo en cuenta lo anterior, haz una estimación de la incertidumbre $\Delta k$ en el valor de la constante elástica que has obtenido en c).

f) Determina el valor de la constante $\alpha$.

**Datos:** Masa del muelle, $m = 800$ g; masa de la plataforma, $M_p = 6{,}80$ kg.

<!--fig:start-->
![[_attachments/2024 35 OAF 2024 PRUEBA EXPERIMENTAL/2024 35 OAF 2024 PRUEBA EXPERIMENTAL_p2_f1.png]]
*ISS Body Mass Device and simplified spring-platform model*
<!--fig:end-->

**Topic:** [[Oscillations & Waves]], [[Newtonian Mechanics]], [[Elasticity & Materials]]
**Metodi:** [[Simple Harmonic Motion Analysis (metodo)|Simple Harmonic Motion Analysis]], [[Graph Linearization (metodo)|Graph Linearization]], [[Error Propagation (metodo)|Error Propagation]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Graph Linearization (competenza)|Graph Linearization]]
**Objects:** [[Spring (object)|Spring]]
**Fonte:** [Testo (PDF) — p.2](https://drive.google.com/file/d/1qOwyyGEgTcAdIOhLvWmFceEp9eNaC0oI/view)


<div class="qlang-split" data-lang="it"></div>

**Problema sperimentale. Misurare la massa di un astronauta**

Su una nave in orbita attorno alla Terra non si può usare una bilancia per pesare gli astronauti, poiché si prova una sensazione di assenza di gravità. Per questo motivo, la massa degli astronauti sulla stazione spaziale ISS viene misurata con un apparecchio basato sul moto vibratorio armonico, denominato Body Mass Measurement Device. Quando l'astronauta vi si posiziona, l'apparecchio inizia un moto vibratorio e misura il periodo di oscillazione, a partire dal quale si determina la massa dell'astronauta.

**Modello teorico.**

Se si colloca una massa $M$ su una molla ideale (senza massa) di costante elastica $k$ e le si dà una piccola spinta verticale, $M$ oscilla armonicamente con un periodo

$$T = 2\pi\sqrt{\frac{M}{k}}, \quad (1)$$

da cui si può ottenere il valore di $M$ in funzione di $T$,

$$M = \frac{k}{4\pi^2}T^2. \quad (2)$$

Pertanto, se si conosce $k$ e si misura $T$ con un cronometro, è immediato determinare $M$.

Le molle reali hanno una massa $m$, non sempre trascurabile rispetto alla massa $M$. Si potrebbe pensare che, poiché anche la massa della molla oscilla, il periodo di oscillazione sarebbe dato dalla stessa espressione (1) sostituendo $M$ con $M+m$. Ma questa idea non è corretta. Per capirlo, basta pensare che ogni spira della molla oscilla con un'ampiezza diversa, dalla spira superiore, che oscilla con la stessa ampiezza di $M$, fino a quella inferiore, che praticamente non si muove. Ciò fa intuire un contributo parziale di $m$ alla massa oscillante effettiva, cioè che

$$T = 2\pi\sqrt{\frac{M + \alpha m}{k}}, \quad (3)$$

dove $\alpha$ è una costante minore di uno, in linea di principio sconosciuta.

**Montaggio sperimentale.**

Nella figura 1 è mostrata una fotografia del dispositivo di misurazione della massa corporea di cui è dotata l'ISS; nella fotografia si osserva come l'astronauta debba essere assicurato a causa dell'assenza di gravità. È mostrato anche un modello semplificato del dispositivo: una piattaforma di massa $M_p$ è collegata a una molla di massa $m$. A questa piattaforma viene fissata la massa $M_a$ dell'astronauta, cosicché la massa sospesa sarà $M = M_p + M_a$.

Se si allontana la piattaforma dalla posizione di equilibrio e la si lascia andare, si genera l'oscillazione. Per calibrare il dispositivo è necessario determinare i valori di $k$ e $\alpha$, a partire da misure di $T$ per diversi valori di $M_a$, mediante la relazione che si ottiene dall'equazione (3),

$$M_a = \frac{k}{4\pi^2}T^2 - (M_p + \alpha m). \quad (4)$$

**Domande.**

In un esperimento di calibrazione del Body Mass Measurement Device si misurano i valori del periodo di oscillazione $T$ quando sul dispositivo vengono collocati corpi di massa $M_a$:

| $M_a$ (kg) | $T$ (s) |
|---|---|
| 0 | 0,71 |
| 20 | 1,58 |
| 40 | 2,03 |
| 60 | 2,38 |
| 80 | 2,80 |
| 100 | 3,04 |

a) Elabora una tabella di valori per i punti $(x, y) = (T^2, M_a)$ e rappresentali graficamente sul foglio millimetrato.

b) Determina il valore della pendenza $p$ della retta che meglio si adatta a questi punti.

c) A partire dalla pendenza $p$ e dall'espressione (4), ricava il valore della costante elastica della molla, $k$.

d) Effettua una stima motivata dell'incertezza $\Delta p$ della pendenza ottenuta nella sezione b).

e) Tenendo conto di quanto sopra, stima l'incertezza $\Delta k$ sul valore della costante elastica che hai ottenuto in c).

f) Determina il valore della costante $\alpha$.

**Dati:** massa della molla, $m = 800$ g; massa della piattaforma, $M_p = 6{,}80$ kg.

<!--fig:start-->
![[_attachments/2024 35 OAF 2024 PRUEBA EXPERIMENTAL/2024 35 OAF 2024 PRUEBA EXPERIMENTAL_p2_f1.png]]
*Dispositivo per la massa corporea ISS e modello semplificato di piattaforma a molla*
<!--fig:end-->

**Topic:** [[Oscillations & Waves]], [[Newtonian Mechanics]], [[Elasticity & Materials]]
**Metodi:** [[Simple Harmonic Motion Analysis (metodo)|Simple Harmonic Motion Analysis]], [[Graph Linearization (metodo)|Graph Linearization]], [[Error Propagation (metodo)|Error Propagation]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Graph Linearization (competenza)|Graph Linearization]]
**Objects:** [[Spring (object)|Spring]]
**Fonte:** [Testo (PDF) — p.2](https://drive.google.com/file/d/1qOwyyGEgTcAdIOhLvWmFceEp9eNaC0oI/view)

<div class="qlang-split" data-lang="en"></div>

Experimental problem: Measuring an astronaut's mass

On a spacecraft orbiting the Earth, a scale cannot be used to weigh astronauts because they experience a sensation of weightlessness. Therefore, the mass of astronauts on the ISS is measured using a device based on simple harmonic motion, called the Body Mass Measurement Device. When an astronaut gets onto it, the device begins to vibrate and measures the oscillation period, from which the astronaut's mass is determined.

**Theoretical model.**

If a mass $M$ is placed on an ideal (massless) spring with spring constant $k$ and given a small vertical push, $M$ oscillates harmonically with a period

$$T = 2\pi\sqrt{\frac{M}{k}}, \quad (1)$$

from which the value of $M$ can be obtained as a function of $T$,

$$M = \frac{k}{4\pi^2}T^2. \quad (2)$$

Therefore, if $k$ is known and $T$ is measured with a stopwatch, it is immediate to determine $M$.

Real springs have a mass $m$, which is not always negligible compared with the mass $M$. One might think that, since the mass of the spring also oscillates, the oscillation period would be given by the same expression (1) with $M$ replaced by $M+m$. But this idea is not correct. To understand this, it is enough to consider that each coil of the spring oscillates with a different amplitude, from the top coil, which oscillates with the same amplitude as $M$, to the bottom coil, which hardly moves at all. This suggests a partial contribution from $m$ to the effective oscillating mass, that is, that

$$T = 2\pi\sqrt{\frac{M + \alpha m}{k}}, \quad (3)$$

where $\alpha$ is a constant less than one, in principle unknown.

**Experimental assembly.**

Figure 1 shows a photograph of the body mass measurement device provided on the ISS, in which it can be seen how the astronaut must be secured in the absence of gravity. A simplified model of the device is also shown: a platform of mass $M_p$ is attached to a spring of mass $m$. The astronaut's mass $M_a$ is attached to this platform, so the suspended mass will be $M = M_p + M_a$.

The platform is displaced from the equilibrium position and released, resulting in oscillation. To calibrate the device, it is necessary to determine the values of $k$ and $\alpha$ from measurements of $T$ for various values of $M_a$, using the relationship derived from equation (3),

$$M_a = \frac{k}{4\pi^2}T^2 - (M_p + \alpha m). \quad (4)$$

Questions.

In a calibration experiment for the Body Mass Measurement Device, the values of the oscillation period $T$ are measured when bodies of mass $M_a$ are placed on the device:

| $M_a$ (kg) | $T$ (s) |
|---|---|
| 0 | 0.71 |
| 20 | 1.58 |
| 40 | 2.03 |
| 60 | 2.38 |
| 80 | 2.80 |
| 100 | 3.04 |

a) Prepare a table of values for the points $(x, y) = (T^2, M_a)$, and plot them graphically on the graph paper.

b) Determine the value of the slope $p$ of the line that best fits these points.

c) Using the slope $p$ and expression (4), deduce the value of the spring's elastic constant, $k$.

d) Provide a reasoned estimate of the uncertainty $\Delta p$ of the slope obtained in section b).

e) Taking the above into account, estimate the uncertainty $\Delta k$ in the value of the elastic constant you obtained in c).

f) Determine the value of the constant $\alpha$.

**Data:** Spring mass, $m = 800$ g; platform mass, $M_p = 6{,}80$ kg.

<!--fig:start-->
![[_attachments/2024 35 OAF 2024 PRUEBA EXPERIMENTAL/2024 35 OAF 2024 PRUEBA EXPERIMENTAL_p2_f1.png]]
*ISS Body Mass Device and simplified spring-platform model*
<!--fig:end-->

**Topic:** [[Oscillations & Waves]], [[Newtonian Mechanics]], [[Elasticity & Materials]]
**Metodi:** [[Simple Harmonic Motion Analysis (metodo)|Simple Harmonic Motion Analysis]], [[Graph Linearization (metodo)|Graph Linearization]], [[Error Propagation (metodo)|Error Propagation]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Graph Linearization (competenza)|Graph Linearization]]
**Objects:** [[Spring (object)|Spring]]
**Fonte:** [Testo (PDF) — p.2](https://drive.google.com/file/d/1qOwyyGEgTcAdIOhLvWmFceEp9eNaC0oI/view)
