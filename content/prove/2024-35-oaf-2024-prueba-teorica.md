---
title: Spagna 2024
tipo: prova
tags:
  - kg/prova
  - anno/2024
  - paese/Spagna
  - comp/Spagna
  - cluster/Meccanica
description: >-
  Spagna 2024: 3 quesiti. Argomenti principali: Newtonian Mechanics, Circuits,
  Conservation of Energy.
---
<div class="atom-reader" data-prova="2024-35-oaf-2024-prueba-teorica"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="Spagna 2024 — Quesito 1" data-tags="kg/prova,paese/Spagna,comp/Spagna,cluster/Meccanica,object/cart,object/spring,topic/newtonian-mechanics,topic/conservation-of-energy,topic/rotational-dynamics"></span>

<div class="qlang-switch" data-default="es"></div>



P1. Rizando el rizo.
Un carrito de masa $m$ se apoya contra un muelle
de constante $k$ comprimido una distancia $x$. Se suelta el
muelle de forma que el carrito sale disparado hacia la
derecha por un rail sin rozamiento, como muestra la
figura 1. En su trayectoria se encuentra con un bucle
circular de radio $R$ por el que asciende. Considera que
las dimensiones del carrito son despreciables frente a $R$.
a)
Calcula, en función de $k$, $m$, y $R$, qué distancia $x_A$
se debe comprimir el muelle para que el carrito se
quede parado en el punto A.
Para una distancia $x < x_A$ el carrito se parará antes de A, en un punto determinado por el ángulo $\theta < 90^\circ$.
b) Obtén la expresión, en función de $x$, del ángulo $\theta$ para el que el carrito se detiene.
Se desea que el carrito describa una vuelta completa al bucle, pasando por el punto B.
c)
Dibuja las fuerzas que actúan sobre el carrito cuando pasa por el punto B.
d) ¿Cuál es la velocidad mínima $v_B$ que debe tener el carrito en el punto B para que describa una vuelta
completa?
e)
¿Cuál es la distancia mínima $x_B$ que debe comprimirse el muelle para que el carrito llegue al punto B.
Para una distancia $x$ tal que $x_A < x < x_B$ el carrito superará el punto A, pero se separará del rail antes de
llegar al punto B.
f)
Obtén la expresión, en función de $x$, del ángulo $\theta_S$ a partir del cual el carrito se separa del rail.

Figura 1

P1. Solución
a)
Aplicando la conservación de energía entre el punto en que el carrito apoya contra el muelle
comprimido y el punto A, situado a una altura $R$, donde se para ($v_A = 0$),

$$\frac{1}{2}kx_A^2 = mgR,$$

(1)
de donde obtenemos

$$x_A = \sqrt{\frac{2mgR}{k}}.$$

(2)
b) Como muestra la figura 2, la altura de un punto de la pista en
función de $\theta$ viene dado por $R(1-\cos\theta)$.
Aplicando la conservación de energía entre el punto en que el
carrito apoya contra el muelle comprimido y el punto del bucle en
el que el carrito se para ($v = 0$),

$$\frac{1}{2}kx^2 = mgR(1-\cos\theta),$$

(3)
de donde

$$\cos\theta = 1 - \frac{kx^2}{2mgR}.$$

(4)
c) En el punto B sobre el carrito actuará el peso, $mg$, y la normal de la superficie de la
pista, $N_B$, tal como muestra la figura 3.

d) Para que llegue al punto B no es suficiente con que lo alcance con $v_B = 0$. Como en el
bucle describe un movimiento circular, en el punto B se cumple que

$$mg + N_B = m\frac{v_B^2}{R},$$

(5)
Como el peso no se anula, el caso límite ($v_B$ mínima) correspondería a $N_B = 0$, de modo que

$$v_B = \sqrt{gR}.$$

(6)
e) Aplicando la conservación de energía entre el punto en que el carrito apoya contra el muelle comprimido
y el punto B, situado a una altura $2R$,

$$\frac{1}{2}kx_B^2 = mg2R + \frac{1}{2}mv_B^2.$$

(7)
Sustituyendo el valor $v_B$ de la ecuación (6),

$$\frac{1}{2}kx_B^2 = mg2R + \frac{1}{2}mgR,$$

(8)
de donde podemos despejar $x_B$,

$$x_B = \sqrt{\frac{5mgR}{k}}.$$

(9)
f) La figura 4 muestra las fuerzas que actúan sobre el carrito una vez superado el
punto A. La componente del peso en dirección radial es $mg\cos(180-\theta)$, así que

$$mg\cos(180-\theta) + N = m\frac{v^2}{R}.$$

(10)
El carrito deja de tener contacto con el bucle cuando $N = 0$, de modo que

$$v = \sqrt{gR\cos(180-\theta_S)}.$$

(11)
Aplicando la conservación de energía entre el punto en que el carrito apoya contra el
muelle comprimido y el punto del bucle en el que se separa,

$$\frac{1}{2}kx^2 = mgR\left[1+\cos(180-\theta_S)\right] + \frac{1}{2}mv^2.$$
(12)
Sustituyendo el valor de $v$ obtenido en la ecuación (11) y utilizando la relación
$\cos(180-\theta_S) = -\cos\theta_S$ se
obtiene

$$\cos\theta_S = \frac{1}{3}\left(2 - \frac{kx^2}{mgR}\right).$$

(13)

Figura 2

Figura 3

Figura 4

<!--fig:start-->
![[_attachments/2024 35 OAF 2024 PRUEBA TEORICA/2024 35 OAF 2024 PRUEBA TEORICA_p2_f1.png]]
*carrello su molla e pista circolare*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2024 35 OAF 2024 PRUEBA TEORICA/2024 35 OAF 2024 PRUEBA TEORICA_p3_f2.png]]
*geometria pista circolare angolo theta*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2024 35 OAF 2024 PRUEBA TEORICA/2024 35 OAF 2024 PRUEBA TEORICA_p3_f3.png]]
*forze sul carrello in cima al cerchio*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2024 35 OAF 2024 PRUEBA TEORICA/2024 35 OAF 2024 PRUEBA TEORICA_p4_f4.png]]
*forze sul carrello angolo theta*
<!--fig:end-->

**Topic:** [[Newtonian Mechanics]], [[Conservation of Energy]], [[Rotational Dynamics]]
**Metodi:** [[Energy Conservation Method (metodo)|Energy Conservation Method]], [[Free-Body Diagram (metodo)|Free-Body Diagram]], [[Kinematic Equations (metodo)|Kinematic Equations]], [[Conservation of Energy (metodo)|Conservation of Energy]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]]
**Objects:** [[Cart (object)|Cart]], [[Spring (object)|Spring]]
**Fonte:** [Testo (PDF) — p.2](https://drive.google.com/file/d/1eNgr-xjyYDdb9Xk2r04cIKobNQ14mBXm/view)


<div class="qlang-split" data-lang="it"></div>

P1. Arricciando il riccio. Un carrello di massa $m$ appoggia contro una molla di costante elastica $k$, compressa di una distanza $x$. Si lascia andare la molla in modo che il carrello venga scagliato verso destra lungo un binario privo di attrito, come mostra la figura 1. Nel suo percorso incontra un anello circolare di raggio $R$, attraverso il quale sale. Si consideri che le dimensioni del carrello sono trascurabili rispetto a $R$.
a)
Calcola, in funzione di $k$, $m$ e $R$, di quanto $x_A$ si debba comprimere la molla affinché il carrello rimanga fermo nel punto A. Per una distanza $x < x_A$, il carrello si fermerà prima di A, in un punto determinato dall'angolo $\theta < 90^\circ$.
b) Ottieni l'espressione, in funzione di $x$, dell'angolo $\theta$ per cui il carrello si ferma.
Se desidera che il carrello compia un giro completo attorno al circuito, passando per il punto B.
c)
Disegna le forze che agiscono sul carrello quando passa per il punto B.
d) Qual è la velocità minima $v_B$ che deve avere il carrello nel punto B affinché compia una rivoluzione
Completa?
e)
Qual è la distanza minima $x_B$ di compressione della molla necessaria affinché il carrello raggiunga il punto B? Per una distanza $x$ tale che $x_A < x < x_B$, il carrello supererà il punto A, ma si staccherà dalla rotaia prima di raggiungere il punto B. f) Determina l'espressione, in funzione di $x$, dell'angolo $\theta_S$ a partire dal quale il carrello si stacca dalla rotaia.

Figura 1

P1. Soluzione
a)
Applicando la conservazione dell'energia tra il punto in cui il carrello appoggia contro la molla compressa e il punto A, situato a un'altezza di $R$, dove si ferma ($v_A = 0$),

$$\frac{1}{2}kx_A^2 = mgR,$$

(1) da cui otteniamo

$$x_A = \sqrt{\frac{2mgR}{k}}.$$

(2)
b) Come mostra la figura 2, l'altezza di un punto della pista in
La funzione di $\theta$ è data da $R(1-\cos\theta)$. Applicando la conservazione dell'energia tra il punto in cui il carrello preme contro la molla compressa e il punto dell'anello in cui il carrello si ferma ($v = 0$),

$$\frac{1}{2}kx^2 = mgR(1-\cos\theta),$$

(3) da dove

$$\cos\theta = 1 - \frac{kx^2}{2mgR}.$$

(4)
c) Nel punto B sul carrello agiranno il peso, $mg$, e la reazione normale della superficie della
pista, $N_B$, come mostrato nella figura 3.

d) Affinché raggiunga il punto B, non basta che lo raggiunga con $v_B = 0$. Come nel
Il ciclo descrive un movimento circolare; nel punto B vale che

$$mg + N_B = m\frac{v_B^2}{R},$$

(5) Poiché il peso non si annulla, il caso limite ($v_B$ minima) corrisponderebbe a $N_B = 0$, cosicché

