---
title: Spagna 2026
tipo: prova
tags:
  - kg/prova
  - anno/2026
  - paese/Spagna
  - comp/Spagna
  - cluster/Meccanica
description: >-
  Spagna 2026: 1 quesito. Argomenti principali: Astrophysics, Gravitation,
  Thermodynamics.
---
<div class="atom-reader" data-prova="p2-anillos-de-saturno"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="Spagna 2026 — Quesito 1" data-tags="kg/prova,paese/Spagna,comp/Spagna,cluster/Meccanica,object/satellite,object/planet,object/star,topic/gravitation,topic/astrophysics,topic/thermodynamics"></span>

<div class="qlang-switch" data-default="es"></div>



**P2. Los anillos de Saturno**

Cuando Galileo apuntó su telescopio hacia Saturno en 1610, vio algo que no supo explicar: el planeta parecía tener "orejas". Pasaron cincuenta años hasta que Huygens reconoció que eran anillos: un disco de innumerables fragmentos de hielo, cada uno en su propia órbita, que se extienden una distancia comparable a la que separa la Tierra de la Luna, pero con apenas diez metros de grosor.

**Constantes físicas y datos:**

- Constante gravitacional: $G = 6{,}67 \times 10^{-11}\,\mathrm{N\,m^2/kg^2}$
- Radio medio de Saturno: $R_S = 58\,232\,\mathrm{km}$
- Densidad media de Saturno: $\rho_S = 687\,\mathrm{kg/m^3}$
- Densidad del hielo poroso: $\rho_{\text{hielo}} = 600\,\mathrm{kg/m^3}$

En todo el problema puedes usar la aproximación $(1+x)^n \approx 1 + nx$ cuando $x \ll 1$.

Una de las hipótesis sobre el origen de los anillos es que se formaron a partir de la desintegración de un cometa que pasó muy cerca. Por simplicidad, en lugar de un cometa vamos a considerar un pequeño satélite esférico formado por partículas sueltas —como un montón de escombros— que se mantiene unido solo por su propia gravedad y que está en el campo gravitacional de un planeta. El planeta atrae con más fuerza al lado cercano del satélite que al lejano. Si el satélite orbita demasiado cerca, esta diferencia de fuerzas puede romperlo, dispersando los fragmentos a lo largo de la órbita hasta formar un anillo. La distancia crítica a la que esto ocurre es el **límite de Roche**.

El satélite tiene masa $m$, radio $r$ y densidad uniforme $\rho_m$, y orbita, sin rotar sobre sí mismo, un planeta de masa $M$, radio $R$ y densidad $\rho_M$ a una distancia centro a centro $d$. Supón que $r \ll d$ y simplifica las expresiones resultantes con esta aproximación siempre que se pueda.

**(a)** Considera una masa de prueba $\delta m$ en la superficie del satélite, en el punto más cercano al planeta. ¿Cuál es la fuerza gravitacional del satélite sobre $\delta m$?

**(b)** Calcula la fuerza de marea del planeta sobre esta masa de prueba, definida como la diferencia entre la fuerza de atracción que ejerce el planeta sobre $\delta m$ y sobre una masa igual en el centro del satélite.

**(c)** Halla el límite de Roche, $d_{\text{Roche}}$: la distancia desde el centro del planeta al centro del satélite a la que la masa de prueba deja de estar ligada al satélite y este empieza a romperse; exprésala en términos de $R$, $\rho_M$ y $\rho_m$. Calcula su valor numérico para un satélite de hielo poroso alrededor de Saturno.

Hasta ahora hemos ignorado tanto la deformación del satélite como su posible rotación. Considera ahora un satélite fluido e incompresible —un cuerpo sin rigidez interna, como una gota de agua en el espacio, unido solo por su propia gravedad— en órbita circular y con rotación síncrona (siempre muestra la misma cara al planeta). Bajo estas condiciones, el satélite se alargará en un esferoide prolato (como un balón de rugby), con su eje mayor apuntando hacia el planeta.

