---
title: Spagna 2020
tipo: prova
tags:
  - kg/prova
  - anno/2020
  - paese/Spagna
  - comp/Spagna
  - cluster/Onde e Oscillazioni
description: 'Spagna 2020: 1 quesito. Argomenti principali: Oscillations & Waves.'
---
<div class="atom-reader" data-prova="2020-prueba_experimental_oaf_2020"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="Spagna 2020 — Quesito 1" data-tags="kg/prova,paese/Spagna,comp/Spagna,cluster/Onde e Oscillazioni,object/pipe-tube,object/piston,object/gas,topic/oscillations-e-waves"></span>

<div class="qlang-switch" data-default="es"></div>



**Problema experimental. Ondas estacionarias en un tubo**

**Modelo teórico.**

Una onda sonora en un medio gaseoso es una perturbación longitudinal de la presión local del medio, en este caso aire, que se transmite con una velocidad $v$, que depende, entre otras cosas, de la temperatura a la que se encuentra el aire. Si el gas está confinado en un tubo, cuando dicha perturbación llega a un extremo del tubo se origina en dicho extremo una onda reflejada que se propaga en dirección opuesta. El movimiento resultante de una capa delgada del gas está determinado por el principio de superposición, que establece que el desplazamiento real de la capa de gas en cualquier instante se obtiene sumando el desplazamiento que habría experimentado la capa si sólo hubiera estado presente la primera onda, y el desplazamiento debido únicamente a la segunda onda. En términos matemáticos, el principio de superposición establece que la función que describe la onda resultante se obtiene sumando las funciones correspondientes a dos ondas primitivas, dando lugar para determinadas frecuencias al fenómeno de las ondas estacionarias.

Si la onda sonora de frecuencia $f$ y longitud de onda $\lambda$ se transmite por un tubo que tiene un extremo cerrado (donde tomamos $x = 0$) y un extremo abierto (donde tomamos $x = L$), el desplazamiento de las capas de gas dentro del tubo, alrededor de su posición de equilibrio, vendrá descrito por la expresión

$$\Psi(x,t) = \Psi_o \sin\!\left(\frac{2\pi}{\lambda}x\right)\cos(2\pi f\, t) \quad (1)$$

En la expresión (1) puede observarse que en determinadas posiciones del tubo (denominadas **nodos**) el aire está en reposo, mientras que en otras posiciones (denominadas **vientres** o **antinodos**) el aire vibra con amplitud máxima.

En este caso, la condición para producir ondas estacionarias (ver Fig. 1) es que el extremo cerrado coincida con un nodo de vibración de la capa delgada de aire y el extremo abierto con un vientre de vibración, lo que se consigue cuando la distancia $L_n$ entre el extremo cerrado y el extremo abierto es un número impar de veces $\lambda/4$, esto es

$$L_n = (2n-1)\frac{\lambda}{4} \quad (2)$$

donde $n$ (denominado orden o modo de la onda) es un número entero cualquiera, $n = 1, 2, 3,\ldots$ y coincide con el número de nodos. Utilizando la relación $f\cdot\lambda = v$ podemos expresar la ecuación anterior en función de la frecuencia $f$ y la velocidad $v$ de la onda,

$$f_n = (2n-1)\frac{v}{4L_n} \quad (3)$$

Los objetivos de esta práctica son la determinación de la longitud de onda y de la velocidad de la onda sonora que se propaga por el interior del tubo.

---

**Montaje experimental.**

En el laboratorio puede reproducirse un sencillo sistema para producir ondas estacionarias en tubos con el montaje mostrado en la figura 2. Se toma un tubo de vidrio y se coloca en uno de sus extremos un altavoz conectado a un generador de señal sinusoidal. Para cerrar un extremo del tubo se utiliza un pistón que permite, introduciéndolo mediante una varilla sujeta al mismo, variar la posición del extremo cerrado. De este modo se pueden determinar, para una frecuencia fija, las diferentes longitudes $L_n$ del tubo para las que se produce onda estacionaria.

Para localizar los nodos y vientres de la onda estacionaria se introduce por el tubo mediante otra varilla un pequeño micrófono conectado a un osciloscopio. Para permitir el paso del micrófono el pistón dispone en su centro de un pequeño agujero.