$$v_B = \sqrt{gR}.$$

(6)
e) Applicando la conservazione dell'energia tra il punto in cui il carrello preme contro la molla compressa
e il punto B, situato a un'altezza di $2R$,

$$\frac{1}{2}kx_B^2 = mg2R + \frac{1}{2}mv_B^2.$$

(7) Sostituendo il valore $v_B$ nell'equazione (6),

$$\frac{1}{2}kx_B^2 = mg2R + \frac{1}{2}mgR,$$

(8) da cui possiamo isolare $x_B$,

$$x_B = \sqrt{\frac{5mgR}{k}}.$$

(9) f) La figura 4 mostra le forze che agiscono sul carrello una volta superato il punto A. La componente del peso in direzione radiale è $mg\cos(180-\theta)$, quindi

$$mg\cos(180-\theta) + N = m\frac{v^2}{R}.$$

(10) Il carrello perde il contatto con il loop quando $N = 0$, cosicché

$$v = \sqrt{gR\cos(180-\theta_S)}.$$

(11) Applicando la conservazione dell'energia tra il punto in cui il carrello preme contro la molla compressa e il punto dell'anello in cui si stacca,

$$\frac{1}{2}kx^2 = mgR\left[1+\cos(180-\theta_S)\right] + \frac{1}{2}mv^2.$$ (12) Sostituendo il valore di $v$ ottenuto nell'equazione (11) e utilizzando la relazione $\cos(180-\theta_S) = -\cos\theta_S$ si ottiene

$$\cos\theta_S = \frac{1}{3}\left(2 - \frac{kx^2}{mgR}\right).$$

(13)

Figura 2

Figura 3

Figura 4

<!--fig:start-->
![[_attachments/2024 35 OAF 2024 PRUEBA TEORICA/2024 35 OAF 2024 PRUEBA TEORICA_p2_f1.png]]
*carrello a molla e pista circolare*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2024 35 OAF 2024 PRUEBA TEORICA/2024 35 OAF 2024 PRUEBA TEORICA_p3_f2.png]]
*geometria pista circolare angolo theta*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2024 35 OAF 2024 PRUEBA TEORICA/2024 35 OAF 2024 PRUEBA TEORICA_p3_f3.png]]
*forze sul carrello in cima al cerchio*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2024 35 OAF 2024 PRUEBA TEORICA/2024 35 OAF 2024 PRUEBA TEORICA_p4_f4.png]]
*forze sul carrello angolo theta*
<!--fig:end-->

**Topic:** [[Newtonian Mechanics]], [[Conservation of Energy]], [[Rotational Dynamics]]
**Metodi:** [[Energy Conservation Method (metodo)|Energy Conservation Method]], [[Free-Body Diagram (metodo)|Free-Body Diagram]], [[Kinematic Equations (metodo)|Kinematic Equations]], [[Conservation of Energy (metodo)|Conservation of Energy]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]]
**Objects:** [[Cart (object)|Cart]], [[Spring (object)|Spring]]
**Fonte:** [Testo (PDF) — p.2](https://drive.google.com/file/d/1eNgr-xjyYDdb9Xk2r04cIKobNQ14mBXm/view)

<div class="qlang-split" data-lang="en"></div>

P1. Twisting the twist. A mass cart $m$ rests against a spring with constant $k$, which is compressed by a distance $x$. The spring is released so that the cart is flung to the right along a frictionless rail, as shown in Figure 1. In its path, the cart encounters a circular loop of radius $R$ and ascends through it. Assume that the dimensions of the cart are negligible compared with $R$.
a)
Calculate, in terms of $k$, $m$, and $R$, what distance $x_A$ the spring must be compressed by so that the cart comes to a stop at point A. For a distance $x < x_A$, the cart will stop before A, at a point determined by the angle $\theta < 90^\circ$.
b) Obtain the expression, in terms of $x$, for the angle $\theta$ at which the cart comes to a stop.
If it is desired that the cart complete one full circuit of the loop, passing through point B.
c)
Draw the forces acting on the cart as it passes through point B.
d) What is the minimum speed $v_B$ that the cart must have at point B in order for it to complete one revolution?
Complete?
e)
What is the minimum distance $x_B$ by which the spring must be compressed for the cart to reach point B? For a distance $x$ such that $x_A < x < x_B$, the cart will pass beyond point A but will detach from the rail before reaching point B. f) Obtain the expression, in terms of $x$, for the angle $\theta_S$ from which the cart detaches from the rail.

Figure 1

P1. Solution
a)
Applying the conservation of energy between the point at which the cart rests against the compressed spring and point A, which is at a height of $R$ and where the cart comes to a stop ($v_A = 0$),

$$\frac{1}{2}kx_A^2 = mgR,$$

(1) from which we obtain

$$x_A = \sqrt{\frac{2mgR}{k}}.$$

(2)
b) As shown in Figure 2, the height of a point on the track at
The function of $\theta$ is given by $R(1-\cos\theta)$. Applying conservation of energy between the point at which the cart rests against the compressed spring and the point on the loop at which the cart comes to a stop ($v = 0$),

$$\frac{1}{2}kx^2 = mgR(1-\cos\theta),$$

(3) from which

$$\cos\theta = 1 - \frac{kx^2}{2mgR}.$$

(4)
c) At point B on the cart, the weight, $mg$, and the normal of the surface of the
Track, $N_B$, as shown in Figure 3.

d) For it to reach point B, it is not enough for it to reach it with $v_B = 0$. As in the
Bucle describes a circular motion; at point B, it holds that

$$mg + N_B = m\frac{v_B^2}{R},$$

(5) Since the weight does not cancel out, the limiting case (minimum $v_B$) would correspond to $N_B = 0$, so

$$v_B = \sqrt{gR}.$$

(6)
e) Applying conservation of energy between the point at which the cart rests against the compressed spring
and point B, located at a height of $2R$,

$$\frac{1}{2}kx_B^2 = mg2R + \frac{1}{2}mv_B^2.$$

(7) Substituting the value $v_B$ from equation (6),

$$\frac{1}{2}kx_B^2 = mg2R + \frac{1}{2}mgR,$$

(8) from which we can solve for $x_B$,

$$x_B = \sqrt{\frac{5mgR}{k}}.$$

(9) f) Figure 4 shows the forces acting on the cart once point A has been passed. The component of the weight in the radial direction is $mg\cos(180-\theta)$, so

$$mg\cos(180-\theta) + N = m\frac{v^2}{R}.$$

(10) The cart loses contact with the loop when $N = 0$, so

$$v = \sqrt{gR\cos(180-\theta_S)}.$$

(11) Applying the conservation of energy between the point at which the cart rests against the compressed spring and the point on the loop at which it separates,

$$\frac{1}{2}kx^2 = mgR\left[1+\cos(180-\theta_S)\right] + \frac{1}{2}mv^2.$$ (12) By substituting the value of $v$ obtained from equation (11) and using the relation $\cos(180-\theta_S) = -\cos\theta_S$, one obtains

$$\cos\theta_S = \frac{1}{3}\left(2 - \frac{kx^2}{mgR}\right).$$

(13)

Figure 2

Figure 3

Figure 4

<!--fig:start-->
![[_attachments/2024 35 OAF 2024 PRUEBA TEORICA/2024 35 OAF 2024 PRUEBA TEORICA_p2_f1.png]]
*spring-loaded cart and circular track*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2024 35 OAF 2024 PRUEBA TEORICA/2024 35 OAF 2024 PRUEBA TEORICA_p3_f2.png]]
*geometry circular track angle theta*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2024 35 OAF 2024 PRUEBA TEORICA/2024 35 OAF 2024 PRUEBA TEORICA_p3_f3.png]]
*forces on the cart at the top of the circle*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2024 35 OAF 2024 PRUEBA TEORICA/2024 35 OAF 2024 PRUEBA TEORICA_p4_f4.png]]
*forces on the cart, angle theta*
<!--fig:end-->