**(d)** Para un satélite fluido que se alarga bajo las mareas, deduce cualitativamente si el límite de Roche será menor, igual o mayor que el calculado en (c).

Vamos a estudiar la deformación que sufre el satélite fluido. Para ello, es más sencillo trabajar en un sistema de referencia no inercial que gira con el satélite, a velocidad angular $\Omega$, alrededor del planeta. En este sistema corrotante el satélite está en reposo y la aceleración centrípeta se experimenta como una aceleración centrífuga —hacia afuera.

**(e)** Determina la aceleración centrífuga de un punto situado a una distancia $x$ del centro del satélite, con $x \geq 0$ en la dirección que se aleja del planeta —en términos de $G$, $M$, $d$ y $x$.

En el sistema corrotante, la deformación del satélite se debe a la combinación de la fuerza gravitatoria del planeta y de la fuerza centrífuga.

**(f)** Demuestra que la aceleración neta de un punto situado a distancia $x$ del centro del satélite, resultante de la combinación de la aceleración gravitacional y la centrífuga, se puede derivar de un potencial de la forma
$$V_T(x) = Px^2 + \text{const}$$
Determina $P$ en términos de $G$, $M$ y $d$.

La superficie de un fluido en equilibrio, como es el caso del satélite, debe ser equipotencial ($V = \text{cte}$) —si no, el fluido fluiría. Como $V_T \propto x^2$, el equilibrio requiere que el potencial autogravitacional también varíe como $x^2$ en la superficie. Esto ocurre si el satélite es un elipsoide. Dentro de un elipsoide uniforme con semiejes $a$, $b$, $c$ y densidad $\rho$, el potencial gravitacional es
$$V_S(x,y,z) = -G\pi\rho\left(A_a x^2 + A_b y^2 + A_c z^2\right) + \text{const}$$
donde $A_a$, $A_b$ y $A_c$ son coeficientes positivos que dependen de las proporciones de los ejes y cumplen $A_a + A_b + A_c = 2$.

**(g)** Supón que el satélite se alarga en un esferoide prolato con semieje mayor $a$ (a lo largo de $x$) y semiejes menores iguales, $b = c$ (a lo largo de $y$ y $z$). Su superficie cumple:
$$\frac{x^2}{a^2} + \frac{y^2}{b^2} + \frac{z^2}{c^2} = 1,\quad b = c$$
Demuestra que el potencial autogravitacional en la superficie se puede escribir como
$$V_S^{\text{superficie}} = -G\pi\rho_m\, f(\epsilon)\, x^2 + \text{const}$$
donde $\epsilon = 1 - b^2/a^2$ es la excentricidad del esferoide. Halla $f(\epsilon)$ en términos de $A_a$, $A_b$ y $\epsilon$.

**(h)** ¿A qué formas corresponden $\epsilon = 0$ y $\epsilon \to 1$? Calcula $f(0)$ y $f(1)$. Sabiendo que la función tiene un único máximo en $\epsilon_c = 0{,}86$ con valor $f_{\max} = 0{,}14$, dibuja $f(\epsilon)$.

**(i)** Deriva una expresión para el límite de Roche de un satélite fluido, $d_{\text{fluido}}$. Calcula su valor para un satélite de hielo poroso alrededor de Saturno.

**(j)** Considera ahora una pequeña partícula esférica opaca de los anillos, permanentemente expuesta al Sol y que refleja una fracción $A = 0{,}6$ de la luz que recibe (el albedo). Como todo cuerpo a temperatura $T$, también emite radiación térmica con una potencia por unidad de superficie $e\sigma T^4$, donde $\sigma = 5{,}67 \times 10^{-8}\,\mathrm{W\,m^{-2}\,K^{-4}}$ y, en este caso, la emisividad es $e \approx 1$. Sabiendo que Saturno orbita a $d = 9{,}5\,\mathrm{UA}$ del Sol y que el flujo solar a una distancia equivalente a la distancia del Sol a la Tierra (1 UA) es $F_0 = 1{,}36\,\mathrm{kW/m^2}$, calcula la temperatura de la partícula.