Dado que el micrófono es un transductor de presión, lo que observamos en la pantalla del osciloscopio es la variación de presión en el tubo. En los lugares donde el aire está en reposo la variación de presión es máxima, mientras que donde vibra con amplitud máxima, la variación de presión es cero, por lo que se puede expresar la onda de presión como

$$P(x,t) = P_o \cos\!\left(\frac{2\pi}{\lambda}x\right)\cos(2\pi f\, t) \quad (4)$$

Esto hace que en los nodos de vibración se obtenga variación de presión máxima y en los vientres variación de presión nula.

Se aplica al altavoz un voltaje sinusoidal de frecuencia

$$f = 2800{,}0 \pm 0{,}5\,\text{Hz} \quad (5)$$

Vamos introduciendo lentamente el pistón con el micrófono enrasado con su superficie (Fig. 3) para obtener los diferentes modos, que se producen cuando la lectura del osciloscopio sea máxima, lo que corresponde a un nodo en la pared del pistón. Sin mover el pistón se recorre con el micrófono el tubo y se cuenta el número de nodos, que se corresponde con el orden $n$ (modo $n$) de la onda estacionaria.

---

**Preguntas.**

En la siguiente tabla se recogen los valores de longitud libre del tubo, $L_n$, medidos para una serie de modos correlativos, $n$:

| $n$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| $L_n$ (mm) | 31 | 91 | 157 | 218 | 271 | 341 | 411 | 468 | 526 | 579 |

**(a)** Representa gráficamente en el papel milimetrado los puntos $(x,y) = (2n-1,\, L_n)$.

**(b)** Determina la pendiente, $p$, de la recta que mejor se ajusta a estos puntos.

**(c)** A partir de la pendiente $p$ y de las expresiones (2) y (3) deduce el valor de la velocidad del sonido, $v$, y de la longitud de onda $\lambda$.

**(d)** Haz una estimación razonada de la incertidumbre $\Delta p$ de la pendiente obtenida en el apartado b).

**(e)** Teniendo en cuenta lo anterior y la incertidumbre de $f$, haz una estimación de la incertidumbre $\Delta v$ de la velocidad del sonido que has obtenido en c).

<!--fig:start-->
![[_attachments/2020 prueba_experimental_oaf_2020/2020 prueba_experimental_oaf_2020_p1_f1.png]]
*Standing wave modes in closed-open tube*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2020 prueba_experimental_oaf_2020/2020 prueba_experimental_oaf_2020_p2_f2.png]]
*Experimental setup: speaker, tube, piston, microphone*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2020 prueba_experimental_oaf_2020/2020 prueba_experimental_oaf_2020_p2_f3.png]]
*Piston with central hole for microphone*
<!--fig:end-->

**Topic:** [[Oscillations & Waves]]
**Metodi:** [[Wave Equation (metodo)|Wave Equation]], [[Graph Linearization (metodo)|Graph Linearization]], [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Error Propagation (metodo)|Error Propagation]]
**Competenze:** [[Graph Linearization (competenza)|Graph Linearization]], [[Experimental Data Analysis (competenza)|Experimental Data Analysis]]
**Objects:** [[Pipe-Tube (object)|Pipe/Tube]], [[Piston (object)|Piston]], [[Gas (object)|Gas]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/13-lINr5CTTpE3ykkP816hVvIeN4frUL3/view)


<div class="qlang-split" data-lang="it"></div>

**Problema sperimentale. Onde stazionarie in un tubo**

**Modello teorico.**

Un'onda sonora in un mezzo gassoso è una perturbazione longitudinale della pressione locale del mezzo, in questo caso l'aria, che si propaga con una velocità $v$, la quale dipende, tra le altre cose, dalla temperatura a cui si trova l'aria. Se il gas è confinato in un tubo, quando tale perturbazione raggiunge un'estremità del tubo, in quell'estremità si genera un'onda riflessa che si propaga in direzione opposta. Il moto risultante di uno strato sottile del gas è determinato dal principio di sovrapposizione, il quale stabilisce che lo spostamento reale dello strato di gas in qualsiasi istante si ottiene sommando lo spostamento che lo strato avrebbe subito se fosse stata presente solo la prima onda e lo spostamento dovuto esclusivamente alla seconda onda. In termini matematici, il principio di sovrapposizione stabilisce che la funzione che descrive l'onda risultante si ottiene sommando le funzioni corrispondenti a due onde primitive, dando luogo, per determinate frequenze, al fenomeno delle onde stazionarie.

