---
title: Argentina 2009
tipo: prova
tags:
  - kg/prova
  - anno/2009
  - paese/Argentina
  - comp/Argent
  - cluster/Termodinamica
description: >-
  Argentina 2009: 3 quesiti. Argomenti principali: Circuits, Electromagnetism,
  Geometric Optics.
---
<div class="atom-reader" data-prova="prueba_2009"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="Argentina 2009 — Quesito 1" data-tags="kg/prova,paese/Argentina,comp/Argent,cluster/Termodinamica,object/battery,topic/circuits,topic/order-of-magnitude-estimation"></span>

<div class="qlang-switch" data-default="es"></div>



Problema 1: Señal luminosa en isla desierta.

Usted se encuentra en una isla desierta y luego de recorrerla encuentra una
lámpara, cuatro cajas conteniendo cada una 12 pilas y algunos cables. La lámpara es de
100 W con resistencia de 9 $\Omega$ y las pilas son de 6 V con resistencia interna de 3 $\Omega$.

 Con estos elementos decide armar un circuito para enviar señales luminosas
cuando pase un avión o un barco cerca de la isla. Con el objeto de ser observado desde
lo más lejos posible se debe lograr la mayor iluminación de la lámpara y para esto es
necesario hacer circular la máxima corriente a través de la misma.

Con este objetivo Ud. arma un circuito de manera de tener M ramas en paralelo y
en cada una de ellas N pilas en serie, de manera tal de utilizar todas las pilas
encontradas ($M \cdot N = 48$).

a) Encuentre una expresión para la corriente que circula a través de la lámpara en
términos de N y M

b) Encuentre los valores de M y N correspondientes al circuito con el cuál se logra hacer
circular la máxima corriente a través de la lámpara.

c) Encuentre los valores de M y N con los cuales se logra la mayor iluminación sin
quemar la lámpara

d) Sabiendo que la eficiencia lumínica de la lámpara es de 6 lum/W, y que la
sensibilidad de los bastones del ojo humano es de $10^{-6}\ \text{lum/m}^2$ calcule la máxima
distancia a la cual podrán ser observadas las señales.

Nota: Para los puntos a, b y c considere que la resistencia no cambia con la
temperatura.

Ayuda: La expresión $(ax + b/x)$, con $x > 0$, toma un valor mínimo para $x^2 = b/a$

Solución

a) Total = 4 puntos.

Un esquema del circuito se muestra en la figura de abajo

Si denominamos $i_r$ a la corriente que pasa por cada una de las ramas tenemos que la
diferencia de potencial entre los bornes de una pila es

$$\Delta V_P = V_P - i_r \cdot R_P$$

y como en una rama tenemos N pilas la diferencia de potencial en los extremos de cada
rama será:

$$\Delta V_r = N \cdot \Delta V_P = N \cdot (V_P - i_r \cdot R_P)$$
(1 punto)

Por la lámpara pasará una corriente igual a la suma de la corriente que pasa por todas las
ramas que contienen pilas entonces $I = M \cdot i_r$ entonces la diferencia de potencial en la
rama que contiene la lámpara será:

$$\Delta V = I \cdot R_L = M \cdot i_r \cdot R_L$$
(1 punto)

Cómo la diferencia de potencial en todas las ramas debe ser la misma tenemos que:

$$N \cdot (V_P - i_r \cdot R_P) = M \cdot i_r \cdot R_L$$

Despejando se obtiene

$$i_r = \frac{N \cdot V_P}{M \cdot R_L + N \cdot R_P}$$

(1 punto)

Por lo tanto la corriente que circula por la lámpara es

$$I = M \cdot i_r = \frac{M \cdot N \cdot V_P}{M \cdot R_L + N \cdot R_P}$$

(1 punto)

Como en nuestro caso $M \cdot N = 48$ podemos reescribir esta ecuación en término sólo de la
cantidad de pilas que hay en una rama

$$I = \frac{48 \cdot V_P}{\dfrac{48}{N} \cdot R_L + N \cdot R_P}$$

b) Total = 2 puntos.

La máxima corriente que circulará por la lámpara corresponderá a aquella para la cual el
denominador en la expresión anterior toma su mínimo valor. Haciendo uso de la ayuda
podemos identificar $a = R_P$ y $b = 48\,R_L$ ($R_P = 3\ \Omega$ y $R_L = 9\ \Omega$) podemos determinar

$$N^2 = \frac{48 \cdot R_L}{R_P} = 144$$
$$N = 12$$

Es decir que pasará la máxima corriente por la lámpara cuando armemos un circuito con
4 ramas con 12 pilas en cada una de ellas.

Otra posibilidad es evaluar la expresión de la corriente total para todas las
combinaciones posibles de M y N.

| N | M | I [A] |
|---|---|---|
| 1 | 48 | 0.662 |
| 2 | 24 | 1.297 |
| 3 | 16 | 1.882 |
| 4 | 12 | 2.400 |
| 6 | 8 | 3.200 |
| 8 | 6 | 3.692 |
| 12 | 4 | 4.000 |
| 16 | 3 | 3.840 |
| 24 | 2 | 3.200 |
| 48 | 1 | 1.882 |

De donde resulta evidente que la máxima corriente se logra con un circuito que contiene
4 ramas con 12 pilas en cada una de ellas.

c) Total = 2 puntos.

Cómo la lámpara es de 100 W con una resistencia interna de 9 $\Omega$ la máxima corriente
que puede pasar por ella es:

$$P = i_\text{max}^2 \cdot R$$
$$i_\text{max} = \sqrt{\frac{P}{R}} = \sqrt{11.1}\ \text{A} = 3.3\ \text{A}$$

(1 punto)

Por lo tanto, analizando la tabla anterior, la máxima corriente que se puede hacer pasar
por la lámpara sin quemarla es 3.2 A.

Existen dos circuitos posibles para lograr esta corriente, uno de 8 ramas con 6 pilas en
cada una de ellas (N = 6 y M = 8) ó uno de 2 ramas con 24 pilas en cada una de ellas
(N = 24 y M = 2).

Si dan 1 solo circuito 0.5 puntos
Si da los dos circuitos posibles 1 punto

d) Total = 2 puntos.

Con esta corriente máxima de 3.2 A la potencia disipada por la lámpara es

$$P = i_\text{max}^2 \cdot R = (3.2\ \text{A})^2 \cdot 9\ \Omega = 92.16\ \text{W}$$

(0.5 puntos)

la potencia lumínica de la lámpara será

$$P_L = 92.16\ \text{W} \cdot 6\ \frac{\text{lum}}{\text{W}} = 552.96\ \text{lum}$$

(0.5 puntos)

Cómo esa potencia lumínica se distribuye en todas las direcciones en una semiesfera
tenemos que a una distancia L la densidad de potencia lumínica será

$$\delta_{PL} = \frac{P_L}{2\pi L^2}$$

y la luz de la lámpara podrá ser observada en todo lugar en el cual esta densidad de
potencia lumínica sea superior a la sensibilidad del ojo ($10^{-6}\ \text{lum/m}^2$), entonces

$$\delta_{PL} = \frac{P_L}{2\pi L^2} \geq 10^{-6}\ \frac{\text{lum}}{\text{m}^2}$$

(0.75 puntos)

$$L \leq \sqrt{\frac{P_L}{2 \cdot 10^{-6}\ \text{lum/m}^2}} = 9381.2\ \text{m}$$

(0.25 puntos)

También puede considerarse bien si el alumno toma la potencia lumínica dispersada en
la esfera total ($S = 4\pi L^2$), entonces la distancia será $L \leq 6633.5$ m.

**Topic:** [[Circuits]], [[Order-of-Magnitude Estimation]]
**Metodi:** [[Kirchhoff's Laws (metodo)|Kirchhoff's Laws]], [[Equivalent Circuit Reduction (metodo)|Equivalent Circuit Reduction]], [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Battery (object)|Battery]]
**Fonte:** [Testo (PDF) — p.13](https://drive.google.com/file/d/126QgIjCAz2XtSpFUOgsPOUksVygs0W3r/view)


<div class="qlang-split" data-lang="it"></div>

Problema 1: Segnale luminoso su un'isola deserta.

Ti trovi su un'isola deserta e, dopo averla percorsa, trovi una lampada, quattro scatole ciascuna contenente 12 pile e alcuni cavi. La lampada è da 100 W con resistenza di 9 $\Omega$, e le pile sono da 6 V con resistenza interna di 3 $\Omega$.

Con questi elementi, decide di montare un circuito per inviare segnali luminosi quando un aereo o una nave passa vicino all'isola. Al fine di essere osservato dal punto più lontano possibile, bisogna ottenere la massima illuminazione della lampada e, a tal fine, è necessario far circolare attraverso di essa la corrente massima.

A tale scopo, Lei costruisce un circuito in modo da avere M rami in parallelo e, in ciascuno di essi, N pile in serie, in modo da utilizzare tutte le pile trovate ($M \cdot N = 48$).

a) Trovi un'espressione per la corrente che scorre attraverso la lampada in
in termini di N e M

