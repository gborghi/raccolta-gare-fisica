---
title: Spagna 2021
tipo: prova
tags:
  - kg/prova
  - anno/2021
  - paese/Spagna
  - comp/Spagna
  - cluster/Meccanica
description: >-
  Spagna 2021: 3 quesiti. Argomenti principali: Astrophysics, Newtonian
  Mechanics, Electrostatics.
---
<div class="atom-reader" data-prova="2021-32_oaf_2021_prueba_teorica"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="Spagna 2021 — Quesito 1" data-tags="kg/prova,paese/Spagna,comp/Spagna,cluster/Meccanica,object/star,object/planet,topic/newtonian-mechanics,topic/astrophysics"></span>

<div class="qlang-switch" data-default="es"></div>



P1. Dos puestas de sol consecutivas
Una enamorada pareja se encuentra al pie de un lujoso hotel,
en la orilla de una idílica playa situada en el círculo ecuatorial
terrestre, cuando, al atardecer, observan una bella estampa de la
puesta de sol sobre un mar en calma (Fig. 1).
Una de las atracciones que presenta este lujoso hotel es la
posibilidad de poder observar una segunda puesta de sol. Para
facilitar este capricho astronómico el hotel sitúa la puerta de acceso
de un ascensor justo al pie de la playa. Para dar cumplida
satisfacción a este evento, la feliz pareja, inmediatamente después
de observar la primera puesta de Sol, toma el ascensor y se dirigen
a la terraza del hotel, situada a una altura $H = 20\ \text{m}$, donde esperan poder ver por segunda vez tan excitante
escena. Por simplicidad, vamos a considerar que el ascensor sube con una velocidad constante $v = 0{,}8\ \text{m/s}$.
Debido a la rotación terrestre, con velocidad angular $\omega$, la Tierra gira un pequeño ángulo $\theta$ que
provoca, tras la primera puesta de sol, la aparición de una sombra de altura $h$ sobre la fachada del hotel, tal
como muestra la figura 2. Para simplificar la situación descrita, supongamos que los rayos del Sol inciden en
paralelo al plano del círculo ecuatorial terrestre.
a)
Calcula el tiempo que tarda el ascensor en llegar a la terraza del edificio.
b)
Obtén la expresión de la altura $h$ de la sombra proyectada por la Tierra sobre la fachada del hotel en
función de $R$, $\omega$ y $t$.
c)
Determina si la pareja llegará a tiempo a la terraza para ver una segunda puesta de sol.
El equipo técnico del hotel decide mejorar la atracción incorporando un sistema de control del
ascensor que permita su ascenso simultáneamente a la sombra proyectada sobre el mismo, de forma que los
enamorados viajeros a bordo del ascensor puedan disfrutar de una prolongada puesta de sol que dure hasta
que el ascensor llegue a la terraza.
d)
A partir de la expresión obtenida en b), calcula, en función de $R$, $\omega$ y $t$, la velocidad a la que debería
ascender el ascensor para seguir la sombra del sol sobre la fachada del hotel.

Fig. 1

Fig. 2

Dado que el ángulo de giro $\theta$ de la Tierra durante la subida del ascensor es pequeño, las funciones
$\text{sen}\,\theta$ y $\cos\theta$ se pueden aproximar del siguiente modo:
$\text{sen}\,\theta \approx \theta$; $\cos\theta \approx 1$.
e)
Aplica la aproximación propuesta para simplificar la expresión de la velocidad obtenida en el apartado
d).
f)
A partir del resultado anterior deduce con qué aceleración debe ascender el ascensor para seguir la
sombra. ¿Qué tipo de movimiento debe describir el ascensor?
g)
¿Según los resultados de los apartados e) y f), ¿cuánto tiempo disfrutará la enamorada pareja de la
puesta de sol desde que el ascensor empieza a ascender hasta que llegan a la terraza del hotel?

Datos: - Radio de la Tierra $R_T = 6{,}37 \times 10^6\ \text{m}$.

P1. Solución
a) El ascensor sube con velocidad constante, de modo que tardará un tiempo $t_1$ en llegar a la terraza,

$$v = \frac{H}{t_1} \quad\Rightarrow\quad t_1 = \frac{H}{v} = \frac{20}{0{,}8} \quad\Rightarrow\quad t_1 = 25\ \text{s}$$

b) Según la figura 2, del triángulo rectángulo de ángulo $\theta$ que tiene por catetos $R$ y el rayo del Sol tangente a
la superficie de la Tierra, se deduce

$$\cos\theta = \frac{R}{R+h} \quad\Rightarrow\quad h = R\left(\frac{1}{\cos\theta} - 1\right)$$

Sustituyendo $\theta = \omega t$,

$$h = R\left(\frac{1}{\cos\omega t} - 1\right) \quad (1)$$

c) Durante el tiempo $t_1$ que el ascensor tarda en llegar a la terraza del hotel, la sombra del sol alcanzará una
altura

$$h = 6{,}371\cdot10^6\left(\frac{1}{\cos\left(\frac{2\pi}{24\cdot3600}\,25\right)} - 1\right) \quad\Rightarrow\quad h = 10{,}52\ \text{m}$$

Esta altura es inferior a la altura de la terraza del hotel, de modo que la pareja sí llegará a tiempo para
observar la segunda puesta de Sol.
d) Para seguir la puesta de sol, el ascensor deberá ascender con la misma velocidad que asciende la sombra,
que podemos obtener a partir de la ecuación (1),

$$v(t) = \frac{dh}{dt} \quad\Rightarrow\quad v(t) = \frac{R\omega\,\text{sen}(\omega t)}{\cos^2(\omega t)}$$

e) Con la aproximación propuesta podemos obtener una expresión de la velocidad más simple,

$$v(t) = R\omega^2 t \quad (2)$$

f) A partir de la expresión (2) podemos obtener la aceleración como

$$a(t) = \frac{dv}{dt} \quad\Rightarrow\quad a(t) = R\omega^2$$

La expresión obtenida indica que la aceleración es constante, por lo que el ascensor debe ascender con un
movimiento uniformemente acelerado.
g) Como el ascensor sube con movimiento uniformemente acelerado, el tiempo $t_2$ que tarda en subir hasta la
terraza del edifico, a una altura $H$, estará determinado por

$$H = \frac{1}{2}at_2^2 = \frac{1}{2}R\omega^2 t_2^2 \quad\Rightarrow\quad t_2 = \sqrt{\frac{2H}{R\omega^2}} = \sqrt{\frac{2\cdot20}{6{,}371\cdot10^6\left(\frac{2\pi}{24\cdot3600}\right)^2}} \quad\Rightarrow\quad t_2 = 34{,}45\ \text{s}$$

Así que los enamorados disfrutarán de algo más de medio minuto para proceder a su declaración de amor,
tiempo que, en términos físicos, no se puede determinar si es o no suficiente. Para que este tiempo fuera
más prolongado sería necesario añadir plantas al edifico o frenar la rotación del Sol, algo que solo está al
alcance de parejas verdaderamente enamoradas.

<!--fig:start-->
![[_attachments/2021 32_oaf_2021_prueba_teorica/2021 32_oaf_2021_prueba_teorica_p2_f1.png]]
*geometria ombra Terra-Sole hotel*
<!--fig:end-->

**Topic:** [[Newtonian Mechanics]], [[Astrophysics]]
**Metodi:** [[Kinematic Equations (metodo)|Kinematic Equations]], [[Small-Angle Approximation (metodo)|Small-Angle Approximation]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Star (object)|Star]], [[Planet (object)|Planet]]
**Fonte:** [Testo (PDF) — p.2](https://drive.google.com/file/d/1pD5KB2u80zsdaQa50HV8UM6DFFMHz40X/view)


<div class="qlang-split" data-lang="it"></div>

P1. Due tramonti consecutivi Una coppia innamorata si trova ai piedi di un lussuoso hotel, sulla riva di una spiaggia idilliaca situata sul cerchio equatoriale terrestre, quando, al tramonto, osserva una bella scena del tramonto sul mare calmo (Fig. 1). Una delle attrazioni offerte da questo lussuoso hotel è la possibilità di osservare un secondo tramonto. Per agevolare questa capricciosa esigenza astronomica, l'hotel colloca la porta d'accesso di un ascensore proprio ai piedi della spiaggia. Per soddisfare appieno questa esigenza, la felice coppia, subito dopo aver osservato il primo tramonto, prende l'ascensore e si dirige verso la terrazza dell'hotel, situata a un'altezza $H = 20\ \text{m}$, dove spera di poter vedere per la seconda volta una scena così emozionante. Per semplicità, supporremo che l'ascensore salga con una velocità costante $v = 0{,}8\ \text{m/s}$. A causa della rotazione terrestre, con velocità angolare $\omega$, la Terra ruota di un piccolo angolo $\theta$ che, dopo il primo tramonto, provoca l'apparizione di un'ombra di altezza $h$ sulla facciata dell'hotel, come mostra la figura 2. Per semplificare la situazione descritta, supponiamo che i raggi del Sole incidano parallelamente al piano del cerchio equatoriale terrestre.
a)
Calcola il tempo che impiega l'ascensore per raggiungere la terrazza dell'edificio.
b)
Ottieni l'espressione dell'altezza $h$ dell'ombra proiettata dalla Terra sulla facciata dell'hotel in funzione di $R$, $\omega$ e $t$.
c)
Determina se la coppia arriverà in tempo sulla terrazza per vedere un secondo tramonto. Il team tecnico dell'hotel decide di migliorare l'attrazione incorporando un sistema di controllo dell'ascensore che consenta la sua salita simultaneamente all'ombra proiettata su di esso, in modo che gli innamorati viaggiatori a bordo dell'ascensore possano godersi un tramonto prolungato che duri fino a quando l'ascensore non raggiunga la terrazza.
d)
A partire dall'espressione ottenuta in b), calcola, in funzione di $R$, $\omega$ e $t$, la velocità con cui l'ascensore dovrebbe salire per seguire l'ombra del sole sulla facciata dell'hotel.

Fig. 1

Fig. 2