Se l'onda sonora di frequenza $f$ e lunghezza d'onda $\lambda$ si propaga attraverso un tubo che ha un'estremità chiusa (dove prendiamo $x = 0$) e un'estremità aperta (dove prendiamo $x = L$), lo spostamento degli strati di gas all'interno del tubo, attorno alla loro posizione di equilibrio, sarà descritto dall'espressione

$$\Psi(x,t) = \Psi_o \sin\!\left(\frac{2\pi}{\lambda}x\right)\cos(2\pi f\, t) \quad (1)$$

Nell'espressione (1) si può osservare che, in determinate posizioni del tubo (denominate **nodi**), l'aria è in quiete, mentre in altre posizioni (denominate **ventri** o **antinodi**) l'aria vibra con ampiezza massima.

In questo caso, la condizione per produrre onde stazionarie (vedi Fig. 1) è che l'estremità chiusa coincida con un nodo di vibrazione dello strato sottile d'aria e l'estremità aperta con un ventre di vibrazione; ciò si ottiene quando la distanza $L_n$ tra l'estremità chiusa e l'estremità aperta è un numero dispari di volte $\lambda/4$, cioè

$$L_n = (2n-1)\frac{\lambda}{4} \quad (2)$$

dove $n$ (denominato ordine o modo dell'onda) è un numero intero qualsiasi, $n = 1, 2, 3,\ldots$ e coincide con il numero di nodi. Utilizzando la relazione $f\cdot\lambda = v$ possiamo esprimere l'equazione precedente in funzione della frequenza $f$ e della velocità $v$ dell'onda,

$$f_n = (2n-1)\frac{v}{4L_n} \quad (3)$$

Gli obiettivi di questa prova sono la determinazione della lunghezza d'onda e della velocità dell'onda sonora che si propaga all'interno del tubo.

---

**Montaggio sperimentale.**

In laboratorio si può riprodurre un semplice sistema per generare onde stazionarie nei tubi, con il montaggio mostrato nella figura 2. Si prende un tubo di vetro e all'una delle sue estremità si colloca un altoparlante collegato a un generatore di segnale sinusoidale. Per chiudere un'estremità del tubo si utilizza un pistone che, inserendolo mediante una asta fissata allo stesso, consente di variare la posizione dell'estremità chiusa. In questo modo si possono determinare, per una frequenza fissa, le diverse lunghezze $L_n$ del tubo per cui si produce l'onda stazionaria.

Per individuare i nodi e i ventri dell'onda stazionaria, si introduce nel tubo, mediante un altro'asta, un piccolo microfono collegato a un oscilloscopio. Per consentire il passaggio del microfono, il pistone presenta al centro un piccolo foro.

Poiché il microfono è un trasduttore di pressione, ciò che osserviamo sullo schermo dell'oscilloscopio è la variazione di pressione nel tubo. Nei punti in cui l'aria è in quiete, la variazione di pressione è massima, mentre nei punti in cui l'aria vibra con ampiezza massima, la variazione di pressione è nulla; pertanto, l'onda di pressione può essere espressa come

$$P(x,t) = P_o \cos\!\left(\frac{2\pi}{\lambda}x\right)\cos(2\pi f\, t) \quad (4)$$

Ciò fa sì che nei nodi di vibrazione si ottenga la variazione di pressione massima e nei ventri la variazione di pressione sia nulla.

Se al diffusore viene applicata una tensione sinusoidale di frequenza

$$f = 2800{,}0 \pm 0{,}5\,\text{Hz} \quad (5)$$

Introduciamo lentamente il pistone con il microfono a filo con la sua superficie (Fig. 3) per ottenere i diversi modi, che si manifestano quando la lettura sull'oscilloscopio è massima, il che corrisponde a un nodo sulla parete del pistone. Senza spostare il pistone, si percorre il tubo con il microfono e si conta il numero di nodi, che corrisponde all'ordine $n$ (modo $n$) dell'onda stazionaria.

---

**Domande.**

Nella tabella seguente sono riportati i valori della lunghezza libera del tubo, $L_n$, misurati per una serie di modi correlativi, $n$:

| $n$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| $L_n$ (mm) | 31 | 91 | 157 | 218 | 271 | 341 | 411 | 468 | 526 | 579 |

**(a)** Rappresenta graficamente sul foglio millimetrato i punti $(x,y) = (2n-1,\, L_n)$.

**(b)** Determina la pendenza, $p$, della retta che meglio si adatta a questi punti.

**(c)** A partire dalla pendenza $p$ e dalle espressioni (2) e (3), ricava il valore della velocità del suono, $v$, e della lunghezza d'onda $\lambda$.

**(d)** Fornisci una stima motivata dell'incertezza $\Delta p$ della pendenza ottenuta nella sezione b).

**(e)** Tenendo conto di quanto sopra e dell'incertezza di $f$, stima l'incertezza $\Delta v$ della velocità del suono che hai ottenuto in c).