**Topic:** [[Newtonian Mechanics]], [[Conservation of Energy]], [[Rotational Dynamics]]
**Metodi:** [[Energy Conservation Method (metodo)|Energy Conservation Method]], [[Free-Body Diagram (metodo)|Free-Body Diagram]], [[Kinematic Equations (metodo)|Kinematic Equations]], [[Conservation of Energy (metodo)|Conservation of Energy]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]]
**Objects:** [[Cart (object)|Cart]], [[Spring (object)|Spring]]
**Fonte:** [Testo (PDF) — p.2](https://drive.google.com/file/d/1eNgr-xjyYDdb9Xk2r04cIKobNQ14mBXm/view)



<span class="atom-split" id="q02" data-atom="q02" data-title="Spagna 2024 — Quesito 2" data-tags="kg/prova,paese/Spagna,comp/Spagna,cluster/Meccanica,object/photon,object/mirror,topic/conservation-of-momentum,topic/newtonian-mechanics,topic/thermodynamics"></span>

<div class="qlang-switch" data-default="es"></div>



P2. Viaje a Próxima b.
Alfa Centauri es un sistema estelar compuesto por tres estrellas, la más pequeña de las cuales, Próxima
Centauri, es una enana roja y la estrella más próxima al Sol, a 4,25 años-luz. Próxima Centauri tiene al menos
un planeta, Próxima b, descubierto en 2016, y que despertó mucho interés al ser de tamaño similar a la Tierra
y estar en la zona habitable de la estrella, en la que puede existir agua en estado líquido.
Con la tecnología actual se tardaría del orden de 30000 años en alcanzar el
sistema estelar de Alfa Centauri. Sin embargo, una propuesta reciente denominada
Breakthrough Starshot1, que lideraron Zuckerberg y Hawking, propuso conseguirlo
en 20 años con naves espaciales miniaturizadas de unos gramos de masa impulsadas
mediante velas de luz. Todavía hay que desarrollar esta tecnología, pero parece un
hito accesible en unos años de investigación.
Considera que la masa de la nave espacial es de $1{,}5$ g y que, partiendo del reposo, alcanza una velocidad
estable de crucero $v_0$, que mantiene durante los 20 años de su viaje.
a)
Calcula la velocidad $v_0$, suponiendo que se alcanza de forma inmediata.
Realmente la velocidad $v_0$ no se adquiere de forma inmediata, sino que hay que acelerar la nave durante
un determinado tiempo $\Delta t$, usando una fuerza constante $F$, que actúa sobre la vela.
b) Expresa la fuerza $F$ necesaria para alcanzar $v_0$, en función de $\Delta t$.
Las velas de luz utilizarán la presión de la radiación de un haz láser emitido desde la Tierra para generar
el impulso necesario sobre la vela, mucho mayor que el de la radiación solar. Para ver cómo puede la luz
empujar una vela tienes que pensar que la luz está compuesta por partículas, los fotones, que tienen energía, $E$
y momento lineal, $p$, aunque no tengan masa, siendo la relación entre ellos $p = E/c$, donde $c$ es la velocidad de
la luz. Considera que la vela se comporta como un espejo perfecto (equivalente a una pared rígida) y que los
fotones inciden perpendicularmente a la vela.
c)
Obtén la expresión de la fuerza realizada sobre la vela por un gran número de fotones, $N$, durante el
tiempo, $\Delta t$, en el que el sistema de aceleración, es decir el láser, esté activo.
Supón que la vela tiene unas dimensiones de $4\times4\ \text{m}^2$, y que el sistema láser la ilumina con una intensidad
de $6{,}25\ \text{GW/m}^2$.
d) Calcula la potencia de la luz que incide sobre la vela.
e)
¿Durante cuánto tiempo $\Delta t$ tendrá que estar encendido el sistema láser para conseguir impulsar la nave
hasta Próxima b como se desea?
Las velas solares se realizan con materiales muy delgados y resistentes, como por ejemplo el polímero
denominado Kapton, ampliamente utilizado en aplicaciones espaciales, que es estable hasta $400\ ^\circ\text{C}$, tiene una
densidad de $1{,}42\ \text{g/cm}^3$, y un calor específico de $1090\ \text{J/kg·K}$. El Kapton debe llevar un recubrimiento de
multicapas que le confiera gran reflectancia, aunque una pequeña parte de la energía (alrededor de $10^{-11}$ veces
la radiación incidente) será absorbida, calentando el material. Considera que la lámina tiene un espesor de
$0{,}05$ micras.
f)
Calcula el incremento de temperatura de la vela durante el tiempo que está iluminada por el láser.
Dato: velocidad de la luz en vacío $c = 3\times10^5$ km/s.

1 https://breakthroughinitiatives.org/initiative/3

P2. Solución
a)
La distancia entre Próxima b y la Tierra es de 4,25 años luz, y el tiempo del viaje desde la Tierra debe ser
de 20 años, de modo que la velocidad con la que se mueve la nave (supuesta constante) es

$$v_0 = \frac{4{,}25}{20}c \quad\to\quad v_0 = 0{,}21c.$$

(1)
b) En el movimiento uniformemente acelerado partiendo del reposo podemos obtener la aceleración a partir
del cambio de velocidad en un determinado intervalo temporal,

$$a = \frac{\Delta v}{\Delta t} = \frac{v_0 - 0}{\Delta t} = \frac{0{,}21c}{\Delta t},$$

(2)
de modo que la fuerza expresada en unidades del SI quedará como

$$F = m\cdot a = 1{,}5\times10^{-3}\,\frac{0{,}21\times3\times10^8}{\Delta t} \quad\to\quad F = \frac{94500}{\Delta t}.$$
(3)
c)
Podemos calcular la fuerza a partir del momento lineal transferido por el fotón a la vela-espejo,
$N$, $\Delta p$,

$$F = \frac{\Delta p}{\Delta t}.$$

(4)
Como cada fotón incide con momento $p$ y se refleja con el mismo momento en sentido contrario, el
momento transferido por el fotón es $2p$, de modo que podemos calcular la fuerza media producida por el
choque de $N$ fotones como

$$F = \frac{N\cdot 2p}{\Delta t},$$

(5)
y, teniendo en cuenta la relación $p = E/c$, se obtiene

$$F = \frac{2NE}{c\Delta t}.$$

(6)
Este cálculo no sería correcto si solo hubiera una partícula, pero al haber $N$ partículas que chocan contra
la vela durante el tiempo $\Delta t$ en el que está activo el láser, podemos calcular la fuerza promedio sobre la
vela durante todo ese tiempo, de forma similar a como se hace en el estudio de la presión de las moléculas
de un gas sobre la pared del recipiente que lo contiene.
d) La potencia recogida por la vela se puede calcular como el producto de la intensidad de la luz multiplicado
por la superficie de la vela,

$$P = I\cdot A = 6{,}25\times4\times4\ \text{GW} \quad\to\quad P = 100\ \text{GW}.$$
(7)
e)
A partir de la potencia que incide sobre la vela, podemos obtener la energía recibida en el tiempo $\Delta t$ que
el láser está activo por el choque de los $N$ fotones,

$$NE = P\Delta t,$$

(8)
de modo que la fuerza sobre la vela calculada en (6) se puede expresar como

$$F = \frac{2P}{c} = \frac{2\times10^{11}}{3\times10^8} = 667\ \text{N}.$$

(9)

Por lo tanto, el tiempo $\Delta t$ que debe estar encendido el láser se obtiene a partir de la ecuación (3),

$$\Delta t = \frac{94500}{F} = \frac{94500}{667} \quad\to\quad \Delta t = 142\ \text{s}.$$

(10)
f)
La variación de temperatura de la lámina de Kapton es proporcional al calor, $Q$, absorbido por la misma,

$$\Delta T = \frac{Q}{mc_e},$$

(11)
donde $m$ es la masa de la vela y $c_e$ el calor específico del material. La masa de la vela se puede obtener a
partir de la densidad $\rho$ del Kapton, del espesor $d$ y de la superficie $A$,

$$m = \rho A d.$$

(12)
El calor absorbido por el material será

$$Q = 10^{-11}P\Delta t.$$

(13)
Introduciendo (12) y (13) en (11) obtenemos

$$\Delta T = \frac{10^{-11}P\Delta t}{\rho A d c_e} = \frac{10^{-11}\times10^{11}\times142}{1{,}42\times10^3\times4\times4\times0{,}05\times10^{-6}\times1090},$$

$$\Delta T = 115\ \text{K} = 115\ ^\circ\text{C}.$$

(11)

Actualmente, la tecnología disponible no permite la producción de láminas de Kapton tan delgadas ni la
creación de recubrimientos con una reflectancia tan alta como los indicados en el ejercicio. Estos
requisitos, junto con otros desafíos inherentes a la misión Breakthrough Starshot, plantean un formidable
reto científico y tecnológico. Este desafío será abordado en las próximas décadas, y es probable que
algunos de los participantes en esta Olimpiada de Física contribuyan a los avances en este campo.

**Topic:** [[Conservation of Momentum]], [[Newtonian Mechanics]], [[Thermodynamics]]
**Metodi:** [[Impulse-Momentum Theorem (metodo)|Impulse-Momentum Theorem]], [[Conservation of Momentum (metodo)|Conservation of Momentum]], [[First Law of Thermodynamics (metodo)|First Law of Thermodynamics]], [[Kinematic Equations (metodo)|Kinematic Equations]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Photon (object)|Photon]], [[Mirror (object)|Mirror]]
**Fonte:** [Testo (PDF) — p.5](https://drive.google.com/file/d/1eNgr-xjyYDdb9Xk2r04cIKobNQ14mBXm/view)


<div class="qlang-split" data-lang="it"></div>

P2. Viaggio verso Proxima b. Alfa Centauri è un sistema stellare composto da tre stelle; la più piccola di esse, Proxima Centauri, è una nana rossa e la stella più vicina al Sole, a 4,25 anni luce. Proxima Centauri ha almeno un pianeta, Proxima b, scoperto nel 2016, e tale pianeta ha suscitato molto interesse poiché ha dimensioni simili a quelle della Terra e si trova nella zona abitabile della stella, dove può esistere acqua liquida. Con la tecnologia attuale, ci vorrebbero all'incirca 30.000 anni per raggiungere il sistema stellare di Alfa Centauri. Tuttavia, una proposta recente denominata Breakthrough Starshot1, guidata da Zuckerberg e Hawking, ha proposto di riuscirci in 20 anni con navicelle spaziali miniaturizzate di circa un grammo di massa, spinte mediante vele solari. Questa tecnologia deve ancora essere sviluppata, ma sembra un traguardo raggiungibile in alcuni anni di ricerca. Si consideri che la massa della navicella spaziale è di $1{,}5$ g e che, partendo da ferma, raggiunge una velocità di crociera stabile di $v_0$, che mantiene per i 20 anni del suo viaggio.
a)
Calcola la velocità $v_0$, supponendo che venga raggiunta immediatamente. In realtà la velocità $v_0$ non viene acquisita immediatamente, ma bisogna accelerare la nave per un certo intervallo di tempo $\Delta t$, applicando una forza costante $F$ che agisce sulla vela.
b) Esprimi la forza $F$ necessaria per raggiungere $v_0$, in funzione di $\Delta t$.
Le vele a luce useranno la pressione di radiazione di un fascio laser emesso dalla Terra per generare sull'ala solare l'impulso necessario, di molto superiore a quello della radiazione solare. Per capire come la luce possa spingere un'ala solare, devi pensare che la luce è composta da particelle, i fotoni, che possiedono energia, $E$, e quantità di moto lineare, $p$, pur non avendo massa, con il rapporto tra queste due grandezze pari a $p = E/c$, dove $c$ è la velocità della luce. Considera che l'ala solare si comporta come uno specchio perfetto (equivalente a una parete rigida) e che i fotoni incidono perpendicolarmente sull'ala solare.
c)
Ottieni l'espressione della forza esercitata sulla vela da un gran numero di fotoni, $N$, durante il tempo, $\Delta t$, in cui il sistema di accelerazione, cioè il laser, è attivo. Supponi che la vela abbia dimensioni pari a $4\times4\ \text{m}^2$ e che il sistema laser la illumini con un'intensità di $6{,}25\ \text{GW/m}^2$.
d) Calcola la potenza della luce che incide sulla candela.
e)
Per quanto tempo $\Delta t$ dovrà restare acceso il sistema laser per riuscire a spingere la nave fino a Proxima b come si desidera? Le vele solari sono realizzate con materiali molto sottili e resistenti, come ad esempio il polimero chiamato Kapton, ampiamente utilizzato nelle applicazioni spaziali, che è stabile fino a $400\ ^\circ\text{C}$, ha una densità di $1{,}42\ \text{g/cm}^3$ e un calore specifico di $1090\ \text{J/kg·K}$. Il Kapton deve essere dotato di un rivestimento multicappa che gli conferisca una elevata riflettività, sebbene una piccola parte dell'energia (circa $10^{-11}$ volte la radiazione incidente) venga assorbita, riscaldando il materiale. Si consideri che la lamina ha uno spessore di $0{,}05$ micron. f) Calcola l'incremento di temperatura della vela durante il tempo in cui è illuminata dal laser. Dato: velocità della luce nel vuoto $c = 3\times10^5$ km/s.