Poiché l'angolo di rotazione $\theta$ della Terra durante la salita dell'ascensore è piccolo, le funzioni $\text{sen}\,\theta$ e $\cos\theta$ possono essere approssimate nel modo seguente: $\text{sen}\,\theta \approx \theta$; $\cos\theta \approx 1$.
e)
Applica l'approccio proposto per semplificare l'espressione della velocità ottenuta nella sezione
d).
f) A partire dal risultato precedente, deduci con quale accelerazione l'ascensore deve salire per seguire l'ombra. Che tipo di moto deve descrivere l'ascensore? g) Secondo i risultati delle sezioni e) e f), quanto tempo godrà la coppia innamorata del tramonto da quando l'ascensore inizia a salire fino a quando arrivano sulla terrazza dell'hotel?

Dati: - Raggio della Terra $R_T = 6{,}37 \times 10^6\ \text{m}$.

P1. Soluzione
a) L'ascensore sale a velocità costante, per cui impiegherà un tempo $t_1$ per arrivare sulla terrazza,

$$v = \frac{H}{t_1} \quad\Rightarrow\quad t_1 = \frac{H}{v} = \frac{20}{0{,}8} \quad\Rightarrow\quad t_1 = 25\ \text{s}$$

b) Secondo la figura 2, del triangolo rettangolo con angolo $\theta$, che ha come cateti $R$ e il raggio del Sole tangente a
La superficie della Terra si deduce

$$\cos\theta = \frac{R}{R+h} \quad\Rightarrow\quad h = R\left(\frac{1}{\cos\theta} - 1\right)$$

Sostituendo $\theta = \omega t$,

$$h = R\left(\frac{1}{\cos\omega t} - 1\right) \quad (1)$$

c) Durante il tempo $t_1$ che l'ascensore impiega per raggiungere la terrazza dell'hotel, l'ombra del sole raggiungerà una
altezza

$$h = 6{,}371\cdot10^6\left(\frac{1}{\cos\left(\frac{2\pi}{24\cdot3600}\,25\right)} - 1\right) \quad\Rightarrow\quad h = 10{,}52\ \text{m}$$

Questa altezza è inferiore all'altezza della terrazza dell'hotel, quindi la coppia arriverà sì in tempo per osservare il secondo tramonto.
d) Per seguire il tramonto, l'ascensore dovrà salire alla stessa velocità con cui sale l'ombra,
che possiamo ottenere a partire dall'equazione (1),

$$v(t) = \frac{dh}{dt} \quad\Rightarrow\quad v(t) = \frac{R\omega\,\text{sen}(\omega t)}{\cos^2(\omega t)}$$

e) Con l'approccio proposto possiamo ottenere un'espressione della velocità più semplice,

$$v(t) = R\omega^2 t \quad (2)$$

f) A partire dall'espressione (2), possiamo ottenere l'accelerazione come

$$a(t) = \frac{dv}{dt} \quad\Rightarrow\quad a(t) = R\omega^2$$

L'espressione ottenuta indica che l'accelerazione è costante, per cui l'ascensore deve salire con un moto uniformemente accelerato. g) Poiché l'ascensore sale con un moto uniformemente accelerato, il tempo $t_2$ che impiega per salire fino alla terrazza dell'edificio, a un'altezza $H$, sarà determinato da

$$H = \frac{1}{2}at_2^2 = \frac{1}{2}R\omega^2 t_2^2 \quad\Rightarrow\quad t_2 = \sqrt{\frac{2H}{R\omega^2}} = \sqrt{\frac{2\cdot20}{6{,}371\cdot10^6\left(\frac{2\pi}{24\cdot3600}\right)^2}} \quad\Rightarrow\quad t_2 = 34{,}45\ \text{s}$$

Dunque, gli innamorati avranno a disposizione poco più di mezzo minuto per procedere alla propria dichiarazione d'amore; un tempo che, in termini fisici, non si può stabilire se sia o meno sufficiente. Per rendere questo tempo più lungo, sarebbe necessario aggiungere piante all'edificio oppure rallentare la rotazione del Sole: una cosa che è alla portata solo delle coppie veramente innamorate.

<!--fig:start-->
![[_attachments/2021 32_oaf_2021_prueba_teorica/2021 32_oaf_2021_prueba_teorica_p2_f1.png]]
*geometria dell'ombra Terra-Sole hotel*
<!--fig:end-->

**Topic:** [[Newtonian Mechanics]], [[Astrophysics]]
**Metodi:** [[Kinematic Equations (metodo)|Kinematic Equations]], [[Small-Angle Approximation (metodo)|Small-Angle Approximation]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Star (object)|Star]], [[Planet (object)|Planet]]
**Fonte:** [Testo (PDF) — p.2](https://drive.google.com/file/d/1pD5KB2u80zsdaQa50HV8UM6DFFMHz40X/view)

<div class="qlang-split" data-lang="en"></div>

P1. Two consecutive sunsets

A romantic couple finds themselves at the base of a luxurious hotel, on the shore of an idyllic beach located on Earth's equatorial circle, when, at sunset, they observe a beautiful scene of the sun setting over a calm sea (Fig. 1).

One of the attractions offered by this luxurious hotel is the possibility of witnessing a second sunset. To facilitate this astronomical whim, the hotel positions the elevator entrance exactly at the base of the beach. In order to fully enjoy this event, the happy couple immediately after observing the first sunset takes the elevator and heads toward the hotel's rooftop terrace, located at a height $H = 20\ \text{m}$, where they hope to witness the same exciting scene for a second time. For simplicity, we assume that the elevator ascends with constant speed $v = 0{,}8\ \text{m/s}$.

Due to Earth's rotation, with angular velocity $\omega$, the Earth rotates through a small angle $\theta$ which causes, after the first sunset, the appearance of a shadow of height $h$ on the hotel's façade, as shown in Fig. 2. To simplify the described situation, assume that sunlight rays are parallel to the plane of Earth's equatorial circle.

a)
Calculate the time it takes for the elevator to reach the rooftop terrace of the building.

b)
Obtain the expression for the height $h$ of the shadow projected by Earth onto the hotel's façade, as a function of $R$, $\omega$ and $t$.

c)
Determine whether the couple will arrive in time to see a second sunset from the terrace.
The hotel's technical team decides to improve the attraction by incorporating an elevator control system that allows the elevator to ascend simultaneously with the shadow projected onto it, so that the enamored travelers aboard the elevator can enjoy an extended sunset lasting until the elevator reaches the terrace.

d)
Based on the expression obtained in b), calculate, in terms of $R$, $\omega$ and $t$, the velocity at which the elevator should ascend to follow the sun's shadow on the hotel façade.

Fig. 1
Fig. 2

Given that the Earth's rotation angle $\theta$ during the elevator’s ascent is small, the functions
$\text{sen}\,\theta$ and $\cos\theta$ can be approximated as follows:
$\text{sen}\,\theta \approx \theta$; $\cos\theta \approx 1$.

e)
Apply the proposed approximation to simplify the velocity expression obtained in part d).

f)
From the previous result, deduce with what acceleration the elevator must ascend to follow the shadow. What type of motion should the elevator perform?

g)
According to the results from parts e) and f), how long will the enamored couple enjoy the sunset, from the moment the elevator begins ascending until they reach the hotel terrace?

Data: - Earth's radius $R_T = 6{,}37 \times 10^6\ \text{m}$.

P1. Solution
a) The elevator ascends at constant velocity, so it will take a time $t_1$ to reach the terrace,

$$v = \frac{H}{t_1} \quad\Rightarrow\quad t_1 = \frac{H}{v} = \frac{20}{0{,}8} \quad\Rightarrow\quad t_1 = 25\ \text{s}$$

b) According to Figure 2, from the right triangle with angle $\theta$ whose legs are $R$ and the ray of sunlight tangent to Earth's surface, it follows that

$$\cos\theta = \frac{R}{R+h} \quad\Rightarrow\quad h = R\left(\frac{1}{\cos\theta} - 1\right)$$

Substituting $\theta = \omega t$,

$$h = R\left(\frac{1}{\cos\omega t} - 1\right) \quad (1)$$

c) During the time $t_1$ that the elevator takes to reach the hotel's rooftop, the shadow of the Sun will have risen to a height

$$h = 6{,}371\cdot10^6\left(\frac{1}{\cos\left(\frac{2\pi}{24\cdot3600}\,25\right)} - 1\right) \quad\Rightarrow\quad h = 10{,}52\ \text{m}$$

This height is less than the height of the hotel's rooftop, so the couple will indeed arrive in time to observe the second sunset.

d) To follow the sunset, the elevator must ascend at the same speed as the shadow's ascent, which we can obtain from equation (1):

$$v(t) = \frac{dh}{dt} \quad\Rightarrow\quad v(t) = \frac{R\omega\,\text{sen}(\omega t)}{\cos^2(\omega t)}$$

e) With the proposed approximation, we can obtain a simpler expression for velocity:

$$v(t) = R\omega^2 t \quad (2)$$

f) From equation (2), we can determine acceleration as

$$a(t) = \frac{dv}{dt} \quad\Rightarrow\quad a(t) = R\omega^2$$

The obtained expression indicates that the acceleration is constant, so the elevator must ascend with uniformly accelerated motion.

g) Since the elevator ascends with uniformly accelerated motion, the time $t_2$ it takes to reach the rooftop at height $H$ is determined by

$$H = \frac{1}{2}at_2^2 = \frac{1}{2}R\omega^2 t_2^2 \quad\Rightarrow\quad t_2 = \sqrt{\frac{2H}{R\omega^2}} = \sqrt{\frac{2\cdot20}{6{,}371\cdot10^6\left(\frac{2\pi}{24\cdot3600}\right)^2}} \quad\Rightarrow\quad t_2 = 34{,}45\ \text{s}$$

Thus, the couple will enjoy more than half a minute to proceed with their declaration of love—time that, from a physical standpoint, cannot be determined as sufficient or not. To extend this time further would require adding more floors to the building or slowing down the Sun's rotation, something only truly in love couples could achieve.

<!--fig:start-->
![[_attachments/2021 32_oaf_2021_prueba_teorica/2021 32_oaf_2021_prueba_teorica_p2_f1.png]]
*geometry of Earth-Sun shadow hotel*
<!--fig:end-->
**Topic:** [[Newtonian Mechanics]], [[Astrophysics]]
**Metodi:** [[Kinematic Equations (metodo)|Kinematic Equations]], [[Small-Angle Approximation (metodo)|Small-Angle Approximation]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Star (object)|Star]], [[Planet (object)|Planet]]



