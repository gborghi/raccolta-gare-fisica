---
title: Spagna · Prova 1 · La goccia
tipo: prova
tags:
  - kg/prova
  - anno/na
  - paese/Spagna
  - comp/Spagna
  - cluster/Meccanica
description: >-
  Spagna · Prova 1 · La goccia: 1 quesito. Argomenti principali: Fluid
  Mechanics, Newtonian Mechanics, Thermodynamics.
---
<div class="atom-reader" data-prova="p1_lagota"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="Spagna · Prova 1 · La goccia — Quesito 1" data-tags="kg/prova,paese/Spagna,comp/Spagna,cluster/Meccanica,object/droplet,topic/fluid-mechanics,topic/newtonian-mechanics,topic/thermodynamics"></span>

<div class="qlang-switch" data-default="es"></div>



**P1 Una gota de nube**

Una nube es un agregado de gotas de agua microscópicas (nubes calientes), pequeños cristales de hielo (nubes frías) o una mezcla de ambos (nubes mixtas), en suspensión en la atmósfera. Las gotas en una nube se forman por condensación de vapor de agua alrededor de partículas microscópicas llamadas núcleos de condensación (polvo, polén, etc.) cuando el aire alcanza su humedad máxima (aire saturado) y ya no admite más vapor de agua. A partir de entonces, cualquier cantidad adicional de vapor de agua forma gotitas o cristalitos de hielo.

El tamaño de las pequeñas gotitas (o gotículas) que se forman dentro de las nubes varía desde unas pocas micras hasta varias decenas de micras. Las gotas más pequeñas no caen debido a las corrientes ascendentes dentro de la nube que contrarrestan su peso, pero las más pesadas pueden empezar a caer. Cuando una gota cae a través de la nube va colisionando con las gotículas que encuentra a su paso y las captura, de forma que la gota va creciendo poco a poco. Cuando estas gotas abandonan la nube pasan a ser gotas de lluvia, que alcanzan tamaños de varios milímetros.

En este problema vamos a estudiar la física de una gota que crece mientras desciende dentro de una nube. Utilizaremos un modelo de gota esférica de agua, de densidad constante $\rho = 1\text{ g/cm}^3$ y radio $r$, que cae por acción de la gravedad. Consideraremos que la gota tiene un diámetro de $100\,\mu\text{m}$ cuando empieza la caída, y de $1\text{ mm}$ justo antes de salir de la nube, donde cae con una velocidad $v_f = 3\text{ m/s}$.

**a)** Al movimiento de caída de la gota se opone la fuerza de fricción con el aire, $F_\eta$, que viene expresada por la ley de Stokes:
$$F_\eta = 6\pi\eta r v$$
donde $\eta = 1{,}83\times10^{-5}\text{ Pa·s}$ es el coeficiente de viscosidad del aire y $v$ es la velocidad de la gota. Compruebe que la fuerza de fricción es despreciable para las gotas estudiadas dentro de la nube.

**b)** Cuando la gota sale de la nube se convierte en una gota de lluvia y deja de crecer. Calcule la velocidad límite uniforme que tendería a alcanzar la gota de lluvia suponiendo válida la ley de Stokes.

Volvamos al interior de la nube. Por lo concluido en el apartado a), despreciaremos la resistencia del aire sobre las gotas dentro de la nube en el resto del problema.

Considere una gota que en un cierto instante tiene masa $m$ y cae verticalmente con velocidad $v$, debido a su peso $P$, y que choca contra una gotícula en reposo de masa $\Delta m \ll m$. Tras la colisión, la masa de la gota es $m + \Delta m$ y su velocidad $v + \Delta v$. Suponga que el tiempo $\Delta t$ que dura la colisión es muy pequeño y que se producen muchas colisiones por unidad de tiempo, de forma que las variaciones de masa y de velocidad pueden considerarse procesos continuos.

