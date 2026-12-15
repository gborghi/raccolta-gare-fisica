---
title: Spagna · Prova 2 · Cannone a rotaie
tipo: prova
tags:
  - kg/prova
description: >-
  Spagna · Prova 2 · Cannone a rotaie: 1 quesito. Argomenti principali:
  Electromagnetism, Gravitation, Magnetism.
---
<div class="atom-reader" data-prova="p2_completo"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="Spagna · Prova 2 · Cannone a rotaie — Quesito 1" data-tags="kg/prova,paese/Spagna,comp/Spagna,object/wire,object/battery,object/projectile,topic/magnetism,topic/electromagnetism,topic/gravitation"></span>

<div class="qlang-switch" data-default="es"></div>



**El cañón magnético de raíles**

La idea del cañón de raíles (*rail gun*) es debida a un inventor francés, que la patentó en 1919. Alemania diseñó en los últimos meses de la segunda Guerra Mundial un prototipo operativo, como base de un arma antiaérea que no llegó a construirse. Las potencias militares actuales prosiguen su desarrollo como posible arma naval para disparar proyectiles sólidos, no explosivos, a muy alta velocidad. Una aplicación futurista más pacífica y natural sería el lanzamiento de cargas de material desde la superficie de la Luna, aprovechando la menor velocidad de "satelización" en torno a este astro, el vacío reinante y la posibilidad de generar en el mismo lugar la electricidad necesaria con paneles fotovoltaicos.

El dispositivo se basa en la fuerza que ejerce un campo magnético sobre un conductor por el que circula una corriente eléctrica. El campo magnético $\vec{B}$ lo produce (ley de Biot-Savart) la corriente $I$ que circula por dos conductores rectilíneos y paralelos, los raíles $A_1$ y $A_2$, alimentados por un generador con la polaridad indicada en la figura 1. Supondremos que los raíles son cilíndricos, de radio $R$ y separados una distancia $L$ entre ejes. El circuito eléctrico lo cierra, formando una U, una armadura conductora transversal deslizante AT, sobre la que actúa la fuerza impulsora magnética. Esta armadura, en su movimiento paralelo a los raíles, empuja al proyectil o carga que se quiere lanzar.

Seguramente conoce la expresión del campo magnético creado por una corriente rectilínea e indefinida, pero esta expresión no puede aplicarse en nuestro caso para determinar el campo magnético en un punto de la armadura transversal, ya que sólo circula corriente por el tramo de los raíles entre la fuente de alimentación y la propia armadura (zona a la derecha de AT en la figura 1).

Aplicando la Ley de Biot-Savart, puede demostrarse que el campo magnético producido por una corriente rectilínea finita en un punto $P$ (véase la figura 2) puede expresarse en la forma

$$\vec{B} = \frac{\mu_0 I}{4\pi r}(\sin\alpha_1 + \sin\alpha_2)\,\hat{u}_\theta$$

donde $\hat{u}_\theta$ es un vector unitario normal al plano de la figura 2 (regla del sacacorchos) y $\mu_0 = 4\pi \times 10^{-7}\ \text{N/A}^2$ es la permeabilidad magnética del vacío.

Suponga que la longitud de los raíles por los que circula la corriente $I$ es en todo momento mucho mayor que la separación $L$ entre ellos, y que el campo magnético en el exterior de una corriente cilíndrica coincide con el de una corriente filiforme a lo largo del eje del cilindro.

**a)** Determine el campo magnético total, $\vec{B}(y)$, producido por la corriente que circula por los dos raíles en un punto de AT situado a una distancia $y$ del eje de $A_1$ (figura 3).

Por la armadura transversal AT circula la misma corriente $I$, en presencia del campo no uniforme $\vec{B}(y)$. Por tanto, sobre AT va a actuar una fuerza no uniformemente distribuida.

**b)** Considere un pequeño elemento de corriente en AT, de longitud infinitesimal $dy$, situado a una distancia $y$ del eje de $A_1$. Determine la fuerza magnética $d\vec{F}(y)$ (módulo, dirección y sentido) que actúa sobre este elemento de corriente.