1 https://breakthroughinitiatives.org/initiative/3

P2. Soluzione
a)
La distanza tra Próxima b e la Terra è di 4,25 anni luce, e il tempo del viaggio dalla Terra deve essere di 20 anni, cosicché la velocità con cui si muove la nave (supposta costante) è

$$v_0 = \frac{4{,}25}{20}c \quad\to\quad v_0 = 0{,}21c.$$

(1)
b) Nel moto uniformemente accelerato a partire dalla quiete, possiamo ottenere l'accelerazione a partire da
della variazione di velocità in un determinato intervallo di tempo,

$$a = \frac{\Delta v}{\Delta t} = \frac{v_0 - 0}{\Delta t} = \frac{0{,}21c}{\Delta t},$$

(2) in modo che la forza espressa in unità SI risulterà come

$$F = m\cdot a = 1{,}5\times10^{-3}\,\frac{0{,}21\times3\times10^8}{\Delta t} \quad\to\quad F = \frac{94500}{\Delta t}.$$ (3)
c)
Possiamo calcolare la forza a partire dalla quantità di moto trasferita dal fotone alla vela-specchio, $N$, $\Delta p$,

$$F = \frac{\Delta p}{\Delta t}.$$

(4) Poiché ogni fotone incide con momento $p$ e si riflette con lo stesso momento in direzione opposta, il momento trasferito dal fotone è $2p$, cosicché possiamo calcolare la forza media prodotta dall'urto di $N$ fotoni come

$$F = \frac{N\cdot 2p}{\Delta t},$$

(5) y, tenendo conto della relazione $p = E/c$, si ottiene

$$F = \frac{2NE}{c\Delta t}.$$

(6) Questo calcolo non sarebbe corretto se ci fosse una sola particella, ma poiché ci sono $N$ particelle che impattano sulla vela durante l'intervallo di tempo $\Delta t$ in cui il laser è attivo, possiamo calcolare la forza media sulla vela per tutto quel tempo, in modo simile a quanto si fa nello studio della pressione esercitata dalle molecole di un gas sulla parete del recipiente che lo contiene.
d) La potenza raccolta dalla vela può essere calcolata come il prodotto dell'intensità della luce moltiplicato
attraverso la superficie della vela,

$$P = I\cdot A = 6{,}25\times4\times4\ \text{GW} \quad\to\quad P = 100\ \text{GW}.$$ (7)
e)
A partire dalla potenza che incide sulla vela, possiamo ottenere l'energia ricevuta nel tempo $\Delta t$ in cui il laser è attivo a causa dell'urto dei $N$ fotoni,

$$NE = P\Delta t,$$

(8) cosicché la forza sulla vela calcolata in (6) può essere espressa come

$$F = \frac{2P}{c} = \frac{2\times10^{11}}{3\times10^8} = 667\ \text{N}.$$

(9)

Pertanto, il tempo $\Delta t$ per cui il laser deve rimanere acceso si ottiene dall'equazione (3),

$$\Delta t = \frac{94500}{F} = \frac{94500}{667} \quad\to\quad \Delta t = 142\ \text{s}.$$

(10) f) La variazione di temperatura della lamina di Kapton è proporzionale al calore, $Q$, assorbito dalla stessa,

$$\Delta T = \frac{Q}{mc_e},$$

(11) dove $m$ è la massa della vela e $c_e$ è il calore specifico del materiale. La massa della vela si può ottenere a partire dalla densità $\rho$ del Kapton, dallo spessore $d$ e dalla superficie $A$,

$$m = \rho A d.$$

(12) Il calore assorbito dal materiale sarà

$$Q = 10^{-11}P\Delta t.$$

(13) Sostituendo (12) e (13) in (11), otteniamo

$$\Delta T = \frac{10^{-11}P\Delta t}{\rho A d c_e} = \frac{10^{-11}\times10^{11}\times142}{1{,}42\times10^3\times4\times4\times0{,}05\times10^{-6}\times1090},$$

$$\Delta T = 115\ \text{K} = 115\ ^\circ\text{C}.$$

(11)

Attualmente, la tecnologia disponibile non consente di produrre lamine di Kapton così sottili né di creare rivestimenti con una riflettanza così elevata come quelli indicati nell'esercizio. Questi requisiti, insieme ad altre sfide intrinseche alla missione Breakthrough Starshot, pongono una formidabile sfida scientifica e tecnologica. Questa sfida sarà affrontata nelle prossime decine di anni, e è probabile che alcuni dei partecipanti a questa Olimpiade di Fisica contribuiscano ai progressi in questo campo.

**Topic:** [[Conservation of Momentum]], [[Newtonian Mechanics]], [[Thermodynamics]]
**Metodi:** [[Impulse-Momentum Theorem (metodo)|Impulse-Momentum Theorem]], [[Conservation of Momentum (metodo)|Conservation of Momentum]], [[First Law of Thermodynamics (metodo)|First Law of Thermodynamics]], [[Kinematic Equations (metodo)|Kinematic Equations]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Photon (object)|Photon]], [[Mirror (object)|Mirror]]
**Fonte:** [Testo (PDF) — p.5](https://drive.google.com/file/d/1eNgr-xjyYDdb9Xk2r04cIKobNQ14mBXm/view)

<div class="qlang-split" data-lang="en"></div>

P2. Journey to Proxima b. Alpha Centauri is a star system composed of three stars; the smallest of these, Proxima Centauri, is a red dwarf and the closest star to the Sun, at 4.25 light-years away. Proxima Centauri has at least one planet, Proxima b, discovered in 2016; this planet attracted considerable interest because it is roughly the same size as Earth and lies within the star's habitable zone, where liquid water could exist. With current technology, it would take on the order of 30,000 years to reach the Alpha Centauri star system. However, a recent proposal called Breakthrough Starshot1, led by Zuckerberg and Hawking, proposed achieving this in 20 years using miniaturized spacecraft weighing about a gram and propelled by light sails. This technology still needs to be developed, but it seems like an achievable milestone within a few years of research. Assume that the mass of the spacecraft is $1{,}5$ g and that, starting from rest, it reaches a steady cruising speed of $v_0$, which it maintains throughout its 20-year journey.
a)
Calculate the velocity $v_0$, assuming that it is reached immediately. In reality, the velocity $v_0$ is not acquired immediately; instead, the vessel must be accelerated for a certain time $\Delta t$ using a constant force $F$ that acts on the sail.
b) Express the force $F$ required to reach $v_0$ in terms of $\Delta t$.
Light sails will use the radiation pressure of a laser beam emitted from Earth to generate the necessary thrust on the sail—a thrust much greater than that of solar radiation. To see how light can push a sail, you have to think of light as being made up of particles, photons, which have energy, $E$, and linear momentum, $p$, even though they have no mass, with the relationship between them being $p = E/c$, where $c$ is the speed of light. Consider that the sail behaves like a perfect mirror (equivalent to a rigid wall) and that the photons strike the sail perpendicularly.
c)
Obtain the expression for the force exerted on the sail by a large number of photons, $N$, over the time interval, $\Delta t$, during which the acceleration system—that is, the laser—is active. Assume that the sail has dimensions of $4\times4\ \text{m}^2$ and that the laser system illuminates it with an intensity of $6{,}25\ \text{GW/m}^2$.
d) Calculate the power of the light incident on the candle.
e)
For how long will $\Delta t$ the laser system have to be on in order to propel the spacecraft to Proxima b as desired? Solar sails are made from very thin and strong materials, such as the polymer called Kapton, which is widely used in space applications; Kapton is stable up to $400\ ^\circ\text{C}$, has a density of $1{,}42\ \text{g/cm}^3$, and a specific heat of $1090\ \text{J/kg·K}$. Kapton must have a multilayer coating that gives it high reflectivity, although a small portion of the energy (about $10^{-11}$ times the incident radiation) will be absorbed, heating the material. Assume that the sheet has a thickness of $0{,}05$ microns. f) Calculate the temperature rise of the sail during the time it is illuminated by the laser. Data: speed of light in a vacuum $c = 3\times10^5$ km/s.

1 https://breakthroughinitiatives.org/initiative/3