<!--fig:start-->
![[_attachments/2020 prueba_experimental_oaf_2020/2020 prueba_experimental_oaf_2020_p1_f1.png]]
*Modi di onda stazionaria nel tubo chiuso-aperto*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2020 prueba_experimental_oaf_2020/2020 prueba_experimental_oaf_2020_p2_f2.png]]
*Configurazione sperimentale: altoparlante, tubo, pistone, microfono*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2020 prueba_experimental_oaf_2020/2020 prueba_experimental_oaf_2020_p2_f3.png]]
*Pistone con foro centrale per microfono*
<!--fig:end-->

**Topic:** [[Oscillations & Waves]]
**Metodi:** [[Wave Equation (metodo)|Wave Equation]], [[Graph Linearization (metodo)|Graph Linearization]], [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Error Propagation (metodo)|Error Propagation]]
**Competenze:** [[Graph Linearization (competenza)|Graph Linearization]], [[Experimental Data Analysis (competenza)|Experimental Data Analysis]]
**Objects:** [[Pipe-Tube (object)|Pipe/Tube]], [[Piston (object)|Piston]], [[Gas (object)|Gas]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/13-lINr5CTTpE3ykkP816hVvIeN4frUL3/view)

<div class="qlang-split" data-lang="en"></div>

**Experimental problem. Standing waves in a tube**

**Theoretical model.**

A sound wave in a gaseous medium is a longitudinal disturbance of the local pressure of the medium—in this case, air—which propagates at a speed of $v$; this speed depends, among other things, on the temperature at which the air is found. If the gas is confined within a tube, when this disturbance reaches an end of the tube, a reflected wave is generated at that end and propagates in the opposite direction. The resulting motion of a thin layer of the gas is determined by the principle of superposition, which states that the actual displacement of the gas layer at any instant is obtained by adding the displacement that the layer would have undergone if only the first wave had been present and the displacement due solely to the second wave. Mathematically, the principle of superposition states that the function describing the resulting wave is obtained by adding the functions corresponding to two primary waves, giving rise, for certain frequencies, to the phenomenon of standing waves.

If the sound wave with frequency $f$ and wavelength $\lambda$ is transmitted through a tube that has one closed end (where we take $x = 0$) and one open end (where we take $x = L$), the displacement of the gas layers inside the tube, about their equilibrium position, will be described by the expression

$$\Psi(x,t) = \Psi_o \sin\!\left(\frac{2\pi}{\lambda}x\right)\cos(2\pi f\, t) \quad (1)$$

In expression (1), it can be observed that at certain positions of the tube (called **nodes**), the air is at rest, whereas at other positions (called **antinodes** or **ventres**), the air vibrates with maximum amplitude.

In this case, the condition for producing standing waves (see Fig. 1) is that the closed end coincides with a vibration node of the thin air layer and the open end with a vibration antinode; this is achieved when the distance $L_n$ between the closed end and the open end is an odd number of times $\lambda/4$, that is

