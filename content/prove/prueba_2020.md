---
title: Argentina 2020
tipo: prova
tags:
  - kg/prova
  - anno/2020
  - paese/Argentina
  - comp/Argent
  - cluster/Meccanica
description: >-
  Argentina 2020: 6 quesiti. Argomenti principali: Newtonian Mechanics,
  Gravitation, Astrophysics.
---
<div class="atom-reader" data-prova="prueba_2020"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="Argentina 2020 — Quesito 1" data-tags="kg/prova,paese/Argentina,comp/Argent,cluster/Meccanica,object/planet,object/satellite,object/projectile,topic/gravitation,topic/newtonian-mechanics"></span>

<div class="qlang-switch" data-default="es"></div>



Problema 1: ¡¡¡Una Aventura Espacial en el Renacimiento!!!
Una de las potencias mundiales de comienzos del siglo XVII contrató a un científico
de la época para que realice los cálculos necesarios para poner un objeto en órbita
alrededor de la Tierra. El conocimiento de la época se limitaba a las Leyes de Kepler
y a algunas cuestiones de cinemática y muy poco de dinámica. Se disponía también
de datos sobre los parámetros de la órbita lunar y estaba en ciernes el uso del
telescopio recientemente desarrollado por Galileo.
Las Leyes de Kepler, enunciadas para el movimiento planetario, son:
1) Los planetas se mueven sobre elipses con el Sol en uno de sus focos.

2) El radio vector que describe el movimiento del planeta, barre áreas iguales en
tiempos iguales.

3) Si $T_1$, $T_2$, $a_1$ y $a_2$ representan los periodos y los semiejes mayores de las
órbitas de dos planetas, 1 y 2, se cumple la siguiente relación:

$$\left(\frac{T_1}{T_2}\right)^2 = \left(\frac{a_1}{a_2}\right)^3$$

Puede resultar extraño pensar en este tipo de planteos, pero se conoce que fue el
propio Kepler quien, en una novela llamada Somnium, especuló sobre la posibilidad de
poner humanos en viaje hacia la Luna.
La tarea del científico contratado era determinar las características de la órbita que el
objeto seguiría, como así también pensar el modo en que ese objeto podía ponerse en
órbita.
Considerando los datos con los que contaba el científico:
Tabla 1: Datos con los que contaba el científico
Radio medio de la órbita lunar
$384000$ km
Período de la órbita lunar
$27{,}32$ días
Radio promedio de la Tierra
$6371$ km

Sabiendo que entre las condiciones que el cuerpo puesto en órbita debía cumplir,
estaba el hecho que debía permanecer quieto sobre el cielo de la potencia que había
contratado al científico; en la terminología moderna se diría que era un objeto geo
sincrónico.
a) Calcule el semieje mayor de la elipse sobre la que se mueve el cuerpo.
Otro requerimiento que se le solicitó al científico renacentista para el diseño de la
órbita, era que la excentricidad de la misma fuese $e = 0{,}30$. Recordar que la
excentricidad de una elipse está definida por:
$$e = \sqrt{1 - \left(\frac{b}{a}\right)^2}$$

donde $a$ es el semieje mayor y $b$ el semieje menor de la elipse.
b) Calcule el semieje menor de la elipse sobre la que se mueve el cuerpo.

Teniendo en cuenta que la ecuación para una elipse, en coordenadas polares, está
dada por:
$$r(\theta) = \frac{a(1 - e^2)}{1 + e\cos(\theta)}$$
donde $\theta$ es el ángulo que se mide desde el perigeo, en el sentido antihorario y tal que
el origen de $r$ está en el foco de la elipse (ver Figura 1). Y que el área $A$ de la misma
está dada por: $A = \pi a b$.

Figura 1: Elipse que representa la trayectoria del cuerpo puesto en órbita alrededor de
la Tierra (dibujo no a escala)

c) Calcule la velocidad areolar media del cuerpo al recorrer su órbita.

d) Calcule la velocidad media del cuerpo en las cercanías del perigeo de
la órbita.

e) Calcule la velocidad media del cuerpo en el punto más lejano (apogeo)
de su trayectoria.

Fin Prueba Nivel 1
Continúa Prueba para Nivel 2

Algunos preparativos más$\dots$
Entre las tareas del científico renacentista estaba determinar la posición del cuerpo en
su órbita en función del tiempo. Para conseguirlo calculó el área de los sectores
delimitados por la posición del radio vector $r$ en el perihelio, $r_p$, y el radio vector $r(\theta_j)$,
donde
$$\theta_j = \frac{2\pi j}{10}, \quad j = 0, \dots, 10$$
y corresponden a haber dividido el intervalo $[0, 2\pi]$ en 10 partes iguales (ver Figura 2).

Figura 2: Sector de área barrido por el vector posición
El área $A_j$ correspondiente al sector con ángulo $\theta_j$, está dada por la expresión:
$$A_j(a, e, \theta_j) = \frac{a^2(1 - e^2)^2}{2}\, I(e, \theta_j)$$
donde $a$ es el semieje mayor de la elipse, $e$ su excentricidad. Las cantidades $I(e, \theta_j)$
están dadas en la Tabla 2, para la excentricidad $e = 0{,}3$.

Tabla 2: Valores de las cantidades $I(e, \theta_j)$
para $e = 0.3$

$I(0.3, \theta_j)$
$\theta_j$
0.00
0.00
0.383
0.63
0.842
1.26
1.475
1.88
2.403
2.51
3.619
3.14
4.835
3.77
5.763
4.40
6.396
5.03
6.855
5.65
7.238
6.28
f) A partir de los datos de la Tabla 1, y usando las leyes de Kepler,
confeccione una tabla para el módulo del vector posición del cuerpo
puesto en órbita como función del tiempo. Con los datos provistos
podrá evaluar el vector posición en 11 tiempos diferentes.

¡¡¡Al infinito y más allá!!!
Isaac Newton discutió el uso de un cañón para colocar un objeto en órbita. Newton
hizo el siguiente razonamiento (en sus propias
palabras): imaginemos una montaña muy alta que su
pico esté por encima de la atmósfera de la Tierra; sobre
la cima de esa montaña hay un cañón que dispara
horizontalmente. A medida que cada disparo se hace
con una mayor carga explosiva, la bala de cañón tendrá
una mayor velocidad, y el proyectil caerá cada vez más
lejos. Finalmente, a cierta velocidad el proyectil no
tocará la tierra y quedará orbitando por siempre
alrededor de la Tierra.
Por prueba y error y procediendo de acuerdo a lo
sugerido por Newton, el científico renacentista se dispone a lanzar el proyectil, en
dirección horizontal, a distintas velocidades. El objeto que deseaba poner en órbita
tenía una masa de $200$ kg y la masa del cañón del que disponía era de $2000$ kg.
g) Diseñe un método para medir la velocidad de salida del proyectil
utilizando mediciones de la velocidad de "retroceso" de cañón.
Hoja de Respuestas Problema 1
¡¡¡Una Aventura Espacial en el Renacimiento!!!

Pts
a)
el semieje mayor de la elipse es:

b)
el semieje menor de la elipse es:

c)
la velocidad areolar media es:

d)
la velocidad media del cuerpo en las cercanías del perigeo es:

e)
la velocidad media del cuerpo en el apogeo es:

Fin Nivel 1, continúa Nivel 2

f)
Tabla para: módulo del vector posición como función del tiempo:

g)
método para medir la velocidad de salida:
Hoja de Respuestas Problema N°2:
Una Aventura Espacial en el Renacimiento!!!

Pts
a)
el semieje mayor de la elipse es:

$a_1 = 442333$ km

b)
el semieje menor de la elipse es:

$b = 40383$ km

c)
la velocidad areolar media es:

$$\text{vel}_\text{areolar} = \frac{\text{área de la elipse}}{\text{período de la órbita}} = \frac{\pi a b}{T}$$

d)
la velocidad media del cuerpo en las cercanías del perigeo es:
$$V_p = 15103\ \frac{\text{km}}{\text{h}}$$

e)
la velocidad media del cuerpo en el apogeo es:

$$v_a = \frac{2\pi b}{T(1 + e)} = 8132\ \frac{\text{km}}{\text{h}}$$

Fin Nivel 1, continúa Nivel 2
continúa Nivel 2

f)
Tabla para: módulo del vector posición como función del tiempo:

$t_j$ (h)
$r_j$ (km)
0.00
29633
1.27
31007
2.79
35286
4.89
42393
7.97
50830
12.00
55033
16.03
50868
19.11
42435
21.21
35223
22.73
31021
24.00
29633

g)
método para medir la velocidad de salida:

En cada disparo el cañón se desplazará en sentido contrario al proyectil y su velocidad
tras el disparo será:

$$v_\text{cañón} = -\frac{m_\text{cuerpo}}{m_\text{cañón}}\, v_\text{cuerpo}$$
La velocidad promedio del cañón tras el disparo es:
$$v_\text{cañón} = \frac{d}{t}$$
donde $d$ es la distancia que recorre en determinado tiempo $t$. Si fijamos la distancia, y
logramos medir el tiempo, podemos sacar la velocidad media del cañón en el
retroceso y usando la ecuación de arriba, sacar la velocidad con que se lanzó el
cuerpo al espacio.
Solución Problema "Una Aventura Espacial en el Renacimiento"
a) De acuerdo a la Tercera Ley de Kepler, si
$T_1$ = período del objeto a poner en órbita = $24$ hs
$T_2 = T_L = 27{,}32$ días $= 27{,}32\times24 = 655{,}68$ hs
$a_1$ = semieje mayor de la órbita del objeto
$a_2$ = semieje mayor de la órbita lunar $= 384000$ km. Entonces:
$$a_1 = a_2 \left(\frac{T_1}{T_2}\right)^{2/3} \implies$$

$$a_1 = 384000\ \text{km} \left(\frac{24}{655{,}68}\right)^{2/3} = 42333\ \text{km}$$

b) De la expresión de la excentricidad, podemos despejar el semieje menor
$b$:
$$b = a\sqrt{1 - e^2}$$
Sustituyendo, resulta
$$b = 42426\ \text{km} \times \sqrt{1 - (0.3)^2} = 40383\ \text{km}$$
La velocidad areolar es
$$\text{vel}_\text{areolar} = \frac{\text{área de la elipse}}{\text{período de la órbita}} = \frac{\pi a b}{T}$$
Según la Segunda Ley de Kepler, esta velocidad es la misma para cada sector
de área de la elipse. Tomemos dos puntos vecinos al perihelio, como se
muestra en la figura

El área del sector comprendido entre los puntos $P_1$ y $P_2$, es
$$\Delta A \approx \frac{1}{2}\, r_p\, \Delta r$$

**Topic:** [[Gravitation]], [[Newtonian Mechanics]]
**Metodi:** [[Kepler's Laws (metodo)|Kepler's Laws]], [[Kinematic Equations (metodo)|Kinematic Equations]], [[Conservation of Momentum (metodo)|Conservation of Momentum]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Planet (object)|Planet]], [[Satellite (object)|Satellite]], [[Projectile (object)|Projectile]]
**Fonte:** [Testo (PDF) — p.19](https://drive.google.com/file/d/1pfQ0ZUmFLvRqD2yn1tMXdmobeizKuNTU/view)


<div class="qlang-split" data-lang="it"></div>

Problema 1: ¡¡¡Una Aventura Spaziale nel Rinascimento!!! Una delle potenze mondiali all'inizio del XVII secolo assunse uno scienziato dell'epoca affinché effettuasse i calcoli necessari per mettere un oggetto in orbita attorno alla Terra. La conoscenza dell'epoca si limitava alle Leggi di Keplero e ad alcune questioni di cinematica, e a molto poco di dinamica. Si disponeva inoltre di dati sui parametri dell'orbita lunare e era all'orizzonte l'uso del telescopio sviluppato di recente da Galileo. Le Leggi di Keplero, enunciate per il moto planetario, sono: 1) I pianeti si muovono su ellissi con il Sole in uno dei loro fuochi.