<span class="atom-split" id="q02" data-atom="q02" data-title="Spagna 2021 — Quesito 2" data-tags="kg/prova,paese/Spagna,comp/Spagna,cluster/Meccanica,object/black-hole,object/star,object/planet,topic/gravitation,topic/astrophysics,topic/newtonian-mechanics"></span>

<div class="qlang-switch" data-default="es"></div>



P2. La cazadora de agujeros negros
Los agujeros negros son objetos astrofísicos que concentran una masa tan grande que ni siquiera la luz
puede escapar del campo gravitatorio que generan. Esta propiedad hace que sean invisibles y por lo tanto
muy difíciles de detectar, salvo por sus efectos gravitatorios, ya que gobiernan la dinámica de las estrellas
que orbitan en su entorno. Los agujeros negros parecen emitir diferentes formas de radiación, realmente
originada por la materia que “cae” en ellos.
Sagittarius A* es un objeto compacto y brillante en ondas
de radio en el centro de la Vía Láctea, a 26 mil años-luz del
sistema solar. Sagittarius A fue descubierto en 1931 por Karl
Jansky, y consiste en diferentes fuentes de ondas de radio
superpuestas, que en 1974 fueron resueltas, siendo Sagittarius
A* la denominación que recibió la más intensa y compacta de
todas ellas.
Sagittarius A* se encuentra en el foco de las órbitas de
varias estrellas, cuyos movimientos orbitales fueron analizados
durante más de 16 años por Andrea Ghez y Reinhard Genzel.
En la figura 1 se muestran las órbitas aparentes1 de seis de estas
estrellas.
Las observaciones de Ghez y Genzel han revelado la
existencia de un objeto invisible y extremadamente pesado,
compatible con un agujero negro supermasivo, que atrae a
dichas estrellas de forma que orbitan a su alrededor a increíbles
velocidades. Andrea Ghez obtuvo, junto a Reinhard Genzel, el
premio Nobel en Física en 2020 por su investigación pionera
que ha permitido descubrir este agujero negro supermasivo, que
se encuentra en el centro de la Vía Láctea, siendo la cuarta
mujer en recibir este premio desde su instauración2.
Vamos a suponer de forma simplificada que se puede
aplicar la dinámica newtoniana a las órbitas de las estrellas que
rodean Sagittarius A*, de modo que no es necesario introducir
correcciones de Relatividad General.
a)
Expresa la tercera ley de Kepler en función de la masa $M$ del objeto central. Para ello puedes suponer
órbitas circulares.
Vamos a centrar nuestra atención en las estrellas S1 y S2, cuyos datos se indican al final. Sus órbitas son
elipses muy excéntricas3, cuyo semieje mayor equivale al radio orbital promedio.
b)
A partir de los datos de las órbitas de S1 y S2, comprueba que cumplen la tercera ley de Kepler.
_______________________________________________________________________________________
(1)
La órbita aparente es la trayectoria de la estrella que se observa desde la Tierra, es decir, la proyección de la orbita sobre el
plano perpendicular a nuestra línea de visión.
(2)
Andrea Ghez comparte la mitad del premio Nobel con Reinhard Genzel. La otra mitad del premio Nobel le corresponde a
Roger Penrose por el hallazgo de que la formación de agujeros negros es una consecuencia directa de la teoría general de la
relatividad de Albert Einstein.
(3)
La excentricidad de una órbita se relaciona con las distancias al afelio, $r_A$, y al perihelio, $r_P$, en la forma

$$e = \frac{r_A - r_P}{r_A + r_P}$$

Fig. 2: Andrea Ghez

https://en.wikipedia.org/wiki/Sagittarius_A*
Fig. 1

c)
Calcula la masa $M_*$ del objeto central, responsable del movimiento de las estrellas S1 y S2.
Las dimensiones del objeto “central” no son conocidas, pero se han acotado a una esfera de radio
$R_* = 2{,}2\cdot10^7\ \text{km}$.
d)
Calcula la aceleración de la gravedad que observaríamos en un punto en el borde de dicha distribución
de masa, supuesta esférica, en unidades de $g$, la aceleración de la gravedad en la superficie terrestre.
e)
¿Cuál sería la velocidad de escape correspondiente a dicho objeto en unidades de la velocidad de la luz
en vacío, $c$?
Cuando un objeto no puntual está sometido a la acción gravitatoria de otro aparecen sobre él lo que se
denominan fuerzas de marea, debidas a la diferencia de las fuerzas gravitatorias que experimentaría una
masa $m$ en diferentes posiciones de la superficie del objeto no puntual4. Se definen como la diferencia entre
la fuerza que actúa sobre la masa $m$ en un punto de la superficie del objeto no puntual menos la fuerza que
actuaría sobre dicha masa si estuviera situada en el punto central del objeto.
La situación simplificada se ilustra en la figura 3.
Consideraremos los puntos A y B, en la superficie del
objeto de radio $R$ sobre el que actúa la acción gravitatoria
de la masa $M$ (que podemos considerar puntual); C es el
centro del objeto, a distancia $r$ de la masa $M$; A el punto
de la superficie más próximo a la masa $M$ y B el más
alejado. Todos los puntos están alineados.
f)
Calcula5 la fuerza de marea para una masa $m$ colocada en los puntos A y B, en función de $r$, $R$ y $M$,
indicando su módulo, dirección y sentido.
g)
Determina la relación entre la fuerza de marea que actúa sobre el punto A de la Tierra debido a la
acción combinada del Sol y la Luna cuando los tres se encuentran perfectamente alineados y la fuerza de
marea que experimentaría dicho punto A en la Tierra si ésta se encontrara colocada en el perihelio de la
órbita de la estrella S2 alrededor de Sagittarius A*.

Datos:
- Excentricidad de la órbita de S1, $e_1 = 0{,}5560$
- Excentricidad de la órbita de S2, $e_2 = 0{,}8843$
- Periodo orbital de S1, $T_1 = 166\ \text{años}$
- Periodo orbital de S2, $T_2 = 16{,}1\ \text{años}$
- Distancia al perihelio de S1, $r_{P1} = 2160{,}7\ \text{UA}$
- Distancia al perihelio de S2, $r_{P2} = 118{,}4\ \text{UA}$
- Unidad astronómica, $1\ \text{UA} = 1{,}5\cdot10^{11}\ \text{m}$
- Velocidad de la luz en el vacío, $c = 3\cdot10^8\ \text{m/s}$
- Masa del Sol, $M_\odot = 1{,}99\cdot10^{30}\ \text{kg}$
- Masa de la Luna, $M_L = 7{,}34\cdot10^{22}\ \text{kg}$
- Distancia Sol-Tierra, $r_S = 1\ \text{UA}$
- Distancia Luna-Tierra, $r_L = 3{,}844\cdot10^5\ \text{km}$
- Constante gravitatoria $G = 6{,}67\cdot10^{-11}\ \text{N m}^2\text{kg}^{-2}$
- Radio de la Tierra $R_T = 6{,}37\times10^6\ \text{m}$
________________________________________________________________________________________
(4)
Las fuerzas de marea provocan las mareas en la Tierra, son responsables de que siempre veamos la misma cara de la Luna y
frenan de forma continua la rotación de la Tierra. Si las fuerzas de marea sobre un objeto sólido son muy grandes, podrían
producir su ruptura.
(5)
 Dado que en general se cumplirá que $r \gg R$, puedes utilizar las aproximaciones:

$$\frac{1}{(1-R/r)^2} \approx 1 + 2\frac{R}{r}; \qquad \frac{1}{(1+R/r)^2} \approx 1 - 2\frac{R}{r}$$

Fig. 3

P2. Solución
a) Suponiendo órbitas circulares de radio $r$ podemos igualar la fuerza centrípeta con la fuerza gravitatoria,

$$G\frac{Mm}{r^2} = m\frac{v^2}{r}$$

El periodo de la órbita $T$ lo podemos relacionar con la velocidad orbital y la longitud de la circunferencia,

$$T = \frac{2\pi r}{v}$$

De donde, si despejamos $v$ y sustituimos en la expresión de la fuerza centrípeta, obtenemos,

$$G\frac{M}{r^2} = \frac{\left(\frac{2\pi r}{T}\right)^2}{r} \quad\Rightarrow\quad \frac{T^2}{r^3} = \frac{4\pi^2}{GM}$$

Para órbitas elípticas, esta relación se convierte en

$$\frac{T^2}{a^3} = \frac{4\pi^2}{GM} \quad (1)$$

Siendo $a$ el semieje mayor de la órbita (que coincide con el radio orbital medio).
b) Para comprobar la ley de Kepler utilizando los datos de las órbitas S1 y S2 calculamos el cuadrado del
periodo orbital dividido por el cubo del semieje mayor de la órbita. Este cociente debe ser constante. A
partir de los datos de la excentricidad orbital, $e$, y distancia al perihelio, $r_P$, calculamos la distancia al
afelio, $r_A$,

$$r_A = r_P\frac{1+e}{1-e}$$

Sustituyendo los datos de la tabla para la excentricidad de S1 y S2 obtenemos

$$r_{A1} = 3{,}5\,r_{P1}; \qquad r_{A2} = 16{,}3\,r_{P2}$$

De modo que el semieje mayor de sus órbitas será

$$a_1 = \frac{1}{2}(r_{A1} + r_{P1}) = 2{,}25\,r_{P1} = 4861{,}58\ \text{UA}$$

$$a_2 = \frac{1}{2}(r_{A2} + r_{P2}) = 8{,}65\,r_{P2} = 1024{,}16\ \text{UA}$$

Se comprueba que

$$\frac{T_1^2}{a_1^3} = \frac{T_2^2}{a_2^3} \cong 2{,}4\cdot10^{-7}\ \text{años}^2/\text{UA}^3 \quad (2)$$

Por lo que podemos concluir que se cumple la Ley de Kepler para las órbitas de S1 y S2.
c) Para calcular la masa $M_*$ del objeto central, la despejamos de la expresión (1) de la ley de Kepler que
hemos obtenidos en el apartado a) y sustituimos por el valor obtenido en (2)