**c)** Aplique la 2ª ley de Newton, planteando explícitamente la variación del momento lineal entre los instantes anterior y posterior a la colisión, y demuestre que la aceleración de caída de la gota es
$$a = g - \frac{v}{m}\frac{dm}{dt} \quad (1)$$
*(Ayuda: Tenga en cuenta que $\Delta m\,\Delta v \approx 0$, y que $\displaystyle\lim_{\Delta t\to 0}\frac{\Delta f}{\Delta t} = \frac{df}{dt}$.)*

El cociente $dm/dt$ que aparece en la ecuación (1) es el ritmo de acreción de la gota (la cantidad de masa que va adquiriendo por unidad de tiempo), y depende de diversos factores. Vamos a estudiar un modelo sencillo en el que cuanto mayor es la sección y la velocidad de la gota, y cuanta más agua contiene la nube, más gotitas chocan con la gota por unidad de tiempo. Así, considere que el ritmo de acreción es directamente proporcional al área de la sección circular de la gota, a su velocidad de caída y a la densidad de agua en la nube $\rho_n$.

**d)** Demuestre que, de acuerdo con el modelo de crecimiento propuesto, la variación con el tiempo de la masa de la gota dentro de la nube es
$$\frac{dm}{dt} = \lambda\, m^{2/3}\, v \quad (2)$$
donde $\lambda$ es una constante de proporcionalidad que depende de $\rho$ y $\rho_n$.

A partir del modelo anterior, puede probarse que la velocidad de la gota en función de su masa (para valores iniciales de la masa despreciables) es
$$v = \left(\frac{6g}{7\lambda}\right)^{1/2} m^{1/6} \quad (3)$$

**e)** Compruebe que la aceleración (1) de caída de la gota tiene un valor constante y determine dicho valor. Determine también la velocidad de la gota en función del tiempo, $v(t)$.

Por último, vamos a estudiar algunos aspectos energéticos de la gota. Considere que la gota ha descendido una altura $h$ dentro de la nube, partiendo del reposo.

**f)** Determine la energía cinética final de la gota tras recorrer la distancia vertical $h$.

**g)** Determine el trabajo realizado por la fuerza de la gravedad sobre la gota durante la caída de altura $h$.

*(Ayuda: $\displaystyle\int x^3\,dx = \frac{x^4}{4} + \text{cte}$)*

**h)** Comparando los resultados de los dos apartados anteriores, obtenga cómo varía la temperatura de la gota en función de la altura $h$ descendida. El calor específico del agua es $c$. ¿Qué otros factores no tenidos en cuenta cree que podrían afectar a dicha temperatura?

<!--fig:start-->
![[_attachments/P1_Lagota/P1_Lagota_p1_f1.png]]
*Photograph of a cloud droplet formation*
<!--fig:end-->
<!--fig:start-->
![[_attachments/P1_Lagota/P1_Lagota_p1_f2.png]]
*Collision diagram: droplet accreting mass Δm*
<!--fig:end-->

**Topic:** [[Fluid Mechanics]], [[Newtonian Mechanics]], [[Thermodynamics]]
**Metodi:** [[Free-Body Diagram (metodo)|Free-Body Diagram]], [[Conservation of Momentum (metodo)|Conservation of Momentum]], [[Kinematic Equations (metodo)|Kinematic Equations]], [[Differential Equations (metodo)|Differential Equations]], [[Energy Conservation Method (metodo)|Energy Conservation Method]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Droplet (object)|Droplet]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1pTE5lpazFk6Z_wGmJeNESA71PRaXBOzP/view)


<div class="qlang-split" data-lang="it"></div>

**P1 Una goccia di nuvola**

Una nube è un aggregato di goccioline d'acqua microscopiche (nubi calde), di piccoli cristalli di ghiaccio (nubi fredde) o di una miscela dei due (nubi miste), in sospensione nell'atmosfera. Le goccioline all'interno di una nube si formano per condensazione del vapore acqueo attorno a particelle microscopiche chiamate nuclei di condensazione (polvere, polline, ecc.) quando l'aria raggiunge la propria umidità massima (aria satura) e non può più contenere altro vapore acqueo. Da quel momento in poi, qualsiasi quantità aggiuntiva di vapore acqueo forma goccioline o piccoli cristalli di ghiaccio.