2) Il raggio vettore che descrive il moto del pianeta percorre aree uguali in
Tempi uguali.

3) Se $T_1$, $T_2$, $a_1$ e $a_2$ rappresentano i periodi e i semiassi maggiori delle
Per le orbite di due pianeti, 1 e 2, vale la seguente relazione:

$$\left(\frac{T_1}{T_2}\right)^2 = \left(\frac{a_1}{a_2}\right)^3$$

Può sembrare strano pensare a questo tipo di approcci, ma si sa che fu lo stesso Keplero a speculare, in un romanzo intitolato Somnium, sulla possibilità di mandare esseri umani in viaggio verso la Luna. Il compito dello scienziato assunto era determinare le caratteristiche dell'orbita che l'oggetto avrebbe seguito, nonché ideare il modo in cui quell'oggetto poteva essere messo in orbita. Considerando i dati di cui lo scienziato disponeva: Tabella 1: Dati di cui disponeva lo scienziato Raggio medio dell'orbita lunare $384000$ km Periodo dell'orbita lunare $27{,}32$ giorni Raggio medio della Terra $6371$ km

Sapendo che, tra le condizioni che il corpo messo in orbita doveva soddisfare, c'era il fatto che doveva rimanere fermo sopra il cielo della potenza che aveva ingaggiato lo scienziato; nella terminologia moderna si direbbe che era un oggetto geosincrono.
a) Calcoli il semiasse maggiore dell'ellisse lungo la quale si muove il corpo.
Un altro requisito richiesto allo scienziato rinascimentale per la progettazione dell'orbita era che la sua eccentricità fosse $e = 0{,}30$. Si ricordi che l'eccentricità di un'ellisse è definita da: $$e = \sqrt{1 - \left(\frac{b}{a}\right)^2}$$

dove $a$ è il semiasse maggiore e $b$ il semiasse minore dell'ellisse.
b) Calcoli il semiasse minore dell'ellisse lungo la quale si muove il corpo.

Tenendo conto che l'equazione di un'ellisse, in coordinate polari, è data da: $$r(\theta) = \frac{a(1 - e^2)}{1 + e\cos(\theta)}$$, dove $\theta$ è l'angolo misurato a partire dal perigeo, in senso antiorario, e tale che l'origine di $r$ si trova nel fuoco dell'ellisse (vedi Figura 1). E che l'area $A$ della stessa è data da: $A = \pi a b$.

Figura 1: Ellisse che rappresenta la traiettoria del corpo messo in orbita attorno alla Terra (disegno non in scala)

c) Calcoli la velocità areolare media del corpo nel percorrere la propria orbita.

d) Calcoli la velocità media del corpo nelle vicinanze del perigeo di
l'orbita.

e) Calcoli la velocità media del corpo nel punto più lontano (apogeo)
della sua traiettoria.

Fine Prova Livello 1 Continua la Prova per il Livello 2

Alcuni preparativi in più$\dots$ Tra i compiti dello scienziato rinascimentale c'era determinare la posizione del corpo nella sua orbita in funzione del tempo. Per ottenere ciò, calcolò l'area dei settori delimitati dalla posizione del vettore radiale $r$ nel perielio, $r_p$, e dal vettore radiale $r(\theta_j)$, dove $$\theta_j = \frac{2\pi j}{10}, \quad j = 0, \dots, 10$$ e corrispondono all'aver diviso l'intervallo $[0, 2\pi]$ in 10 parti uguali (vedi Figura 2).

Figura 2: Settore di area spazzato dal vettore posizione L'area $A_j$ corrispondente al settore con angolo $\theta_j$ è data dall'espressione: $$A_j(a, e, \theta_j) = \frac{a^2(1 - e^2)^2}{2}\, I(e, \theta_j)$$ dove $a$ è il semiasse maggiore dell'ellisse, $e$ la sua eccentricità. Le grandezze $I(e, \theta_j)$ sono riportate nella Tabella 2, per l'eccentricità $e = 0{,}3$.

Tabella 2: Valori delle quantità $I(e, \theta_j)$ per $e = 0.3$

$I(0.3, \theta_j)$ $\theta_j$ 0.00 0.00 0.383 0.63 0.842 1.26 1.475 1.88 2.403 2.51 3.619 3.14 4.835 3.77 5.763 4.40 6.396 5.03 6.855 5.65 7.238 6.28 f) A partire dai dati della Tabella 1 e utilizzando le leggi di Keplero, compili una tabella per il modulo del vettore posizione del corpo messo in orbita in funzione del tempo. Con i dati forniti potrà valutare il vettore posizione in 11 istanti diversi.

!!!All'infinito e oltre!!! Isaac Newton discusse l'uso di un cannone per mettere un oggetto in orbita. Newton fece il seguente ragionamento (con le sue stesse parole): immaginiamo una montagna molto alta la cui cima si trovi al di sopra dell'atmosfera terrestre; sulla cima di quella montagna c'è un cannone che spara orizzontalmente. Man mano che ogni colpo viene esploso con una carica esplosiva maggiore, il proiettile avrà una velocità maggiore e cadrà sempre più lontano. Infine, a una certa velocità, il proiettile non toccherà terra e rimarrà in orbita attorno alla Terra per sempre. Tramite prove ed errori e procedendo secondo quanto suggerito da Newton, lo scienziato rinascimentale si appresta a lanciare il proiettile, in direzione orizzontale, a diverse velocità. L'oggetto che voleva mettere in orbita aveva una massa di $200$ kg, e la massa del cannone di cui disponeva era di $2000$ kg. g) Progetti un metodo per misurare la velocità di uscita del proiettile utilizzando misurazioni della velocità di "rinculo" del cannone. Foglio delle risposte - Problema 1 !!!Un'avventura spaziale nel Rinascimento!!!

Punti
a)
L'asse semimaggiore dell'ellisse è:

b)
Il semiasse minore dell'ellisse è:

c)
La velocità areolare media è:

d)
La velocità media del corpo nelle vicinanze del perigeo è:

e)
La velocità media del corpo all'apogeo è:

Fino al 1st Level, continua con il 2nd Level

f) Tabella per: modulo del vettore posizione in funzione del tempo:

g) metodo per misurare la velocità di uscita: Foglio delle Risposte Problema N°2: Una Avventura Spaziale nel Rinascimento!!!

Punti
a)
Il semiasse maggiore dell'ellisse è:

$a_1 = 442333$ km

b)
Il semiasse minore dell'ellisse è:

$b = 40383$ km

c)
La velocità areolare media è:

$$\text{vel}_\text{areolar} = \frac{\text{área de la elipse}}{\text{período de la órbita}} = \frac{\pi a b}{T}$$

d)
La velocità media del corpo nelle vicinanze del perigeo è: $$V_p = 15103\ \frac{\text{km}}{\text{h}}$$

e)
La velocità media del corpo all'apogeo è:

$$v_a = \frac{2\pi b}{T(1 + e)} = 8132\ \frac{\text{km}}{\text{h}}$$

Fine Livello 1, continua Livello 2 continua Livello 2

f) Tabella per: modulo del vettore posizione in funzione del tempo:

$t_j$ (h) $r_j$ (km) 0.00 29633 1.27 31007 2.79 35286 4.89 42393 7.97 50830 12.00 55033 16.03 50868 19.11 42435 21.21 35223 22.73 31021 24.00 29633

g) metodo per misurare la velocità di uscita:

A ogni sparo, il cannone si sposterà in direzione opposta al proiettile e la sua velocità dopo lo sparo sarà:

$$v_\text{cañón} = -\frac{m_\text{cuerpo}}{m_\text{cañón}}\, v_\text{cuerpo}$$ La velocità media del cannone dopo lo sparo è: $$v_\text{cañón} = \frac{d}{t}$$, dove $d$ è la distanza percorsa in un determinato tempo $t$. Se fissiamo la distanza e riusciamo a misurare il tempo, possiamo ricavare la velocità media del cannone durante il rinculo e, utilizzando l'equazione sopra, ricavare la velocità con cui il corpo è stato lanciato nello spazio. Soluzione del problema "Una Avventura Spaziale nel Rinascimento"
a) Secondo la Terza Legge di Keplero, se
$T_1$ = periodo dell'oggetto da mettere in orbita = $24$ h $T_2 = T_L = 27{,}32$ giorni $= 27{,}32\times24 = 655{,}68$ h $a_1$ = semiasse maggiore dell'orbita dell'oggetto $a_2$ = semiasse maggiore dell'orbita lunare $= 384000$ km. Quindi: $$a_1 = a_2 \left(\frac{T_1}{T_2}\right)^{2/3} \implies$$

$$a_1 = 384000\ \text{km} \left(\frac{24}{655{,}68}\right)^{2/3} = 42333\ \text{km}$$

b) Dall'espressione dell'eccentricità, possiamo ricavare il semiasse minore.
$b$: $$b = a\sqrt{1 - e^2}$$ Sostituendo, si ottiene $$b = 42426\ \text{km} \times \sqrt{1 - (0.3)^2} = 40383\ \text{km}$$ La velocità areolare è $$\text{vel}_\text{areolar} = \frac{\text{área de la elipse}}{\text{período de la órbita}} = \frac{\pi a b}{T}$$ Secondo la seconda legge di Keplero, questa velocità è la stessa per ciascun settore di area dell'ellisse. Prendiamo due punti vicini al perielio, come mostrato nella figura

L'area del settore compreso tra i punti $P_1$ e $P_2$ è $$\Delta A \approx \frac{1}{2}\, r_p\, \Delta r$$.

**Topic:** [[Gravitation]], [[Newtonian Mechanics]]
**Metodi:** [[Kepler's Laws (metodo)|Kepler's Laws]], [[Kinematic Equations (metodo)|Kinematic Equations]], [[Conservation of Momentum (metodo)|Conservation of Momentum]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Planet (object)|Planet]], [[Satellite (object)|Satellite]], [[Projectile (object)|Projectile]]
**Fonte:** [Testo (PDF) — p.19](https://drive.google.com/file/d/1pfQ0ZUmFLvRqD2yn1tMXdmobeizKuNTU/view)

<div class="qlang-split" data-lang="en"></div>

Problem 1: !!!A Space Adventure in the Renaissance!!! One of the world's powers at the beginning of the 17th century hired a scientist of the time to perform the calculations needed to place an object into orbit around the Earth. The knowledge of the time was limited to Kepler's Laws and to some issues of kinematics, with very little dynamics. Data on the parameters of the lunar orbit were also available, and the use of the telescope recently developed by Galileo was in its infancy. Kepler's Laws, formulated for planetary motion, are: 1) The planets move in ellipses with the Sun at one of their foci.

2) The position vector describing the planet's motion sweeps out equal areas in
Equal times.

3) If $T_1$, $T_2$, $a_1$ and $a_2$ represent the periods and the semi-major axes of the
For the orbits of two planets, 1 and 2, the following relation holds:

$$\left(\frac{T_1}{T_2}\right)^2 = \left(\frac{a_1}{a_2}\right)^3$$

It may seem strange to think about this kind of approach, but it is known that Kepler himself, in a novel called Somnium, speculated about the possibility of sending humans on a journey to the Moon. The task of the hired scientist was to determine the characteristics of the orbit that the object would follow, as well as to think about how that object could be placed into orbit. Considering the data available to the scientist: Table 1: Data available to the scientist Mean radius of the lunar orbit $384000$ km Period of the lunar orbit $27{,}32$ days Mean radius of the Earth $6371$ km