P2. Solution
a)
The distance between Proxima b and Earth is 4.25 light-years, and the travel time from Earth must be 20 years, so the speed at which the spacecraft is moving (assumed to be constant) is

$$v_0 = \frac{4{,}25}{20}c \quad\to\quad v_0 = 0{,}21c.$$

(1)
b) In uniformly accelerated motion starting from rest, we can obtain the acceleration a from
of the change in speed over a given time interval,

$$a = \frac{\Delta v}{\Delta t} = \frac{v_0 - 0}{\Delta t} = \frac{0{,}21c}{\Delta t},$$

(2) so that the force expressed in SI units will be as

$$F = m\cdot a = 1{,}5\times10^{-3}\,\frac{0{,}21\times3\times10^8}{\Delta t} \quad\to\quad F = \frac{94500}{\Delta t}.$$ (3)
c)
We can calculate the force from the linear momentum transferred by the photon to the mirror sail, $N$, $\Delta p$,

$$F = \frac{\Delta p}{\Delta t}.$$

(4) Since each photon impinges with momentum $p$ and is reflected with the same momentum in the opposite direction, the momentum transferred by the photon is $2p$, so we can calculate the average force produced by the collision of $N$ photons as

$$F = \frac{N\cdot 2p}{\Delta t},$$

(5) y, taking into account the relationship $p = E/c$, is obtained

$$F = \frac{2NE}{c\Delta t}.$$

(6) This calculation would not be correct if there were only one particle, but since there are $N$ particles colliding with the sail during the time $\Delta t$ in which the laser is active, we can calculate the average force on the sail over the entire duration of that time, in a manner similar to that used in the study of the pressure exerted by the molecules of a gas on the wall of the container holding the gas.
d) The power captured by the sail can be calculated as the product of the light intensity multiplied
through the surface of the sail,

$$P = I\cdot A = 6{,}25\times4\times4\ \text{GW} \quad\to\quad P = 100\ \text{GW}.$$ (7)
e)
Starting from the power incident on the sail, we can obtain the energy received over the time $\Delta t$ during which the laser is active due to the collision of the $N$ photons,

$$NE = P\Delta t,$$

(8) so that the force on the sail calculated in (6) can be expressed as

$$F = \frac{2P}{c} = \frac{2\times10^{11}}{3\times10^8} = 667\ \text{N}.$$

(9)

Therefore, the time $\Delta t$ during which the laser must be on is obtained from equation (3),

$$\Delta t = \frac{94500}{F} = \frac{94500}{667} \quad\to\quad \Delta t = 142\ \text{s}.$$

(10) f) The temperature variation of the Kapton film is proportional to the heat, $Q$, absorbed by the film,

$$\Delta T = \frac{Q}{mc_e},$$

(11) where $m$ is the mass of the sail and $c_e$ is the specific heat of the material. The mass of the sail can be obtained from the density $\rho$ of Kapton, the thickness $d$, and the surface area $A$,

$$m = \rho A d.$$

(12) The heat absorbed by the material will be

$$Q = 10^{-11}P\Delta t.$$

(13) Substituting (12) and (13) into (11), we obtain

$$\Delta T = \frac{10^{-11}P\Delta t}{\rho A d c_e} = \frac{10^{-11}\times10^{11}\times142}{1{,}42\times10^3\times4\times4\times0{,}05\times10^{-6}\times1090},$$

$$\Delta T = 115\ \text{K} = 115\ ^\circ\text{C}.$$

(11)

Currently, available technology does not allow the production of Kapton sheets that are as thin as those specified in the exercise, nor the creation of coatings with reflectance as high as that specified in the exercise. These requirements, along with other challenges inherent in the Breakthrough Starshot mission, pose a formidable scientific and technological challenge. This challenge will be addressed over the coming decades, and it is likely that some of the participants in this Physics Olympiad will contribute to advances in this field.

**Topic:** [[Conservation of Momentum]], [[Newtonian Mechanics]], [[Thermodynamics]]
**Metodi:** [[Impulse-Momentum Theorem (metodo)|Impulse-Momentum Theorem]], [[Conservation of Momentum (metodo)|Conservation of Momentum]], [[First Law of Thermodynamics (metodo)|First Law of Thermodynamics]], [[Kinematic Equations (metodo)|Kinematic Equations]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Photon (object)|Photon]], [[Mirror (object)|Mirror]]
**Fonte:** [Testo (PDF) — p.5](https://drive.google.com/file/d/1eNgr-xjyYDdb9Xk2r04cIKobNQ14mBXm/view)



<span class="atom-split" id="q03" data-atom="q03" data-title="Spagna 2024 — Quesito 3" data-tags="kg/prova,paese/Spagna,comp/Spagna,cluster/Meccanica,object/cylinder,object/membrane,object/point-charge,topic/electrostatics,topic/circuits,topic/newtonian-mechanics"></span>

<div class="qlang-switch" data-default="es"></div>



P3. Modelo físico de una neurona.
El pasado 25 de octubre de 2023, se inauguró en el edificio Paraninfo de la Universidad de Zaragoza un
nuevo espacio expositivo permanente dedicado a la figura de Santiago Ramón y Cajal, Premio Nobel de
Medicina en 1906, en reconocimiento a su trabajo sobre la estructura del sistema nervioso. La neurona
constituye el elemento básico del sistema nervioso (Fig. 1). A través del axón se transmite el impulso
nervioso desde el cuerpo celular hasta los terminales del axón.
Podemos considerar el axón como un cilindro rodeado por la
membrana celular y relleno por el axoplasma, que es una disolución de
diversos iones en agua, entre los que destacan Na+ y K+. El exterior de la
membrana del axón está rodeado también de una disolución con diferentes
concentraciones de los mismos iones. En la membrana hay un conjunto de
canales que permiten o bloquean el paso de iones y unas proteínas
denominadas bombas sodio-potasio, que extraen sodio e introducen potasio,
a costa del consumo de energía metabólica.
Cuando la neurona está en reposo, la pared interna de la membrana
celular está cargada negativamente y la pared externa está cargada
positivamente, con una diferencia de potencial electrostático
$$V_0 = -70\ \text{mV}$$
respecto del exterior de la membrana. En esta situación de reposo, la
concentración de iones de Na+ y K+ en el interior y el exterior de la
membrana es la que se muestra en la Tabla 1.
Además del efecto sobre los iones del potencial electrostático, las
diferencias de concentración de cada ion entre el interior y el exterior tienden
a igualarse a través de la membrana. Este efecto puede expresarse mediante un potencial $V_X$, al que se ve
sometido el ion X, denominado potencial de Nerst, que viene determinado por

$$V_X = \frac{RT}{eN_A}\ln\frac{[X]_\text{ext}}{[X]_\text{int}},$$

(1)
con $R$ la constante de los gases ideales, $T$ la temperatura, $e$ la unidad de carga elemental, $N_A$ el número de
Avogadro, y $[X]_\text{int}$ y $[X]_\text{ext}$ las concentraciones del ion X en el interior y exterior de la membrana celular,
respectivamente.
El "duelo" entre la interacción eléctrica y el gradiente de concentración de ambos iones entre el interior
y el exterior celular resultan en una diferencia de potencial $V_X^\text{eff}$, denominada potencial efectivo, diferente
para cada ion X, dada por

$$V_X^\text{eff} = V_X - V_0.$$

(2)
a)
Con las concentraciones de los iones Na+ y K+ mostradas en la Tabla 1, calcula el potencial efectivo
para cada ion. ¿Qué efecto producirá este potencial efectivo en cada ion a ambos lados de la membrana?
Considera que un ion K+ pasa del interior al exterior de la membrana sin experimentar ningún tipo de
rozamiento, partiendo del reposo desde un punto en el eje del axón.
b) Determina la velocidad del ion K+ al abandonar la membrana celular.
c)
¿Cuánto tiempo tarda el ion K+ en recorrer el radio del axón?

| Ion | Concentración $(\text{mol/m}^3)$ Interior | Concentración $(\text{mol/m}^3)$ Exterior |
| --- | --- | --- |
| Na+ | 15 | 145 |
| K+ | 150 | 5 |

Tabla 1

Figura 1

Cuando llega un estímulo nervioso a un punto del axón (que tomamos como $x = 0$), la diferencia de
potencial de la membrana en ese punto aumenta hasta $V_p = +40$ mV. Esta diferencia de potencial disminuye
con la distancia a lo largo del axón hasta alcanzar el potencial de reposo $V_0$ debido a dos efectos: la corriente
que se pierde a través de la membrana debida a canales iónicos permanentemente abiertos, caracterizada por
la llamada conductancia por unidad de área, $g_m \approx 0{,}01\ \text{k}\Omega^{-1}\text{cm}^{-2}$; y una resistencia a lo largo del axón debida
al axoplasma, $R_L$, que es directamente proporcional a la resistividad del líquido intracelular, $\rho_a$, a la longitud
del axón, $L_a$, e inversamente proporcional a la sección transversal del axón, $S_a$.
d) Escribe la expresión de la resistencia eléctrica $R_L$ en función de $\rho_a$, $L_a$ y del radio del axón. Calcula su
valor numérico.
Es posible expresar la diferencia de potencial a lo largo del axón en función de λ como

$$V(x) = (V_p - V_0)e^{-x/\lambda},$$