**c)** Determine la fuerza magnética neta $\vec{F}$ que actúa sobre AT.

*Ayudas:* Tenga en cuenta que la longitud de la armadura deslizante no es $L$, sino $L - 2R$. Pueden serle útiles las siguientes integrales indefinidas:

$$\int \frac{dy}{y} = \ln y, \qquad \int \frac{dy}{L - y} = -\ln(L - y)$$

---

Vamos ahora a hacer algunos cálculos numéricos, para poner de manifiesto las extraordinarias características de un dispositivo de este tipo. En concreto, vamos a considerar un cañón de raíles diseñado para lanzar cargas desde la superficie de la Luna, con los raíles paralelos a la superficie. El radio de la Luna es $R_L = 1{,}74 \times 10^6\ \text{m}$, y la aceleración de la gravedad en su superficie es $g_L = 1{,}62\ \text{m/s}^2$.

Considere un sistema con $L = 1{,}0\ \text{m}$ y $R = 10\ \text{cm}$, que acelera una carga de masa $m = 200\ \text{kg}$ hasta la velocidad de escape de la Luna, con la fuerza magnética $F$ actuando a lo largo de una longitud de raíles $D = 1000\ \text{m}$. Suponga despreciables las fuerzas de fricción entre AT y los raíles.[^1]

**d)** Calcule la velocidad de escape desde la superficie de la Luna, $v_L$.

**e)** Calcule la intensidad $I$ de la corriente que debe circular por los raíles.

Habrá obtenido una corriente enorme, del orden del millón de amperios. Todos los valores de las magnitudes involucradas en este dispositivo son muy grandes, lo que provoca numerosos problemas prácticos de diseño. Por ejemplo, existe una gran fuerza de interacción entre los dos raíles, pues por ellos circulan intensas corrientes antiparalelas. Esto obliga a que el montaje real deba tener una gran resistencia mecánica, soportando grandes esfuerzos sin deformaciones apreciables.

**f)** Haga una estimación de la fuerza magnética por unidad de longitud que actúa sobre los raíles, en las proximidades de AT.

Otro problema práctico es el calentamiento de los raíles por efecto Joule, y la consiguiente dilatación térmica. Suponga que los raíles son de cobre, que tiene una resistividad $\rho = 1{,}7 \times 10^{-8}\ \Omega{\cdot}\text{m}$.

**g)** Calcule la potencia disipada en forma de calor en la longitud efectiva de los dos raíles, $2D = 2000\ \text{m}$, cuando por ambos circula la corriente $I$. Calcule también la energía total disipada durante el lanzamiento y compárela con la energía cinética de la carga lanzada.

[^1]: Esta suposición no es muy realista. Precisamente uno de los problemas prácticos de este dispositivo es la abrasión mecánica de los raíles, debida a la fricción durante el lanzamiento.

**Topic:** [[Magnetism]], [[Electromagnetism]], [[Gravitation]]
**Metodi:** [[Biot-Savart Law (metodo)|Biot-Savart Law]], [[Calculus-Integration (metodo)|Calculus-Integration]], [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Lorentz Force Analysis (metodo)|Lorentz Force Analysis]], [[Dimensional Analysis (metodo)|Dimensional Analysis]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Wire (object)|Wire]], [[Battery (object)|Battery]], [[Projectile (object)|Projectile]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1P7M5nyLfV_GnJSmdqteylLqFqpfh1vvL/view)


<div class="qlang-split" data-lang="it"></div>

**Il cannone magnetico a rotaia**

L'idea del cannone a rotaia (*rail gun*) si deve a un inventore francese, che la brevettò nel 1919. Negli ultimi mesi della Seconda guerra mondiale, la Germania progettò un prototipo operativo, come base per un'arma antiaerea che non fu mai costruita. Le attuali potenze militari proseguono lo sviluppo di tale arma come possibile arma navale per sparare proiettili solidi, non esplosivi, a velocità molto elevate. Un'applicazione futuristica più pacifica e naturale sarebbe il lancio di carichi di materiale dalla superficie della Luna, sfruttando la minore velocità di "satellizzazione" attorno a questo astro, il vuoto che vi regna e la possibilità di generare nello stesso luogo l'elettricità necessaria con pannelli fotovoltaici.