$$M_* = \frac{4\pi^2}{G}\left(\frac{T^2}{a^3}\right)^{-1} = \frac{4\pi^2}{6{,}67\cdot10^{-11}}(2{,}4\cdot10^{-7})^{-1} \quad\Rightarrow\quad M_* = 8{,}35\cdot10^{36}\ \text{kg} = 4{,}18\cdot10^6\,M_\odot$$

<!--fig:start-->
![[_attachments/2021 32_oaf_2021_prueba_teorica/2021 32_oaf_2021_prueba_teorica_p5_f2.png]]
*orbite stelle intorno a Sagittario A
<!--fig:end-->
<!--fig:start-->
![[_attachments/2021 32_oaf_2021_prueba_teorica/2021 32_oaf_2021_prueba_teorica_p6_f3.png]]
*massa M e punti A B superficie terrestre*
<!--fig:end-->

**Topic:** [[Gravitation]], [[Astrophysics]], [[Newtonian Mechanics]]
**Metodi:** [[Kepler's Laws (metodo)|Kepler's Laws]], [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Black Hole (object)|Black Hole]], [[Star (object)|Star]], [[Planet (object)|Planet]]
**Fonte:** [Testo (PDF) — p.5](https://drive.google.com/file/d/1pD5KB2u80zsdaQa50HV8UM6DFFMHz40X/view)


<div class="qlang-split" data-lang="it"></div>

P2. La cacciatrice di buchi neri. I buchi neri sono oggetti astrofisici che concentrano una massa così grande che nemmeno la luce può sfuggire al campo gravitazionale da essi generato. Questa proprietà li rende invisibili e quindi molto difficili da rilevare, salvo che per i loro effetti gravitazionali, poiché essi governano la dinamica delle stelle che orbitano nel loro ambiente. I buchi neri sembrano emettere diverse forme di radiazione, in realtà originata dalla materia che "cade" al loro interno. Sagittarius A* è un oggetto compatto e luminoso alle onde radio al centro della Via Lattea, a 26.000 anni luce dal Sistema Solare. Sagittarius A fu scoperto nel 1931 da Karl Jansky e consiste in diverse sorgenti di onde radio sovrapposte, le quali nel 1974 furono risolte; Sagittarius A* è la denominazione assegnata a quella più intensa e compatta di tutte. Sagittarius A* si trova nel fuoco delle orbite di diverse stelle, i cui moti orbitali furono analizzati per più di 16 anni da Andrea Ghez e Reinhard Genzel. Nella figura 1 sono mostrate le orbite apparenti1 di sei di queste stelle. Le osservazioni di Ghez e Genzel hanno rivelato l'esistenza di un oggetto invisibile ed estremamente massiccio, compatibile con un buco nero supermassiccio, il quale attrae tali stelle in modo che queste orbitino attorno a esso a velocità incredibili. Andrea Ghez ottenne, insieme a Reinhard Genzel, il premio Nobel per la Fisica nel 2020 per la sua ricerca pionieristica che ha permesso di scoprire questo buco nero supermassiccio, situato al centro della Via Lattea; ella è stata la quarta donna a ricevere questo premio dalla sua istituzione2. Supponiamo in modo semplificato che si possa applicare la dinamica newtoniana alle orbite delle stelle che circondano Sagittarius A*, cosicché non sia necessario introdurre correzioni della Relatività Generale.
a)
Esprimi la terza legge di Keplero in funzione della massa $M$ dell'oggetto centrale. A tal fine, puoi supporre orbite circolari. Concentreremo la nostra attenzione sulle stelle S1 e S2, i cui dati sono indicati alla fine. Le loro orbite sono ellissi molto eccentriche3, il cui semiasse maggiore equivale al raggio orbitale medio.
b)
A partire dai dati delle orbite di S1 e S2, verifica che esse soddisfino la terza legge di Keplero. _______________________________________________________________________________________ (1) L'orbita apparente è la traiettoria della stella osservata dalla Terra, cioè la proiezione dell'orbita sul piano perpendicolare alla nostra linea di vista. (2) Andrea Ghez condivide metà del premio Nobel con Reinhard Genzel. L'altra metà del premio Nobel spetta a Roger Penrose per la scoperta che la formazione dei buchi neri è una conseguenza diretta della teoria della relatività generale di Albert Einstein. (3) L'eccentricità di un'orbita è legata alle distanze dall'afelio, $r_A$, e dal perielio, $r_P$, nella forma

$$e = \frac{r_A - r_P}{r_A + r_P}$$

Fig. 2: Andrea Ghez

https://en.wikipedia.org/wiki/Sagittarius_A* Fig. 1

c)
Calcola la massa $M_*$ dell'oggetto centrale, responsabile del moto delle stelle S1 e S2. Le dimensioni dell'oggetto "centrale" non sono note, ma sono state delimitate entro una sfera di raggio $R_* = 2{,}2\cdot10^7\ \text{km}$.
d)
Calcola l'accelerazione di gravità che osserveremmo in un punto sul bordo di tale distribuzione di massa, supposta sferica, in unità di $g$, l'accelerazione di gravità sulla superficie terrestre.
e)
Quale sarebbe la velocità di fuga corrispondente a detto oggetto, in unità di velocità della luce nel vuoto, $c$? Quando un oggetto non puntiforme è sottoposto all'azione gravitazionale di un altro, su di esso compaiono quelle che vengono chiamate forze di marea, dovute alla differenza delle forze gravitazionali che una massa $m$ subirebbe in posizioni diverse sulla superficie dell'oggetto non puntiforme4. Esse sono definite come la differenza tra la forza che agisce sulla massa $m$ in un punto della superficie dell'oggetto non puntiforme e la forza che agirebbe su detta massa se fosse collocata nel punto centrale dell'oggetto. La situazione semplificata è illustrata nella figura 3. Considereremo i punti A e B, sulla superficie dell'oggetto di raggio $R$ su cui agisce l'azione gravitazionale della massa $M$ (che possiamo considerare puntiforme); C è il centro dell'oggetto, a distanza $r$ dalla massa $M$; A è il punto della superficie più vicino alla massa $M$ e B è il più lontano. Tutti i punti sono allineati. f) Calcola5 la forza di marea per una massa $m$ posta nei punti A e B, in funzione di $r$, $R$ e $M$, indicandone il modulo, la direzione e il verso. g) Determina il rapporto tra la forza di marea che agisce sul punto A della Terra a causa dell'azione combinata del Sole e della Luna quando i tre sono perfettamente allineati, e la forza di marea che detto punto A subirebbe sulla Terra se questa fosse collocata nel perielio dell'orbita della stella S2 attorno a Sagittarius A*.

Dati: - Eccentricità dell'orbita di S1, $e_1 = 0{,}5560$ - Eccentricità dell'orbita di S2, $e_2 = 0{,}8843$ - Periodo orbitale di S1, $T_1 = 166\ \text{años}$ - Periodo orbitale di S2, $T_2 = 16{,}1\ \text{años}$ - Distanza dal perielio di S1, $r_{P1} = 2160{,}7\ \text{UA}$ - Distanza dal perielio di S2, $r_{P2} = 118{,}4\ \text{UA}$ - Unità astronomica, $1\ \text{UA} = 1{,}5\cdot10^{11}\ \text{m}$ - Velocità della luce nel vuoto, $c = 3\cdot10^8\ \text{m/s}$ - Massa del Sole, $M_\odot = 1{,}99\cdot10^{30}\ \text{kg}$ - Massa della Luna, $M_L = 7{,}34\cdot10^{22}\ \text{kg}$ - Distanza Sole-Terra, $r_S = 1\ \text{UA}$ - Distanza Luna-Terra, $r_L = 3{,}844\cdot10^5\ \text{km}$ - Costante gravitazionale $G = 6{,}67\cdot10^{-11}\ \text{N m}^2\text{kg}^{-2}$ - Raggio della Terra $R_T = 6{,}37\times10^6\ \text{m}$ ________________________________________________________________________________________ (4) Le forze di marea provocano le maree sulla Terra, sono responsabili del fatto che vediamo sempre la stessa faccia della Luna e frenano continuamente la rotazione della Terra. Se le forze di marea agenti su un oggetto solido sono molto grandi, potrebbero provocarne la rottura. (5) Poiché in generale vale $r \gg R$, puoi utilizzare le approssimazioni:

$$\frac{1}{(1-R/r)^2} \approx 1 + 2\frac{R}{r}; \qquad \frac{1}{(1+R/r)^2} \approx 1 - 2\frac{R}{r}$$

Fig. 3

P2. Soluzione
a) Supponendo orbite circolari di raggio $r$, possiamo uguagliare la forza centripeta alla forza gravitazionale,

$$G\frac{Mm}{r^2} = m\frac{v^2}{r}$$

Il periodo dell'orbita $T$ può essere messo in relazione con la velocità orbitale e la lunghezza della circonferenza,

$$T = \frac{2\pi r}{v}$$

Da qui, se isoliamo $v$ e sostituiamo nell'espressione della forza centripeta, otteniamo,

$$G\frac{M}{r^2} = \frac{\left(\frac{2\pi r}{T}\right)^2}{r} \quad\Rightarrow\quad \frac{T^2}{r^3} = \frac{4\pi^2}{GM}$$

Per le orbite ellittiche, questa relazione diventa

$$\frac{T^2}{a^3} = \frac{4\pi^2}{GM} \quad (1)$$

Sia $a$ il semiasse maggiore dell'orbita (che coincide con il raggio orbitale medio).
b) Per verificare la legge di Keplero utilizzando i dati delle orbite S1 e S2, calcoliamo il quadrato del
Periodo orbitale diviso per il cubo del semiasse maggiore dell'orbita. Questo quoziente deve essere costante. A partire dai dati sull'eccentricità orbitale, $e$, e sulla distanza dal perielio, $r_P$, calcoliamo la distanza dall'afelio, $r_A$,

$$r_A = r_P\frac{1+e}{1-e}$$

Sostituendo i dati della tabella per l'eccentricità di S1 e S2, otteniamo

$$r_{A1} = 3{,}5\,r_{P1}; \qquad r_{A2} = 16{,}3\,r_{P2}$$

Pertanto, il semiasse maggiore delle loro orbite sarà