(3)
donde $\lambda = 1/\sqrt{g_m R_L}$ se denomina "parámetro espacial", e indica qué distancia recorre una corriente
eléctrica para un estímulo débil antes de que la mayor parte de ella se pierda a través de la membrana.
e)
Obtén el valor del parámetro espacial $\lambda$.
f)
Calcula el trabajo realizado sobre un ion Na+ para trasladarlo desde $x = 0$ hasta una distancia
$x_m = 0{,}2$ cm.
g)
Obtén la expresión en función de $x$ de la fuerza eléctrica que actúa sobre una carga $q$ a lo largo del axón
a partir de la derivada (gradiente) del potencial.
Ayuda: Sea $f(x) = a\cdot e^{b\cdot x}$ con $a$ y $b$ constantes, entonces $\dfrac{df(x)}{dx} = a\cdot b\cdot e^{b\cdot x}$.
h) Calcula el valor de la fuerza que actúa en la dirección del eje del axón sobre ion Na+ situado en la
posición $x = 0$.

Datos:
•
Constante de los gases ideales: $R = 8{,}31\ \text{J mol}^{-1}\text{K}^{-1}$
•
Temperatura del cuerpo humano: $T_\text{cuerpo} = 37\ ^\circ\text{C}$.
•
Unidad de carga elemental: $1e = 1{,}602\times10^{-19}$ C.
•
Número de Avogadro: $N_A = 6{,}022\times10^{23}\ \text{mol}^{-1}$.
•
Diámetro del axón: $D_A = 10\ \mu\text{m}$.
•
Masas atómicas: $m(\text{Na}) = 23\,\text{u}$, $m(\text{K}) = 39\,\text{u}$.
•
Unidad de masa atómica: $1\,\text{u} = 1{,}66\times10^{-27}$ kg.
•
Resistividad del líquido intracelular: $\rho_a = 60\ \Omega$ cm.
•
Longitud del axón: $L_a = 5$ mm.

P3. Solución
a)
Con la expresión (1), calculamos el potencial de Nerst para cada ion:

$$V_{K^+} = \frac{RT}{eN_A}\ln\frac{[K^+]_\text{ext}}{[K^+]_\text{int}} = \frac{8{,}31\times310{,}15}{1{,}602\times10^{-19}\times6{,}022\times10^{23}}\ln\left(\frac{5}{150}\right) = -91\ \text{mV},$$
(4)

$$V_{Na^+} = \frac{RT}{eN_A}\ln\frac{[Na^+]_\text{ext}}{[Na^+]_\text{int}} = \frac{8{,}31\times310{,}15}{1{,}602\times10^{-19}\times6{,}022\times10^{23}}\ln\left(\frac{145}{15}\right) = 61\ \text{mV}.$$
(5)
Sustituyendo el potencial de Nerst en la expresión (2) y teniendo en cuenta que el potencial en reposo es
$V_0 = -70\ \text{mV}$, obtenemos el potencial efectivo para cada ion:

$$V_{K^+}^\text{eff} = 21\ \text{mV},$$

(6)

$$V_{Na^+}^\text{eff} = -131\ \text{mV}.$$

(7)
Como el potencial efectivo para el K+ es positivo, los iones K+ experimentarán una fuerza que tiende a
sacarlos de la célula. Para el Na+ la situación es la contraria, al ser negativo el potencial efectivo, los
iones de Na+ tienden a entrar en la célula. Cuando se abran los canales iónicos, se producirá un flujo
hacia afuera de iones de K+ y un flujo hacia dentro de iones Na+.
b) En el interior de la célula, el ion de K+ está en reposo y, por tanto, sólo tiene energía potencial,
$E_{p,\text{int}} = qV_{K^+}^\text{eff}$. Sin embargo, en el exterior de la célula el potencial es nulo, por lo que toda la energía
potencial inicial se habrá convertido en energía cinética:

$$E_{p,\text{int}} = E_{c,\text{ext}} \quad\to\quad qV_{K^+}^\text{eff} = \frac{1}{2}mv^2,$$

(8)

$$v = \sqrt{\frac{2qV_{K^+}^\text{eff}}{m}} = \sqrt{\frac{2\times1{,}602\times10^{-19}\times0{,}021}{39\times1{,}66\times10^{-27}}} \quad\to\quad v = 322{,}4\ \text{m/s}.$$
(9)
c)
Al estar sometido a la fuerza eléctrica, el ion de K+ describe un MRUA en el que la velocidad y la
distancia recorrida (el radio $r_a$ del axón) se pueden expresar de la siguiente manera:

$$\left.\begin{aligned} v &= at \\ r_a &= \tfrac{1}{2}at^2 \end{aligned}\right\} \to t = \frac{2r_a}{v} = \frac{2\times5\times10^{-6}}{322{,}4} \quad\to\quad t = 31\ \text{ns}.$$
(10)
d) Podemos expresar la resistencia eléctrica como:

$$R_L = \rho_a\frac{L_a}{S_a}.$$

(11)
Considerando que el axón es un cilindro, la sección transversal en función del radio del axón vendrá
dada por $S_a = \pi r_a^2$. Por tanto

$$R_L = \rho_a\frac{L_a}{\pi r_a^2}.$$

(12)

Sustituyendo en (12) los valores de los datos del problema,

$$R_L = 3{,}8\times10^7\ \Omega = 38\ \text{M}\Omega.$$

(13)
e)
Sustituyendo en la expresión $\lambda = 1/\sqrt{g_m R_L}$ el valor de $R_L$ y $g_m$ se obtiene

$$\lambda = 0{,}05\ \text{cm}.$$

(14)
f)
El trabajo realizado sobre un ión Na+ para trasladarlo desde $x = 0$ hasta $x_m = 0{,}2$ cm vendrá dado por

$$W = -q[V(x_m)-V(0)] = q(V_p - V_0)(1-e^{-x_m/\lambda}) \quad\to\quad W = 1{,}73\times10^{-20}\ \text{J}.$$

(15)
g)
Obtenemos la expresión de la fuerza eléctrica a partir de la derivada del potencial,

$$F(x) = qE(x) = -q\frac{dV(x)}{dx} \quad\to\quad F(x) = \frac{q(V_p - V_0)}{\lambda}e^{-x/\lambda}.$$

(16)
h) Sustituyendo $x = 0$ en la expresión (16),

$$F(x = 0) = \frac{q(V_p - V_0)}{\lambda} \quad\to\quad F(x = 0) = 3{,}52\times10^{-17}\ \text{N}.$$

(14)

<!--fig:start-->
![[_attachments/2024 35 OAF 2024 PRUEBA TEORICA/2024 35 OAF 2024 PRUEBA TEORICA_p8_f5.png]]
*illustrazione anatomia neurone*
<!--fig:end-->

**Topic:** [[Electrostatics]], [[Circuits]], [[Newtonian Mechanics]]
**Metodi:** [[Electric Potential Method (metodo)|Electric Potential Method]], [[Energy Conservation Method (metodo)|Energy Conservation Method]], [[Differential Equations (metodo)|Differential Equations]], [[Kinematic Equations (metodo)|Kinematic Equations]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]]
**Objects:** [[Cylinder (object)|Cylinder]], [[Membrane (object)|Membrane]], [[Point Charge (object)|Point Charge]]
**Fonte:** [Testo (PDF) — p.8](https://drive.google.com/file/d/1eNgr-xjyYDdb9Xk2r04cIKobNQ14mBXm/view)


<div class="qlang-split" data-lang="it"></div>

P3. Modello fisico di un neurone. Lo scorso 25 ottobre 2023, nell'edificio Paraninfo dell'Università di Saragozza è stato inaugurato un nuovo spazio espositivo permanente dedicato alla figura di Santiago Ramón y Cajal, Premio Nobel per la Medicina nel 1906, in riconoscimento del suo lavoro sulla struttura del sistema nervoso. Il neurone costituisce l'elemento di base del sistema nervoso (Fig. 1). Attraverso l'assone viene trasmesso l'impulso nervoso dal corpo cellulare fino ai terminali dell'assone. Possiamo considerare l'assone come un cilindro circondato dalla membrana cellulare e riempito dall'assoplasma, che è una soluzione di vari ioni in acqua, tra cui spiccano Na+ e K+. L'esterno della membrana dell'assone è anch'esso circondato da una soluzione con diverse concentrazioni degli stessi ioni. Nella membrana vi è un insieme di canali che consentono o bloccano il passaggio degli ioni, e alcune proteine denominate pompe sodio-potassio, che estraggono il sodio e introducono il potassio, a spese del consumo di energia metabolica. Quando il neurone è a riposo, la parete interna della membrana cellulare è caricata negativamente e la parete esterna è caricata positivamente, con una differenza di potenziale elettrostatico $$V_0 = -70\ \text{mV}$$ rispetto dell'esterno della membrana. In questa situazione di riposo, la concentrazione degli ioni Na+ e K+ all'interno e all'esterno della membrana è quella mostrata nella Tabella 1. Oltre all'effetto del potenziale elettrostatico sugli ioni, le differenze di concentrazione di ciascun ione tra l'interno e l'esterno tendono a pareggiarsi attraverso la membrana. Questo effetto può essere espresso mediante un potenziale $V_X$, a cui è sottoposto l'ione X, denominato potenziale di Nernst, che è determinato da

$$V_X = \frac{RT}{eN_A}\ln\frac{[X]_\text{ext}}{[X]_\text{int}},$$

(1) con $R$ la costante dei gas ideali, $T$ la temperatura, $e$ l'unità di carica elementare, $N_A$ il numero di Avogadro, e $[X]_\text{int}$ e $[X]_\text{ext}$ le concentrazioni dell'ione X all'interno e all'esterno della membrana cellulare, rispettivamente. Il "duello" tra l'interazione elettrica e il gradiente di concentrazione di entrambi gli ioni tra l'interno e l'esterno cellulare produce una differenza di potenziale $V_X^\text{eff}$, denominata potenziale effettivo, diversa per ciascun ione X, data da

$$V_X^\text{eff} = V_X - V_0.$$

(2)
a)
Con le concentrazioni degli ioni Na+ e K+ mostrate nella Tabella 1, calcola il potenziale effettivo per ciascun ione. Quale effetto produrrà questo potenziale effettivo su ciascun ione su entrambi i lati della membrana? Si consideri che un ione K+ passa dall'interno all'esterno della membrana senza subire alcun tipo di attrito, partendo da fermo da un punto sull'asse dell'assone.
b) Determina la velocità dell'ione K+ al momento in cui lascia la membrana cellulare.
c)
Quanto tempo impiega l'ione K+ a percorrere il raggio dell'assone?