b) Trovi i valori di M e N corrispondenti al circuito con cui si riesce a fare
circolare la corrente massima attraverso la lampada.

c) Determini i valori di M e N con cui si ottiene la massima illuminazione senza
bruciare la lampada

d) Sapendo che l'efficienza luminosa della lampada è di 6 lumen/watt, e che la
La sensibilità dei bastoncelli dell'occhio umano è di $10^{-6}\ \text{lum/m}^2$; calcoli la distanza massima alla quale i segnali potranno essere osservati.

Nota: per i punti a, b e c, si consideri che la resistenza non varia con la temperatura.

Aiuto: l'espressione $(ax + b/x)$, con $x > 0$, assume un valore minimo per $x^2 = b/a$

Soluzione

a) Totale = 4 punti.

Uno schema del circuito è mostrato nella figura sottostante.

Se chiamiamo $i_r$ la corrente che passa per ciascuna delle diramazioni, dobbiamo concludere che la differenza di potenziale tra i morsetti di una pila è

$$\Delta V_P = V_P - i_r \cdot R_P$$

E poiché in un ramo abbiamo N pile, la differenza di potenziale agli estremi di ciascun ramo sarà:

$$\Delta V_r = N \cdot \Delta V_P = N \cdot (V_P - i_r \cdot R_P)$$ (1 punto)

Attraverso la lampada passerà una corrente pari alla somma della corrente che passa attraverso tutti i rami che contengono pile, quindi $I = M \cdot i_r$, quindi la differenza di potenziale nel ramo che contiene la lampada sarà:

$$\Delta V = I \cdot R_L = M \cdot i_r \cdot R_L$$ (1 punto)

Poiché la differenza di potenziale in tutti i rami deve essere la stessa, dobbiamo avere:

$$N \cdot (V_P - i_r \cdot R_P) = M \cdot i_r \cdot R_L$$

Sgranchendo si ottiene

$$i_r = \frac{N \cdot V_P}{M \cdot R_L + N \cdot R_P}$$

(1 punto)

Pertanto, la corrente che circola attraverso la lampada è

$$I = M \cdot i_r = \frac{M \cdot N \cdot V_P}{M \cdot R_L + N \cdot R_P}$$

(1 punto)

Come nel nostro caso $M \cdot N = 48$, possiamo riscrivere questa equazione in termini della sola quantità di pile presenti in un ramo

$$I = \frac{48 \cdot V_P}{\dfrac{48}{N} \cdot R_L + N \cdot R_P}$$

b) Totale = 2 punti.

La corrente massima che circolerà attraverso la lampada corrisponderà a quella per cui il denominatore nell'espressione precedente assume il suo valore minimo. Avvalendoci dell'aiuto, possiamo identificare $a = R_P$ e $b = 48\,R_L$ ($R_P = 3\ \Omega$ e $R_L = 9\ \Omega$); possiamo determinare

$$N^2 = \frac{48 \cdot R_L}{R_P} = 144$$ $$N = 12$$

Cioè, la corrente massima passerà attraverso la lampada quando costruiremo un circuito con 4 rami, ciascuno dei quali conterrà 12 pile.

Un'altra possibilità è valutare l'espressione della corrente totale per tutte le combinazioni possibili di M e N.

| N | M | I [A] |
|---|---|---|
| 1 | 48 | 0.662 |
| 2 | 24 | 1.297 |
| 3 | 16 | 1.882 |
| 4 | 12 | 2.400 |
| 6 | 8 | 3.200 |
| 8 | 6 | 3.692 |
| 12 | 4 | 4.000 |
| 16 | 3 | 3.840 |
| 24 | 2 | 3.200 |
| 48 | 1 | 1.882 |

Da ciò risulta evidente che la corrente massima si ottiene con un circuito che contiene 4 rami, ciascuno dei quali ha 12 pile.

c) Totale = 2 punti.

Poiché la lampada è da 100 W con una resistenza interna di 9 $\Omega$, la corrente massima che può passarvi è:

$$P = i_\text{max}^2 \cdot R$$ $$i_\text{max} = \sqrt{\frac{P}{R}} = \sqrt{11.1}\ \text{A} = 3.3\ \text{A}$$

(1 punto)

Pertanto, analizzando la tabella precedente, la corrente massima che si può far passare attraverso la lampada senza bruciarla è 3,2 A.

Esistono due configurazioni possibili per ottenere questa corrente: una con 8 rami, ciascuno dei quali contiene 6 pile (N = 6 e M = 8), oppure una con 2 rami, ciascuno dei quali contiene 24 pile (N = 24 e M = 2).

Se viene fornito un solo circuito: 0,5 punti. Se vengono forniti entrambi i circuiti possibili: 1 punto.

d) Totale = 2 punti.

Con questa corrente massima di 3,2 A, la potenza dissipata dalla lampada è

$$P = i_\text{max}^2 \cdot R = (3.2\ \text{A})^2 \cdot 9\ \Omega = 92.16\ \text{W}$$

(0,5 punti)

La potenza luminosa della lampada sarà

$$P_L = 92.16\ \text{W} \cdot 6\ \frac{\text{lum}}{\text{W}} = 552.96\ \text{lum}$$

(0,5 punti)

Poiché tale potenza luminosa si distribuisce in tutte le direzioni all'interno di una semisfera, a una distanza L la densità di potenza luminosa sarà

$$\delta_{PL} = \frac{P_L}{2\pi L^2}$$

E la luce della lampada potrà essere osservata in ogni luogo in cui questa densità di potenza luminosa sia superiore alla sensibilità dell'occhio ($10^{-6}\ \text{lum/m}^2$), allora

$$\delta_{PL} = \frac{P_L}{2\pi L^2} \geq 10^{-6}\ \frac{\text{lum}}{\text{m}^2}$$

(0,75 punti)

$$L \leq \sqrt{\frac{P_L}{2 \cdot 10^{-6}\ \text{lum/m}^2}} = 9381.2\ \text{m}$$

(0,25 punti)

Si può considerare valido anche il caso in cui l'allievo prenda la potenza luminosa dispersa nella sfera totale ($S = 4\pi L^2$); allora la distanza sarà di $L \leq 6633.5$ m.

**Topic:** [[Circuits]], [[Order-of-Magnitude Estimation]]
**Metodi:** [[Kirchhoff's Laws (metodo)|Kirchhoff's Laws]], [[Equivalent Circuit Reduction (metodo)|Equivalent Circuit Reduction]], [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Battery (object)|Battery]]
**Fonte:** [Testo (PDF) — p.13](https://drive.google.com/file/d/126QgIjCAz2XtSpFUOgsPOUksVygs0W3r/view)

<div class="qlang-split" data-lang="en"></div>

Problem 1: Light signal on a deserted island.

You are on a deserted island, and after exploring it, you find a lamp, four boxes each containing 12 batteries, and some cables. The lamp is 100 W with a resistance of 9 $\Omega$, and the batteries are 6 V with an internal resistance of 3 $\Omega$.

With these components, they decide to assemble a circuit to send light signals when an airplane or a ship passes near the island. In order to be observed from as far away as possible, the lamp must be made to emit as much light as possible, and for this it is necessary to pass the maximum current through it.

For this purpose, you assemble a circuit so as to have M parallel branches, with N cells in series in each branch, in such a way as to use all the cells found ($M \cdot N = 48$).

a) Find an expression for the current flowing through the lamp in
in terms of N and M

b) Find the values of M and N corresponding to the circuit with which it is possible to achieve making
Circular: the maximum current through the lamp.

c) Find the values of M and N for which the greatest illumination is achieved without
burn the lamp

d) Knowing that the luminous efficacy of the lamp is 6 lm/W, and that the
The sensitivity of the rod cells in the human eye is $10^{-6}\ \text{lum/m}^2$; calculate the maximum distance at which the signals can be observed.