Le dimensioni delle piccole goccioline che si formano all'interno delle nuvole variano da poche micron a diverse decine di micron. Le gocce più piccole non cadono a causa delle correnti ascendenti all'interno della nuvola, le quali contrastano il loro peso, ma quelle più pesanti possono iniziare a cadere. Quando una goccia cade attraverso la nuvola, va a scontrarsi con le goccioline che incontra lungo il percorso e le cattura, cosicché la goccia cresce poco a poco. Quando queste gocce lasciano la nuvola, diventano gocce di pioggia, che raggiungono dimensioni di diversi millimetri.

In questo problema studieremo la fisica di una goccia che cresce mentre scende all'interno di una nube. Utilizzeremo un modello di goccia sferica d'acqua, a densità costante $\rho = 1\text{ g/cm}^3$ e raggio $r$, che cade per effetto della gravità. Supporremo che la goccia abbia un diametro di $100\,\mu\text{m}$ all'inizio della caduta, e di $1\text{ mm}$ subito prima di uscire dalla nube, dove cade con una velocità $v_f = 3\text{ m/s}$.

**a)** Al movimento di caduta della goccia si oppone la forza di attrito con l'aria, $F_\eta$, che viene espressa dalla legge di Stokes:
$$F_\eta = 6\pi\eta r v$$, dove $\eta = 1{,}83\times10^{-5}\text{ Pa·s}$ è il coefficiente di viscosità dell'aria e $v$ è la velocità della goccia. Verifichi che la forza di attrito sia trascurabile per le gocce studiate all'interno della nube.

**b)** Quando la goccia esce dalla nube, diventa una goccia di pioggia e smette di crescere. Calcoli la velocità limite uniforme che la goccia di pioggia tenderebbe a raggiungere supponendo valida la legge di Stokes.

Torniamo all'interno della nube. In base a quanto concluso nella sezione a), nel resto del problema trascureremo la resistenza dell'aria sulle gocce all'interno della nube.

Si consideri una goccia che, in un certo istante, ha massa $m$ e cade verticalmente con velocità $v$, a causa del suo peso $P$, e che urta una gocciolina ferma di massa $\Delta m \ll m$. Dopo la collisione, la massa della goccia è $m + \Delta m$ e la sua velocità è $v + \Delta v$. Si supponga che il tempo $\Delta t$ durante il quale dura la collisione sia molto piccolo e che si verifichino molte collisioni per unità di tempo, in modo che le variazioni di massa e di velocità possano essere considerate processi continui.

**c)** Applichi la 2ª legge di Newton, formulando esplicitamente la variazione della quantità di moto tra l'istante precedente e quello successivo all'urto, e dimostri che l'accelerazione di caduta della goccia è
$$a = g - \frac{v}{m}\frac{dm}{dt} \quad (1)$$ *(Aiuto: si tenga presente che $\Delta m\,\Delta v \approx 0$, e che $\displaystyle\lim_{\Delta t\to 0}\frac{\Delta f}{\Delta t} = \frac{df}{dt}$.)*

Il quoziente $dm/dt$ che compare nell'equazione (1) è il tasso di accrescimento della goccia (la quantità di massa che essa acquisisce per unità di tempo) e dipende da vari fattori. Studieremo un modello semplice in cui, quanto maggiore sono la sezione e la velocità della goccia, e quanto maggiore è la quantità d'acqua contenuta nella nube, tanto più goccioline urtano la goccia per unità di tempo. Pertanto, si consideri che il tasso di accrescimento è direttamente proporzionale all'area della sezione circolare della goccia, alla sua velocità di caduta e alla densità dell'acqua nella nube $\rho_n$.

**d)** Dimostri che, secondo il modello di crescita proposto, la variazione nel tempo della massa della goccia all'interno della nube è
$$\frac{dm}{dt} = \lambda\, m^{2/3}\, v \quad (2)$$, da cui $\lambda$ è una costante di proporzionalità che dipende da $\rho$ e $\rho_n$.