Given that, among the conditions the body placed in orbit had to meet, was the requirement that it remain stationary above the territory of the entity that had engaged the scientist, in modern terminology one would say that it was a geosynchronous object.
a) Calculate the semi-major axis of the ellipse along which the body moves.
Another requirement that was asked of the Renaissance scientist for the design of the orbit was that its eccentricity be $e = 0{,}30$. Remember that the eccentricity of an ellipse is defined by: $$e = \sqrt{1 - \left(\frac{b}{a}\right)^2}$$

where $a$ is the semi-major axis and $b$ is the semi-minor axis of the ellipse.
b) Calculate the semi-minor axis of the ellipse along which the body moves.

Considering that the equation for an ellipse in polar coordinates is given by: $$r(\theta) = \frac{a(1 - e^2)}{1 + e\cos(\theta)}$$, where $\theta$ is the angle measured from perigee, in the counterclockwise direction, and such that the origin of $r$ lies at the focus of the ellipse (see Figure 1), and that the area $A$ of the ellipse is given by: $A = \pi a b$.

Figure 1: Ellipse representing the trajectory of a body placed in orbit around the Earth (drawing not to scale)

c) Calculate the body's mean areal velocity as it traverses its orbit.

d) Calculate the average speed of the body in the vicinity of the perigee of
The orbit.

e) Calculate the average speed of the body at the farthest point (apogee).
of their trajectory.

End Level 1 Test Continue Test for Level 2

A Few More Preparations$\dots$ Among the tasks of the Renaissance scientist was determining the body's position in its orbit as a function of time. To achieve this, he calculated the area of the sectors bounded by the position of the radius vector $r$ at perihelion, $r_p$, and the radius vector $r(\theta_j)$, where $$\theta_j = \frac{2\pi j}{10}, \quad j = 0, \dots, 10$$ and correspond to having divided the interval $[0, 2\pi]$ into 10 equal parts (see Figure 2).

Figure 2: Area sector swept by the position vector. The area $A_j$ corresponding to the sector with angle $\theta_j$ is given by the expression: $$A_j(a, e, \theta_j) = \frac{a^2(1 - e^2)^2}{2}\, I(e, \theta_j)$$, where $a$ is the semi-major axis of the ellipse and $e$ is its eccentricity. The quantities $I(e, \theta_j)$ are given in Table 2 for the eccentricity $e = 0{,}3$.

Table 2: Values of the quantities $I(e, \theta_j)$ for $e = 0.3$

$I(0.3, \theta_j)$ $\theta_j$ 0.00 0.00 0.383 0.63 0.842 1.26 1.475 1.88 2.403 2.51 3.619 3.14 4.835 3.77 5.763 4.40 6.396 5.03 6.855 5.65 7.238 6.28 f) Using the data from Table 1 and Kepler's laws, prepare a table for the magnitude of the position vector of the body placed in orbit as a function of time. With the data provided, you will be able to evaluate the position vector at 11 different times.

!!!To infinity and beyond!!! Isaac Newton discussed using a cannon to place an object into orbit. Newton reasoned as follows (in his own words): let us imagine a very tall mountain whose peak lies above Earth's atmosphere; on the summit of that mountain there is a cannon that fires horizontally. As each shot is fired with a greater explosive charge, the cannonball will have a greater velocity, and the projectile will land ever farther away. Finally, at a certain velocity, the projectile will not touch the ground and will orbit Earth forever. By trial and error and proceeding as Newton suggested, the Renaissance scientist sets about launching the projectile horizontally at different velocities. The object he wanted to put into orbit had a mass of $200$ kg, and the mass of the cannon he had available was $2000$ kg. g) Design a method for measuring the projectile's muzzle velocity using measurements of the cannon's "recoil" velocity. Answer Sheet Problem 1 !!!A Space Adventure in the Renaissance!!!

Points
a)
The major semi-axis of the ellipse is:

b)
The minor semi-axis of the ellipse is:

c)
The mean areal velocity is:

d)
The average speed of the body near perigee is:

e)
The average speed of the body at apogee is:

End Level 1, continue to Level 2

f) Table for: magnitude of the position vector as a function of time:

g) method for measuring exit velocity: Answer Sheet Problem No. 2: A Space Adventure in the Renaissance!!!

Points
a)
The major semi-axis of the ellipse is:

$a_1 = 442333$ km

b)
The semi-minor axis of the ellipse is:

$b = 40383$ km

c)
The mean areal velocity is:

$$\text{vel}_\text{areolar} = \frac{\text{área de la elipse}}{\text{período de la órbita}} = \frac{\pi a b}{T}$$

d)
The average speed of the body in the vicinity of perigee is: $$V_p = 15103\ \frac{\text{km}}{\text{h}}$$

e)
The average speed of the body at apogee is:

$$v_a = \frac{2\pi b}{T(1 + e)} = 8132\ \frac{\text{km}}{\text{h}}$$

End Level 1, continue Level 2 continue Level 2

f) Table for: magnitude of the position vector as a function of time:

$t_j$ (h) $r_j$ (km) 0.00 29633 1.27 31007 2.79 35286 4.89 42393 7.97 50830 12.00 55033 16.03 50868 19.11 42435 21.21 35223 22.73 31021 24.00 29633

g) method for measuring the exit velocity:

With each shot, the gun barrel will move in the opposite direction to the projectile, and its velocity after the shot will be:

$$v_\text{cañón} = -\frac{m_\text{cuerpo}}{m_\text{cañón}}\, v_\text{cuerpo}$$ The average velocity of the cannon after the shot is: $$v_\text{cañón} = \frac{d}{t}$$ where $d$ is the distance it travels in a given time $t$. If we fix the distance and manage to measure the time, we can determine the average velocity of the cannon during recoil and, using the equation above, determine the velocity with which the body was launched into space. Solution to the Problem "A Space Adventure in the Renaissance"
a) According to Kepler's Third Law, if
$T_1$ = period of the object to be placed in orbit = $24$ h $T_2 = T_L = 27{,}32$ days $= 27{,}32\times24 = 655{,}68$ h $a_1$ = semi-major axis of the object's orbit $a_2$ = semi-major axis of the lunar orbit $= 384000$ km. Therefore: $$a_1 = a_2 \left(\frac{T_1}{T_2}\right)^{2/3} \implies$$

$$a_1 = 384000\ \text{km} \left(\frac{24}{655{,}68}\right)^{2/3} = 42333\ \text{km}$$

b) From the expression for eccentricity, we can solve for the semi-minor axis.
$b$: $$b = a\sqrt{1 - e^2}$$ By substitution, we obtain $$b = 42426\ \text{km} \times \sqrt{1 - (0.3)^2} = 40383\ \text{km}$$ The areal velocity is $$\text{vel}_\text{areolar} = \frac{\text{área de la elipse}}{\text{período de la órbita}} = \frac{\pi a b}{T}$$ According to Kepler's Second Law, this velocity is the same for each sector of area of the ellipse. Let us take two points adjacent to perihelion, as shown in the figure.

The area of the sector bounded by points $P_1$ and $P_2$ is $$\Delta A \approx \frac{1}{2}\, r_p\, \Delta r$$.

**Topic:** [[Gravitation]], [[Newtonian Mechanics]]
**Metodi:** [[Kepler's Laws (metodo)|Kepler's Laws]], [[Kinematic Equations (metodo)|Kinematic Equations]], [[Conservation of Momentum (metodo)|Conservation of Momentum]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Planet (object)|Planet]], [[Satellite (object)|Satellite]], [[Projectile (object)|Projectile]]
**Fonte:** [Testo (PDF) — p.19](https://drive.google.com/file/d/1pfQ0ZUmFLvRqD2yn1tMXdmobeizKuNTU/view)



<span class="atom-split" id="q02" data-atom="q02" data-title="Argentina 2020 — Quesito 2" data-tags="kg/prova,paese/Argentina,comp/Argent,cluster/Meccanica,object/particle-beam,object/nucleus,topic/electrostatics,topic/nuclear-e-particle-physics"></span>

<div class="qlang-switch" data-default="es"></div>



Problema 2: ¡¡¡Acelerando a fondo con un LINAC!!!

Un acelerador lineal por radio frecuencia, denominado usualmente LINAC, es un
dispositivo para acelerar partículas cargadas eléctricamente. En este tipo de aceleradores
la partícula se desplaza en una trayectoria rectilínea, a lo largo de la cual es acelerada a
intervalos por medio de un campo eléctrico de alta frecuencia.

En un modelo simplificado podemos considerar que un LINAC para acelerar iones está
compuesto por una sucesión de tubos de desplazamiento metálicos separados por
aberturas de aceleración, como se muestra esquemáticamente en la figura 1. Todo el
sistema se encuentra dentro de una cámara evacuada a un alto nivel de vacío.

Figura 1: Esquema de un acelerador lineal de partículas (LINAC) con dos etapas de
aceleración.

Con F se denomina la fuente de partículas y PA representa un pre-acelerador que inyecta
partículas a una energía determinada en el LINAC. Con $T_1$, $T_2$ y $T_3$ se indican los tubos de
desplazamiento y con $A_1$ y $A_2$ las aberturas de aceleración. V es una fuente de tensión
alterna de alta frecuencia que alimenta al LINAC. La línea a trazos indica la trayectoria de
las partículas aceleradas. Los tubos funcionan como electrodos y están conectados a una
fuente de tensión de alta frecuencia. El potencial eléctrico $V(t)$, que origina el campo
eléctrico acelerador a lo largo del eje dentro de las aberturas de aceleración, varía
sinusoidalmente con el tiempo como se muestra en la Figura 2.

El acelerador está diseñado de tal modo que, al atravesar una abertura, el ión es acelerado
por la diferencia de potencial eléctrico que se establece entre los dos tubos adyacentes. El
paso del ión por una abertura de aceleración está sincronizado con el máximo valor que
puede alcanzar el potencial acelerador. Luego de acelerado, el ión ingresa a un tubo de
desplazamiento, dentro del cual no experimenta la acción de ningún campo eléctrico. La
distancia entre los centros de dos aberturas de aceleración consecutivas, está diseñada de
modo que el ión arribe a la próxima abertura de aceleración en sincronismo con el máximo
potencial acelerador. De esta manera, la partícula va ganando energía poco a poco a
medida que atraviesa el acelerador.

Deseamos construir un LINAC para acelerar partículas alfa. Para ello disponemos de una
fuente de alimentación V, de $20$ MHz de frecuencia y una tensión máxima de $V_0 = 12{,}5$ kV.
Las partículas alfa son núcleos de ${}^{4}_{2}\text{He}$ (helio-4), es decir, están compuestas por dos
protones y dos neutrones. En una etapa de pre-aceleración se eleva la energía cinética de
las partículas alfa a $4{,}806\times10^{-14}$ J. A esta energía son inyectadas en el primer tubo de
desplazamiento del LINAC en el instante de tiempo $t = 0$ (ver Figura 2).

Considere que la longitud de las aberturas de aceleración es chica, de modo que el tiempo
de permanencia de la partícula en ellas es muy pequeño. De esta manera, el potencial
eléctrico, y por lo tanto el campo eléctrico acelerador, puede aproximarse por un valor
constante mientras la partícula se encuentra dentro de una abertura de aceleración.
Figura 2: Potencial eléctrico aplicado a los tubos de desplazamiento en función del tiempo.

Tabla 1: Valores de cantidades físicas de interés para el problema
Carga elemental
$1{,}602176\,634\times10^{-19}$ C
Velocidad de la luz
$299792458$ m/s
Masa de la partícula alfa
$4{,}001506179127$ u
Nota: La unidad de masa atómica (u) está definida como la doceava
parte de la masa atómica del
${}^{12}_{6}\text{C}$, es decir $1\,\text{u} = M({}^{12}_{6}\text{C})/12$.

Tabla 2: Valores de masas atómicas
${}^{1}_{1}\text{H}$
$1{,}007825$ u
${}^{4}_{2}\text{He}$
$4{,}002602$ u
${}^{14}_{7}\text{N}$
$14{,}003074$ u
${}^{17}_{8}\text{O}$
$16{,}999132$ u
${}^{12}_{6}\text{C}$
$19{,}926\,4687992\times10^{-27}$ kg
Nota: La unidad de masa atómica (u) está definida como la doceava
parte de la masa atómica del
${}^{12}_{6}\text{C}$, es decir $1\,\text{u} = M({}^{12}_{6}\text{C})/12$.

a) ¿Cuál es la masa de la partícula alfa en kg? ¿Cuál es la carga eléctrica de la
partícula alfa?
- **B.** ¿Cuál es la velocidad de las partículas alfa cuando son inyectadas en el LINAC?
- **C.** ¿Cuál debe ser la longitud del primer tubo de desplazamiento del LINAC ($T_1$ en
la Figura 1)?
d) ¿Cuánta energía cinética gana la partícula alfa en la primera abertura de
aceleración?
e) ¿Cuál debe ser la longitud del segundo tubo de desplazamiento del LINAC ($T_2$
en la Figura 1)?
f) ¿Cuánta energía cinética gana la partícula alfa en la segunda abertura de
aceleración?