Note: For points a, b, and c, assume that the resistance does not change with temperature.

Help: The expression $(ax + b/x)$, with $x > 0$, attains a minimum value for $x^2 = b/a$

Solution

a) Total = 4 points.

A diagram of the circuit is shown in the figure below.

If we denote $i_r$ as the current flowing through each branch, then the potential difference between the terminals of a cell is

$$\Delta V_P = V_P - i_r \cdot R_P$$

And since in one branch we have N cells, the potential difference across the ends of each branch will be:

$$\Delta V_r = N \cdot \Delta V_P = N \cdot (V_P - i_r \cdot R_P)$$ (1 point)

A current equal to the sum of the current flowing through all branches containing batteries will pass through the lamp; then $I = M \cdot i_r$; then the potential difference across the branch containing the lamp will be:

$$\Delta V = I \cdot R_L = M \cdot i_r \cdot R_L$$ (1 point)

Since the potential difference in all branches must be the same, we must have:

$$N \cdot (V_P - i_r \cdot R_P) = M \cdot i_r \cdot R_L$$

Clearing gives

$$i_r = \frac{N \cdot V_P}{M \cdot R_L + N \cdot R_P}$$

(1 point)

Therefore, the current flowing through the lamp is

$$I = M \cdot i_r = \frac{M \cdot N \cdot V_P}{M \cdot R_L + N \cdot R_P}$$

(1 point)

As in our case $M \cdot N = 48$, we can rewrite this equation in terms of only the number of cells in one branch.

$$I = \frac{48 \cdot V_P}{\dfrac{48}{N} \cdot R_L + N \cdot R_P}$$

b) Total = 2 points.

The maximum current that will flow through the lamp will correspond to the current for which the denominator in the preceding expression takes its minimum value. Using the help, we can identify $a = R_P$ and $b = 48\,R_L$ ($R_P = 3\ \Omega$ and $R_L = 9\ \Omega$); we can determine

$$N^2 = \frac{48 \cdot R_L}{R_P} = 144$$ $$N = 12$$

That is to say, the maximum current will flow through the lamp when we set up a circuit with 4 branches, each containing 12 batteries.

Another possibility is to evaluate the expression for the total current for all possible combinations of M and N.

| N | M | I [A] |
|---|---|---|
| 1 | 48 | 0.662 |
| 2 | 24 | 1.297 |
| 3 | 16 | 1.882 |
| 4 | 12 | 2.400 |
| 6 | 8 | 3.200 |
| 8 | 6 | 3.692 |
| 12 | 4 | 4.000 |
| 16 | 3 | 3.840 |
| 24 | 2 | 3.200 |
| 48 | 1 | 1.882 |

From this it is evident that the maximum current is achieved with a circuit containing 4 branches, each with 12 cells.

c) Total = 2 points.

Since the lamp is 100 W with an internal resistance of 9 $\Omega$, the maximum current that can flow through it is:

$$P = i_\text{max}^2 \cdot R$$ $$i_\text{max} = \sqrt{\frac{P}{R}} = \sqrt{11.1}\ \text{A} = 3.3\ \text{A}$$

(1 point)

Therefore, by analyzing the table above, the maximum current that can be passed through the lamp without burning it out is 3.2 A.

There are two possible circuits for achieving this current: one with 8 branches, each containing 6 cells (N = 6 and M = 8), or one with 2 branches, each containing 24 cells (N = 24 and M = 2).

If only 1 circuit is provided, 0.5 points. If both possible circuits are provided, 1 point.

d) Total = 2 points.

With this maximum current of 3.2 A, the power dissipated by the lamp is

$$P = i_\text{max}^2 \cdot R = (3.2\ \text{A})^2 \cdot 9\ \Omega = 92.16\ \text{W}$$

(0.5 points)

The luminous power of the lamp will be

$$P_L = 92.16\ \text{W} \cdot 6\ \frac{\text{lum}}{\text{W}} = 552.96\ \text{lum}$$

(0.5 points)

Since that luminous power is distributed in all directions over a hemisphere, at a distance L the luminous power density will be

$$\delta_{PL} = \frac{P_L}{2\pi L^2}$$

And the light from the lamp can be observed in any place where this luminous power density is greater than the sensitivity of the eye ($10^{-6}\ \text{lum/m}^2$); then

$$\delta_{PL} = \frac{P_L}{2\pi L^2} \geq 10^{-6}\ \frac{\text{lum}}{\text{m}^2}$$

(0.75 points)

$$L \leq \sqrt{\frac{P_L}{2 \cdot 10^{-6}\ \text{lum/m}^2}} = 9381.2\ \text{m}$$

(0.25 points)

It may also be considered good if the student takes the luminous flux scattered in the total sphere ($S = 4\pi L^2$); then the distance will be $L \leq 6633.5$ m.

**Topic:** [[Circuits]], [[Order-of-Magnitude Estimation]]
**Metodi:** [[Kirchhoff's Laws (metodo)|Kirchhoff's Laws]], [[Equivalent Circuit Reduction (metodo)|Equivalent Circuit Reduction]], [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Battery (object)|Battery]]
**Fonte:** [Testo (PDF) — p.13](https://drive.google.com/file/d/126QgIjCAz2XtSpFUOgsPOUksVygs0W3r/view)



<span class="atom-split" id="q02" data-atom="q02" data-title="Argentina 2009 — Quesito 2" data-tags="kg/prova,paese/Argentina,comp/Argent,cluster/Termodinamica,object/pipe-tube,topic/thermodynamics,topic/electromagnetism"></span>

<div class="qlang-switch" data-default="es"></div>



Problema 2: Horno por radiación.

Un sistema para calentar agua de piletas de natación aprovechando la radiación
solar consiste de una cañería pintada de negro, por cuyo interior circula agua.
Externamente los caños están rodeados de un espacio al vacío delimitado por un tubo
de acrílico de baja conductividad térmica, evitando de esta manera los efectos de
convección y conducción del calor con el exterior. Aprovechando esta idea, un inventor
decide fabricar un horno que le permita calentar agua aprovechando la radiación solar.
De esta manera diseña la tapa del horno con las características mostradas en la Figura

La lámina intermedia está pintada de plateado de un lado y de negro del otro, lo
que permite reflejar o absorber la radiación que incide sobre ella regulando
la temperatura del interior del horno. Esta tapa puede ser colocada con el lado negro o el
plateado hacia fuera.

En un ambiente a temperatura de $20\ ^\circ\text{C}$, se encuentra experimentalmente que
cuando el sistema alcanza el estado estacionario (es decir todas las temperaturas se
mantienen constantes) la temperatura en el interior del horno es de $80\ ^\circ\text{C}$.

En estas condiciones y suponiendo que:

La tapa tiene un área de $1/2\ \text{m}^2$

La radiación solar promedio por unidad de área es $P_s = 1000\ \text{W/m}^2$

La reflectividad del lado plateado es del 90% y del lado negro del 10%.

a) Encontrar una expresión para la potencia absorbida por la lámina en términos de los
coeficientes de reflectividad interior (r) y exterior (R)

b) Encontrar una expresión para la potencia irradiada por la lámina en función de r, R y
su temperatura ($T_L$).

c) Encontrar una expresión para la temperatura que adquiere la lámina.

d) ¿En que caso (con la cara plateada hacia fuera o hacia adentro) la temperatura que
adquiere la lámina es mayor? Justifique.

e) ¿En que caso la potencia irradiada por la lámina hacia el interior del horno es mayor?
Justifique.

f) Calcule la potencia perdida por las paredes del horno en ambos casos.

AYUDA: Se sabe que la energía emitida por unidad de tiempo y por unidad de área por
un objeto a temperatura T está dada por la ley de Stefan-Boltzmann

$$E = e \cdot \sigma \cdot T_e^4 \qquad \sigma = 5{,}67 \cdot 10^{-8}\ \frac{\text{W}}{\text{m}^2 \cdot \text{K}^4}$$

donde $\sigma$ es una constante universal y e es la emisividad. Un cuerpo en equilibrio con
sus alrededores emite y absorbe la misma cantidad de energía en la unidad de tiempo,
manteniendo su temperatura constante. Para un absorbedor ideal e = 1.

Los coeficiente de absorción A y de reflectividad R satisfacen $A + R = 1$