Partendo dal modello precedente, si può dimostrare che la velocità della goccia in funzione della sua massa (per valori iniziali della massa trascurabili) è $$v = \left(\frac{6g}{7\lambda}\right)^{1/2} m^{1/6} \quad (3)$$

**e)** Verifichi che l'accelerazione (1) di caduta della goccia abbia un valore costante e determini tale valore. Determini inoltre la velocità della goccia in funzione del tempo, $v(t)$.

Infine, studieremo alcuni aspetti energetici della goccia. Si consideri che la goccia è scesa di un'altezza $h$ all'interno della nube, partendo da ferma.

**f)** Determina l'energia cinetica finale della goccia dopo aver percorso la distanza verticale $h$.

**g)** Determina il lavoro compiuto dalla forza di gravità sulla goccia durante la caduta da un'altezza di $h$.

*(Aiuto: $\displaystyle\int x^3\,dx = \frac{x^4}{4} + \text{cte}$)*

**h)** Confrontando i risultati dei due paragrafi precedenti, determini come varia la temperatura della goccia in funzione dell'altezza $h$ di discesa. Il calore specifico dell'acqua è $c$. Secondo lei, quali altri fattori non presi in considerazione potrebbero influenzare tale temperatura?

<!--fig:start-->
![[_attachments/P1_Lagota/P1_Lagota_p1_f1.png]]
*Fotografia della formazione di una gocciolina di nube*
<!--fig:end-->
<!--fig:start-->
![[_attachments/P1_Lagota/P1_Lagota_p1_f2.png]]
*Diagramma di collisione: goccia che accresce la massa di Δm*
<!--fig:end-->

**Topic:** [[Fluid Mechanics]], [[Newtonian Mechanics]], [[Thermodynamics]]
**Metodi:** [[Free-Body Diagram (metodo)|Free-Body Diagram]], [[Conservation of Momentum (metodo)|Conservation of Momentum]], [[Kinematic Equations (metodo)|Kinematic Equations]], [[Differential Equations (metodo)|Differential Equations]], [[Energy Conservation Method (metodo)|Energy Conservation Method]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Droplet (object)|Droplet]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1pTE5lpazFk6Z_wGmJeNESA71PRaXBOzP/view)

<div class="qlang-split" data-lang="en"></div>

**P1 A Drop of Cloud**

A cloud is an aggregate of microscopic water droplets (warm clouds), small ice crystals (cold clouds), or a mixture of both (mixed clouds), suspended in the atmosphere. The droplets in a cloud form through the condensation of water vapor around microscopic particles called condensation nuclei (dust, pollen, etc.) when the air reaches its maximum humidity (saturated air) and can no longer hold any more water vapor. From that point on, any additional amount of water vapor forms droplets or tiny ice crystals.

The size of the small drops (or droplets) that form inside clouds ranges from a few microns to several tens of microns. The smallest drops do not fall because of the updrafts within the cloud that counteract their weight, but the heavier ones can begin to fall. As a drop falls through the cloud, it collides with and captures the droplets it encounters along the way, so the drop gradually grows. When these drops leave the cloud, they become raindrops, which reach sizes of several millimeters.

In this problem, we will study the physics of a droplet that grows as it falls inside a cloud. We will use a model of a spherical water droplet with constant density $\rho = 1\text{ g/cm}^3$ and radius $r$, which falls under the action of gravity. We will assume that the droplet has a diameter of $100\,\mu\text{m}$ when it begins to fall, and a diameter of $1\text{ mm}$ just before it leaves the cloud, where it falls with a velocity of $v_f = 3\text{ m/s}$.

**a)** The frictional force with the air, $F_\eta$, opposes the motion of the droplet as it falls; this force is expressed by Stokes' law:
$$F_\eta = 6\pi\eta r v$$, where $\eta = 1{,}83\times10^{-5}\text{ Pa·s}$ is the viscosity coefficient of air and $v$ is the droplet velocity. Verify that the frictional force is negligible for the droplets studied within the cloud.