**Topic:** [[Gravitation]], [[Astrophysics]], [[Thermodynamics]]
**Metodi:** [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]], [[Free-Body Diagram (metodo)|Free-Body Diagram]], [[Physical Modeling (metodo)|Physical Modeling]], [[Energy Conservation Method (metodo)|Energy Conservation Method]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Satellite (object)|Satellite]], [[Planet (object)|Planet]], [[Star (object)|Star]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1tvYn73RN6f3uQh16WKa7EDdWW2ELBeFL/view)


<div class="qlang-split" data-lang="it"></div>

**P2. Gli anelli di Saturno**

Quando Galileo puntò il suo telescopio verso Saturno nel 1610, vide qualcosa che non seppe spiegare: il pianeta sembrava avere delle "orecchie". Trascorsero cinquant'anni prima che Huygens riconoscesse che si trattava di anelli: un disco composto da innumerevoli frammenti di ghiaccio, ciascuno nella propria orbita, che si estende per una distanza paragonabile a quella che separa la Terra dalla Luna, ma con uno spessore di appena dieci metri.

**Costanti fisiche e dati:**

- Costante gravitazionale: $G = 6{,}67 \times 10^{-11}\,\mathrm{N\,m^2/kg^2}$
- Raggio medio di Saturno: $R_S = 58\,232\,\mathrm{km}$
- Densità media di Saturno: $\rho_S = 687\,\mathrm{kg/m^3}$
- Densità del ghiaccio poroso: $\rho_{\text{hielo}} = 600\,\mathrm{kg/m^3}$

In tutto il problema puoi usare l'approssimazione $(1+x)^n \approx 1 + nx$ quando $x \ll 1$.

Una delle ipotesi sull'origine degli anelli è che essi si siano formati dalla disgregazione di una cometa che è passata molto vicino. Per semplicità, invece di una cometa, considereremo un piccolo satellite sferico formato da particelle sciolte — come un cumulo di detriti — tenuto insieme solo dalla propria gravità e situato nel campo gravitazionale di un pianeta. Il pianeta attrae con maggiore forza il lato vicino del satellite rispetto a quello lontano. Se il satellite orbita troppo vicino, questa differenza di forze può spezzarlo, disperdendo i frammenti lungo l'orbita fino a formare un anello. La distanza critica a cui ciò accade è il **limite di Roche**.

Il satellite ha massa $m$, raggio $r$ e densità uniforme $\rho_m$, e orbita, senza ruotare su se stesso, attorno a un pianeta di massa $M$, raggio $R$ e densità $\rho_M$, a una distanza centro-centro di $d$. Supponi che $r \ll d$ e semplifica le espressioni risultanti con questa approssimazione ogni volta che è possibile.

**(a)** Si consideri una massa di prova $\delta m$ sulla superficie del satellite, nel punto più vicino al pianeta. Qual è la forza gravitazionale esercitata dal satellite su $\delta m$?

**(b)** Calcola la forza di marea esercitata dal pianeta su questa massa di prova, definita come la differenza tra la forza di attrazione che il pianeta esercita su $\delta m$ e quella che esercita su una massa uguale posta al centro del satellite.

**(c)** Trova il limite di Roche, $d_{\text{Roche}}$: la distanza dal centro del pianeta al centro del satellite alla quale la massa di prova smette di essere legata al satellite e quest'ultimo inizia a disintegrarsi; esprimi tale limite in termini di $R$, $\rho_M$ e $\rho_m$. Calcola il suo valore numerico per un satellite di ghiaccio poroso in orbita attorno a Saturno.

Finora abbiamo ignorato sia la deformazione del satellite sia la sua eventuale rotazione. Considera ora un satellite fluido e incomprimibile — un corpo privo di rigidità interna, come una goccia d'acqua nello spazio, tenuto insieme solo dalla propria gravità — in orbita circolare e con rotazione sincrona (mostra sempre la stessa faccia al pianeta). In queste condizioni, il satellite si allungherà assumendo la forma di uno sferoide prolato (come un pallone da rugby), con l'asse maggiore rivolto verso il pianeta.