La emisividad e es igual al coeficiente de absorción A.

Solución

a) Total = 2 puntos.

Si denominamos R a la reflectividad de la superficie expuesta hacia el exterior del horno
y r a la reflectividad de la superficie que queda hacia el interior del horno, resulta:

- Potencia absorbida de la radiación solar

$$P_{AS} = (1 - R) \cdot S \cdot P_s$$

(1 puntos)

- Potencia absorbida del ambiente exterior

$$P_{Aext} = (1 - R) \cdot S \cdot \sigma \cdot T_\text{ext}^4$$

(0.5 puntos)

- Potencia absorbida del interior del horno

$$P_{A\text{int}} = (1 - r) \cdot S \cdot \sigma \cdot T_\text{int}^4$$

(0.5 puntos)

Por lo tanto la potencia total absorbida por la lámina es

$$P_A = (1 - R) \cdot S \cdot P_s + (1 - R) \cdot S \cdot \sigma \cdot T_\text{ext}^4 + (1 - r) \cdot S \cdot \sigma \cdot T_\text{int}^4$$

b) Total = 2 puntos.

- Potencia irradiada al ambiente exterior por la lámina

$$P_{Iext} = (1 - R) \cdot S \cdot \sigma \cdot T_t^4$$

(1 punto)

- Potencia irradiada al interior del horno por la lámina

$$P_{I\text{int}} = (1 - r) \cdot S \cdot \sigma \cdot T_t^4$$

(1 punto)

Por lo tanto la potencia total irradiada por la lámina es

$$P_I = (2 - R - r) \cdot S \cdot \sigma \cdot T_t^4$$

c) Total = 2 puntos.

En el estado estacionario, cuando ya todas las temperaturas se mantienen constantes, la
potencia absorbida por la lámina es igual a la potencia irradiada por la misma.

$$P_A = P_I$$
$$(1 - R) \cdot S \cdot P_s + (1 - R) \cdot S \cdot \sigma \cdot T_\text{ext}^4 + (1 - r) \cdot S \cdot \sigma \cdot T_\text{int}^4 = (2 - R - r) \cdot S \cdot \sigma \cdot T_t^4$$
 (1 punto)

$$T_t = \sqrt[4]{\frac{(1 - R) \cdot P_s / \sigma + (1 - R) \cdot T_\text{ext}^4 + (1 - r) \cdot T_\text{int}^4}{(2 - R - r)}}$$

(1 punto)

d) Total = 1.5 puntos.

En la situación en que el lado negro de la lámina está hacia fuera R = 0.1 y r = 0.9
resultando:

$$T_t = 393.91\ \text{K} = 120.75\ ^\circ\text{C}$$

(0.75 puntos)

Cuando el lado plateado de la lámina está hacia fuera R = 0.91 y r = 0.1 resultando:

$$T_t = 358.42\ \text{K} = 85.26\ ^\circ\text{C}$$

(0.75 puntos)

Por lo tanto la temperatura de la lámina será mayor cuando el lado plateado de la misma
esté hacia dentro.

e) Total = 1.5 puntos.

La potencia irradiada por la lámina hacia el interior del horno es:

$$P_{I\text{int}} = (1 - r) \cdot S \cdot \sigma \cdot T_t^4$$

- Cuando el lado negro está hacia fuera r = 0.9 resultando:

$$P_{I\text{int}} = 68.26\ \text{W}$$

(0.75 puntos)

- Cuando el lado plateado está hacia fuera r = 0.1 resultando:

$$P_{I\text{int}} = 421.08\ \text{W}$$

(0.75 puntos)

f) Total = 1 puntos.

Cómo es sistema está en estado estacionario (todas las temperaturas de mantienen
constantes) la potencia perdida por las paredes del horno será igual a la potencia que le
entrega la lámina de la tapa, por lo tanto

- Cuando el lado negro está hacia fuera:

$$P_\text{perd} = 68.26\ \text{W}$$
(0.5 puntos)

- Cuando el lado plateado está hacia fuera:

$$P_\text{perd} = 421.08\ \text{W}$$
(0.5 puntos)

**Topic:** [[Thermodynamics]], [[Electromagnetism]]
**Metodi:** [[Physical Modeling (metodo)|Physical Modeling]], [[Conservation of Energy (metodo)|Conservation of Energy]], [[Dimensional Analysis (metodo)|Dimensional Analysis]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Pipe-Tube (object)|Pipe/Tube]]
**Fonte:** [Testo (PDF) — p.17](https://drive.google.com/file/d/126QgIjCAz2XtSpFUOgsPOUksVygs0W3r/view)


<div class="qlang-split" data-lang="it"></div>

Problema 2: Forno a radiazione.

Un sistema per riscaldare l'acqua delle piscine sfruttando la radiazione solare è costituito da una tubazione verniciata di nero, all'interno della quale circola l'acqua. All'esterno, i tubi sono circondati da uno spazio sottovuoto delimitato da un tubo di acrilico a bassa conducibilità termica, evitando in questo modo gli effetti di convezione e conduzione del calore verso l'esterno. Sfruttando questa idea, un inventore decide di costruire un forno che gli permetta di riscaldare l'acqua sfruttando la radiazione solare. In questo modo progetta il coperchio del forno con le caratteristiche mostrate nella Figura.

La lamina intermedia è verniciata di argento da un lato e di nero dall'altro, il che consente di riflettere o assorbire la radiazione che vi incide, regolando la temperatura all'interno del forno. Questo coperchio può essere collocato con il lato nero o quello argentato rivolto verso l'esterno.

In un ambiente a una temperatura di $20\ ^\circ\text{C}$, si osserva sperimentalmente che, quando il sistema raggiunge lo stato stazionario (ossia quando tutte le temperature rimangono costanti), la temperatura all'interno del forno è di $80\ ^\circ\text{C}$.

In queste condizioni e supponendo che:

La tapa ha un'area di $1/2\ \text{m}^2$

La radiazione solare media per unità di area è $P_s = 1000\ \text{W/m}^2$

La riflettività del lato argentato è del 90%, mentre quella del lato nero è del 10%.

a) Trovare un'espressione per la potenza assorbita dalla lamina in termini dei
coefficienti di riflettività interna (r) ed esterna (R)

b) Trovare un'espressione per la potenza irradiata dalla lamina in funzione di r, R e
su temperatura ($T_L$).

c) Trovare un'espressione per la temperatura che assume la lamina.

d) In quale caso (con la faccia argentata rivolta verso l'esterno o verso l'interno) la temperatura che
L'acquisizione della lamina è maggiore? Motiva.

e) In quale caso la potenza irradiata dalla lamina verso l'interno del forno è maggiore?
Motivi.

f) Calcoli la potenza persa attraverso le pareti del forno in entrambi i casi.

AIUTO: Se si sa che l'energia emessa per unità di tempo e per unità di area da un oggetto a temperatura T è data dalla legge di Stefan-Boltzmann

$$E = e \cdot \sigma \cdot T_e^4 \qquad \sigma = 5{,}67 \cdot 10^{-8}\ \frac{\text{W}}{\text{m}^2 \cdot \text{K}^4}$$

dove $\sigma$ è una costante universale ed e è l'emissività. Un corpo in equilibrio con l'ambiente circostante emette e assorbe la stessa quantità di energia per unità di tempo, mantenendo costante la propria temperatura. Per un assorbitore ideale, e = 1.

I coefficienti di assorbimento A e di riflettività R soddisfano $A + R = 1$

L'emissività è uguale al coefficiente di assorbimento A.

Soluzione

a) Totale = 2 punti.

Se indichiamo con R la riflettività della superficie rivolta verso l'esterno del forno e con r la riflettività della superficie rivolta verso l'interno del forno, si ottiene:

- Potenza assorbita dalla radiazione solare

$$P_{AS} = (1 - R) \cdot S \cdot P_s$$

(1 punto)

- Potenza assorbita dell'ambiente esterno

$$P_{Aext} = (1 - R) \cdot S \cdot \sigma \cdot T_\text{ext}^4$$

(0,5 punti)

- Potenza assorbita all'interno del forno

$$P_{A\text{int}} = (1 - r) \cdot S \cdot \sigma \cdot T_\text{int}^4$$

(0,5 punti)

Pertanto, la potenza totale assorbita dalla lamina è