$$a_1 = \frac{1}{2}(r_{A1} + r_{P1}) = 2{,}25\,r_{P1} = 4861{,}58\ \text{UA}$$

$$a_2 = \frac{1}{2}(r_{A2} + r_{P2}) = 8{,}65\,r_{P2} = 1024{,}16\ \text{UA}$$

Se verifica che

$$\frac{T_1^2}{a_1^3} = \frac{T_2^2}{a_2^3} \cong 2{,}4\cdot10^{-7}\ \text{años}^2/\text{UA}^3 \quad (2)$$

Pertanto, possiamo concludere che la legge di Keplero è soddisfatta per le orbite di S1 e S2.
c) Per calcolare la massa $M_*$ dell'oggetto centrale, la si isola dall'espressione (1) della legge di Keplero che
li abbiamo ottenuti nella sezione a) e li abbiamo sostituiti con il valore ottenuto in (2)

$$M_* = \frac{4\pi^2}{G}\left(\frac{T^2}{a^3}\right)^{-1} = \frac{4\pi^2}{6{,}67\cdot10^{-11}}(2{,}4\cdot10^{-7})^{-1} \quad\Rightarrow\quad M_* = 8{,}35\cdot10^{36}\ \text{kg} = 4{,}18\cdot10^6\,M_\odot$$

<!--fig:start-->
![[_attachments/2021 32_oaf_2021_prueba_teorica/2021 32_oaf_2021_prueba_teorica_p5_f2.png]]
*le stelle orbitano attorno a Sagittario A
<!--fig:end-->
<!--fig:start-->
![[_attachments/2021 32_oaf_2021_prueba_teorica/2021 32_oaf_2021_prueba_teorica_p6_f3.png]]
*massa M e punti A B superficie terrestre*
<!--fig:end-->

**Topic:** [[Gravitation]], [[Astrophysics]], [[Newtonian Mechanics]]
**Metodi:** [[Kepler's Laws (metodo)|Kepler's Laws]], [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Black Hole (object)|Black Hole]], [[Star (object)|Star]], [[Planet (object)|Planet]]
**Fonte:** [Testo (PDF) — p.5](https://drive.google.com/file/d/1pD5KB2u80zsdaQa50HV8UM6DFFMHz40X/view)

<div class="qlang-split" data-lang="en"></div>

P2. The Black Hole Hunter. Black holes are astrophysical objects that concentrate such a large mass that not even light can escape from the gravitational field they generate. This property makes them invisible and therefore very difficult to detect, except through their gravitational effects, since they govern the dynamics of the stars that orbit in their vicinity. Black holes appear to emit different forms of radiation that are actually produced by the matter that "falls" into them. Sagittarius A* is a compact, bright radio source at the center of the Milky Way, 26,000 light-years from the Solar System. Sagittarius A was discovered in 1931 by Karl Jansky and consists of different overlapping radio sources; in 1974 these were resolved, and Sagittarius A* was the name given to the most intense and compact of them all. Sagittarius A* lies at the focus of the orbits of several stars, whose orbital motions were analyzed for more than 16 years by Andrea Ghez and Reinhard Genzel. Figure 1 shows the apparent1 orbits of six of these stars. The observations by Ghez and Genzel have revealed the existence of an invisible, extremely massive object consistent with a supermassive black hole, which pulls these stars in such a way that they orbit around it at incredible speeds. Together with Reinhard Genzel, Andrea Ghez was awarded the Nobel Prize in Physics in 2020 for their pioneering research that made it possible to discover this supermassive black hole, which lies at the center of the Milky Way; she was the fourth woman to receive this prize since its establishment2. Let us assume, in a simplified manner, that Newtonian dynamics can be applied to the orbits of the stars surrounding Sagittarius A*; thus, there is no need to introduce general-relativistic corrections.
a)
Express Kepler's third law in terms of the mass $M$ of the central object. To do this, you can assume circular orbits. We will focus our attention on the stars S1 and S2, whose data are given at the end. Their orbits are highly eccentric ellipses3, whose semi-major axis is equal to the average orbital radius.
b)
Using the data from the orbits of S1 and S2, verify that they satisfy Kepler's third law. _______________________________________________________________________________________ (1) The apparent orbit is the path of the star as observed from Earth—that is, the projection of the orbit onto the plane perpendicular to our line of sight. (2) Andrea Ghez shares half of the Nobel Prize with Reinhard Genzel. The other half of the Nobel Prize goes to Roger Penrose for his discovery that the formation of black holes is a direct consequence of Albert Einstein's general theory of relativity. (3) The eccentricity of an orbit is related to the distances at aphelion, $r_A$, and at perihelion, $r_P$, in the form

$$e = \frac{r_A - r_P}{r_A + r_P}$$

Fig. 2: Andrea Ghez

https://en.wikipedia.org/wiki/Sagittarius_A* Fig. 1

c)
Calculate the mass $M_*$ of the central object responsible for the motion of stars S1 and S2. The dimensions of the “central” object are not known, but they have been bounded within a sphere of radius $R_* = 2{,}2\cdot10^7\ \text{km}$.
d)
Calculate the acceleration due to gravity that we would observe at a point on the edge of said mass distribution, assumed to be spherical, in units of $g$, the acceleration due to gravity at the Earth's surface.
e)
What would the escape velocity corresponding to said object be, in units of the speed of light in a vacuum, $c$? When a non-point object is subject to the gravitational influence of another, what are known as tidal forces appear on it; these forces arise from the difference in the gravitational forces that a mass $m$ would experience at different positions on the surface of the non-point object4. Tidal forces are defined as the difference between the force acting on the mass $m$ at a point on the surface of the non-point object and the force that would act on that mass if it were located at the central point of the object. The simplified situation is illustrated in Figure 3. We will consider points A and B on the surface of an object of radius $R$ that is subject to the gravitational influence of the mass $M$ (which we can regard as point-like); C is the center of the object, at a distance $r$ from the mass $M$; A is the point on the surface closest to the mass $M$, and B is the point farthest from it. All the points are collinear. f) Calculate5 the tidal force for a mass $m$ placed at points A and B, in terms of $r$, $R$, and $M$, stating its magnitude, direction, and sense. g) Determine the ratio between the tidal force acting on point A of the Earth due to the combined action of the Sun and the Moon when the three are perfectly aligned, and the tidal force that said point A on the Earth would experience if the Earth were placed at perihelion in the orbit of star S2 around Sagittarius A*.

Data: - Eccentricity of S1's orbit, $e_1 = 0{,}5560$ - Eccentricity of S2's orbit, $e_2 = 0{,}8843$ - Orbital period of S1, $T_1 = 166\ \text{años}$ - Orbital period of S2, $T_2 = 16{,}1\ \text{años}$ - Perihelion distance of S1, $r_{P1} = 2160{,}7\ \text{UA}$ - Perihelion distance of S2, $r_{P2} = 118{,}4\ \text{UA}$ - Astronomical unit, $1\ \text{UA} = 1{,}5\cdot10^{11}\ \text{m}$ - Speed of light in a vacuum, $c = 3\cdot10^8\ \text{m/s}$ - Mass of the Sun, $M_\odot = 1{,}99\cdot10^{30}\ \text{kg}$ - Mass of the Moon, $M_L = 7{,}34\cdot10^{22}\ \text{kg}$ - Sun-Earth distance, $r_S = 1\ \text{UA}$ - Moon-Earth distance, $r_L = 3{,}844\cdot10^5\ \text{km}$ - Gravitational constant $G = 6{,}67\cdot10^{-11}\ \text{N m}^2\text{kg}^{-2}$ - Earth's radius $R_T = 6{,}37\times10^6\ \text{m}$ ________________________________________________________________________________________ (4) Tidal forces cause tides on Earth, are responsible for our always seeing the same face of the Moon, and continuously slow Earth's rotation. If tidal forces on a solid object are very large, they could cause the object to break apart. (5) Since in general $r \gg R$ will hold, you can use the approximations:

$$\frac{1}{(1-R/r)^2} \approx 1 + 2\frac{R}{r}; \qquad \frac{1}{(1+R/r)^2} \approx 1 - 2\frac{R}{r}$$

Fig. 3

P2. Solution
a) Assuming circular orbits with radius $r$, we can equate the centripetal force with the gravitational force,

$$G\frac{Mm}{r^2} = m\frac{v^2}{r}$$

The orbital period $T$ can be related to the orbital speed and the circumference,

$$T = \frac{2\pi r}{v}$$

Hence, if we isolate $v$ and substitute it into the expression for centripetal force, we obtain,

$$G\frac{M}{r^2} = \frac{\left(\frac{2\pi r}{T}\right)^2}{r} \quad\Rightarrow\quad \frac{T^2}{r^3} = \frac{4\pi^2}{GM}$$

For elliptical orbits, this relationship becomes

$$\frac{T^2}{a^3} = \frac{4\pi^2}{GM} \quad (1)$$

Where $a$ is the semi-major axis of the orbit (which coincides with the mean orbital radius).
b) To verify Kepler's law using the data from orbits S1 and S2, we calculate the square of the
Orbital period divided by the cube of the semi-major axis of the orbit. This quotient must be constant. From the data on orbital eccentricity, $e$, and perihelion distance, $r_P$, we calculate the aphelion distance, $r_A$,

$$r_A = r_P\frac{1+e}{1-e}$$

Substituting the data from the table for the eccentricity of S1 and S2, we obtain

$$r_{A1} = 3{,}5\,r_{P1}; \qquad r_{A2} = 16{,}3\,r_{P2}$$

So the semi-major axis of their orbits will be

$$a_1 = \frac{1}{2}(r_{A1} + r_{P1}) = 2{,}25\,r_{P1} = 4861{,}58\ \text{UA}$$

$$a_2 = \frac{1}{2}(r_{A2} + r_{P2}) = 8{,}65\,r_{P2} = 1024{,}16\ \text{UA}$$

It is verified that

$$\frac{T_1^2}{a_1^3} = \frac{T_2^2}{a_2^3} \cong 2{,}4\cdot10^{-7}\ \text{años}^2/\text{UA}^3 \quad (2)$$

Therefore, we can conclude that Kepler's Law holds for the orbits of S1 and S2.
c) To calculate the mass $M_*$ of the central object, we isolate it from expression (1) of Kepler's law that
we have obtained them in subsection a), and we substitute them with the value obtained in (2)