Il dispositivo si basa sulla forza che un campo magnetico esercita su un conduttore attraversato da una corrente elettrica. Il campo magnetico $\vec{B}$ è prodotto (legge di Biot-Savart) dalla corrente $I$ che circola in due conduttori rettilinei e paralleli, i binari $A_1$ e $A_2$, alimentati da un generatore con la polarità indicata nella figura 1. Si supporrà che i binari siano cilindrici, con raggio $R$ e separati da una distanza $L$ tra gli assi. Il circuito elettrico viene chiuso, formando una U, da un'armatura conduttrice trasversale scorrevole AT, sulla quale agisce la forza motrice magnetica. Quest'armatura, nel suo movimento parallelo ai binari, spinge il proiettile o il carico che si vuole lanciare.

Sicuramente conosce l'espressione del campo magnetico creato da una corrente rettilinea e indefinita, ma questa espressione non può essere applicata nel nostro caso per determinare il campo magnetico in un punto dell'armatura trasversale, poiché la corrente circola solo nel tratto dei binari compreso tra la fonte di alimentazione e l'armatura stessa (zona a destra di AT nella figura 1).

Applicando la legge di Biot-Savart, si può dimostrare che il campo magnetico prodotto da una corrente rettilinea finita in un punto $P$ (vedi la figura 2) può essere espresso nella forma

$$\vec{B} = \frac{\mu_0 I}{4\pi r}(\sin\alpha_1 + \sin\alpha_2)\,\hat{u}_\theta$$

dove $\hat{u}_\theta$ è un vettore unitario normale al piano della figura 2 (regola della vite) e $\mu_0 = 4\pi \times 10^{-7}\ \text{N/A}^2$ è la permeabilità magnetica del vuoto.

Si supponga che la lunghezza dei binari lungo i quali scorre la corrente $I$ sia in ogni istante molto maggiore della separazione $L$ tra essi, e che il campo magnetico all'esterno di una corrente cilindrica coincida con quello di una corrente filiforme lungo l'asse del cilindro.

**a)** Determinare il campo magnetico totale, $\vec{B}(y)$, prodotto dalla corrente che circola nei due binari in un punto di AT situato a una distanza $y$ dall'asse di $A_1$ (figura 3).

Attraverso l'armatura trasversale AT circola la stessa corrente $I$, in presenza del campo non uniforme $\vec{B}(y)$. Pertanto, sull'armatura AT agirà una forza distribuita in modo non uniforme.

**b)** Si consideri un piccolo elemento di corrente in AT, di lunghezza infinitesimale $dy$, situato a una distanza $y$ dall'asse di $A_1$. Si determini la forza magnetica $d\vec{F}(y)$ (modulo, direzione e verso) che agisce su questo elemento di corrente.

**c)** Determina la forza magnetica netta $\vec{F}$ che agisce su AT.

*Aiuti:* Si tenga presente che la lunghezza dell'armatura scorrevole non è $L$, bensì $L - 2R$. Potrebbero esserle utili le seguenti integrali indefinite:

$$\int \frac{dy}{y} = \ln y, \qquad \int \frac{dy}{L - y} = -\ln(L - y)$$

---

Ora facciamo alcuni calcoli numerici per mettere in evidenza le caratteristiche straordinarie di un dispositivo di questo tipo. In particolare, considereremo un cannone a rotaia progettato per lanciare carichi dalla superficie della Luna, con le rotaie parallele alla superficie. Il raggio della Luna è $R_L = 1{,}74 \times 10^6\ \text{m}$, e l'accelerazione di gravità sulla sua superficie è $g_L = 1{,}62\ \text{m/s}^2$.