$$P_A = (1 - R) \cdot S \cdot P_s + (1 - R) \cdot S \cdot \sigma \cdot T_\text{ext}^4 + (1 - r) \cdot S \cdot \sigma \cdot T_\text{int}^4$$

b) Totale = 2 punti.

- Potenza irradiata nell'ambiente esterno dalla lamina

$$P_{Iext} = (1 - R) \cdot S \cdot \sigma \cdot T_t^4$$

(1 punto)

- Potenza irradiata all'interno del forno dalla lamina

$$P_{I\text{int}} = (1 - r) \cdot S \cdot \sigma \cdot T_t^4$$

(1 punto)

Pertanto, la potenza totale irradiata dalla lamina è

$$P_I = (2 - R - r) \cdot S \cdot \sigma \cdot T_t^4$$

c) Totale = 2 punti.

Nello stato stazionario, quando tutte le temperature sono ormai costanti, la potenza assorbita dalla lamina è uguale alla potenza irradiata dalla stessa.

$$P_A = P_I$$ $$(1 - R) \cdot S \cdot P_s + (1 - R) \cdot S \cdot \sigma \cdot T_\text{ext}^4 + (1 - r) \cdot S \cdot \sigma \cdot T_\text{int}^4 = (2 - R - r) \cdot S \cdot \sigma \cdot T_t^4$$ (1 punto)

$$T_t = \sqrt[4]{\frac{(1 - R) \cdot P_s / \sigma + (1 - R) \cdot T_\text{ext}^4 + (1 - r) \cdot T_\text{int}^4}{(2 - R - r)}}$$

(1 punto)

d) Totale = 1,5 punti.

Nella situazione in cui il lato nero della lamina è rivolto verso l'esterno, R = 0,1 e r = 0,9, con il risultato:

$$T_t = 393.91\ \text{K} = 120.75\ ^\circ\text{C}$$

(0,75 punti)

Quando il lato argentato della lamina è rivolto verso l'esterno, R = 0,91 e r = 0,1, con il risultato:

$$T_t = 358.42\ \text{K} = 85.26\ ^\circ\text{C}$$

(0,75 punti)

Pertanto, la temperatura della lamina sarà più elevata quando il lato argentato della stessa sarà rivolto verso l'interno.

e) Totale = 1,5 punti.

La potenza irradiata dalla lamina verso l'interno del forno è:

$$P_{I\text{int}} = (1 - r) \cdot S \cdot \sigma \cdot T_t^4$$

- Quando il lato nero è rivolto verso l'esterno, r = 0,9, con il risultato:

$$P_{I\text{int}} = 68.26\ \text{W}$$

(0,75 punti)

- Quando il lato argentato è rivolto verso l'esterno, r = 0,1, con il risultato:

$$P_{I\text{int}} = 421.08\ \text{W}$$

(0,75 punti)

f) Totale = 1 punto.

Poiché il sistema si trova in stato stazionario (tutte le temperature rimangono costanti), la potenza dissipata dalle pareti del forno sarà uguale alla potenza fornita dalla lamina del coperchio; pertanto

- Quando il lato nero è rivolto verso l'esterno:

$$P_\text{perd} = 68.26\ \text{W}$$ (0,5 punti)

- Quando il lato argentato è rivolto verso l'esterno:

$$P_\text{perd} = 421.08\ \text{W}$$ (0,5 punti)

**Topic:** [[Thermodynamics]], [[Electromagnetism]]
**Metodi:** [[Physical Modeling (metodo)|Physical Modeling]], [[Conservation of Energy (metodo)|Conservation of Energy]], [[Dimensional Analysis (metodo)|Dimensional Analysis]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Pipe-Tube (object)|Pipe/Tube]]
**Fonte:** [Testo (PDF) — p.17](https://drive.google.com/file/d/126QgIjCAz2XtSpFUOgsPOUksVygs0W3r/view)

<div class="qlang-split" data-lang="en"></div>

Problem 2: Radiation Oven.

A system for heating swimming pool water using solar radiation consists of a black-painted pipe through which water circulates. Externally, the pipes are surrounded by a vacuum space bounded by an acrylic tube with low thermal conductivity, thereby preventing the effects of convection and conduction of heat to the outside. Building on this idea, an inventor decides to build an oven that will allow him to heat water using solar radiation. Accordingly, he designs the oven lid with the features shown in the Figure.

The intermediate sheet is painted silver on one side and black on the other, which allows it to reflect or absorb the radiation incident upon it, thereby regulating the temperature inside the oven. This lid can be placed with either the black side or the silver side facing outward.

In an environment at a temperature of $20\ ^\circ\text{C}$, it is found experimentally that when the system reaches the steady state (that is, when all temperatures remain constant), the temperature inside the furnace is $80\ ^\circ\text{C}$.

Under these conditions and assuming that:

The lid has an area of $1/2\ \text{m}^2$

The average solar radiation per unit area is $P_s = 1000\ \text{W/m}^2$

The reflectivity of the silver side is 90%, and that of the black side is 10%.

a) Find an expression for the power absorbed by the sheet in terms of the
interior (r) and exterior (R) reflectivity coefficients

b) Find an expression for the power radiated by the sheet as a function of r, R, and
on temperature ($T_L$).

c) Find an expression for the temperature attained by the sheet.

d) In which case (with the silver face facing outward or inward) the temperature that
Is the acquisition of the sheet greater? Justify.

e) In which case is the power radiated by the sheet into the interior of the oven greater?
Justify.

f) Calculate the power lost through the oven walls in both cases.

HELP: It is known that the energy emitted per unit time and per unit area by an object at temperature T is given by the Stefan-Boltzmann law.

$$E = e \cdot \sigma \cdot T_e^4 \qquad \sigma = 5{,}67 \cdot 10^{-8}\ \frac{\text{W}}{\text{m}^2 \cdot \text{K}^4}$$

where $\sigma$ is a universal constant and e is the emissivity. A body in equilibrium with its surroundings emits and absorbs the same amount of energy per unit time, thereby keeping its temperature constant. For an ideal absorber, e = 1.

The absorption coefficient A and the reflectivity R satisfy $A + R = 1$

Emissivity e is equal to the absorption coefficient A.

Solution

a) Total = 2 points.

If we denote by R the reflectivity of the surface facing outward from the furnace and by r the reflectivity of the surface facing inward toward the furnace, then:

- Absorbed power of solar radiation

$$P_{AS} = (1 - R) \cdot S \cdot P_s$$

(1 point)

- Absorbed power from the outdoor environment

$$P_{Aext} = (1 - R) \cdot S \cdot \sigma \cdot T_\text{ext}^4$$

(0.5 points)

- Power absorbed inside the oven

$$P_{A\text{int}} = (1 - r) \cdot S \cdot \sigma \cdot T_\text{int}^4$$

(0.5 points)

Therefore, the total power absorbed by the sheet is

$$P_A = (1 - R) \cdot S \cdot P_s + (1 - R) \cdot S \cdot \sigma \cdot T_\text{ext}^4 + (1 - r) \cdot S \cdot \sigma \cdot T_\text{int}^4$$

b) Total = 2 points.

- Power radiated by the sheet into the external environment

$$P_{Iext} = (1 - R) \cdot S \cdot \sigma \cdot T_t^4$$

(1 point)

- Power radiated into the interior of the oven by the sheet

$$P_{I\text{int}} = (1 - r) \cdot S \cdot \sigma \cdot T_t^4$$

(1 point)

Therefore, the total power radiated by the sheet is

$$P_I = (2 - R - r) \cdot S \cdot \sigma \cdot T_t^4$$

c) Total = 2 points.

In the steady state, when all temperatures are already constant, the power absorbed by the film equals the power radiated by the film.

$$P_A = P_I$$ $$(1 - R) \cdot S \cdot P_s + (1 - R) \cdot S \cdot \sigma \cdot T_\text{ext}^4 + (1 - r) \cdot S \cdot \sigma \cdot T_\text{int}^4 = (2 - R - r) \cdot S \cdot \sigma \cdot T_t^4$$ (1 point)

$$T_t = \sqrt[4]{\frac{(1 - R) \cdot P_s / \sigma + (1 - R) \cdot T_\text{ext}^4 + (1 - r) \cdot T_\text{int}^4}{(2 - R - r)}}$$

(1 point)

d) Total = 1.5 points.

In the situation where the black side of the sheet faces outward, R = 0.1 and r = 0.9, resulting in:

$$T_t = 393.91\ \text{K} = 120.75\ ^\circ\text{C}$$