$$M_* = \frac{4\pi^2}{G}\left(\frac{T^2}{a^3}\right)^{-1} = \frac{4\pi^2}{6{,}67\cdot10^{-11}}(2{,}4\cdot10^{-7})^{-1} \quad\Rightarrow\quad M_* = 8{,}35\cdot10^{36}\ \text{kg} = 4{,}18\cdot10^6\,M_\odot$$

<!--fig:start-->
![[_attachments/2021 32_oaf_2021_prueba_teorica/2021 32_oaf_2021_prueba_teorica_p5_f2.png]]
*Orbits of stars around Sagittarius A
<!--fig:end-->
<!--fig:start-->
![[_attachments/2021 32_oaf_2021_prueba_teorica/2021 32_oaf_2021_prueba_teorica_p6_f3.png]]
*mass M and points A, B on the Earth's surface*
<!--fig:end-->

**Topic:** [[Gravitation]], [[Astrophysics]], [[Newtonian Mechanics]]
**Metodi:** [[Kepler's Laws (metodo)|Kepler's Laws]], [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Black Hole (object)|Black Hole]], [[Star (object)|Star]], [[Planet (object)|Planet]]
**Fonte:** [Testo (PDF) — p.5](https://drive.google.com/file/d/1pD5KB2u80zsdaQa50HV8UM6DFFMHz40X/view)



<span class="atom-split" id="q03" data-atom="q03" data-title="Spagna 2021 — Quesito 3" data-tags="kg/prova,paese/Spagna,comp/Spagna,cluster/Meccanica,object/electron,object/particle-beam,topic/magnetism,topic/electrostatics"></span>

<div class="qlang-switch" data-default="es"></div>



P3. Espectrómetro de masas de sector magnético1
En la figura 1 se muestra el esquema de un espectrómetro de masas (de Dempster) cuyo funcionamiento
es, en esencia, el siguiente:
En la cámara de ionización, los electrones emitidos por un filamento incandescente, una vez acelerados,
chocan con los átomos o moléculas de un gas, produciendo iones positivos. Supondremos, por sencillez, que
los iones producidos tienen carga eléctrica $+e$, siendo $e = 1{,}60218\times10^{-19}\ \text{C}$, y que “nacen” con velocidad
nula. Mediante un campo eléctrico poco intenso se conducen hacia las placas aceleradoras, entre las que existe
una diferencia de potencial $\Delta V$, (figura 2). Los iones que allí entran son acelerados por el campo eléctrico $\vec{E}$
existente entre dichas placas y salen con una velocidad $v_0$.
A través de la rendija de entrada, estos iones penetran con la velocidad $v_0$ en una región en la que hay
un campo magnético uniforme (región sombreada de la figura 1), de módulo $B$ y con dirección perpendicular
al plano de la figura. Como consecuencia, los iones describen una trayectoria circular.

1 Este problema se propuso en la Fase Aragonesa de la XV Olimpiada Española de Física, celebrada en 2004.

Fig. 1

Fig. 2

a)
Determina el radio de la trayectoria de los iones, $R$, en función de su masa, $m$, de su carga eléctrica, $e$,
del potencial acelerador, $\Delta V$, y del campo magnético, $B$.
b)
Comprueba que, en un espectrómetro de este tipo, con $R = 0{,}150\ \text{m}$ y $\Delta V = 3{,}00\ \text{kV}$, el campo
magnético $B$ que focaliza los iones en la rendija de salida viene dado, en función de la masa $m$ de los iones,
por la expresión $B = 0{,}0526\sqrt{m}$, en la que $B$ se obtiene en teslas cuando $m$ se expresa en unidades de masa
atómica.
Cuando los iones salen del campo magnético por la rendija de salida, son recogidos en un colector (caja
de Faraday). Los iones que entran en él dan lugar a una corriente eléctrica en la resistencia $R_c$ y, por
consiguiente, a una diferencia de potencial entre sus extremos. Este voltaje es proporcional a la cantidad de
iones de una determinada relación $m/e$ que llegan al colector por unidad de tiempo. Por lo tanto, será también
proporcional a la abundancia de moléculas o átomos de masa $m$ que contenga el gas que se estudia. Variando
la intensidad del campo magnético se podrán recoger en el colector iones de distintas masas, dando lugar en
$R_c$ a señales que, una vez amplificadas, procesadas y registradas, proporcionan el espectro de masas del gas
estudiado.
En la figura 3 se muestra el espectro de masas de una mezcla de dos gases nobles. En dicho espectro
aparecen los picos correspondientes a los isótopos de cada gas.
c)
Ayudándote del fragmento de Tabla Periódica que se encuentra junto a la figura 3, determina los gases
nobles que componen la mezcla.

Datos: - Unidad de masa atómica, $1\ \text{uma} = 1{,}66054\cdot10^{-27}\ \text{kg}$.

Fig. 2

P3. Solución
a) Cuando los iones de masa $m$ y carga $+e$ entran con velocidad prácticamente nula en el campo eléctrico
existente entre las placas aceleradoras (figura 2), su energía mecánica es exclusivamente potencial
electrostática, $e\Delta V$. El campo eléctrico los acelera y salen de él con energía que sólo es cinética,
$mv_0^2/2$. Como la energía mecánica debe conservarse

$$e\Delta V = \frac{1}{2}mv_0^2$$

La velocidad de los iones al entrar en la región del campo magnético es

$$v_0 = \sqrt{\frac{2e\Delta V}{m}} \quad (1)$$

A continuación, sobre los iones que se mueven en el campo magnético actúa la fuerza de Lorentz,
indicada en la nota 1 del enunciado

$$\vec{F} = e\,\vec{v}_0\times\vec{B}$$

Como $\vec{v}_0$ y $\vec{B}$ son perpendiculares, el módulo de esta fuerza es

$$F = ev_0 B$$

Esta fuerza es siempre perpendicular a la velocidad, de forma que la aceleración de los iones es normal o
centrípeta, por lo que

$$ev_0 B = m\frac{v_0^2}{R}$$

y, por tanto

$$R = \frac{mv_0}{eB} \quad (2)$$

Como $v_0$ es constante2, el radio de curvatura de la trayectoria que describen los iones es también constante,
es decir, desde que entran en el campo magnético por la rendija de entrada hasta que lo abandonan a través
de la rendija de salida seguirán una trayectoria circular. Teniendo en cuenta (1) y (2), el radio de esta
trayectoria es

$$R = \frac{1}{B}\sqrt{2\Delta V\frac{m}{e}} \quad (3)$$

b) Despejando $B$ en (3), obtenemos el campo magnético que "conduce" a los iones de masa $m$ hasta la rendija
de salida, en función de los datos de construcción del espectrómetro (radio $R$ del tubo y potencial acelerador
$\Delta V$)

$$B = \frac{1}{R}\sqrt{2\Delta V\frac{m}{e}}$$

Con los datos numéricos que se indican en el enunciado expresados en unidades del S.I., el valor del campo
magnético necesario para focalizar iones de masa $m$ en la rejilla de salida es

$$B = \frac{1}{0{,}150}\sqrt{\frac{2\times3000}{1{,}60\times10^{-19}}}\,\sqrt{m} = 1{,}29\times10^{12}\,\sqrt{m}$$

Como se ha indicado antes, en la expresión anterior la masa $m$ debe estar expresada en kg, pero en
espectrometría de masas es habitual la utilización de la unidad de masa atómica, uma. Teniendo en cuenta
la equivalencia $1\ \text{uma} = 1{,}66054\times10^{-27}\ \text{kg}$, la expresión del campo magnético se convierte en

$$B = 0{,}0526\sqrt{m} \quad (4)$$

(B en T; m en uma)
c) En el espectro de la figura 3 se distinguen siete picos, correspondientes a iones que alcanzan el colector
para siete valores del campo magnético $B$. En la tabla I se presentan estos valores de $B$ junto con las
correspondientes masas de los iones obtenidas a partir de (4).
Lógicamente, estas masas tienen que pertenecer a los isótopos de los dos gases nobles que constituyen la
mezcla a la que hace alusión el enunciado.
Utilizando la Tabla Periódica puede concluirse que los dos primeros picos corresponden a masas próximas
a 20,179 que es la masa atómica del Ne, luego deben pertenecer a isótopos de dicho gas. Análogamente,
los otros cinco picos pueden ser identificados como isótopos del Kr ya que sus masas están en torno a 83,6
que es la masa de este gas noble.
En consecuencia, la respuesta a este apartado del problema es: la mezcla binaria es de Ne-Kr

Nota: aunque no lo pide explícitamente el enunciado, a partir del espectro de la figura 3 es posible
determinar la abundancia relativa de los isótopos de Ne y Kr presentes en la mezcla de gases analizada, que
es directamente proporcional a la altura de los picos registrados.
Los dos primeros picos, correspondientes a isótopos del Ne, tienen alturas en la figura 3 de 54 y 6 unidades
(arbitrarias). Por tanto, la abundancia total de Ne en la mezcla será proporcional a 60 y la abundancia de
cada uno de los isótopos correspondientes será 54/60 = 0,90 y 6/60 = 0,10, es decir un 90% y un 10%
respectivamente.
Consultando una tabla adecuada se encuentra que el Ne es una mezcla natural de tres isótopos estables:
20Ne, 21Ne y 22Ne, cuyas abundancias son, respectivamente, 90,48%, 0,27% y 9,25%. Aunque el 21Ne es
demasiado poco abundante para ser apreciado en el espectro, las abundancias que hemos deducido para los
otros dos isótopos, habida cuenta de la imprecisión en la lectura de las alturas, concuerdan
satisfactoriamente con las dadas en la bibliografía.
Análogamente, los otros cinco picos corresponden al Kr, con alturas respectivas de 0,9 , 4,5 , 4,5 , 22 y 6,8
unidades. Por tanto, la abundancia de Kr en la mezcla es proporcional a la suma de estas alturas (38,7) y
la relativa de cada isótopo es, respectivamente: 2,3%, 11,6%, 11,6%, 56,8% y 17,6%.
De nuevo estos datos concuerdan aceptablemente con las abundancias relativas de los isótopos estables del
Kr, que son: 78Kr (0,35%; no se distingue en el espectro), 80Kr (2,25%), 82Kr (11,6%), 83Kr (11,5%), 84Kr
(57,0%) y 86Kr (17,3%).
Por último, las sumas de las alturas de los picos del Ne (60) y del Kr (38,7) son proporcionales a las
abundancias de dichos gases en la mezcla. Por consiguiente, se deduce que la mezcla está constituida por
un 61% de Ne y un 39% de Kr, aproximadamente.