Fin Prueba Nivel 1
Continúa Prueba para Nivel 2

Utilizando el LINAC

Un proceso de interacción entre una partícula y un núcleo atómico puede dar lugar a una
reacción nuclear. En estas reacciones, un núcleo, denominado núcleo blanco o núcleo padre
y que designaremos genéricamente por X, es bombardeado por un proyectil, la partícula a,
dando como resultado un núcleo residual o núcleo hijo, al que denominaremos Y, y a una
partícula emitida b. La reacción nuclear se puede escribir simbólicamente de la siguiente
manera:

$$a + X \to Y + b$$

En algunas reacciones nucleares la estructura del núcleo residual puede ser diferente a la
del núcleo blanco, en este caso la reacción da lugar a una transmutación nuclear.

Una cantidad importante en este tipo de procesos es la energía de reacción $Q$. Esta energía
se puede calcular a partir de la diferencia de las energías en reposo antes y después de la
reacción. Si la partícula proyectil y la partícula emitida corresponden a núcleos atómicos, la
energía de reacción se puede evaluar conociendo las masas atómicas correspondientes
($M$), es decir, mediante la siguiente expresión:
$$Q = (M_a + M_X - M_Y - M_b)\, c^2 \quad (1)$$

siendo $c$ la velocidad de la luz. Es importante notar que las masas involucradas en la
ecuación (1) se refieren a masas atómicas. Por lo tanto, $M_a$ y $M_b$ se refieren a las masas de
los átomos cuyos núcleos son las partículas a y b.
Si el valor de $Q$ es positivo, la reacción se denomina exotérmica. En esta situación, $Q$ es la
energía total liberada en la reacción que se convierte en energía cinética de los productos
finales de la reacción (núcleo residual Y y partícula emitida b).
En el caso en que $Q$ resulte negativo, la reacción se denomina endotérmica. Este tipo de
reacción no puede ocurrir, a menos que la partícula incidente a tenga suficiente energía
cinética. La energía cinética mínima que el proyectil a debe tener para que esta reacción
pueda tener lugar se denomina energía umbral. A partir de principios de conservación se
puede derivar la siguiente expresión para evaluar, de manera aproximada, la energía umbral
$E_u$ para una reacción endotérmica:
$$E_u = -Q \left(1 + \frac{M_a}{M_X}\right)$$

Consideremos ahora que deseamos estudiar la siguiente reacción nuclear:

$$\alpha + {}^{14}_{7}\text{N} \to p + {}^{17}_{8}\text{O} \quad (2)$$

en la que un núcleo de nitrógeno-14 (${}^{14}_{7}\text{N}$) es bombardeado con partículas alfa ($\alpha$) dando
lugar a la producción de núcleos de oxígeno-17 (${}^{17}_{8}\text{O}$) y protones (p). Teniendo en cuenta el
balance de electrones, a fin de evaluar correctamente la energía de reacción a partir de las
masas atómicas correspondientes, esta reacción puede escribirse de la siguiente manera:

$$\text{He} \,{}^{4}_{2} + {}^{14}_{7}\text{N} \to {}^{1}_{1}\text{H} + {}^{17}_{8}\text{O}$$

en donde hemos reemplazado en la expresión (2) a la partícula $\alpha$ por ${}^{4}_{2}\text{He}$ y al protón p
(núcleo del átomo de hidrógeno) por ${}^{1}_{1}\text{H}$. Cabe mencionar que esta reacción particular tiene
interés histórico debido a que fue la reacción estudiada por Ernest Rutherford en 1919,
dando lugar a la primera transmutación nuclear inducida en un laboratorio. En aquella
oportunidad Rutherford utilizó partículas alfa emitidas por una fuente radiactiva debido a que
aún no se habían desarrollado los aceleradores de partículas.

g) ¿La reacción expresada en (2) es exotérmica o endotérmica?
h) ¿Cuál es la energía umbral $E_u$ para que ocurra esta reacción?
i) ¿Cuántas etapas de aceleración deben construirse en el LINAC anterior para
poder estudiar esta reacción?
Hoja de Respuestas Problema 2:
¡¡¡Acelerando a fondo con un LINAC!!!

Pts
a)
masa de la partícula alfa:

carga eléctrica de la partíc

**Topic:** [[Electrostatics]], [[Nuclear & Particle Physics]]
**Metodi:** [[Conservation of Energy (metodo)|Conservation of Energy]], [[Mass-Energy Equivalence (metodo)|Mass-Energy Equivalence]], [[Conservation Laws (metodo)|Conservation Laws]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Unit Conversion (competenza)|Unit Conversion]]
**Objects:** [[Particle Beam (object)|Particle Beam]], [[Nucleus (object)|Nucleus]]
**Fonte:** [Testo (PDF) — p.30](https://drive.google.com/file/d/1pfQ0ZUmFLvRqD2yn1tMXdmobeizKuNTU/view)


<div class="qlang-split" data-lang="it"></div>

Problema 2: ¡¡¡Accelerando a fondo con un LINAC!!!

Un acceleratore lineare a radiofrequenza, comunemente chiamato LINAC, è un dispositivo per accelerare particelle cariche elettricamente. In questo tipo di acceleratori, la particella si muove lungo una traiettoria rettilinea e, lungo tale traiettoria, viene accelerata a intervalli mediante un campo elettrico ad alta frequenza.

In un modello semplificato, possiamo considerare che un LINAC per l'accelerazione di ioni sia composto da una successione di tubi di spostamento metallici separati da aperture di accelerazione, come mostrato schematicamente nella figura 1. L'intero sistema si trova all'interno di una camera evacuata a un elevato livello di vuoto.

Figura 1: Schema di un acceleratore lineare di particelle (LINAC) con due stadi di accelerazione.

Con F si denomina la fonte di particelle e PA rappresenta un pre-acceleratore che inietta particelle a una determinata energia nel LINAC. Con $T_1$, $T_2$ e $T_3$ si indicano i tubi di spostamento e con $A_1$ e $A_2$ le aperture di accelerazione. V è una fonte di tensione alternata ad alta frequenza che alimenta il LINAC. La linea tratteggiata indica la traiettoria delle particelle accelerate. I tubi funzionano come elettrodi e sono collegati a una fonte di tensione ad alta frequenza. Il potenziale elettrico $V(t)$, che genera il campo elettrico acceleratore lungo l'asse all'interno delle aperture di accelerazione, varia sinusoidalmente nel tempo come mostrato nella Figura 2.

L'acceleratore è progettato in modo tale che, quando l'ione attraversa un'apertura, venga accelerato dalla differenza di potenziale elettrico che si stabilisce tra i due tubi adiacenti. Il passaggio dell'ione attraverso un'apertura di accelerazione è sincronizzato con il valore massimo che il potenziale di accelerazione può raggiungere. Dopo l'accelerazione, l'ione entra in un tubo di trasferimento, all'interno del quale non subisce l'azione di alcun campo elettrico. La distanza tra i centri di due aperture di accelerazione consecutive è progettata in modo che l'ione raggiunga la successiva apertura di accelerazione in sincronismo con il potenziale di accelerazione massimo. In questo modo, la particella acquisisce energia poco a poco man mano che attraversa l'acceleratore.

Vogliamo costruire un LINAC per accelerare particelle alfa. A tal fine, disponiamo di un'alimentazione V, con frequenza di $20$ MHz e tensione massima di $V_0 = 12{,}5$ kV. Le particelle alfa sono nuclei di ${}^{4}_{2}\text{He}$ (elio-4), vale a dire che sono composte da due protoni e due neutroni. In una fase di pre-accelerazione, l'energia cinetica delle particelle alfa viene portata a $4{,}806\times10^{-14}$ J. A questa energia, le particelle vengono iniettate nel primo tubo di trasferimento del LINAC all'istante temporale $t = 0$ (vedi Figura 2).

Si consideri che la lunghezza delle aperture di accelerazione è piccola, cosicché il tempo di permanenza della particella in esse è molto breve. In questo modo, il potenziale elettrico, e quindi il campo elettrico acceleratore, può essere approssimato da un valore costante mentre la particella si trova all'interno di un'apertura di accelerazione. Figura 2: Potenziale elettrico applicato ai tubi di spostamento in funzione del tempo.

Tabella 1: Valori delle grandezze fisiche di interesse per il problema Carica elementare $1{,}602176\,634\times10^{-19}$ C Velocità della luce $299792458$ m/s Massa della particella alfa $4{,}001506179127$ u Nota: L'unità di massa atomica (u) è definita come la dodicesima parte della massa atomica del ${}^{12}_{6}\text{C}$, cioè $1\,\text{u} = M({}^{12}_{6}\text{C})/12$.

Tabella 2: Valori delle masse atomiche ${}^{1}_{1}\text{H}$ $1{,}007825$ u ${}^{4}_{2}\text{He}$ $4{,}002602$ u ${}^{14}_{7}\text{N}$ $14{,}003074$ u ${}^{17}_{8}\text{O}$ $16{,}999132$ u ${}^{12}_{6}\text{C}$ $19{,}926\,4687992\times10^{-27}$ kg Nota: L'unità di massa atomica (u) è definita come la dodicesima parte della massa atomica del ${}^{12}_{6}\text{C}$, cioè $1\,\text{u} = M({}^{12}_{6}\text{C})/12$.

a) Qual è la massa della particella alfa in kg? Qual è la carica elettrica della
Particella alfa?
- **B.** Qual è la velocità delle particelle alfa quando vengono iniettate nel LINAC?
- **C.** Quale deve essere la lunghezza del primo tubo di spostamento del LINAC ($T_1$ in
la Figura 1)?
d) Quanta energia cinetica guadagna la particella alfa nella prima apertura di
accelerazione?
e) Quale deve essere la lunghezza del secondo tubo di spostamento del LINAC ($T_2$
nella Figura 1)? f) Quanta energia cinetica guadagna la particella alfa nella seconda apertura di accelerazione?

Fine Prova Livello 1 Continua la Prova per il Livello 2

Utilizzando il LINAC

Un processo di interazione tra una particella e un nucleo atomico può dare origine a una reazione nucleare. In queste reazioni, un nucleo, denominato nucleo bersaglio o nucleo genitore e che indicheremo in modo generico con X, viene bombardato da un proiettile, la particella a, con il risultato di un nucleo residuo o nucleo figlio, che chiameremo Y, e di una particella emessa b. La reazione nucleare può essere scritta simbolicamente nel modo seguente:

$$a + X \to Y + b$$

In alcune reazioni nucleari, la struttura del nucleo residuo può essere diversa da quella del nucleo bersaglio; in questo caso, la reazione dà luogo a una trasmutazione nucleare.

In questo tipo di processi, una quantità importante è l'energia di reazione $Q$. Questa energia può essere calcolata a partire dalla differenza delle energie a riposo prima e dopo la reazione. Se la particella proiettile e la particella emessa corrispondono a nuclei atomici, l'energia di reazione può essere valutata conoscendo le masse atomiche corrispondenti ($M$), cioè mediante la seguente espressione: $$Q = (M_a + M_X - M_Y - M_b)\, c^2 \quad (1)$$

essendo $c$ la velocità della luce. È importante notare che le masse coinvolte nell'equazione (1) si riferiscono a masse atomiche. Pertanto, $M_a$ e $M_b$ si riferiscono alle masse degli atomi i cui nuclei sono le particelle a e b. Se il valore di $Q$ è positivo, la reazione è detta esotermica. In questa situazione, $Q$ è l'energia totale liberata nella reazione, che si trasforma in energia cinetica dei prodotti finali della reazione (nucleo residuo Y e particella emessa b). Nel caso in cui $Q$ risulti negativo, la reazione è detta endotermica. Questo tipo di reazione non può verificarsi, a meno che la particella incidente a non abbia energia cinetica sufficiente. L'energia cinetica minima che il proiettile a deve possedere affinché questa reazione possa aver luogo è detta energia soglia. A partire dai principi di conservazione, si può ricavare la seguente espressione per valutare, in modo approssimato, l'energia soglia $E_u$ per una reazione endotermica: $$E_u = -Q \left(1 + \frac{M_a}{M_X}\right)$$

Consideriamo ora che vogliamo studiare la seguente reazione nucleare:

$$\alpha + {}^{14}_{7}\text{N} \to p + {}^{17}_{8}\text{O} \quad (2)$$

In cui un nucleo di azoto-14 (${}^{14}_{7}\text{N}$) viene bombardato con particelle alfa ($\alpha$), dando luogo alla produzione di nuclei di ossigeno-17 (${}^{17}_{8}\text{O}$) e di protoni (p). Tenendo conto del bilancio degli elettroni, al fine di valutare correttamente l'energia di reazione a partire dalle masse atomiche corrispondenti, questa reazione può essere scritta nel modo seguente:

$$\text{He} \,{}^{4}_{2} + {}^{14}_{7}\text{N} \to {}^{1}_{1}\text{H} + {}^{17}_{8}\text{O}$$

Dove, nell'espressione (2), abbiamo sostituito la particella $\alpha$ con ${}^{4}_{2}\text{He}$ e il protone p (nucleo dell'atomo di idrogeno) con ${}^{1}_{1}\text{H}$. Va menzionato che questa particolare reazione ha un interesse storico poiché fu la reazione studiata da Ernest Rutherford nel 1919, dando origine alla prima trasmutazione nucleare indotta in un laboratorio. In quell'occasione, Rutherford utilizzò particelle alfa emesse da una sorgente radioattiva, poiché gli acceleratori di particelle non erano ancora stati sviluppati.

g) La reazione espressa in (2) è esotermica o endotermica? h) Qual è l'energia soglia $E_u$ affinché questa reazione avvenga? i) Quante sezioni di accelerazione devono essere costruite nel LINAC precedente per poter studiare questa reazione? Foglio delle risposte Problema 2: Accelerando a fondo con un LINAC!!!

Punti
a)
massa della particella alfa:

carica elettrica della particella

**Topic:** [[Electrostatics]], [[Nuclear & Particle Physics]]
**Metodi:** [[Conservation of Energy (metodo)|Conservation of Energy]], [[Mass-Energy Equivalence (metodo)|Mass-Energy Equivalence]], [[Conservation Laws (metodo)|Conservation Laws]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Unit Conversion (competenza)|Unit Conversion]]
**Objects:** [[Particle Beam (object)|Particle Beam]], [[Nucleus (object)|Nucleus]]
**Fonte:** [Testo (PDF) — p.30](https://drive.google.com/file/d/1pfQ0ZUmFLvRqD2yn1tMXdmobeizKuNTU/view)

<div class="qlang-split" data-lang="en"></div>

Problem 2: !!!Full-throttle acceleration with a LINAC!!!

A radio-frequency linear accelerator, commonly called a LINAC, is a device for accelerating electrically charged particles. In this type of accelerator, the particle travels along a straight path, along which it is accelerated at intervals by a high-frequency electric field.

In a simplified model, we can consider that a LINAC for accelerating ions consists of a series of metallic drift tubes separated by acceleration gaps, as schematically shown in Figure 1. The entire system is contained within a chamber evacuated to a high vacuum level.

Figure 1: Schematic of a particle linear accelerator (LINAC) with two acceleration stages.

F denotes the particle source, and PA represents a pre-accelerator that injects particles into the LINAC at a specified energy. $T_1$, $T_2$, and $T_3$ indicate the drift tubes, and $A_1$ and $A_2$ indicate the acceleration gaps. V is a high-frequency alternating-voltage source that supplies power to the LINAC. The dashed line indicates the path of the accelerated particles. The tubes act as electrodes and are connected to a high-frequency voltage source. The electric potential $V(t)$, which generates the accelerating electric field along the axis within the acceleration gaps, varies sinusoidally with time as shown in Figure 2.

The accelerator is designed such that, when passing through an aperture, the ion is accelerated by the electric potential difference established between two adjacent tubes. The ion's passage through an acceleration aperture is synchronized with the maximum value that the accelerating potential can reach. After being accelerated, the ion enters a drift tube, inside which it is not subject to any electric field. The distance between the centers of two consecutive acceleration apertures is designed so that the ion reaches the next acceleration aperture in synchronism with the maximum accelerating potential. In this way, the particle gradually gains energy as it passes through the accelerator.

We wish to build a LINAC to accelerate alpha particles. To this end, we have a power supply V with a frequency of $20$ MHz and a maximum voltage of $V_0 = 12{,}5$ kV. Alpha particles are nuclei of ${}^{4}_{2}\text{He}$ (helium-4); that is, they consist of two protons and two neutrons. In a pre-acceleration stage, the kinetic energy of the alpha particles is raised to $4{,}806\times10^{-14}$ J. At this energy, they are injected into the first drift tube of the LINAC at time $t = 0$ (see Figure 2).

Assume that the length of the acceleration apertures is small, so that the time the particle spends in them is very short. Thus, the electric potential, and therefore the accelerating electric field, can be approximated by a constant value while the particle is inside an acceleration aperture. Figure 2: Electric potential applied to the deflection tubes as a function of time.

Table 1: Values of physical quantities of interest for the problem: Elementary charge $1{,}602176\,634\times10^{-19}$ C, Speed of light $299792458$ m/s, Alpha particle mass $4{,}001506179127$ u. Note: The atomic mass unit (u) is defined as one twelfth of the atomic mass of ${}^{12}_{6}\text{C}$, that is, $1\,\text{u} = M({}^{12}_{6}\text{C})/12$.

Table 2: Atomic mass values ${}^{1}_{1}\text{H}$ $1{,}007825$ u ${}^{4}_{2}\text{He}$ $4{,}002602$ u ${}^{14}_{7}\text{N}$ $14{,}003074$ u ${}^{17}_{8}\text{O}$ $16{,}999132$ u ${}^{12}_{6}\text{C}$ $19{,}926\,4687992\times10^{-27}$ kg Note: The atomic mass unit (u) is defined as one twelfth of the atomic mass of ${}^{12}_{6}\text{C}$, that is, $1\,\text{u} = M({}^{12}_{6}\text{C})/12$.

a) What is the mass of the alpha particle in kg? What is the electric charge of the
Alpha particle?
- **B.** What is the speed of the alpha particles when they are injected into the LINAC?
- **C.** What should be the length of the first displacement tube of the LINAC ($T_1$ in
Figure 1)?
d) How much kinetic energy does the alpha particle gain in the first aperture of
acceleration?
e) What should be the length of the second displacement tube of the LINAC ($T_2$
in Figure 1)? f) How much kinetic energy does the alpha particle gain at the second acceleration aperture?

End Level 1 Test Continue Test for Level 2

Using the LINAC

An interaction process between a particle and an atomic nucleus can give rise to a nuclear reaction. In such reactions, a nucleus—called the target nucleus or parent nucleus and generically denoted by X—is bombarded by a projectile, the particle a, resulting in a residual nucleus or daughter nucleus, which we will call Y, and an emitted particle b. The nuclear reaction can be written symbolically as follows:

$$a + X \to Y + b$$

In some nuclear reactions, the structure of the residual nucleus may differ from that of the target nucleus; in this case, the reaction results in nuclear transmutation.

An important quantity in this type of process is the reaction energy $Q$. This energy can be calculated from the difference between the rest energies before and after the reaction. If the projectile particle and the emitted particle correspond to atomic nuclei, the reaction energy can be evaluated by knowing the corresponding atomic masses ($M$), that is, by means of the following expression: $$Q = (M_a + M_X - M_Y - M_b)\, c^2 \quad (1)$$

where $c$ is the speed of light. It is important to note that the masses involved in equation (1) refer to atomic masses. Therefore, $M_a$ and $M_b$ refer to the masses of the atoms whose nuclei are particles a and b. If the value of $Q$ is positive, the reaction is called exothermic. In this case, $Q$ is the total energy released in the reaction, which is converted into the kinetic energy of the final products of the reaction (the residual nucleus Y and the emitted particle b). If $Q$ turns out to be negative, the reaction is called endothermic. This type of reaction cannot occur unless the incident particle a has sufficient kinetic energy. The minimum kinetic energy that projectile a must have for this reaction to be possible is called the threshold energy. From conservation principles, the following expression can be derived to approximately evaluate the threshold energy $E_u$ for an endothermic reaction: $$E_u = -Q \left(1 + \frac{M_a}{M_X}\right)$$

Let us now consider that we wish to study the following nuclear reaction:

$$\alpha + {}^{14}_{7}\text{N} \to p + {}^{17}_{8}\text{O} \quad (2)$$

In which a nitrogen-14 nucleus (${}^{14}_{7}\text{N}$) is bombarded with alpha particles ($\alpha$), resulting in the production of oxygen-17 nuclei (${}^{17}_{8}\text{O}$) and protons (p). Taking electron balance into account, in order to correctly evaluate the reaction energy from the corresponding atomic masses, this reaction can be written as follows:

$$\text{He} \,{}^{4}_{2} + {}^{14}_{7}\text{N} \to {}^{1}_{1}\text{H} + {}^{17}_{8}\text{O}$$

where, in expression (2), we have replaced the particle $\alpha$ with ${}^{4}_{2}\text{He}$ and the proton p (the nucleus of the hydrogen atom) with ${}^{1}_{1}\text{H}$. It is worth mentioning that this particular reaction is of historical interest because it was the reaction studied by Ernest Rutherford in 1919, giving rise to the first induced nuclear transmutation in a laboratory. On that occasion, Rutherford used alpha particles emitted by a radioactive source, since particle accelerators had not yet been developed.

g) Is the reaction expressed in (2) exothermic or endothermic? h) What is the threshold energy $E_u$ for this reaction to occur? i) How many acceleration stages must be built in the aforementioned LINAC in order to study this reaction? Answer Sheet Problem 2: Full-Throttle Acceleration with a LINAC!!!

Points
a)
Mass of the alpha particle:

electric charge of the particle