(0.75 points)

When the silvered side of the sheet faces outward, R = 0.91 and r = 0.1, resulting in:

$$T_t = 358.42\ \text{K} = 85.26\ ^\circ\text{C}$$

(0.75 points)

Therefore, the temperature of the sheet will be higher when its silvered side faces inward.

e) Total = 1.5 points.

The power radiated by the sheet into the interior of the furnace is:

$$P_{I\text{int}} = (1 - r) \cdot S \cdot \sigma \cdot T_t^4$$

- When the black side faces outward, r = 0.9, resulting in:

$$P_{I\text{int}} = 68.26\ \text{W}$$

(0.75 points)

- When the silver side faces outward, r = 0.1, resulting in:

$$P_{I\text{int}} = 421.08\ \text{W}$$

(0.75 points)

f) Total = 1 point.

Since the system is in a steady state (all temperatures remain constant), the power lost through the oven walls will equal the power supplied to it by the lid sheet; therefore

- When the black side is facing out:

$$P_\text{perd} = 68.26\ \text{W}$$ (0.5 points)

- When the silver side faces outward:

$$P_\text{perd} = 421.08\ \text{W}$$ (0.5 points)

**Topic:** [[Thermodynamics]], [[Electromagnetism]]
**Metodi:** [[Physical Modeling (metodo)|Physical Modeling]], [[Conservation of Energy (metodo)|Conservation of Energy]], [[Dimensional Analysis (metodo)|Dimensional Analysis]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Pipe-Tube (object)|Pipe/Tube]]
**Fonte:** [Testo (PDF) — p.17](https://drive.google.com/file/d/126QgIjCAz2XtSpFUOgsPOUksVygs0W3r/view)



<span class="atom-split" id="q03" data-atom="q03" data-title="Argentina 2009 — Quesito 3" data-tags="kg/prova,paese/Argentina,comp/Argent,cluster/Termodinamica,object/prism,object/satellite,object/planet,topic/gravitation,topic/geometric-optics"></span>

<div class="qlang-switch" data-default="es"></div>



Problema 3: Una sorpresa extraterrestre.

Una civilización proveniente de algún sistema planetario lejano, pone en órbita
alrededor de la Luna un objeto en forma de prisma. Tan pronto como los humanos se
enteran de su presencia, los científicos de la Tierra comienzan a estudiar las propiedades
de ese extraño objeto. Las observaciones que realizaron indican que el objeto en su
movimiento orbital, permanece siempre en el plano de la órbita Tierra – Luna, que
realiza una órbita circular alrededor de la Luna, que la extensión de la bisectriz del
prisma pasa en todo momento por el centro de la Luna (ver figura 1) y que su período
de revolución es de 2 horas y 40 minutos. A partir de esta información,

a) calcule la distancia Luna – prisma.
Nota 1: Suponga que el efecto gravitatorio de la Tierra sobre el objeto es despreciable y
que para describir su movimiento alrededor de la Luna lo pensamos como un cuerpo
puntual.
Para estudiar tanto las características geométricas como el material con el que se ha
construido el prisma, los científicos planifican el siguiente experimento: cuando el
objeto se encuentra en la posición indicada en la figura 2 (dibujo no a escala), se envían
desde la Tierra dos poderosos rayos laser, paralelos al eje que pasa por el centro de la
Tierra, el centro de la Luna y por el vértice del prisma. Esos rayos, al tocar la superficie
del prisma, sufren tanto una reflexión como una refracción. Los rayos reflejados son
captados por sensores ubicados sobre la superficie lunar que se encuentran separados
entre si por una distancia $d_{AB} = 200$ km medida sobre la superficie lunar. A partir de
este dato:

b) Calcule el ángulo de refringencia $\alpha$ del prisma (ver figura 3).
Por otro lado, los rayos que se refractaron en el prisma, emergen del mismo por la cara
más cercana a la luna, para luego ser detectados por sensores ubicados sobre la
superficie lunar y separados por una distancia $d_{CD} = 100$ km (ver figura 2). A partir de
esta información.

c) Calcule el ángulo $\theta'_r$ con que los rayos emergen del prisma luego de la
segunda refracción (ver figura 3).
d) Muestre que el índice de refracción del prisma está dado por las siguiente
expresión:

$$n = \sqrt{\cos^2\!\left(\frac{\alpha}{2}\right) + \left(\frac{\operatorname{sen}\!\left(\frac{\theta'_r}{2}\right) + \operatorname{sen}\!\left(\frac{\alpha}{2}\right)}{\cos\!\left(\frac{\alpha}{2}\right)}\right)^2}$$

e) Determine el índice de refracción n del prisma. Exprese el resultado con
cuatro cifras significativas.
Nota 2: En los puntos b) y c) considere que el prisma es lo suficientemente pequeño
como para suponer que todos los rayos (tanto los reflejados como los refractados)
emergen de un único punto interior al prisma.
Nota 3: Considere que la luz se propaga a velocidad infinita.
Nota 4: Para todos los cálculos trabaje con seis cifras significativas.

Figura 1

Figura 2

Figura 3: Diagrama no a escala de uno de los rayos que inciden en el prisma y sus
respectivas refracciones. Los ángulos se han exagerado para mayor claridad en el
dibujo.

Datos necesarios:
1. Radio de la Luna: 1737 km
2. Índice de refracción del vacío: 1
3. Masa de la Luna: $7{,}35 \times 10^{22}$ kg
4. Constante Universal de la Gravitación: $6{,}67 \times 10^{-11}\ \text{m}^3\text{kg}^{-1}\text{s}^{-2}$

Fórmulas útiles:

$$\operatorname{sen}(a \pm b) = \operatorname{sen}(a)\cos(b) \pm \cos(a)\operatorname{sen}(b)$$
$$\cos(a \pm b) = \cos(a)\cos(b) \mp \operatorname{sen}(a)\operatorname{sen}(b)$$
$$\operatorname{sen}(a/2)\cos(a/2) = (1/2)\operatorname{sen}(a)$$

Recta normal al lado del prisma. Recta normal a la base del prisma. Rayo incidente.

Solución

a) Total = 2 puntos.

$$T = 2\text{h}\ 40' = 160' = 9600\ \text{s}$$

$$F = -\frac{G m_L m_p}{R^2} = -m \omega^2 R \qquad \text{(1.5 puntos)}$$
$$\omega = \frac{2\pi}{T}$$
$$R^3 = \frac{G m_L T^2}{4\pi^2} = 2253.54\ \text{km} \qquad \text{(0.5 puntos)}$$

b) Total = 2 puntos.

$$d_{AB} = 200\ \text{km}$$
$$\beta R_L = 200\ \text{km}$$
$$\beta = 0.115141\ \text{rad}$$
$$\beta/2 = 0.0575705\ \text{rad}$$

$$R_L \operatorname{sen}\!\left(\frac{\beta}{2}\right) = h$$
$$\tan(\alpha) = \left(\frac{h}{R - R_L \cos\!\left(\frac{\beta}{2}\right)}\right) = \left(\frac{R_L \operatorname{sen}\!\left(\frac{\beta}{2}\right)}{R - R_L \cos\!\left(\frac{\beta}{2}\right)}\right)$$
$$\tan(\alpha) = 0.192417$$
$$\alpha = 0.190094$$

c) Total = 2 puntos.

 De la misma forma que calculamos $\alpha$ podemos calcular $\theta'_r$.

$$d_{CD} = 100\ \text{km}$$
$$\gamma R_L = 100\ \text{km}$$
$$\gamma = 0.0575705\ \text{rad}$$
$$\gamma/2 = 0.0287853\ \text{rad}$$