$$L_n = (2n-1)\frac{\lambda}{4} \quad (2)$$

where $n$ (called the order or mode of the wave) is any integer, $n = 1, 2, 3,\ldots$ and it coincides with the number of nodes. Using the relation $f\cdot\lambda = v$, we can express the above equation in terms of the frequency $f$ and the speed $v$ of the wave,

$$f_n = (2n-1)\frac{v}{4L_n} \quad (3)$$

The objectives of this experiment are to determine the wavelength and the speed of the sound wave propagating inside the tube.

---

**Experimental assembly.**

In the laboratory, a simple system for producing standing waves in tubes can be set up using the arrangement shown in Figure 2. A glass tube is taken, and at one of its ends a loudspeaker connected to a sinusoidal signal generator is placed. To close one end of the tube, a piston is used; by inserting the piston via a rod attached to it, the position of the closed end can be varied. In this way, for a fixed frequency, the different lengths $L_n$ of the tube at which standing waves are produced can be determined.

To locate the nodes and antinodes of the standing wave, a small microphone connected to an oscilloscope is inserted through the tube using another rod. To allow the microphone to pass through, the piston has a small hole in its center.

Since the microphone is a pressure transducer, what we observe on the oscilloscope screen is the pressure variation in the tube. At the locations where the air is at rest, the pressure variation is maximal, whereas where the air vibrates with maximum amplitude, the pressure variation is zero; therefore, the pressure wave can be expressed as

$$P(x,t) = P_o \cos\!\left(\frac{2\pi}{\lambda}x\right)\cos(2\pi f\, t) \quad (4)$$

This results in maximum pressure variation at the vibration nodes and zero pressure variation at the antinodes.

A sinusoidal voltage of frequency is applied to the speaker.

$$f = 2800{,}0 \pm 0{,}5\,\text{Hz} \quad (5)$$

Let us slowly introduce the piston with the microphone flush with its surface (Fig. 3) in order to obtain the different modes; these occur when the oscilloscope reading is at its maximum, which corresponds to a node on the piston wall. Without moving the piston, the microphone is moved along the tube, and the number of nodes is counted; this number corresponds to the order $n$ (mode $n$) of the standing wave.

---

Questions.

The following table lists the values of the tube's free length, $L_n$, measured for a series of correlative modes, $n$:

| $n$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| $L_n$ (mm) | 31 | 91 | 157 | 218 | 271 | 341 | 411 | 468 | 526 | 579 |

**(a)** Graphically represent the points $(x,y) = (2n-1,\, L_n)$ on the graph paper.

**(b)** Determine the slope, $p$, of the line that best fits these points.

**(c)** Using the slope $p$ and expressions (2) and (3), deduce the value of the speed of sound, $v$, and the wavelength, $\lambda$.

**(d)** Provide a reasoned estimate of the uncertainty $\Delta p$ of the slope obtained in part (b).

**(e)** Taking the above into account and considering the uncertainty of $f$, estimate the uncertainty $\Delta v$ of the speed of sound that you obtained in c).

<!--fig:start-->
![[_attachments/2020 prueba_experimental_oaf_2020/2020 prueba_experimental_oaf_2020_p1_f1.png]]
*Standing wave modes in a closed-open tube*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2020 prueba_experimental_oaf_2020/2020 prueba_experimental_oaf_2020_p2_f2.png]]
*Experimental setup: speaker, tube, piston, microphone*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2020 prueba_experimental_oaf_2020/2020 prueba_experimental_oaf_2020_p2_f3.png]]
*Piston with central hole for microphone*
<!--fig:end-->

**Topic:** [[Oscillations & Waves]]
**Metodi:** [[Wave Equation (metodo)|Wave Equation]], [[Graph Linearization (metodo)|Graph Linearization]], [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Error Propagation (metodo)|Error Propagation]]
**Competenze:** [[Graph Linearization (competenza)|Graph Linearization]], [[Experimental Data Analysis (competenza)|Experimental Data Analysis]]
**Objects:** [[Pipe-Tube (object)|Pipe/Tube]], [[Piston (object)|Piston]], [[Gas (object)|Gas]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/13-lINr5CTTpE3ykkP816hVvIeN4frUL3/view)