**(d)** Per un satellite fluido che si allunga sotto l'azione delle maree, deduci qualitativamente se il limite di Roche sarà minore, uguale o maggiore di quello calcolato in (c).

Studieremo la deformazione subita dal satellite fluido. A tal fine, è più semplice lavorare in un sistema di riferimento non inerziale che ruota insieme al satellite, con velocità angolare $\Omega$, attorno al pianeta. In questo sistema solidale al satellite, il satellite è in quiete e l'accelerazione centripeta viene percepita come un'accelerazione centrifuga — verso l'esterno.

**(e)** Determina l'accelerazione centrifuga di un punto situato a una distanza $x$ dal centro del satellite, con $x \geq 0$ nella direzione che si allontana dal pianeta — in termini di $G$, $M$, $d$ e $x$.

Nel sistema corrotante, la deformazione del satellite è dovuta alla combinazione della forza gravitazionale del pianeta e della forza centrifuga.

**(f)** Dimostra che l'accelerazione risultante di un punto situato a distanza $x$ dal centro del satellite, derivante dalla combinazione dell'accelerazione gravitazionale e di quella centrifuga, può essere ricavata da un potenziale della forma $$V_T(x) = Px^2 + \text{const}$$ Determina $P$ in termini di $G$, $M$ e $d$.

La superficie di un fluido in equilibrio, come nel caso del satellite, deve essere equipotenziale ($V = \text{cte}$): altrimenti il fluido fluirebbe. Poiché $V_T \propto x^2$, l'equilibrio richiede che anche il potenziale autogravitazionale vari come $x^2$ sulla superficie. Ciò accade se il satellite è un ellissoide. All'interno di un ellissoide uniforme con semiasse $a$, $b$, $c$ e densità $\rho$, il potenziale gravitazionale è $$V_S(x,y,z) = -G\pi\rho\left(A_a x^2 + A_b y^2 + A_c z^2\right) + \text{const}$$, dove $A_a$, $A_b$ e $A_c$ sono coefficienti positivi che dipendono dalle proporzioni degli assi e soddisfano $A_a + A_b + A_c = 2$.

**(g)** Supponi che il satellite si allunghi in uno sferoide prolato con semiasse maggiore $a$ (lungo $x$) e semiasse minori uguali, $b = c$ (lungo $y$ e $z$). La sua superficie soddisfa: $$\frac{x^2}{a^2} + \frac{y^2}{b^2} + \frac{z^2}{c^2} = 1,\quad b = c$$ Dimostra che il potenziale autogravitazionale sulla superficie può essere scritto come $$V_S^{\text{superficie}} = -G\pi\rho_m\, f(\epsilon)\, x^2 + \text{const}$$, dove $\epsilon = 1 - b^2/a^2$ è l'eccentricità dello sferoide. Trova $f(\epsilon)$ in termini di $A_a$, $A_b$ e $\epsilon$.

**(h)** A quali forme corrispondono $\epsilon = 0$ e $\epsilon \to 1$? Calcola $f(0)$ e $f(1)$. Sapendo che la funzione ha un unico massimo in $\epsilon_c = 0{,}86$ con valore $f_{\max} = 0{,}14$, disegna $f(\epsilon)$.

**(i)** Deriva un'espressione per il limite di Roche di un satellite fluido, $d_{\text{fluido}}$. Calcola il suo valore per un satellite di ghiaccio poroso in orbita attorno a Saturno.