**Topic:** [[Electrostatics]], [[Nuclear & Particle Physics]]
**Metodi:** [[Conservation of Energy (metodo)|Conservation of Energy]], [[Mass-Energy Equivalence (metodo)|Mass-Energy Equivalence]], [[Conservation Laws (metodo)|Conservation Laws]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Unit Conversion (competenza)|Unit Conversion]]
**Objects:** [[Particle Beam (object)|Particle Beam]], [[Nucleus (object)|Nucleus]]
**Fonte:** [Testo (PDF) — p.30](https://drive.google.com/file/d/1pfQ0ZUmFLvRqD2yn1tMXdmobeizKuNTU/view)



<span class="atom-split" id="q03" data-atom="q03" data-title="Argentina 2020 — Quesito 3" data-tags="kg/prova,paese/Argentina,comp/Argent,cluster/Meccanica,object/black-hole,object/star,topic/astrophysics,topic/gravitation,topic/special-relativity"></span>

<div class="qlang-switch" data-default="es"></div>



Problema 3: Agujeros Negros y la curvatura del Espacio-tiempo

Constantes Físicas
•
Masa solar $M_\text{sol} = 2\times10^{30}$ kg.
•
Constante de la gravitación de Newton $G = 6{,}67\times10^{-11}\ \text{N m}^2\,\text{kg}^{-2}$
•
Constante de Planck $h = 6{,}6\times10^{-34}$ J s
•
Velocidad de la luz $c = 3\times10^{8}\ \text{m s}^{-1}$
•
Constante de Faraday $F = 96\times10^{3}\ \text{C mol}^{-1}$
•
Permeabilidad magnética del vacío $\mu_0 = 1{,}26\times10^{-6}\ \text{N A}^{-2}$

Los Agujeros Negros son una de las predicciones
más fascinantes de la teoría de la Relatividad
General
de
Einstein.
Diminutos,
enormes,
supermasivos, poco masivos, rotantes, estáticos,
solitarios o acompañados. Todos diferentes, pero
todos raros y un poco locos. Y con una cosa en
común: deforman el espacio-tiempo de tal manera
que, si algo atraviesa su horizonte de eventos,
entonces ya no puede salir.

En muchas situaciones, el campo gravitatorio de un agujero negro se puede describir
usando la ley de gravitación de Newton. Sin embargo, hay fenómenos que no se pueden
explicar "a lo Newton" y necesitan toda la maquinaria de la teoría de la Relatividad.

En este problema estudiaremos cómo "ver" un agujero negro y cómo medir algunos de
sus parámetros básicos. También analizaremos qué nos pasaría si atravesáramos el
horizonte de eventos de un agujero negro. Finalmente estudiaremos cómo el agujero
negro curva el espacio-tiempo y cómo esto afecta nuestras ideas de tiempo.

PARTE 1. Sagitario A* en el centro de la Vía Láctea

Los agujeros negros son... negros. Sí. No se pueden ver directamente, si los "iluminamos"
con una linterna, la luz no se refleja en el horizonte de eventos. Entra y ya no sale.
Hace varios años se detectó, en el centro de nuestra Vía Láctea, un objeto muy masivo y
compacto llamado Sagitario A*. Este objeto no se pudo describir con los modelos
estándar, por lo que se pensó que era un agujero negro (actualmente se cree que puede
haber más de un agujero negro en la región central de nuestra galaxia).

Una manera de estimar la masa y el tamaño de Sagitario A* es a través del estudio de las
órbitas elípticas de las estrellas a su alrededor. Consideraremos que estas órbitas se
describen con las Leyes de Kepler.

En particular, aproximaremos la tercera ley de Kepler en la forma

$$\frac{T^2}{a^3} = \frac{4\pi^2}{G M} \quad (1)$$

donde $T$ es el período orbital, $a$ es la longitud del semieje mayor de la órbita elíptica, $M$ es
la masa del cuerpo alrededor del cual la estrella orbita (en este caso, Sagitario A*) y $G$ la
constante de gravitación universal de Newton.
Problema Teórico 3 - NIVEL 1

Una de las estrellas más próximas a Sagitario A* es la estrella S2, cuyo movimiento orbital
tiene las siguientes características

•
$a = 840\ \text{UA} = 1{,}3\times10^{14}\ \text{m}$ , Longitud del semieje mayor
•
$T = 15$ años , Período orbital
•
$e = 0{,}989$ , Excentricidad

donde UA (unidad astronómica) es $1\,\text{UA} = 150\times10^{9}$ m y $e$ es la excentricidad de la órbita
elíptica
$$e = \sqrt{1 - \frac{b^2}{a^2}} \quad (2)$$

con $b$ la longitud del semieje menor. Otro parámetro importante de la órbita es la
distancia $d$ al perihelio, el punto más próximo de la órbita al foco donde se encuentra el
cuerpo masivo,
$$d = a(1 - e) \quad (3)$$

1a. A partir de los datos de la órbita de S2 estime la masa $M$ de Sagitario A*.

1b. Indique cuánto mide el semieje menor $b$ y la distancia al perihelio $d$ en la órbita
de S2.

1c. Teniendo en cuenta que S2 puede pensarse como un punto cuando se mueve
en su órbita, y que no choca con Sagitario A*, dé una cota superior para el radio
de Sagitario A*. Es decir, ¿qué valor no puede superar el radio de Sagitario A*?
Nota: Una cota superior para una cantidad $f$ es un valor que es mayor que $f$.

1d. Usando la estimación anterior calcule la densidad que le correspondería a
Sagitario A*.

PARTE 2. ¿¿O será demasiado tarde??

Nos decidimos a hacer un viaje espacial. Sabemos que hay un agujero negro cerca, pero
no sabemos cuán cerca. De pronto sentimos cosas raras en el cuerpo... ¿Habremos
atravesado el horizonte de eventos? ¿Podremos escapar? ¿Será demasiado tarde?
Problema Teórico 3 - NIVEL 1
Consideremos una persona en el campo gravitatorio de un agujero negro con los pies
apuntando al centro del agujero negro, como se ve en la figura siguiente.

Suponiendo que el campo gravitatorio del agujero negro se puede describir por la ley de
gravitación de Newton, encontramos que diferentes puntos del cuerpo sienten diferentes
fuerzas, ya que se encuentran a diferentes distancias del agujero negro. A pesar de que
todos los puntos del cuerpo son acelerados hacia el agujero negro, los pies son atraídos
con más fuerza que la cabeza. Por lo tanto, la persona siente que la cabeza y los pies son
tironeados en sentidos opuestos, y el cuerpo tiende a estirarse. Este fenómeno se conoce
como "espaguetización" porque el cuerpo se estira y afina como un espagueti.
Para simplificar el análisis, modelamos el cuerpo humano por un segmento de longitud $L$
que se ubica a lo largo de una línea que pasa por el centro del agujero negro. Suponemos
que el centro del cuerpo está a una distancia $r$ del centro del agujero negro. Ver Figura.

2a. Dé una expresión para la aceleración gravitatoria $a$ que siente el punto central
del cuerpo y para la aceleración gravitatoria $a_A$ que siente el punto extremo del
cuerpo más próximo al agujero negro indicado en la figura como A. Escríbalas
en términos de la constante de gravitación universal de Newton $G$, la masa del
agujero negro $M$, $r$ y $L$.

2b. Dé una expresión para la aceleración que siente el punto A con respecto a la
que siente el punto medio del mismo. Es decir, escriba
$$a_{0A} = a_A - a \quad (4)$$
en términos de $G$, $M$, $r$ y $L$. Esta aceleración relativa se llaman aceleración de
marea.

2c. Tome el límite en que la longitud del cuerpo es mucho menor que la distancia al
centro del agujero negro, $L \ll r$ para determinar claramente el signo de la
aceleración de marea. Indique su sentido.
Puede ser útil la expresión
$$\frac{1}{(1 \pm x)^2} \approx 1 \mp 2x \quad (5)$$
válida cuando $x \ll 1$.

Para entender el efecto de marea que producen los agujeros negros sobre el cuerpo,
vamos a considerar dos agujeros negros bien distintos:
Problema Teórico 3 - NIVEL 1
• AN1: Agujero negro supermasivo
- masa: $M_1 = 2\times10^{39}$ kg (mil millones de masas solares).
- radio del horizonte de eventos $R_1 = 3\times10^{12}$ m (30 mil millones de
kilómetros).

• AN2: Agujero negro estelar
- masa: $M_2 = 2\times10^{31}$ kg (10 masas solares).
- radio del horizonte de eventos $R_2 = 3\times10^{4}$ m (30 kilómetros).

2d. Suponiendo que cuando la aceleración de marea es igual a $10\ \frac{\text{N}}{\text{kg}}$, una persona
siente incomodidad, calcule a qué distancia del centro de AN1 y de AN2 ocurre
esto. Suponga que la longitud de la persona es $L = 2$ m.

PARTE 3. Dilatación gravitacional del tiempo

En la teoría de la Relatividad General, la gravedad se manifiesta a través de la curvatura
del espacio y el tiempo. Esto hace, en particular, que el tiempo corra de diferente forma en
regiones con campos gravitatorios de distinta intensidad, por ejemplo cerca de un agujero
negro o lejos de él. Cuanto más cerca uno está de un objeto muy masivo, más lento corre
el tiempo. Este efecto resulta de la constancia de la velocidad de la luz y se usa a diario,
por ejemplo en el Sistema de Posicionamiento Global (GPS).
Pensemos que a una distancia $r$ del centro un agujero negro, está Schrödinger con un
gato (vivo y afuera de la caja). El gato tiene pulgas. El gato se rasca dos veces. A una
distancia muy muy grande de ellos y del agujero negro está Einstein. Einstein está tan
lejos del agujero negro que prácticamente no siente su campo gravitatorio. Tanto
Schrödinger como Einstein miden el tiempo que pasa entre las dos veces que el gato se
rasca. El tiempo que encuentra Schrödinger es $T_S$ y el tiempo que encuentra Einstein es
$T_E$. Cuando comparan las dos mediciones encuentran

$$T_E = \frac{1}{\sqrt{1 - \alpha\,\dfrac{2 M}{r}}}\, T_S \quad (6)$$

donde $M$ es la masa del agujero negro, $r$ es la distancia a la que se encuentra
Schrödinger del centro un agujero negro y $\alpha$ es una constan

**Topic:** [[Astrophysics]], [[Gravitation]], [[Special Relativity]]
**Metodi:** [[Kepler's Laws (metodo)|Kepler's Laws]], [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Black Hole (object)|Black Hole]], [[Star (object)|Star]]
**Fonte:** [Testo (PDF) — p.41](https://drive.google.com/file/d/1pfQ0ZUmFLvRqD2yn1tMXdmobeizKuNTU/view)


<div class="qlang-split" data-lang="it"></div>

Problema 3: Buchi neri e curvatura dello spaziotempo

Costanti fisiche • Massa solare $M_\text{sol} = 2\times10^{30}$ kg. • Costante di gravitazione universale di Newton $G = 6{,}67\times10^{-11}\ \text{N m}^2\,\text{kg}^{-2}$ • Costante di Planck $h = 6{,}6\times10^{-34}$ J s • Velocità della luce $c = 3\times10^{8}\ \text{m s}^{-1}$ • Costante di Faraday $F = 96\times10^{3}\ \text{C mol}^{-1}$ • Permeabilità magnetica del vuoto $\mu_0 = 1{,}26\times10^{-6}\ \text{N A}^{-2}$

I buchi neri sono una delle previsioni più affascinanti della teoria della relatività generale di Einstein. Minuscoli, enormi, supermassicci, poco massicci, rotanti, statici, solitari o accompagnati. Tutti diversi, ma tutti rari e un po' pazzi. E con una cosa in comune: deformano lo spaziotempo in modo tale che, se qualcosa attraversa il loro orizzonte degli eventi, allora non può più uscire.

In molte situazioni, il campo gravitazionale di un buco nero può essere descritto utilizzando la legge di gravitazione di Newton. Tuttavia, ci sono fenomeni che non si possono spiegare "alla Newton" e che richiedono tutto l'apparato della teoria della relatività.

In questo problema studieremo come "vedere" un buco nero e come misurare alcuni dei suoi parametri di base. Analizzeremo anche cosa ci accadrebbe se attraversassimo l'orizzonte degli eventi di un buco nero. Infine, studieremo come il buco nero curva lo spaziotempo e come ciò influisce sulle nostre concezioni del tempo.

PARTE 1. Sagittario A* al centro della Via Lattea

I buchi neri sono... neri. Sì. Non si possono vedere direttamente; se li "illuminiamo" con una torcia, la luce non si riflette sull'orizzonte degli eventi. Entra e non ne esce più. Diversi anni fa, al centro della nostra Via Lattea, è stato rilevato un oggetto molto massiccio e compatto chiamato Sagittarius A*. Questo oggetto non è stato possibile descriverlo con i modelli standard, perciò si è pensato che fosse un buco nero (attualmente si ritiene che nella regione centrale della nostra galassia possano esserci più di un buco nero).

Un modo per stimare la massa e le dimensioni di Sagittarius A* è lo studio delle orbite ellittiche delle stelle che gli ruotano attorno. Supporremo che queste orbite siano descritte dalle leggi di Keplero.

In particolare, approsimeremo la terza legge di Keplero nella forma

$$\frac{T^2}{a^3} = \frac{4\pi^2}{G M} \quad (1)$$

dove $T$ è il periodo orbitale, $a$ è la lunghezza del semiasse maggiore dell'orbita ellittica, $M$ è la massa del corpo attorno al quale orbita la stella (in questo caso, Sagittario A*) e $G$ è la costante di gravitazione universale di Newton. Problema Teorico 3 - LIVELLO 1st

Una delle stelle più vicine a Sagittarius A* è la stella S2, il cui moto orbitale presenta le seguenti caratteristiche

• $a = 840\ \text{UA} = 1{,}3\times10^{14}\ \text{m}$ , Lunghezza del semiasse maggiore • $T = 15$ anni , Periodo orbitale • $e = 0{,}989$ , Eccentricità

dove UA (unità astronomica) è $1\,\text{UA} = 150\times10^{9}$ m e $e$ è l'eccentricità dell'orbita ellittica $$e = \sqrt{1 - \frac{b^2}{a^2}} \quad (2)$$

con $b$ la lunghezza del semiasse minore. Un altro parametro importante dell'orbita è la distanza $d$ dal perielio, il punto dell'orbita più vicino al fuoco in cui si trova il corpo massiccio, $$d = a(1 - e) \quad (3)$$

1a. A partire dai dati dell'orbita di S2, stimi la massa $M$ di Sagittarius A*.

1b. Indichi quanto misura il semiasse minore $b$ e la distanza dal perielio $d$ nell'orbita di S2.

1c. Tenendo conto che S2 può essere considerato un punto quando si muove sulla propria orbita, e che non collide con Sagittarius A*, fornisci una soglia superiore per il raggio di Sagittarius A*. Vale a dire: quale valore non può essere superato dal raggio di Sagittarius A*? Nota: una soglia superiore per una grandezza $f$ è un valore che è maggiore di $f$.

1d. Utilizzando la stima precedente, calcoli la densità che corrisponderebbe a Sagittarius A*.

PARTE 2. ??O sarà troppo tardi??

Abbiamo deciso di intraprendere un viaggio nello spazio. Sappiamo che c'è un buco nero nelle vicinanze, ma non sappiamo quanto sia vicino. All'improvviso sentiamo cose strane nel corpo... Avremo forse attraversato l'orizzonte degli eventi? Riusciremo a fuggire? Sarà troppo tardi? Problema Teorico 3 - 1st Level Consideriamo una persona nel campo gravitazionale di un buco nero, con i piedi rivolti verso il centro del buco nero, come si vede nella figura seguente.

Supponendo che il campo gravitazionale del buco nero possa essere descritto dalla legge di gravitazione di Newton, troviamo che punti diversi del corpo subiscono forze diverse, poiché si trovano a distanze diverse dal buco nero. Sebbene tutti i punti del corpo siano accelerati verso il buco nero, i piedi vengono attratti con una forza maggiore rispetto alla testa. Pertanto, la persona sente che la testa e i piedi vengono tirati in direzioni opposte, e il corpo tende a allungarsi. Questo fenomeno è noto come "spaghettificazione", perché il corpo si allunga e si assottiglia come uno spaghetto. Per semplificare l'analisi, modelliamo il corpo umano come un segmento di lunghezza $L$ disposto lungo una linea che passa per il centro del buco nero. Supponiamo che il centro del corpo si trovi a una distanza $r$ dal centro del buco nero. Vedere la Figura.

2a. Dia un'espressione per l'accelerazione gravitazionale $a$ che il punto centrale del corpo percepisce e per l'accelerazione gravitazionale $a_A$ che il punto estremo del corpo più vicino al buco nero indicato nella figura come A percepisce. Le scriva in termini della costante di gravitazione universale di Newton $G$, della massa del buco nero $M$, $r$ e $L$.

2b. Dia un'espressione per l'accelerazione che avverte il punto A rispetto a quella che avverte il punto medio dello stesso. Cioè, scriva $$a_{0A} = a_A - a \quad (4)$$ in termini di $G$, $M$, $r$ e $L$. Questa accelerazione relativa è chiamata accelerazione di marea.

2c. Calcoli il limite in cui la lunghezza del corpo è molto inferiore alla distanza dal centro del buco nero, $L \ll r$, per determinare chiaramente il segno dell'accelerazione di marea. Indichi il suo verso. Può essere utile l'espressione $$\frac{1}{(1 \pm x)^2} \approx 1 \mp 2x \quad (5)$$, valida quando $x \ll 1$.

Per comprendere l'effetto di marea che i buchi neri esercitano sul corpo, considereremo due buchi neri ben diversi: Problema Teorico 3 - 1st Level • AN1: Buco nero supermassiccio - massa: $M_1 = 2\times10^{39}$ kg (un miliardo di masse solari). - raggio dell'orizzonte degli eventi $R_1 = 3\times10^{12}$ m (30 miliardi di chilometri).

• AN2: Buco nero stellare - massa: $M_2 = 2\times10^{31}$ kg (10 masse solari). - raggio dell'orizzonte degli eventi $R_2 = 3\times10^{4}$ m (30 chilometri).

2d. Supponendo che, quando l'accelerazione di marea è uguale a $10\ \frac{\text{N}}{\text{kg}}$, una persona provi disagio, calcoli a quale distanza dal centro di AN1 e di AN2 ciò si verifica. Si supponga che la lunghezza della persona sia di $L = 2$ m.

PARTE 3. Dilatazione gravitazionale del tempo

Nella teoria della Relatività Generale, la gravità si manifesta attraverso la curvatura dello spazio e del tempo. Ciò fa sì, in particolare, che il tempo scorra in modo diverso in regioni con campi gravitazionali di intensità diversa, per esempio vicino a un buco nero o lontano da esso. Più ci si trova vicino a un oggetto molto massiccio, più lentamente scorre il tempo. Questo effetto deriva dalla costanza della velocità della luce ed è utilizzato ogni giorno, per esempio nel Sistema di Posizionamento Globale (GPS). Immaginiamo che, a una distanza $r$ dal centro di un buco nero, si trovi Schrödinger con un gatto (vivo e fuori dalla scatola). Il gatto ha le pulci. Il gatto si gratta due volte. A una distanza molto, molto grande da loro e dal buco nero si trova Einstein. Einstein è così lontano dal buco nero che praticamente non avverte il suo campo gravitazionale. Sia Schrödinger sia Einstein misurano il tempo che trascorre tra le due volte in cui il gatto si gratta. Il tempo che trova Schrödinger è $T_S$ e il tempo che trova Einstein è $T_E$. Quando confrontano le due misurazioni, trovano

$$T_E = \frac{1}{\sqrt{1 - \alpha\,\dfrac{2 M}{r}}}\, T_S \quad (6)$$

dove $M$ è la massa del buco nero, $r$ è la distanza alla quale si trova Schrödinger dal centro di un buco nero e $\alpha$ è una costan

**Topic:** [[Astrophysics]], [[Gravitation]], [[Special Relativity]]
**Metodi:** [[Kepler's Laws (metodo)|Kepler's Laws]], [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Black Hole (object)|Black Hole]], [[Star (object)|Star]]
**Fonte:** [Testo (PDF) — p.41](https://drive.google.com/file/d/1pfQ0ZUmFLvRqD2yn1tMXdmobeizKuNTU/view)

<div class="qlang-split" data-lang="en"></div>

Problem 3: Black Holes and the Curvature of Spacetime

Physical Constants • Solar mass $M_\text{sol} = 2\times10^{30}$ kg. • Newton's gravitational constant $G = 6{,}67\times10^{-11}\ \text{N m}^2\,\text{kg}^{-2}$ • Planck constant $h = 6{,}6\times10^{-34}$ J s • Speed of light $c = 3\times10^{8}\ \text{m s}^{-1}$ • Faraday constant $F = 96\times10^{3}\ \text{C mol}^{-1}$ • Magnetic permeability of free space $\mu_0 = 1{,}26\times10^{-6}\ \text{N A}^{-2}$

Black holes are one of the most fascinating predictions of Einstein's theory of General Relativity. Tiny, enormous, supermassive, low-mass, rotating, static, solitary, or accompanied. All different, but all rare and a little crazy. And they have one thing in common: they warp spacetime in such a way that if something crosses their event horizon, then it can no longer escape.

In many situations, the gravitational field of a black hole can be described using Newton's law of gravitation. However, there are phenomena that cannot be explained "in Newtonian terms" and require the full machinery of the theory of relativity.

In this problem, we will study how to "see" a black hole and how to measure some of its basic parameters. We will also analyze what would happen to us if we crossed the event horizon of a black hole. Finally, we will study how the black hole curves spacetime and how this affects our ideas of time.

PART 1. Sagittarius A* at the Center of the Milky Way

Black holes are... black. Yes. They cannot be seen directly; if we "illuminate" them with a flashlight, the light does not reflect off the event horizon. It goes in and never comes out. Several years ago, at the center of our Milky Way, a very massive and compact object called Sagittarius A* was detected. This object could not be described by the standard models, so it was thought to be a black hole (currently, it is believed that there may be more than one black hole in the central region of our galaxy).

One way to estimate the mass and size of Sagittarius A* is by studying the elliptical orbits of the stars around it. We will assume that these orbits are described by Kepler's Laws.

In particular, we will approximate Kepler's third law in the form

$$\frac{T^2}{a^3} = \frac{4\pi^2}{G M} \quad (1)$$

where $T$ is the orbital period, $a$ is the length of the semi-major axis of the elliptical orbit, $M$ is the mass of the body around which the star orbits (in this case, Sagittarius A*), and $G$ is Newton's universal gravitational constant. Theoretical Problem 3 - LEVEL 1

One of the stars closest to Sagittarius A* is the star S2, whose orbital motion has the following characteristics

• $a = 840\ \text{UA} = 1{,}3\times10^{14}\ \text{m}$, Length of the semi-major axis • $T = 15$ years, Orbital period • $e = 0{,}989$, Eccentricity

where UA (astronomical unit) is $1\,\text{UA} = 150\times10^{9}$ m and $e$ is the eccentricity of the elliptical orbit $$e = \sqrt{1 - \frac{b^2}{a^2}} \quad (2)$$

with $b$ the length of the semi-minor axis. Another important orbital parameter is the distance $d$ to perihelion, the point on the orbit closest to the focus where the massive body is located, $$d = a(1 - e) \quad (3)$$

1a. Using the data from the orbit of S2, estimate the mass $M$ of Sagittarius A*.

1b. Indicate the length of the minor semi-axis $b$ and the distance to perihelion $d$ in the orbit of S2.

1c. Given that S2 can be regarded as a point as it moves in its orbit and that it does not collide with Sagittarius A*, give an upper bound for the radius of Sagittarius A*. That is, what value must the radius of Sagittarius A* not exceed? Note: An upper bound for a quantity $f$ is a value that is greater than $f$.

1d. Using the previous estimate, calculate the density that would correspond to Sagittarius A*.

PART 2. ??Or will it be too late??

We have decided to go on a space voyage. We know there is a black hole nearby, but we don't know how close. Suddenly, we feel strange things in our bodies... Have we crossed the event horizon? Will we be able to escape? Will it be too late? Theoretical Problem 3 - LEVEL 1 Let us consider a person in the gravitational field of a black hole, with their feet pointing toward the center of the black hole, as shown in the following figure.

Assuming that the gravitational field of the black hole can be described by Newton's law of gravitation, we find that different points of the body experience different forces, since they are at different distances from the black hole. Although all points of the body are accelerated toward the black hole, the feet are pulled with greater force than the head. Therefore, the person feels that the head and the feet are being pulled in opposite directions, and the body tends to stretch. This phenomenon is known as "spaghettification" because the body stretches and thins like a spaghetti noodle. To simplify the analysis, we model the human body as a segment of length $L$ situated along a line that passes through the center of the black hole. We assume that the center of the body is at a distance $r$ from the center of the black hole. See Figure.

2a. Give an expression for the gravitational acceleration $a$ experienced by the central point of the body and for the gravitational acceleration $a_A$ experienced by the extreme point of the body closest to the black hole indicated in the figure as A. Write them in terms of Newton's universal gravitational constant $G$, the mass of the black hole $M$, $r$, and $L$.

2b. Give an expression for the acceleration experienced by point A relative to that experienced by its midpoint. That is, write $$a_{0A} = a_A - a \quad (4)$$ in terms of $G$, $M$, $r$, and $L$. This relative acceleration is called tidal acceleration.

2c. Take the limit in which the body's length is much smaller than the distance to the black hole's center, $L \ll r$, to clearly determine the sign of the tidal acceleration. Indicate its direction. The expression $$\frac{1}{(1 \pm x)^2} \approx 1 \mp 2x \quad (5)$$, valid when $x \ll 1$, may be useful.

To understand the tidal effect that black holes exert on the body, let us consider two quite distinct black holes: Theoretical Problem 3 - 1st Level • AN1: Supermassive black hole - mass: $M_1 = 2\times10^{39}$ kg (one billion solar masses). - event horizon radius $R_1 = 3\times10^{12}$ m (30 billion kilometres).

• AN2: Stellar black hole - mass: $M_2 = 2\times10^{31}$ kg (10 solar masses). - event horizon radius: $R_2 = 3\times10^{4}$ m (30 kilometers).

2d. Assuming that when the tidal acceleration equals $10\ \frac{\text{N}}{\text{kg}}$, a person feels discomfort, calculate the distance from the centers of AN1 and AN2 at which this occurs. Assume that the person's height is $L = 2$ m.

PART 3. Gravitational Time Dilation

In General Relativity, gravity manifests itself through the curvature of space and time. This means, in particular, that time passes differently in regions with gravitational fields of different strengths—for example, near a black hole or far from one. The closer one is to a very massive object, the slower time passes. This effect arises from the constancy of the speed of light and is used every day, for example in the Global Positioning System (GPS). Let us suppose that at a distance $r$ from the center of a black hole, Schrödinger is with a cat (alive and outside the box). The cat has fleas. The cat scratches itself twice. At a very, very great distance from them and from the black hole is Einstein. Einstein is so far from the black hole that he practically does not feel its gravitational field. Both Schrödinger and Einstein measure the time that passes between the two times the cat scratches itself. The time that Schrödinger finds is $T_S$, and the time that Einstein finds is $T_E$. When they compare the two measurements, they find

$$T_E = \frac{1}{\sqrt{1 - \alpha\,\dfrac{2 M}{r}}}\, T_S \quad (6)$$

where $M$ is the mass of the black hole, $r$ is the distance at which Schrödinger is from the center of a black hole, and $\alpha$ is a constan

**Topic:** [[Astrophysics]], [[Gravitation]], [[Special Relativity]]
**Metodi:** [[Kepler's Laws (metodo)|Kepler's Laws]], [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Black Hole (object)|Black Hole]], [[Star (object)|Star]]
**Fonte:** [Testo (PDF) — p.41](https://drive.google.com/file/d/1pfQ0ZUmFLvRqD2yn1tMXdmobeizKuNTU/view)



<span class="atom-split" id="q04" data-atom="q04" data-title="Argentina 2020 — Quesito 4" data-tags="kg/prova,paese/Argentina,comp/Argent,cluster/Meccanica,topic/newtonian-mechanics,argomento/meccanica,difficolta/3,multidisciplina/mono"></span>

<div class="qlang-switch" data-default="es"></div>



Problema 1
N1
N2
a-
2
1,5
b-
2
1
c-
2
1,5
d-
2
1
e-
2
1
f-
3
g-
1

**Topic:** [[Newtonian Mechanics]]
**Metodi:** [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** —
**Fonte:** [Testo (PDF) — p.65](https://drive.google.com/file/d/1pfQ0ZUmFLvRqD2yn1tMXdmobeizKuNTU/view)


<div class="qlang-split" data-lang="it"></div>

Il problema 1
N1
N2
a-
2
1,5
b-
2
1
c-
2
1,5
d-
2
1
e-
2
1
f-
3
g-
1

**Topic:** [[Newtonian Mechanics]]
**Metodi:** [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** —
**Fonte:** [Testo (PDF) — p.65](https://drive.google.com/file/d/1pfQ0ZUmFLvRqD2yn1tMXdmobeizKuNTU/view)

<div class="qlang-split" data-lang="en"></div>

The problem is 1
N1
N2
a-
2
1,5
b-
2
1
c-
2
1,5
d-
2
1
e-
2
1
f-
3
g-
1

**Topic:** [[Newtonian Mechanics]]
**Metodi:** [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** —
**Fonte:** [Testo (PDF) — p.65](https://drive.google.com/file/d/1pfQ0ZUmFLvRqD2yn1tMXdmobeizKuNTU/view)



<span class="atom-split" id="q05" data-atom="q05" data-title="Argentina 2020 — Quesito 5" data-tags="kg/prova,paese/Argentina,comp/Argent,cluster/Meccanica,topic/newtonian-mechanics,argomento/meccanica,difficolta/3,multidisciplina/mono"></span>

<div class="qlang-switch" data-default="es"></div>



Problema 2
N1
N2
a-
1
0,5
b-
1,5
1
c-
2,5
1,5
d-
1,5
1
e-
2,5
1,5
f-
1
0,5
g-
0,5
h-
0,5
i-
3

**Topic:** [[Newtonian Mechanics]]
**Metodi:** [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** —
**Fonte:** [Testo (PDF) — p.65](https://drive.google.com/file/d/1pfQ0ZUmFLvRqD2yn1tMXdmobeizKuNTU/view)


<div class="qlang-split" data-lang="it"></div>

Problema 2
N1
N2
a-
1
0,5
b-
1,5
1
c-
2,5
1,5
d-
1,5
1
e-
2,5
1,5
f-
1
0,5
g-
0,5
h-
0,5
i-
3

**Topic:** [[Newtonian Mechanics]]
**Metodi:** [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** —
**Fonte:** [Testo (PDF) — p.65](https://drive.google.com/file/d/1pfQ0ZUmFLvRqD2yn1tMXdmobeizKuNTU/view)

<div class="qlang-split" data-lang="en"></div>

Problem 2
N1
N2
a-
1
0,5
b-
1,5
1
c-
2,5
1,5
d-
1,5
1
e-
2,5
1,5
f-
1
0,5
g-
0,5
h-
0,5
i-
3

**Topic:** [[Newtonian Mechanics]]
**Metodi:** [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** —
**Fonte:** [Testo (PDF) — p.65](https://drive.google.com/file/d/1pfQ0ZUmFLvRqD2yn1tMXdmobeizKuNTU/view)



<span class="atom-split" id="q06" data-atom="q06" data-title="Argentina 2020 — Quesito 6" data-tags="kg/prova,paese/Argentina,comp/Argent,cluster/Meccanica,topic/newtonian-mechanics,argomento/meccanica,difficolta/3,multidisciplina/mono"></span>

<div class="qlang-switch" data-default="es"></div>



PROBLEMA 3
PROBLEMA 3
NIVEL 1
NIVEL 2
1.a)
1
1.a)
1
1.b)
0,5 (0,25+0,25)
1.b)
0,5 (0,25+0,25)
1.c)
1,5 (dar algo si usan a o b)
1.c)
1,5 (dar algo si usan a o b)
1.d)
1
1.d)
1
2.a)
0,5
2.a)
0,5
2.b)
0,5
2.b)
0,5
2.c)
1
2.c)
0,5
2.d)
1
2.d)
0,5
3.a)
1
2.e)
1
3.b)
1
3.a)
0,5
3.c)
1
3.b)
0,5
3.d)
1
3.e)
1