| Ione | Concentrazione $(\text{mol/m}^3)$ Interna | Concentrazione $(\text{mol/m}^3)$ Esterna |
| --- | --- | --- |
| Na+ | 15 | 145 |
| K+ | 150 | 5 |

Tabella 1

Figura 1

Quando uno stimolo nervoso raggiunge un punto dell'assone (che assumiamo come $x = 0$), la differenza di potenziale della membrana in quel punto aumenta fino a $V_p = +40$ mV. Questa differenza di potenziale diminuisce con la distanza lungo l'assone fino a raggiungere il potenziale di riposo $V_0$ a causa di due effetti: la corrente che si disperde attraverso la membrana a causa di canali ionici permanentemente aperti, caratterizzata dalla cosiddetta conduttanza per unità di area, $g_m \approx 0{,}01\ \text{k}\Omega^{-1}\text{cm}^{-2}$; e una resistenza lungo l'assone dovuta all'assoplasma, $R_L$, che è direttamente proporzionale alla resistività del liquido intracellulare, $\rho_a$, alla lunghezza dell'assone, $L_a$, e inversamente proporzionale alla sezione trasversale dell'assone, $S_a$.
d) Scrivi l'espressione della resistenza elettrica $R_L$ in funzione di $\rho_a$, $L_a$ e del raggio dell'assone. Calcola la sua
Valore numerico. È possibile esprimere la differenza di potenziale lungo l'assone in funzione di λ come

$$V(x) = (V_p - V_0)e^{-x/\lambda},$$

(3) da cui $\lambda = 1/\sqrt{g_m R_L}$ è denominato "parametro spaziale" e indica quale distanza percorre una corrente elettrica per uno stimolo debole prima che la maggior parte di essa vada persa attraverso la membrana.
e)
Ottieni il valore del parametro spaziale $\lambda$. f) Calcola il lavoro compiuto su uno ione Na+ per spostarlo da $x = 0$ fino a una distanza di $x_m = 0{,}2$ cm. g) Ottieni l'espressione in funzione di $x$ della forza elettrica che agisce su una carica $q$ lungo l'assone a partire dalla derivata (gradiente) del potenziale. Aiuto: sia $f(x) = a\cdot e^{b\cdot x}$ con $a$ e $b$ costanti, allora $\dfrac{df(x)}{dx} = a\cdot b\cdot e^{b\cdot x}$. h) Calcola il valore della forza che agisce nella direzione dell'asse dell'assone su uno ione Na+ situato nella posizione $x = 0$.

Dati: • Costante dei gas ideali: $R = 8{,}31\ \text{J mol}^{-1}\text{K}^{-1}$ • Temperatura del corpo umano: $T_\text{cuerpo} = 37\ ^\circ\text{C}$. • Unità di carica elementare: $1e = 1{,}602\times10^{-19}$ C. • Numero di Avogadro: $N_A = 6{,}022\times10^{23}\ \text{mol}^{-1}$. • Diametro dell'assone: $D_A = 10\ \mu\text{m}$. • Masse atomiche: $m(\text{Na}) = 23\,\text{u}$, $m(\text{K}) = 39\,\text{u}$. • Unità di massa atomica: $1\,\text{u} = 1{,}66\times10^{-27}$ kg. • Resistività del liquido intracellulare: $\rho_a = 60\ \Omega$ cm. • Lunghezza dell'assone: $L_a = 5$ mm.

P3. Soluzione
a)
Con l'espressione (1), calcoliamo il potenziale di Nernst per ciascun ione:

$$V_{K^+} = \frac{RT}{eN_A}\ln\frac{[K^+]_\text{ext}}{[K^+]_\text{int}} = \frac{8{,}31\times310{,}15}{1{,}602\times10^{-19}\times6{,}022\times10^{23}}\ln\left(\frac{5}{150}\right) = -91\ \text{mV},$$ (4)

$$V_{Na^+} = \frac{RT}{eN_A}\ln\frac{[Na^+]_\text{ext}}{[Na^+]_\text{int}} = \frac{8{,}31\times310{,}15}{1{,}602\times10^{-19}\times6{,}022\times10^{23}}\ln\left(\frac{145}{15}\right) = 61\ \text{mV}.$$ (5) Sostituendo il potenziale di Nernst nell'espressione (2) e tenendo conto che il potenziale a riposo è $V_0 = -70\ \text{mV}$, si ottiene il potenziale effettivo per ciascun ione:

$$V_{K^+}^\text{eff} = 21\ \text{mV},$$

(6)

$$V_{Na^+}^\text{eff} = -131\ \text{mV}.$$

(7) Poiché il potenziale effettivo per il K+ è positivo, gli ioni K+ subiranno una forza che tende a espellerli dalla cellula. Per il Na+ la situazione è opposta: essendo negativo il potenziale effettivo, gli ioni Na+ tendono a entrare nella cellula. Quando si apriranno i canali ionici, si avrà un flusso verso l'esterno di ioni K+ e un flusso verso l'interno di ioni Na+.
b) All'interno della cellula, l'ione K+ è a riposo e, pertanto, possiede solo energia potenziale,
$E_{p,\text{int}} = qV_{K^+}^\text{eff}$. Tuttavia, all'esterno della cellula il potenziale è nullo, per cui tutta l'energia potenziale iniziale sarà stata convertita in energia cinetica:

$$E_{p,\text{int}} = E_{c,\text{ext}} \quad\to\quad qV_{K^+}^\text{eff} = \frac{1}{2}mv^2,$$

(8)

$$v = \sqrt{\frac{2qV_{K^+}^\text{eff}}{m}} = \sqrt{\frac{2\times1{,}602\times10^{-19}\times0{,}021}{39\times1{,}66\times10^{-27}}} \quad\to\quad v = 322{,}4\ \text{m/s}.$$ (9)
c)
Sottoposto alla forza elettrica, lo ione K+ descrive un moto uniformemente accelerato in cui la velocità e la distanza percorsa (il raggio $r_a$ dell'assone) possono essere espresse nel modo seguente:

$$\left.\begin{aligned} v &= at \\ r_a &= \tfrac{1}{2}at^2 \end{aligned}\right\} \to t = \frac{2r_a}{v} = \frac{2\times5\times10^{-6}}{322{,}4} \quad\to\quad t = 31\ \text{ns}.$$ (10)
d) Possiamo esprimere la resistenza elettrica come:

$$R_L = \rho_a\frac{L_a}{S_a}.$$

(11) Considerando che l'assone è un cilindro, la sezione trasversale in funzione del raggio dell'assone sarà data da $S_a = \pi r_a^2$. Pertanto

$$R_L = \rho_a\frac{L_a}{\pi r_a^2}.$$

(12)

Sostituendo in (12) i valori dei dati del problema,

$$R_L = 3{,}8\times10^7\ \Omega = 38\ \text{M}\Omega.$$

(13)
e)
Sostituendo nell'espressione $\lambda = 1/\sqrt{g_m R_L}$ i valori di $R_L$ e $g_m$ si ottiene

$$\lambda = 0{,}05\ \text{cm}.$$

(14) f) Il lavoro compiuto su uno ione Na+ per spostarlo da $x = 0$ a $x_m = 0{,}2$ cm sarà dato da

$$W = -q[V(x_m)-V(0)] = q(V_p - V_0)(1-e^{-x_m/\lambda}) \quad\to\quad W = 1{,}73\times10^{-20}\ \text{J}.$$

(15) g) Otteniamo l'espressione della forza elettrica a partire dalla derivata del potenziale,

$$F(x) = qE(x) = -q\frac{dV(x)}{dx} \quad\to\quad F(x) = \frac{q(V_p - V_0)}{\lambda}e^{-x/\lambda}.$$

(16) h) Sostituendo $x = 0$ nell'espressione (16),

$$F(x = 0) = \frac{q(V_p - V_0)}{\lambda} \quad\to\quad F(x = 0) = 3{,}52\times10^{-17}\ \text{N}.$$

(14)

<!--fig:start-->
![[_attachments/2024 35 OAF 2024 PRUEBA TEORICA/2024 35 OAF 2024 PRUEBA TEORICA_p8_f5.png]]
*illustrazione anatomia neurone*
<!--fig:end-->