**b)** When the droplet leaves the cloud, it becomes a raindrop and stops growing. Calculate the uniform terminal velocity that the raindrop would tend to reach, assuming Stokes' law holds.

Let us return to the interior of the cloud. Based on what was concluded in subsection a), we will neglect air resistance on the droplets inside the cloud for the rest of the problem.

Consider a droplet that at a certain instant has mass $m$ and falls vertically with velocity $v$ due to its weight $P$, and that collides with a stationary droplet of mass $\Delta m \ll m$. After the collision, the mass of the droplet is $m + \Delta m$ and its velocity is $v + \Delta v$. Assume that the time $\Delta t$ during which the collision lasts is very small and that many collisions occur per unit time, so that the changes in mass and velocity can be regarded as continuous processes.

**c)** Apply Newton's second law, explicitly stating the change in linear momentum between the instants before and after the collision, and prove that the drop's acceleration of fall is
$$a = g - \frac{v}{m}\frac{dm}{dt} \quad (1)$$ *(Help: Please note that $\Delta m\,\Delta v \approx 0$, and that $\displaystyle\lim_{\Delta t\to 0}\frac{\Delta f}{\Delta t} = \frac{df}{dt}$.)*

The quotient $dm/dt$ appearing in equation (1) is the accretion rate of the droplet (the amount of mass it acquires per unit time), and it depends on various factors. We will study a simple model in which, the larger the droplet's cross-section and velocity, and the more water the cloud contains, the more droplets collide with the droplet per unit time. Thus, consider that the accretion rate is directly proportional to the area of the droplet's circular cross-section, to its falling speed, and to the water density in the cloud $\rho_n$.

**d)** Prove that, according to the proposed growth model, the variation over time of the mass of the droplet within the cloud is
$$\frac{dm}{dt} = \lambda\, m^{2/3}\, v \quad (2)$$, where $\lambda$ is a proportionality constant that depends on $\rho$ and $\rho_n$.

Starting from the previous model, it can be shown that the velocity of the droplet as a function of its mass (for negligible initial mass values) is $$v = \left(\frac{6g}{7\lambda}\right)^{1/2} m^{1/6} \quad (3)$$

**e)** Verify that the acceleration (1) of the droplet's fall is constant, and determine that value. Also determine the droplet's velocity as a function of time, $v(t)$.

Finally, we will examine some energy aspects of the droplet. Suppose the droplet has descended a height of $h$ inside the cloud, starting from rest.

**f)** Determine the final kinetic energy of the drop after it has traveled the vertical distance $h$.

**g)** Determine the work done by the gravitational force on the droplet during its fall through a height of $h$.

*(Help: $\displaystyle\int x^3\,dx = \frac{x^4}{4} + \text{cte}$)*

**h)** By comparing the results from the two preceding sections, determine how the temperature of the droplet varies with the descended height $h$. The specific heat of water is $c$. What other factors, not taken into account, do you think could affect that temperature?

<!--fig:start-->
![[_attachments/P1_Lagota/P1_Lagota_p1_f1.png]]
*Photograph of a cloud droplet formation*
<!--fig:end-->
<!--fig:start-->
![[_attachments/P1_Lagota/P1_Lagota_p1_f2.png]]
*Collision diagram: droplet accreting mass Δm*
<!--fig:end-->

**Topic:** [[Fluid Mechanics]], [[Newtonian Mechanics]], [[Thermodynamics]]
**Metodi:** [[Free-Body Diagram (metodo)|Free-Body Diagram]], [[Conservation of Momentum (metodo)|Conservation of Momentum]], [[Kinematic Equations (metodo)|Kinematic Equations]], [[Differential Equations (metodo)|Differential Equations]], [[Energy Conservation Method (metodo)|Energy Conservation Method]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Droplet (object)|Droplet]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1pTE5lpazFk6Z_wGmJeNESA71PRaXBOzP/view)