$$\tan(\theta'_r) = \left(\frac{R_L \operatorname{sen}\!\left(\frac{\gamma}{2}\right)}{R - R_L \cos\!\left(\frac{\gamma}{2}\right)}\right)$$
$$\tan(\theta'_r) = 0.0966501$$
$$\theta'_r = 0.09635088\ \text{rad}$$

d) Total = 3 puntos

$$\theta_i = \frac{\pi}{2} - \frac{\alpha}{2} \qquad \text{(0.5 puntos)}$$
$$\operatorname{sen}(\theta_i) = n \operatorname{sen}(\theta_r) = \cos\!\left(\frac{\alpha}{2}\right) \qquad \text{(0.5 puntos)}$$
$$n \operatorname{sen}(\theta'_i) = \operatorname{sen}(\theta'_r) \qquad \text{(0.5 puntos)}$$
$$\theta_r + \theta'_i + \pi - \theta_i = \pi$$
$$\theta'_i = \frac{\pi}{2} - \frac{\alpha}{2} - \theta_r \qquad \text{(0.5 puntos)}$$
$$n \operatorname{sen}\!\left(\frac{\pi}{2} - \frac{\alpha}{2} - \theta_r\right) = \operatorname{sen}(\theta'_r)$$
$$n = \sqrt{\cos^2\!\left(\frac{\alpha}{2}\right) + \left(\frac{\operatorname{sen}(\theta'_r) + \operatorname{sen}\!\left(\frac{\alpha}{2}\right)}{\cos\!\left(\frac{\alpha}{2}\right)}\right)^2} \qquad \text{(1 punto)}$$

e)
$$n = 1.0138 \qquad \text{(1 punto)}$$

Recta normal al lado del prisma. Recta normal a la base del prisma. Rayo incidente.

**Topic:** [[Gravitation]], [[Geometric Optics]]
**Metodi:** [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Snell's Law (metodo)|Snell's Law]], [[Ray Tracing (metodo)|Ray Tracing]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]], [[Significant Figures (competenza)|Significant Figures]]
**Objects:** [[Prism (object)|Prism]], [[Satellite (object)|Satellite]], [[Planet (object)|Planet]]
**Fonte:** [Testo (PDF) — p.21](https://drive.google.com/file/d/126QgIjCAz2XtSpFUOgsPOUksVygs0W3r/view)


<div class="qlang-split" data-lang="it"></div>

Problema 3: Una sorpresa extraterrestre.

Una civiltà proveniente da un qualche sistema planetario lontano mette in orbita attorno alla Luna un oggetto a forma di prisma. Non appena gli esseri umani vengono a conoscenza della sua presenza, gli scienziati della Terra iniziano a studiare le proprietà di quell'oggetto strano. Le osservazioni che hanno effettuato indicano che l'oggetto, nel suo moto orbitale, rimane sempre nel piano dell'orbita Terra-Luna, che compie un'orbita circolare attorno alla Luna, che l'estensione della bisettrice del prisma passa in ogni momento per il centro della Luna (vedi figura 1) e che il suo periodo di rivoluzione è di 2 ore e 40 minuti. A partire da queste informazioni,

a) calcola la distanza Luna – prisma.
Nota 1: Si supponga che l'effetto gravitazionale della Terra sull'oggetto sia trascurabile e che, per descrivere il suo moto attorno alla Luna, lo si consideri come un corpo puntiforme. Per studiare sia le caratteristiche geometriche sia il materiale con cui è stato costruito il prisma, gli scienziati pianificano il seguente esperimento: quando l'oggetto si trova nella posizione indicata nella figura 2 (disegno non in scala), dalla Terra vengono inviati due potenti fasci laser, paralleli all'asse che passa per il centro della Terra, il centro della Luna e il vertice del prisma. Tali fasci, al contatto con la superficie del prisma, subiscono sia una riflessione sia una rifrazione. I fasci riflessi vengono captati da sensori collocati sulla superficie lunare, distanti tra loro di $d_{AB} = 200$ km misurati sulla superficie lunare. A partire da questo dato:

b) Calcoli l'angolo di rifrazione $\alpha$ del prisma (vedi figura 3).
D'altra parte, i raggi che sono stati rifratti nel prisma ne emergono attraverso la faccia più vicina alla Luna, per poi essere rilevati da sensori collocati sulla superficie lunare e separati da una distanza di $d_{CD} = 100$ km (vedi figura 2). A partire da queste informazioni.

c) Calcoli l'angolo $\theta'_r$ con cui i raggi emergono dal prisma dopo la
seconda rifrazione (vedi figura 3).
d) Dimostri che l'indice di rifrazione del prisma è dato dalle seguenti
espressione:

$$n = \sqrt{\cos^2\!\left(\frac{\alpha}{2}\right) + \left(\frac{\operatorname{sen}\!\left(\frac{\theta'_r}{2}\right) + \operatorname{sen}\!\left(\frac{\alpha}{2}\right)}{\cos\!\left(\frac{\alpha}{2}\right)}\right)^2}$$

e) Determini l'indice di rifrazione n del prisma. Esprima il risultato con
quattro cifre significative. Nota 2: Nei punti b) e c) si consideri che il prisma è sufficientemente piccolo da poter supporre che tutti i raggi (sia quelli riflessi sia quelli rifratti) emergano da un unico punto interno al prisma. Nota 3: Si consideri che la luce si propaga a velocità infinita. Nota 4: Per tutti i calcoli si operi con sei cifre significative.

Figura 1

Figura 2

Figura 3: Diagramma non in scala di uno dei raggi che incidono sul prisma e delle rispettive rifrazioni. Gli angoli sono stati esagerati per maggiore chiarezza nel disegno.

Dati necessari: 1. Raggio della Luna: 1737 km 2. Indice di rifrazione del vuoto: 1 3. Massa della Luna: $7{,}35 \times 10^{22}$ kg 4. Costante universale di gravitazione: $6{,}67 \times 10^{-11}\ \text{m}^3\text{kg}^{-1}\text{s}^{-2}$

Formule utili:

$$\operatorname{sen}(a \pm b) = \operatorname{sen}(a)\cos(b) \pm \cos(a)\operatorname{sen}(b)$$ $$\cos(a \pm b) = \cos(a)\cos(b) \mp \operatorname{sen}(a)\operatorname{sen}(b)$$ $$\operatorname{sen}(a/2)\cos(a/2) = (1/2)\operatorname{sen}(a)$$

Retta normale al lato del prisma. Retta normale alla base del prisma. Raggio incidente.

Soluzione

a) Totale = 2 punti.

$$T = 2\text{h}\ 40' = 160' = 9600\ \text{s}$$

$$F = -\frac{G m_L m_p}{R^2} = -m \omega^2 R \qquad \text{(1.5 puntos)}$$ $$\omega = \frac{2\pi}{T}$$ $$R^3 = \frac{G m_L T^2}{4\pi^2} = 2253.54\ \text{km} \qquad \text{(0.5 puntos)}$$

b) Totale = 2 punti.

$$d_{AB} = 200\ \text{km}$$ $$\beta R_L = 200\ \text{km}$$ $$\beta = 0.115141\ \text{rad}$$ $$\beta/2 = 0.0575705\ \text{rad}$$

$$R_L \operatorname{sen}\!\left(\frac{\beta}{2}\right) = h$$ $$\tan(\alpha) = \left(\frac{h}{R - R_L \cos\!\left(\frac{\beta}{2}\right)}\right) = \left(\frac{R_L \operatorname{sen}\!\left(\frac{\beta}{2}\right)}{R - R_L \cos\!\left(\frac{\beta}{2}\right)}\right)$$ $$\tan(\alpha) = 0.192417$$ $$\alpha = 0.190094$$

c) Totale = 2 punti.

Allo stesso modo in cui calcoliamo $\alpha$, possiamo calcolare $\theta'_r$.

$$d_{CD} = 100\ \text{km}$$ $$\gamma R_L = 100\ \text{km}$$ $$\gamma = 0.0575705\ \text{rad}$$ $$\gamma/2 = 0.0287853\ \text{rad}$$

$$\tan(\theta'_r) = \left(\frac{R_L \operatorname{sen}\!\left(\frac{\gamma}{2}\right)}{R - R_L \cos\!\left(\frac{\gamma}{2}\right)}\right)$$ $$\tan(\theta'_r) = 0.0966501$$ $$\theta'_r = 0.09635088\ \text{rad}$$

d) Totale = 3 punti

$$\theta_i = \frac{\pi}{2} - \frac{\alpha}{2} \qquad \text{(0.5 puntos)}$$ $$\operatorname{sen}(\theta_i) = n \operatorname{sen}(\theta_r) = \cos\!\left(\frac{\alpha}{2}\right) \qquad \text{(0.5 puntos)}$$ $$n \operatorname{sen}(\theta'_i) = \operatorname{sen}(\theta'_r) \qquad \text{(0.5 puntos)}$$ $$\theta_r + \theta'_i + \pi - \theta_i = \pi$$ $$\theta'_i = \frac{\pi}{2} - \frac{\alpha}{2} - \theta_r \qquad \text{(0.5 puntos)}$$ $$n \operatorname{sen}\!\left(\frac{\pi}{2} - \frac{\alpha}{2} - \theta_r\right) = \operatorname{sen}(\theta'_r)$$ $$n = \sqrt{\cos^2\!\left(\frac{\alpha}{2}\right) + \left(\frac{\operatorname{sen}(\theta'_r) + \operatorname{sen}\!\left(\frac{\alpha}{2}\right)}{\cos\!\left(\frac{\alpha}{2}\right)}\right)^2} \qquad \text{(1 punto)}$$