<!--fig:start-->
![[_attachments/2021 32_oaf_2021_prueba_teorica/2021 32_oaf_2021_prueba_teorica_p10_f4.png]]
*schema spettrometro di massa Dempster*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2021 32_oaf_2021_prueba_teorica/2021 32_oaf_2021_prueba_teorica_p10_f5.png]]
*regione accelerazione ioni tra le piastre*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2021 32_oaf_2021_prueba_teorica/2021 32_oaf_2021_prueba_teorica_p11_f6.png]]
*spettro di massa miscela gas nobili*
<!--fig:end-->

**Topic:** [[Magnetism]], [[Electrostatics]]
**Metodi:** [[Lorentz Force Analysis (metodo)|Lorentz Force Analysis]], [[Energy Conservation Method (metodo)|Energy Conservation Method]], [[Experimental Data Analysis (metodo)|Experimental Data Analysis]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Electron (object)|Electron]], [[Particle Beam (object)|Particle Beam]]
**Fonte:** [Testo (PDF) — p.10](https://drive.google.com/file/d/1pD5KB2u80zsdaQa50HV8UM6DFFMHz40X/view)


<div class="qlang-split" data-lang="it"></div>

P3. Spettrometro di massa a settore magnetico1
Nella figura 1 è mostrato lo schema di uno spettrometro di massa (di Dempster) il cui funzionamento è, in sostanza, il seguente:
Nella camera di ionizzazione, gli elettroni emessi da un filamento incandescente, una volta accelerati, urtano con gli atomi o le molecole di un gas, producendo ioni positivi. Supporremo, per semplicità, che gli ioni prodotti abbiano carica elettrica $+e$, essendo $e = 1{,}60218\times10^{-19}\ \text{C}$, e che "nascano" con velocità nulla. Mediante un campo elettrico poco intenso vengono condotti verso le piastre acceleratrici, tra le quali esiste una differenza di potenziale $\Delta V$, (figura 2). Gli ioni che vi entrano sono accelerati dal campo elettrico $\vec{E}$ esistente tra dette piastre ed escono con una velocità $v_0$.
Attraverso la fenditura di ingresso, questi ioni penetrano con la velocità $v_0$ in una regione in cui c'è un campo magnetico uniforme (regione ombreggiata della figura 1), di modulo $B$ e con direzione perpendicolare al piano della figura. Di conseguenza, gli ioni descrivono una traiettoria circolare.

1 Questo problema è stato proposto nella Fase Aragonese della XV Olimpiade Spagnola di Fisica, tenutasi nel 2004.

Fig. 1

Fig. 2

a)
Determina il raggio della traiettoria degli ioni, $R$, in funzione della loro massa, $m$, della loro carica elettrica, $e$, del potenziale acceleratore, $\Delta V$, e del campo magnetico, $B$.
b)
Verifica che, in uno spettrometro di questo tipo, con $R = 0{,}150\ \text{m}$ e $\Delta V = 3{,}00\ \text{kV}$, il campo magnetico $B$ che focalizza gli ioni nella fenditura di uscita sia dato, in funzione della massa $m$ degli ioni, dall'espressione $B = 0{,}0526\sqrt{m}$, nella quale $B$ si ottiene in tesla quando $m$ è espressa in unità di massa atomica.
Quando gli ioni escono dal campo magnetico attraverso la fenditura di uscita, vengono raccolti in un collettore (scatola di Faraday). Gli ioni che vi entrano danno luogo a una corrente elettrica nella resistenza $R_c$ e, di conseguenza, a una differenza di potenziale ai suoi estremi. Questa tensione è proporzionale alla quantità di ioni di un determinato rapporto $m/e$ che arrivano al collettore nell'unità di tempo. Pertanto, sarà anche proporzionale all'abbondanza di molecole o atomi di massa $m$ contenuti nel gas in esame. Variando l'intensità del campo magnetico si potranno raccogliere nel collettore ioni di masse diverse, dando luogo in
$R_c$ a segnali che, una volta amplificati, elaborati e registrati, forniscono lo spettro di massa del gas studiato.
Nella figura 3 è mostrato lo spettro di massa di una miscela di due gas nobili. In tale spettro compaiono i picchi corrispondenti agli isotopi di ciascun gas.
c)
Aiutandoti con il frammento di Tavola Periodica che si trova accanto alla figura 3, determina i gas nobili che compongono la miscela.

Dati: - Unità di massa atomica, $1\ \text{uma} = 1{,}66054\cdot10^{-27}\ \text{kg}$.

Fig. 2

P3. Soluzione
a) Quando gli ioni di massa $m$ e carica $+e$ entrano con velocità praticamente nulla nel campo elettrico esistente tra le piastre acceleratrici (figura 2), la loro energia meccanica è esclusivamente potenziale elettrostatica, $e\Delta V$. Il campo elettrico li accelera ed essi ne escono con energia che è solo cinetica,
$mv_0^2/2$. Poiché l'energia meccanica deve conservarsi

$$e\Delta V = \frac{1}{2}mv_0^2$$

La velocità degli ioni all'ingresso nella regione del campo magnetico è

$$v_0 = \sqrt{\frac{2e\Delta V}{m}} \quad (1)$$

Successivamente, sugli ioni che si muovono nel campo magnetico agisce la forza di Lorentz, indicata nella nota 1 del testo

$$\vec{F} = e\,\vec{v}_0\times\vec{B}$$

Poiché $\vec{v}_0$ e $\vec{B}$ sono perpendicolari, il modulo di questa forza è

$$F = ev_0 B$$

Questa forza è sempre perpendicolare alla velocità, cosicché l'accelerazione degli ioni è normale o centripeta, per cui

$$ev_0 B = m\frac{v_0^2}{R}$$

e, pertanto

$$R = \frac{mv_0}{eB} \quad (2)$$

Poiché $v_0$ è costante2, il raggio di curvatura della traiettoria che gli ioni descrivono è anch'esso costante, cioè dal momento in cui entrano nel campo magnetico attraverso la fenditura di ingresso fino a quando lo abbandonano attraverso la fenditura di uscita seguiranno una traiettoria circolare. Tenendo conto di (1) e (2), il raggio di questa traiettoria è

$$R = \frac{1}{B}\sqrt{2\Delta V\frac{m}{e}} \quad (3)$$

b) Ricavando $B$ in (3), otteniamo il campo magnetico che "conduce" gli ioni di massa $m$ fino alla fenditura di uscita, in funzione dei dati costruttivi dello spettrometro (raggio $R$ del tubo e potenziale acceleratore
$\Delta V$)

$$B = \frac{1}{R}\sqrt{2\Delta V\frac{m}{e}}$$

Con i dati numerici indicati nell'enunciato espressi in unità del S.I., il valore del campo magnetico necessario per focalizzare ioni di massa $m$ nella griglia di uscita è

$$B = \frac{1}{0{,}150}\sqrt{\frac{2\times3000}{1{,}60\times10^{-19}}}\,\sqrt{m} = 1{,}29\times10^{12}\,\sqrt{m}$$

Come indicato in precedenza, nell'espressione precedente la massa $m$ deve essere espressa in kg, ma in spettrometria di massa è abituale l'utilizzo dell'unità di massa atomica, uma. Tenendo conto dell'equivalenza $1\ \text{uma} = 1{,}66054\times10^{-27}\ \text{kg}$, l'espressione del campo magnetico diventa

$$B = 0{,}0526\sqrt{m} \quad (4)$$

(B in T; m in uma)
c) Nello spettro della figura 3 si distinguono sette picchi, corrispondenti a ioni che raggiungono il collettore per sette valori del campo magnetico $B$. Nella tabella I si presentano questi valori di $B$ insieme alle corrispondenti masse degli ioni ottenute da (4).
Logicamente, queste masse devono appartenere agli isotopi dei due gas nobili che costituiscono la miscela a cui fa allusione l'enunciato.
Utilizzando la Tavola Periodica si può concludere che i primi due picchi corrispondono a masse prossime a 20,179 che è la massa atomica del Ne, quindi devono appartenere a isotopi di detto gas. Analogamente, gli altri cinque picchi possono essere identificati come isotopi del Kr poiché le loro masse sono intorno a 83,6 che è la massa di questo gas nobile.
Di conseguenza, la risposta a questa parte del problema è: la miscela binaria è di Ne-Kr

Nota: sebbene l'enunciato non lo richieda esplicitamente, dallo spettro della figura 3 è possibile determinare l'abbondanza relativa degli isotopi di Ne e Kr presenti nella miscela di gas analizzata, che è direttamente proporzionale all'altezza dei picchi registrati.
I primi due picchi, corrispondenti agli isotopi del Ne, hanno altezze nella figura 3 di 54 e 6 unità (arbitrarie). Pertanto, l'abbondanza totale di Ne nella miscela sarà proporzionale a 60 e l'abbondanza di ciascuno degli isotopi corrispondenti sarà 54/60 = 0,90 e 6/60 = 0,10, cioè il 90% e il 10% rispettivamente.
Consultando una tabella adeguata si trova che il Ne è una miscela naturale di tre isotopi stabili:
20Ne, 21Ne e 22Ne, le cui abbondanze sono, rispettivamente, 90,48%, 0,27% e 9,25%. Sebbene il 21Ne sia troppo poco abbondante per essere apprezzato nello spettro, le abbondanze che abbiamo dedotto per gli altri due isotopi, tenuto conto dell'imprecisione nella lettura delle altezze, concordano soddisfacentemente con quelle date in bibliografia.
Analogamente, gli altri cinque picchi corrispondono al Kr, con altezze rispettive di 0,9 , 4,5 , 4,5 , 22 e 6,8 unità. Pertanto, l'abbondanza di Kr nella miscela è proporzionale alla somma di queste altezze (38,7) e quella relativa di ciascun isotopo è, rispettivamente: 2,3%, 11,6%, 11,6%, 56,8% e 17,6%.
Ancora una volta questi dati concordano accettabilmente con le abbondanze relative degli isotopi stabili del
Kr, che sono: 78Kr (0,35%; non si distingue nello spettro), 80Kr (2,25%), 82Kr (11,6%), 83Kr (11,5%), 84Kr (57,0%) e 86Kr (17,3%).
Infine, le somme delle altezze dei picchi del Ne (60) e del Kr (38,7) sono proporzionali alle abbondanze di tali gas nella miscela. Di conseguenza, si deduce che la miscela è costituita da circa il 61% di Ne e il 39% di Kr.