**Topic:** [[Electrostatics]], [[Circuits]], [[Newtonian Mechanics]]
**Metodi:** [[Electric Potential Method (metodo)|Electric Potential Method]], [[Energy Conservation Method (metodo)|Energy Conservation Method]], [[Differential Equations (metodo)|Differential Equations]], [[Kinematic Equations (metodo)|Kinematic Equations]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]]
**Objects:** [[Cylinder (object)|Cylinder]], [[Membrane (object)|Membrane]], [[Point Charge (object)|Point Charge]]
**Fonte:** [Testo (PDF) — p.8](https://drive.google.com/file/d/1eNgr-xjyYDdb9Xk2r04cIKobNQ14mBXm/view)

<div class="qlang-split" data-lang="en"></div>

P3. Physical model of a neuron.

On October 25, 2023, a new permanent exhibition space dedicated to Santiago Ramón y Cajal, Nobel Prize in Medicine awarded in 1906 for his work on the structure of the nervous system, was inaugurated in the Paraninfo building of the University of Zaragoza. The neuron constitutes the fundamental unit of the nervous system (Fig. 1). The nerve impulse is transmitted along the axon from the cell body to the axonal terminals.

We can consider the axon as a cylinder surrounded by the cellular membrane and filled with axoplasm, which is an aqueous solution of various ions, including Na+ and K+. The exterior of the axon's membrane is also surrounded by a solution with different concentrations of these same ions. The membrane contains a set of ion channels that allow or block the passage of ions, as well as proteins known as sodium-potassium pumps, which actively export sodium and import potassium at the cost of metabolic energy.

When the neuron is at rest, the inner wall of the cellular membrane carries a negative charge and the outer wall carries a positive charge, resulting in an electrostatic potential difference $$V_0 = -70\ \text{mV}$$ relative to the outside of the membrane. Under this resting condition, the concentrations of Na+ and K+ ions inside and outside the membrane are as shown in Table 1.
In addition to the effect on ions due to the electrostatic potential, differences in concentration of each ion between the inside and outside tend to equalize across the membrane. This effect can be expressed through a potential $V_X$, to which ion X is subjected, known as the Nernst potential, determined by

$$V_X = \frac{RT}{eN_A}\ln\frac{[X]_\text{ext}}{[X]_\text{int}},$$

(1)
where $R$ is the ideal gas constant, $T$ is the temperature, $e$ is the elementary charge unit, $N_A$ is Avogadro's number, and $[X]_\text{int}$ and $[X]_\text{ext}$ are the concentrations of ion X inside and outside the cell membrane, respectively.

The "duel" between electrical interaction and concentration gradient for both ions across the inside and outside of the cell results in a potential difference $V_X^\text{eff}$, known as the effective potential, which differs for each ion X and is given by

$$V_X^\text{eff} = V_X - V_0.$$

(2)

a) Using the concentrations of Na+ and K+ ions shown in Table 1, calculate the effective potential for each ion. What effect will this effective potential have on each ion on both sides of the membrane?

Consider that a K+ ion moves from inside to outside the cell membrane without experiencing any friction, starting from rest at a point on the axon's axis.

b) Determine the velocity of the K+ ion as it exits the cell membrane.

c) How long does it take for the K+ ion to traverse the radius of the axon?

| Ion | Concentration $(\text{mol/m}^3)$ Inside | Concentration $(\text{mol/m}^3)$ Outside |
| --- | --- | --- |
| Na+ | 15 | 145 |
| K+ | 150 | 5 |

Table 1

Figure 1

When a nervous stimulus reaches a point on the axon (which we take as $x = 0$), the membrane potential at that point increases up to $V_p = +40$ mV. This potential difference decreases along the axon until reaching the resting potential $V_0$ due to two effects: current leakage through the membrane caused by permanently open ion channels, characterized by a quantity known as specific conductance per unit area, $g_m \approx 0{,}01\ \text{k}\Omega^{-1}\text{cm}^{-2}$; and axial resistance along the axon due to the axoplasm, $R_L$, which is directly proportional to the intracellular fluid resistivity, $\rho_a$, to the axon length, $L_a$, and inversely proportional to the cross-sectional area of the axon, $S_a$.

d) Write the expression for the electrical resistance $R_L$ in terms of $\rho_a$, $L_a$ and the axon radius. Calculate its numerical value.

It is possible to express the potential difference along the axon as a function of λ:

$$V(x) = (V_p - V_0)e^{-x/\lambda},$$

(3)
where $\lambda = 1/\sqrt{g_m R_L}$ is called the "spatial parameter", and indicates the distance a current travels before most of it leaks out through the membrane under a weak stimulus.

e)
Determine the value of the spatial parameter $\lambda$.

f)
Calculate the work done on a Na⁺ ion to transport it from $x = 0$ to a distance of $x_m = 0{,}2$ cm.

g)
Derive the expression, in terms of $x$, for the electric force acting on a charge $q$ along the axon, based on the derivative (gradient) of the potential.

Hint: Let $f(x) = a\cdot e^{b\cdot x}$ with $a$ and $b$ constants, then $\dfrac{df(x)}{dx} = a\cdot b\cdot e^{b\cdot x}$.

h)
Calculate the value of the force acting along the axis of the axon on a Na⁺ ion located at position $x = 0$.

Given data:
• Ideal gas constant: $R = 8{,}31\ \text{J mol}^{-1}\text{K}^{-1}$
• Human body temperature: $T_\text{cuerpo} = 37\ ^\circ\text{C}$
• Elementary charge unit: $1e = 1{,}602\times10^{-19}$ C
• Avogadro's number: $N_A = 6{,}022\times10^{23}\ \text{mol}^{-1}$
• Axon diameter: $D_A = 10\ \mu\text{m}$
• Atomic masses: $m(\text{Na}) = 23\,\text{u}$, $m(\text{K}) = 39\,\text{u}$
• Atomic mass unit: $1\,\text{u} = 1{,}66\times10^{-27}$ kg
• Intracellular fluid resistivity: $\rho_a = 60\ \Omega$ cm
• Axon length: $L_a = 5$ mm

P3. Solution a)
Using expression (1), we compute the Nernst potential for each ion:

$$V_{K^+} = \frac{RT}{eN_A}\ln\frac{[K^+]_\text{ext}}{[K^+]_\text{int}} = \frac{8{,}31\times310{,}15}{1{,}602\times10^{-19}\times6{,}022\times10^{23}}\ln\left(\frac{5}{150}\right) = -91\ \text{mV},$$ (4)

$$V_{Na^+} = \frac{RT}{eN_A}\ln\frac{[Na^+]_\text{ext}}{[Na^+]_\text{int}} = \frac{8{,}31\times310{,}15}{1{,}602\times10^{-19}\times6{,}022\times10^{23}}\ln\left(\frac{145}{15}\right) = 61\ \text{mV}.$$ (5)
Substituting the Nernst potential into expression (2), and considering that the resting potential is $V_0 = -70\ \text{mV}$, we obtain the effective potential for each ion:

$$V_{K^+}^\text{eff} = 21\ \text{mV},$$

(6)

$$V_{Na^+}^\text{eff} = -131\ \text{mV}.$$

(7)
Since the effective potential for K⁺ is positive, K⁺ ions will experience a force tending to expel them from the cell. In contrast, for Na⁺ ions, the situation is reversed because the effective potential is negative; thus, Na⁺ ions tend to enter the cell. When ion channels open, there will be an outward flow of K⁺ ions and an inward flow of Na⁺ ions.

b) Inside the cell, the K⁺ ion is at rest and therefore possesses only potential energy,
$E_{p,\text{int}} = qV_{K^+}^\text{eff}$. However, outside the cell, the potential is zero; thus, all of the initial potential energy will have been converted into kinetic energy:

$$E_{p,\text{int}} = E_{c,\text{ext}} \quad\to\quad qV_{K^+}^\text{eff} = \frac{1}{2}mv^2,$$

(8)

$$v = \sqrt{\frac{2qV_{K^+}^\text{eff}}{m}} = \sqrt{\frac{2\times1{,}602\times10^{-19}\times0{,}021}{39\times1{,}66\times10^{-27}}} \quad\to\quad v = 322{,}4\ \text{m/s}.$$ (9)
c) Subjected to the electric force, the K⁺ ion undergoes uniformly accelerated rectilinear motion (MRUA), in which velocity and distance traveled (the radius $r_a$ of the axon) can be expressed as follows:

$$\left.\begin{aligned} v &= at \\ r_a &= \tfrac{1}{2}at^2 \end{aligned}\right\} \to t = \frac{2r_a}{v} = \frac{2\times5\times10^{-6}}{322{,}4} \quad\to\quad t = 31\ \text{ns}.$$ (10)
d) We may express the electrical resistance as:

$$R_L = \rho_a\frac{L_a}{S_a}.$$

(11)
Assuming the axon is a cylinder, the cross-sectional area as a function of the axon's radius is given by $S_a = \pi r_a^2$. Therefore,

$$R_L = \rho_a\frac{L_a}{\pi r_a^2}.$$

(12)
Substituting the values from the problem data into (12):

$$R_L = 3{,}8\times10^7\ \Omega = 38\ \text{M}\Omega.$$

(13)
e) Substituting into expression $\lambda = 1/\sqrt{g_m R_L}$ the values of $R_L$ and $g_m$ yields:

$$\lambda = 0{,}05\ \text{cm}.$$

(14)
f) The work done on a Na⁺ ion to transport it from $x = 0$ to $x_m = 0{,}2$ cm is given by:

$$W = -q[V(x_m)-V(0)] = q(V_p - V_0)(1-e^{-x_m/\lambda}) \quad\to\quad W = 1{,}73\times10^{-20}\ \text{J}.$$

(15)
g) We obtain the expression for the electric force from the derivative of the potential,

$$F(x) = qE(x) = -q\frac{dV(x)}{dx} \quad\to\quad F(x) = \frac{q(V_p - V_0)}{\lambda}e^{-x/\lambda}.$$

(16)
h) Substituting $x = 0$ into expression (16),

$$F(x = 0) = \frac{q(V_p - V_0)}{\lambda} \quad\to\quad F(x = 0) = 3{,}52\times10^{-17}\ \text{N}.$$

(14)

<!--fig:start-->
![[_attachments/2024 35 OAF 2024 PRUEBA TEORICA/2024 35 OAF 2024 PRUEBA TEORICA_p8_f5.png]]
*anatomical illustration of a neuron*
<!--fig:end-->
**Topic:** [[Electrostatics]], [[Circuits]], [[Newtonian Mechanics]]
**Metodi:** [[Electric Potential Method (metodo)|Electric Potential Method]], [[Energy Conservation Method (metodo)|Energy Conservation Method]], [[Differential Equations (metodo)|Differential Equations]], [[Kinematic Equations (metodo)|Kinematic Equations]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]]
**Objects:** [[Cylinder (object)|Cylinder]], [[Membrane (object)|Membrane]], [[Point Charge (object)|Point Charge]]