**Topic:** [[Newtonian Mechanics]]
**Metodi:** [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** —
**Fonte:** [Testo (PDF) — p.66](https://drive.google.com/file/d/1pfQ0ZUmFLvRqD2yn1tMXdmobeizKuNTU/view)


<div class="qlang-split" data-lang="it"></div>

PROBLEMA 3
PROBLEMA 3
NIVEL 1
NIVEL 2
1.a)
1
1.a)
1
1.b)
0,5 (0,25+0,25)
1.b)
0,5 (0,25+0,25)
1.c)
1,5 (dare qualcosa se si usa a o b)
1.c)
1,5 (dare qualcosa se si usa a o b)
1.d)
1
1.d)
1
2.a)
0,5
2.a)
0,5
2.b)
0,5
2.b)
0,5
2.c)
1
2.c)
0,5
2.d)
1
2.d)
0,5
3.a)
1
2.e)
1
3.b)
1
3.a)
0,5
3.c)
1
3.b)
0,5
3.d)
1
3.e)
1

**Topic:** [[Newtonian Mechanics]]
**Metodi:** [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** —
**Fonte:** [Testo (PDF) — p.66](https://drive.google.com/file/d/1pfQ0ZUmFLvRqD2yn1tMXdmobeizKuNTU/view)

<div class="qlang-split" data-lang="en"></div>

Problem 3 is that
Problem 3 is that
Level 1
Level 2
1.a)
1
1.a)
1
1.b)
0,5 (0,25+0,25)
1.b)
0,5 (0,25+0,25)
1.c)
1.5 (give something if you use a or b)
1.c)
1.5 (give something if you use a or b)
1.d)
1
1.d)
1
2.a)
0,5
2.a)
0,5
2.b)
0,5
2.b)
0,5
2.c)
1
2.c)
0,5
2.d)
1
2.d)
0,5
3.a)
1
2.e)
1
3.b)
1
3.a)
0,5
3.c)
1
3.b)
0,5
3.d)
1
3.e)
1

**Topic:** [[Newtonian Mechanics]]
**Metodi:** [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** —
**Fonte:** [Testo (PDF) — p.66](https://drive.google.com/file/d/1pfQ0ZUmFLvRqD2yn1tMXdmobeizKuNTU/view)