**(j)** Considera ora una piccola particella sferica opaca degli anelli, permanentemente esposta al Sole e che riflette una frazione $A = 0{,}6$ della luce che riceve (l'albedo). Come ogni corpo a temperatura $T$, anche essa emette radiazione termica con una potenza per unità di superficie $e\sigma T^4$, dove $\sigma = 5{,}67 \times 10^{-8}\,\mathrm{W\,m^{-2}\,K^{-4}}$ e, in questo caso, l'emissività è $e \approx 1$. Sapendo che Saturno orbita a $d = 9{,}5\,\mathrm{UA}$ dal Sole e che il flusso solare a una distanza equivalente alla distanza Sole-Terra (1 UA) è $F_0 = 1{,}36\,\mathrm{kW/m^2}$, calcola la temperatura della particella.

**Topic:** [[Gravitation]], [[Astrophysics]], [[Thermodynamics]]
**Metodi:** [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]], [[Free-Body Diagram (metodo)|Free-Body Diagram]], [[Physical Modeling (metodo)|Physical Modeling]], [[Energy Conservation Method (metodo)|Energy Conservation Method]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Satellite (object)|Satellite]], [[Planet (object)|Planet]], [[Star (object)|Star]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1tvYn73RN6f3uQh16WKa7EDdWW2ELBeFL/view)

<div class="qlang-split" data-lang="en"></div>

**P2. Saturn's Rings**

When Galileo pointed his telescope at Saturn in 1610, he saw something he could not explain: the planet seemed to have "ears." Fifty years passed before Huygens recognized that they were rings—a disk made up of countless ice fragments, each in its own orbit, stretching a distance comparable to the distance between the Earth and the Moon, yet only about ten meters thick.

**Physical constants and data:**

- Gravitational constant: $G = 6{,}67 \times 10^{-11}\,\mathrm{N\,m^2/kg^2}$
- Mean radius of Saturn: $R_S = 58\,232\,\mathrm{km}$
- Average density of Saturn: $\rho_S = 687\,\mathrm{kg/m^3}$
- Density of porous ice: $\rho_{\text{hielo}} = 600\,\mathrm{kg/m^3}$

Throughout the problem, you may use the approximation $(1+x)^n \approx 1 + nx$ when $x \ll 1$.

One hypothesis about the origin of rings is that they formed from the disintegration of a comet that passed very close by. For simplicity, instead of a comet, we will consider a small spherical satellite made up of loose particles—like a pile of debris—that is held together only by its own gravity and is within the gravitational field of a planet. The planet exerts a stronger pull on the near side of the satellite than on the far side. If the satellite orbits too close in, this difference in forces can tear it apart, scattering the fragments along the orbit until they form a ring. The critical distance at which this occurs is the **Roche limit**.

The satellite has mass $m$, radius $r$, and uniform density $\rho_m$, and it orbits, without rotating on its own axis, a planet of mass $M$, radius $R$, and density $\rho_M$ at a center-to-center distance of $d$. Suppose $r \ll d$ and simplify the resulting expressions using this approximation whenever possible.

**(a)** Consider a test mass $\delta m$ on the surface of the satellite, at the point closest to the planet. What is the gravitational force exerted by the satellite on $\delta m$?

**(b)** Calculate the tidal force exerted by the planet on this test mass, defined as the difference between the attractive force that the planet exerts on $\delta m$ and the attractive force it exerts on an equal mass located at the center of the satellite.

**(c)** Find the Roche limit, $d_{\text{Roche}}$: the distance from the planet's center to the satellite's center at which the test mass becomes unbound from the satellite and the satellite begins to disintegrate; express it in terms of $R$, $\rho_M$, and $\rho_m$. Calculate its numerical value for a porous icy satellite orbiting Saturn.

So far, we have ignored both the deformation of the satellite and its possible rotation. Now consider a fluid, incompressible satellite—a body lacking internal rigidity, like a drop of water in space, held together only by its own gravity—in a circular orbit and in synchronous rotation (always showing the same face to the planet). Under these conditions, the satellite will elongate into a prolate spheroid (like a rugby ball), with its major axis pointing toward the planet.

**(d)** For a fluid satellite that elongates under tidal forces, qualitatively determine whether the Roche limit will be smaller than, equal to, or larger than the one calculated in (c).

We are going to study the deformation undergone by the fluid satellite. To do this, it is simpler to work in a non-inertial reference frame that rotates with the satellite at an angular velocity of $\Omega$ about the planet. In this co-rotating frame, the satellite is at rest, and the centripetal acceleration is experienced as a centrifugal acceleration—outward.