e)
$$n = 1.0138 \qquad \text{(1 punto)}$$

Retta normale al lato del prisma. Retta normale alla base del prisma. Raggio incidente.

**Topic:** [[Gravitation]], [[Geometric Optics]]
**Metodi:** [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Snell's Law (metodo)|Snell's Law]], [[Ray Tracing (metodo)|Ray Tracing]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]], [[Significant Figures (competenza)|Significant Figures]]
**Objects:** [[Prism (object)|Prism]], [[Satellite (object)|Satellite]], [[Planet (object)|Planet]]
**Fonte:** [Testo (PDF) — p.21](https://drive.google.com/file/d/126QgIjCAz2XtSpFUOgsPOUksVygs0W3r/view)

<div class="qlang-split" data-lang="en"></div>

Problem 3: An Extraterrestrial Surprise.

A civilization originating from some distant planetary system places a prism-shaped object into orbit around the Moon. As soon as humans become aware of its presence, scientists on Earth begin to study the properties of this strange object. Their observations indicate that, in its orbital motion, the object always remains in the Earth–Moon orbital plane, that it follows a circular orbit around the Moon, that the prism's bisector extension at all times passes through the center of the Moon (see Figure 1), and that its revolution period is 2 hours and 40 minutes. Based on this information,

a) Calculate the distance from the Moon to the prism.
Note 1: Assume that Earth's gravitational effect on the object is negligible and that, to describe its motion around the Moon, we treat it as a point mass. To study both the geometric characteristics and the material from which the prism has been made, the scientists are planning the following experiment: when the object is in the position indicated in Figure 2 (drawing not to scale), two powerful laser beams are sent from Earth, parallel to the axis passing through the center of the Earth, the center of the Moon, and the vertex of the prism. When these beams strike the surface of the prism, they undergo both reflection and refraction. The reflected beams are captured by sensors located on the lunar surface, which are separated from one another by a distance of $d_{AB} = 200$ km measured along the lunar surface. Based on this data:

b) Calculate the refracting angle $\alpha$ of the prism (see Figure 3).
On the other hand, the rays that were refracted in the prism emerge from it through the face closest to the Moon, and are then detected by sensors located on the lunar surface and spaced $d_{CD} = 100$ km apart (see Figure 2). Based on this information.

c) Calculate the angle $\theta'_r$ at which the rays emerge from the prism after the
Second refraction (see Figure 3).
d) Show that the refractive index of the prism is given by the following
expression:

$$n = \sqrt{\cos^2\!\left(\frac{\alpha}{2}\right) + \left(\frac{\operatorname{sen}\!\left(\frac{\theta'_r}{2}\right) + \operatorname{sen}\!\left(\frac{\alpha}{2}\right)}{\cos\!\left(\frac{\alpha}{2}\right)}\right)^2}$$

e) Determine the refractive index n of the prism. Express the result with
Four significant figures. Note 2: In points b) and c), assume that the prism is small enough that all rays (both reflected and refracted) emerge from a single point inside the prism. Note 3: Assume that light propagates at infinite speed. Note 4: For all calculations, use six significant figures.

Figure 1

Figure 2

Figure 3: A not-to-scale diagram of one of the rays incident on the prism and their respective refractions. The angles have been exaggerated for greater clarity in the drawing.

Required data: 1. Moon radius: 1737 km 2. Refractive index of vacuum: 1 3. Moon mass: $7{,}35 \times 10^{22}$ kg 4. Universal gravitational constant: $6{,}67 \times 10^{-11}\ \text{m}^3\text{kg}^{-1}\text{s}^{-2}$

Useful formulas:

$$\operatorname{sen}(a \pm b) = \operatorname{sen}(a)\cos(b) \pm \cos(a)\operatorname{sen}(b)$$ $$\cos(a \pm b) = \cos(a)\cos(b) \mp \operatorname{sen}(a)\operatorname{sen}(b)$$ $$\operatorname{sen}(a/2)\cos(a/2) = (1/2)\operatorname{sen}(a)$$

Line normal to the side of the prism. Line normal to the base of the prism. Incident ray.

Solution

a) Total = 2 points.

$$T = 2\text{h}\ 40' = 160' = 9600\ \text{s}$$

$$F = -\frac{G m_L m_p}{R^2} = -m \omega^2 R \qquad \text{(1.5 puntos)}$$ $$\omega = \frac{2\pi}{T}$$ $$R^3 = \frac{G m_L T^2}{4\pi^2} = 2253.54\ \text{km} \qquad \text{(0.5 puntos)}$$

b) Total = 2 points.

$$d_{AB} = 200\ \text{km}$$ $$\beta R_L = 200\ \text{km}$$ $$\beta = 0.115141\ \text{rad}$$ $$\beta/2 = 0.0575705\ \text{rad}$$

$$R_L \operatorname{sen}\!\left(\frac{\beta}{2}\right) = h$$ $$\tan(\alpha) = \left(\frac{h}{R - R_L \cos\!\left(\frac{\beta}{2}\right)}\right) = \left(\frac{R_L \operatorname{sen}\!\left(\frac{\beta}{2}\right)}{R - R_L \cos\!\left(\frac{\beta}{2}\right)}\right)$$ $$\tan(\alpha) = 0.192417$$ $$\alpha = 0.190094$$

c) Total = 2 points.

In the same way that we calculate $\alpha$, we can calculate $\theta'_r$.

$$d_{CD} = 100\ \text{km}$$ $$\gamma R_L = 100\ \text{km}$$ $$\gamma = 0.0575705\ \text{rad}$$ $$\gamma/2 = 0.0287853\ \text{rad}$$

$$\tan(\theta'_r) = \left(\frac{R_L \operatorname{sen}\!\left(\frac{\gamma}{2}\right)}{R - R_L \cos\!\left(\frac{\gamma}{2}\right)}\right)$$ $$\tan(\theta'_r) = 0.0966501$$ $$\theta'_r = 0.09635088\ \text{rad}$$

d) Total = 3 points

$$\theta_i = \frac{\pi}{2} - \frac{\alpha}{2} \qquad \text{(0.5 puntos)}$$ $$\operatorname{sen}(\theta_i) = n \operatorname{sen}(\theta_r) = \cos\!\left(\frac{\alpha}{2}\right) \qquad \text{(0.5 puntos)}$$ $$n \operatorname{sen}(\theta'_i) = \operatorname{sen}(\theta'_r) \qquad \text{(0.5 puntos)}$$ $$\theta_r + \theta'_i + \pi - \theta_i = \pi$$ $$\theta'_i = \frac{\pi}{2} - \frac{\alpha}{2} - \theta_r \qquad \text{(0.5 puntos)}$$ $$n \operatorname{sen}\!\left(\frac{\pi}{2} - \frac{\alpha}{2} - \theta_r\right) = \operatorname{sen}(\theta'_r)$$ $$n = \sqrt{\cos^2\!\left(\frac{\alpha}{2}\right) + \left(\frac{\operatorname{sen}(\theta'_r) + \operatorname{sen}\!\left(\frac{\alpha}{2}\right)}{\cos\!\left(\frac{\alpha}{2}\right)}\right)^2} \qquad \text{(1 punto)}$$

e)
$$n = 1.0138 \qquad \text{(1 punto)}$$

Line normal to the side of the prism. Line normal to the base of the prism. Incident ray.

**Topic:** [[Gravitation]], [[Geometric Optics]]
**Metodi:** [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Snell's Law (metodo)|Snell's Law]], [[Ray Tracing (metodo)|Ray Tracing]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]], [[Significant Figures (competenza)|Significant Figures]]
**Objects:** [[Prism (object)|Prism]], [[Satellite (object)|Satellite]], [[Planet (object)|Planet]]
**Fonte:** [Testo (PDF) — p.21](https://drive.google.com/file/d/126QgIjCAz2XtSpFUOgsPOUksVygs0W3r/view)