Si consideri un sistema con $L = 1{,}0\ \text{m}$ e $R = 10\ \text{cm}$, che accelera un carico di massa $m = 200\ \text{kg}$ fino alla velocità di fuga della Luna, con la forza magnetica $F$ che agisce lungo una lunghezza di rotaie $D = 1000\ \text{m}$. Si supponga trascurabile la forza di attrito tra AT e le rotaie.[^1]

**d)** Calcola la velocità di fuga dalla superficie della Luna, $v_L$.

**e)** Calcoli l'intensità $I$ della corrente che deve circolare sui binari.

Si sarà ottenuta una corrente enorme, dell'ordine di un milione di ampere. Tutti i valori delle grandezze coinvolte in questo dispositivo sono molto grandi, il che causa numerosi problemi pratici di progettazione. Ad esempio, esiste una grande forza di interazione tra i due binari, poiché attraverso di essi scorrono intense correnti antiparallele. Ciò impone che il montaggio reale debba avere una grande resistenza meccanica, sostenendo grandi sollecitazioni senza deformazioni apprezzabili.

**f)** Effettui una stima della forza magnetica per unità di lunghezza che agisce sui binari, nelle vicinanze di AT.

Un altro problema pratico è il riscaldamento dei binari per effetto Joule e la conseguente dilatazione termica. Si supponga che i binari siano di rame, il quale ha una resistività $\rho = 1{,}7 \times 10^{-8}\ \Omega{\cdot}\text{m}$.

**g)** Calcoli la potenza dissipata sotto forma di calore sulla lunghezza effettiva dei due binari, $2D = 2000\ \text{m}$, quando attraverso entrambi circola la corrente $I$. Calcoli inoltre l'energia totale dissipata durante il lancio e la confronti con l'energia cinetica del carico lanciato.

[^1]: Questa ipotesi non è molto realistica. Proprio uno dei problemi pratici di questo dispositivo è l'abrasione meccanica dei binari, dovuta all'attrito durante il lancio.

**Topic:** [[Magnetism]], [[Electromagnetism]], [[Gravitation]]
**Metodi:** [[Biot-Savart Law (metodo)|Biot-Savart Law]], [[Calculus-Integration (metodo)|Calculus-Integration]], [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Lorentz Force Analysis (metodo)|Lorentz Force Analysis]], [[Dimensional Analysis (metodo)|Dimensional Analysis]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Wire (object)|Wire]], [[Battery (object)|Battery]], [[Projectile (object)|Projectile]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1P7M5nyLfV_GnJSmdqteylLqFqpfh1vvL/view)

<div class="qlang-split" data-lang="en"></div>

The rail magnetic cannon

The idea of the railgun (*rail gun*) is due to a French inventor, who patented it in 1919. In the final months of World War II, Germany designed an operational prototype as the basis for an anti-aircraft weapon that was never built. Today's military powers are continuing its development as a potential naval weapon for firing solid, non-explosive projectiles at very high speeds. A more peaceful and natural futuristic application would be launching loads of material from the lunar surface, taking advantage of the lower orbital velocity around the Moon, the prevailing vacuum, and the possibility of generating the necessary electricity on site using photovoltaic panels.

The device is based on the force exerted by a magnetic field on a conductor carrying an electric current. The magnetic field $\vec{B}$ is produced (Biot-Savart law) by the current $I$ flowing through two straight, parallel conductors, the rails $A_1$ and $A_2$, which are supplied by a generator with the polarity indicated in Figure 1. We will assume that the rails are cylindrical, with radius $R$, and are separated by a center-to-center distance $L$. The circuit is closed, forming a U-shape, by a sliding transverse conducting armature AT, on which the magnetic driving force acts. This armature, in its motion parallel to the rails, pushes the projectile or load that is to be launched.

You are probably familiar with the expression for the magnetic field produced by an infinite straight current, but this expression cannot be applied in our case to determine the magnetic field at a point on the transverse armature, since current flows only through the section of the rails between the power supply and the armature itself (the region to the right of AT in Figure 1).

Applying the Biot-Savart law, it can be shown that the magnetic field produced by a finite straight current at a point $P$ (see Figure 2) can be expressed in the form