<!--fig:start-->
![[_attachments/2021 32_oaf_2021_prueba_teorica/2021 32_oaf_2021_prueba_teorica_p10_f4.png]]
*schema spettrometro di massa Dempster*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2021 32_oaf_2021_prueba_teorica/2021 32_oaf_2021_prueba_teorica_p10_f5.png]]
*regione accelerazione ioni tra le piastre*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2021 32_oaf_2021_prueba_teorica/2021 32_oaf_2021_prueba_teorica_p11_f6.png]]
*spettro di massa miscela gas nobili*
<!--fig:end-->
**Topic:** [[Magnetism]], [[Electrostatics]]
**Metodi:** [[Lorentz Force Analysis (metodo)|Lorentz Force Analysis]], [[Energy Conservation Method (metodo)|Energy Conservation Method]], [[Experimental Data Analysis (metodo)|Experimental Data Analysis]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Electron (object)|Electron]], [[Particle Beam (object)|Particle Beam]]

<div class="qlang-split" data-lang="en"></div>

P3. Magnetic sector mass spectrometer1
Figure 1 shows the schematic of a mass spectrometer (Dempster type) whose operation is, in essence, the following:
In the ionization chamber, the electrons emitted by an incandescent filament, once accelerated, collide with the atoms or molecules of a gas, producing positive ions. For simplicity, we will assume that the ions produced have electric charge $+e$, where $e = 1{,}60218\times10^{-19}\ \text{C}$, and that they "are born" with zero velocity. By means of a weak electric field they are conducted toward the accelerating plates, between which there is a potential difference $\Delta V$, (Figure 2). The ions that enter there are accelerated by the electric field $\vec{E}$ existing between said plates and emerge with a velocity $v_0$.
Through the entrance slit, these ions penetrate with velocity $v_0$ into a region in which there is a uniform magnetic field (shaded region of Figure 1), with magnitude $B$ and with direction perpendicular to the plane of the figure. As a consequence, the ions describe a circular trajectory.

1 This problem was proposed in the Aragonese Phase of the XV Spanish Physics Olympiad, held in 2004.

Fig. 1

Fig. 2

a)
Determine the radius of the trajectory of the ions, $R$, as a function of their mass, $m$, their electric charge, $e$, the accelerating potential, $\Delta V$, and the magnetic field, $B$.
b)
Verify that, in a spectrometer of this type, with $R = 0{,}150\ \text{m}$ and $\Delta V = 3{,}00\ \text{kV}$, the magnetic field $B$ that focuses the ions onto the exit slit is given, as a function of the mass $m$ of the ions, by the expression $B = 0{,}0526\sqrt{m}$, in which $B$ is obtained in teslas when $m$ is expressed in atomic mass units.
When the ions leave the magnetic field through the exit slit, they are collected in a collector (Faraday cup). The ions that enter it give rise to an electric current in the resistor $R_c$ and, consequently, to a potential difference between its ends. This voltage is proportional to the quantity of ions of a given ratio $m/e$ that reach the collector per unit time. Therefore, it will also be proportional to the abundance of molecules or atoms of mass $m$ contained in the gas being studied. By varying the intensity of the magnetic field, ions of different masses can be collected in the collector, giving rise in
$R_c$ to signals that, once amplified, processed and recorded, provide the mass spectrum of the gas studied.
Figure 3 shows the mass spectrum of a mixture of two noble gases. In this spectrum the peaks corresponding to the isotopes of each gas appear.
c)
Using the fragment of the Periodic Table found next to Figure 3, determine the noble gases that make up the mixture.

Data: - Atomic mass unit, $1\ \text{uma} = 1{,}66054\cdot10^{-27}\ \text{kg}$.

Fig. 2

P3. Solution
a) When ions of mass $m$ and charge $+e$ enter with practically zero velocity into the electric field existing between the accelerating plates (figure 2), their mechanical energy is exclusively electrostatic potential, $e\Delta V$. The electric field accelerates them and they leave it with energy that is only kinetic,
$mv_0^2/2$. Since mechanical energy must be conserved

$$e\Delta V = \frac{1}{2}mv_0^2$$

The velocity of the ions upon entering the region of the magnetic field is

$$v_0 = \sqrt{\frac{2e\Delta V}{m}} \quad (1)$$

Next, the Lorentz force, indicated in note 1 of the statement, acts on the ions moving in the magnetic field

$$\vec{F} = e\,\vec{v}_0\times\vec{B}$$

Since $\vec{v}_0$ and $\vec{B}$ are perpendicular, the magnitude of this force is

$$F = ev_0 B$$

This force is always perpendicular to the velocity, so that the acceleration of the ions is normal or centripetal, therefore

$$ev_0 B = m\frac{v_0^2}{R}$$

and, therefore

$$R = \frac{mv_0}{eB} \quad (2)$$

Since $v_0$ is constant2, the radius of curvature of the trajectory described by the ions is also constant, that is, from the moment they enter the magnetic field through the entrance slit until they leave it through the exit slit they will follow a circular trajectory. Taking into account (1) and (2), the radius of this trajectory is

$$R = \frac{1}{B}\sqrt{2\Delta V\frac{m}{e}} \quad (3)$$

b) Solving for $B$ in (3), we obtain the magnetic field that "conducts" the ions of mass $m$ to the exit slit, as a function of the construction data of the spectrometer (radius $R$ of the tube and accelerating potential
$\Delta V$)

$$B = \frac{1}{R}\sqrt{2\Delta V\frac{m}{e}}$$

With the numerical data indicated in the statement expressed in SI units, the value of the magnetic field necessary to focus ions of mass $m$ on the output grid is

$$B = \frac{1}{0{,}150}\sqrt{\frac{2\times3000}{1{,}60\times10^{-19}}}\,\sqrt{m} = 1{,}29\times10^{12}\,\sqrt{m}$$

As indicated above, in the previous expression the mass $m$ must be expressed in kg, but in mass spectrometry it is common to use the atomic mass unit, amu. Taking into account the equivalence $1\ \text{uma} = 1{,}66054\times10^{-27}\ \text{kg}$, the expression for the magnetic field becomes

$$B = 0{,}0526\sqrt{m} \quad (4)$$

(B in T; m in amu)
c) In the spectrum of figure 3, seven peaks are distinguished, corresponding to ions that reach the collector for seven values of the magnetic field $B$. Table I presents these values of $B$ together with the corresponding masses of the ions obtained from (4).
Logically, these masses must belong to the isotopes of the two noble gases that make up the mixture referred to in the statement.
Using the Periodic Table, it can be concluded that the first two peaks correspond to masses close to 20.179, which is the atomic mass of Ne, so they must belong to isotopes of that gas. Similarly, the other five peaks can be identified as isotopes of Kr since their masses are around 83.6, which is the mass of this noble gas.
Consequently, the answer to this part of the problem is: the binary mixture is Ne-Kr

Note: although the statement does not explicitly ask for it, from the spectrum in figure 3 it is possible to determine the relative abundance of the Ne and Kr isotopes present in the analyzed gas mixture, which is directly proportional to the height of the recorded peaks.
The first two peaks, corresponding to isotopes of Ne, have heights in figure 3 of 54 and 6 units (arbitrary). Therefore, the total abundance of Ne in the mixture will be proportional to 60 and the abundance of each of the corresponding isotopes will be 54/60 = 0.90 and 6/60 = 0.10, that is, 90% and 10% respectively.
Consulting a suitable table, it is found that Ne is a natural mixture of three stable isotopes:
20Ne, 21Ne and 22Ne, whose abundances are, respectively, 90.48%, 0.27% and 9.25%. Although 21Ne is too little abundant to be appreciated in the spectrum, the abundances that we have deduced for the other two isotopes, taking into account the imprecision in reading the heights, agree satisfactorily with those given in the bibliography.
Similarly, the other five peaks correspond to Kr, with respective heights of 0.9, 4.5, 4.5, 22 and 6.8 units. Therefore, the abundance of Kr in the mixture is proportional to the sum of these heights (38.7) and the relative abundance of each isotope is, respectively: 2.3%, 11.6%, 11.6%, 56.8% and 17.6%.
Once again these data agree acceptably with the relative abundances of the stable isotopes of the
Kr, which are: 78Kr (0.35%; not distinguishable in the spectrum), 80Kr (2.25%), 82Kr (11.6%), 83Kr (11.5%), 84Kr (57.0%) and 86Kr (17.3%).
Finally, the sums of the peak heights of Ne (60) and Kr (38.7) are proportional to the abundances of said gases in the mixture. Therefore, it is deduced that the mixture consists of approximately 61% Ne and 39% Kr.

<!--fig:start-->
![[_attachments/2021 32_oaf_2021_prueba_teorica/2021 32_oaf_2021_prueba_teorica_p10_f4.png]]
*Dempster mass spectrometer diagram*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2021 32_oaf_2021_prueba_teorica/2021 32_oaf_2021_prueba_teorica_p10_f5.png]]
*ion acceleration region between the plates*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2021 32_oaf_2021_prueba_teorica/2021 32_oaf_2021_prueba_teorica_p11_f6.png]]
*mass spectrum of noble gas mixture*
<!--fig:end-->
**Topic:** [[Magnetism]], [[Electrostatics]]
**Metodi:** [[Lorentz Force Analysis (metodo)|Lorentz Force Analysis]], [[Energy Conservation Method (metodo)|Energy Conservation Method]], [[Experimental Data Analysis (metodo)|Experimental Data Analysis]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Electron (object)|Electron]], [[Particle Beam (object)|Particle Beam]]