**(e)** Determine the centrifugal acceleration of a point located at a distance $x$ from the center of the satellite, with $x \geq 0$ in the direction away from the planet—in terms of $G$, $M$, $d$, and $x$.

In the corotating system, the deformation of the satellite is due to the combination of the planet's gravitational force and the centrifugal force.

**(f)** Prove that the net acceleration of a point located at a distance $x$ from the center of the satellite, resulting from the combination of gravitational and centrifugal acceleration, can be derived from a potential of the form $$V_T(x) = Px^2 + \text{const}$$ Determine $P$ in terms of $G$, $M$, and $d$.

The surface of a fluid in equilibrium, as is the case for the satellite, must be equipotential ($V = \text{cte}$)—otherwise, the fluid would flow. Since $V_T \propto x^2$, equilibrium requires that the self-gravitational potential also vary as $x^2$ at the surface. This occurs if the satellite is an ellipsoid. Inside a uniform ellipsoid with semi-axes $a$, $b$, $c$ and density $\rho$, the gravitational potential is $$V_S(x,y,z) = -G\pi\rho\left(A_a x^2 + A_b y^2 + A_c z^2\right) + \text{const}$$ where $A_a$, $A_b$, and $A_c$ are positive coefficients that depend on the ratios of the axes and satisfy $A_a + A_b + A_c = 2$.

**(g)** Suppose the satellite is elongated into an oblate spheroid with major semi-axis $a$ (along $x$) and equal minor semi-axes, $b = c$ (along $y$ and $z$). Its surface satisfies: $$\frac{x^2}{a^2} + \frac{y^2}{b^2} + \frac{z^2}{c^2} = 1,\quad b = c$$ Prove that the self-gravitational potential at the surface can be written as $$V_S^{\text{superficie}} = -G\pi\rho_m\, f(\epsilon)\, x^2 + \text{const}$$, where $\epsilon = 1 - b^2/a^2$ is the eccentricity of the spheroid. Find $f(\epsilon)$ in terms of $A_a$, $A_b$, and $\epsilon$.

**(h)** Which forms do $\epsilon = 0$ and $\epsilon \to 1$ correspond to? Calculate $f(0)$ and $f(1)$. Knowing that the function has a single maximum at $\epsilon_c = 0{,}86$ with value $f_{\max} = 0{,}14$, draw $f(\epsilon)$.

**(i)** Derive an expression for the Roche limit of a fluid satellite, $d_{\text{fluido}}$. Calculate its value for a porous icy satellite orbiting Saturn.

**(j)** Now consider a small opaque spherical particle from the rings, permanently exposed to the Sun and reflecting a fraction $A = 0{,}6$ of the light it receives (the albedo). Like any body at temperature $T$, it also emits thermal radiation with a power per unit surface area of $e\sigma T^4$, where $\sigma = 5{,}67 \times 10^{-8}\,\mathrm{W\,m^{-2}\,K^{-4}}$ and, in this case, the emissivity is $e \approx 1$. Knowing that Saturn orbits at a distance $d = 9{,}5\,\mathrm{UA}$ from the Sun and that the solar flux at a distance equivalent to the Sun–Earth distance (1 AU) is $F_0 = 1{,}36\,\mathrm{kW/m^2}$, calculate the temperature of the particle.

**Topic:** [[Gravitation]], [[Astrophysics]], [[Thermodynamics]]
**Metodi:** [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Approximation & Series Expansion (metodo)|Approximation & Series Expansion]], [[Free-Body Diagram (metodo)|Free-Body Diagram]], [[Physical Modeling (metodo)|Physical Modeling]], [[Energy Conservation Method (metodo)|Energy Conservation Method]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Satellite (object)|Satellite]], [[Planet (object)|Planet]], [[Star (object)|Star]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1tvYn73RN6f3uQh16WKa7EDdWW2ELBeFL/view)