$$\vec{B} = \frac{\mu_0 I}{4\pi r}(\sin\alpha_1 + \sin\alpha_2)\,\hat{u}_\theta$$

where $\hat{u}_\theta$ is a unit vector normal to the plane of Figure 2 (right-hand rule), and $\mu_0 = 4\pi \times 10^{-7}\ \text{N/A}^2$ is the magnetic permeability of free space.

Suppose that, at all times, the length of the rails through which the current $I$ flows is much greater than the separation $L$ between them, and that the magnetic field outside a cylindrical current is the same as that of a filamentary current along the axis of the cylinder.

**a)** Determine the total magnetic field, $\vec{B}(y)$, produced by the current flowing through the two rails at a point in AT located at a distance $y$ from the axis of $A_1$ (Figure 3).

The same current $I$ flows through the transverse armature AT in the presence of the non-uniform field $\vec{B}(y)$. Therefore, a non-uniformly distributed force will act on AT.

**b)** Consider a small current element in AT, of infinitesimal length $dy$, located at a distance $y$ from the axis of $A_1$. Determine the magnetic force $d\vec{F}(y)$ (magnitude, direction, and sense) acting on this current element.

**c)** Determine the net magnetic force $\vec{F}$ acting on AT.

*Aids:* Please note that the length of the sliding reinforcement is not $L$, but $L - 2R$. The following indefinite integrals may be useful to you:

$$\int \frac{dy}{y} = \ln y, \qquad \int \frac{dy}{L - y} = -\ln(L - y)$$

---

Let us now perform some numerical calculations to demonstrate the extraordinary characteristics of a device of this kind. Specifically, we will consider a railgun designed to launch payloads from the lunar surface, with the rails parallel to the surface. The radius of the Moon is $R_L = 1{,}74 \times 10^6\ \text{m}$, and the acceleration due to gravity at its surface is $g_L = 1{,}62\ \text{m/s}^2$.

Consider a system with $L = 1{,}0\ \text{m}$ and $R = 10\ \text{cm}$, which accelerates a load of mass $m = 200\ \text{kg}$ to the Moon's escape velocity, with the magnetic force $F$ acting along a rail length of $D = 1000\ \text{m}$. Assume that the frictional forces between AT and the rails are negligible.[^1]

**d)** Calculate the escape velocity from the lunar surface, $v_L$.

**e)** Calculate the current intensity $I$ that must flow through the rails.

It will have produced an enormous current, on the order of a million amperes. All the values of the quantities involved in this device are very large, which gives rise to numerous practical design problems. For example, there is a large interaction force between the two rails, since intense counterparallel currents flow through them. This means that the actual assembly must have high mechanical strength, being able to withstand large stresses without appreciable deformation.

**f)** Estimate the magnetic force per unit length acting on the rails in the vicinity of AT.

Another practical problem is the heating of the rails due to Joule heating and the resulting thermal expansion. Suppose the rails are made of copper, which has a resistivity of $\rho = 1{,}7 \times 10^{-8}\ \Omega{\cdot}\text{m}$.

**g)** Calculate the power dissipated as heat over the effective length of the two rails, $2D = 2000\ \text{m}$, when the current $I$ flows through both rails. Also calculate the total energy dissipated during the launch and compare it with the kinetic energy of the launched load.

[^1]: This assumption is not very realistic. Indeed, one of the practical problems with this device is the mechanical abrasion of the rails caused by friction during launch.

**Topic:** [[Magnetism]], [[Electromagnetism]], [[Gravitation]]
**Metodi:** [[Biot-Savart Law (metodo)|Biot-Savart Law]], [[Calculus-Integration (metodo)|Calculus-Integration]], [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Lorentz Force Analysis (metodo)|Lorentz Force Analysis]], [[Dimensional Analysis (metodo)|Dimensional Analysis]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Wire (object)|Wire]], [[Battery (object)|Battery]], [[Projectile (object)|Projectile]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1P7M5nyLfV_GnJSmdqteylLqFqpfh1vvL/view)
