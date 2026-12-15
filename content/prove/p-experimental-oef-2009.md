---
title: Spagna 2009
tipo: prova
tags:
  - kg/prova
  - anno/2009
  - paese/Spagna
  - comp/Spagna
  - cluster/Meccanica
description: >-
  Spagna 2009: 1 quesito. Argomenti principali: Fluid Mechanics, Oscillations &
  Waves.
---
<div class="atom-reader" data-prova="p-experimental-oef-2009"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="Spagna 2009 — Quesito 1" data-tags="kg/prova,paese/Spagna,comp/Spagna,cluster/Meccanica,object/pipe-tube,topic/fluid-mechanics,topic/oscillations-e-waves"></span>

<div class="qlang-switch" data-default="es"></div>



**Prueba experimental. Oscilaciones amortiguadas de un péndulo de agua.**

**Objetivos**

Se van a estudiar experimentalmente las oscilaciones de la columna de agua contenida en un tubo cilíndrico, doblado en forma de U. Debido a la fricción del agua con las paredes del tubo, esta oscilación es amortiguada y al cabo de unas pocas oscilaciones se alcanza el equilibrio. En concreto, se van a determinar experimentalmente el radio efectivo del tubo y el coeficiente de amortiguamiento.

**Materiales**

- Tubo de goma de 170 cm de longitud.
- Listón de madera.
- Sargentos y tacos de madera para sujetar el listón a la pata de la mesa.
- 4 pinzas para sujetar el tubo al listón.
- Cinta adhesiva y tijeras.
- Jeringa graduada de 60 cm³.
- Cinta métrica.
- Cronómetro.
- Botella de agua.
- Vaso de plástico.

**Montaje y procedimiento experimental**

- El listón de madera se coloca vertical, apoyado en el suelo y en el lateral de la mesa. Se colocan los tacos de madera entre el listón y la pata de la mesa y se sujetan con los sargentos, como indica la figura 1.
- El tubo se sujeta al listón mediante las pinzas, como se indica en la figura 2. Si es necesario, se puede emplear cinta adhesiva para terminar de sujetar el tubo y darle la forma deseada en U.
- Debe procurarse que el tubo mantenga su sección circular, es decir que no se doble en la parte inferior curvada ni se aplaste con las pinzas. Además, los dos laterales del tubo deben quedar verticales.
- Es necesario que quede un trozo de tubo libre en la parte superior de los dos lados, uno de ellos suficientemente largo para poder soplar por él.
- El volumen deseado de agua se introduce en el tubo mediante una jeringa graduada. Deben evitarse en lo posible las burbujas de aire dentro de la jeringa y en la columna de agua dentro del tubo.
- Para forzar la oscilación de la columna de agua, soplar por un extremo del tubo hasta que el agua alcance el nivel deseado y tapar con un dedo el otro extremo. Al quitar el dedo que cierra el tubo comienza la oscilación de la columna de agua. El desplazamiento inicial del agua debe ser suficiente para que puedan observarse cuatro oscilaciones completas antes de que el sistema alcance el equilibrio.
- Atención: cuando se sopla por un extremo del tubo, debe evitarse que el agua rebose por el otro. Si ocurriese esto, sería necesario vaciar el tubo y volver a empezar la medida pues se desconocería el volumen de agua que queda dentro del tubo.
- Antes de realizar medidas es conveniente adquirir práctica con el método de forzar la oscilación del agua y con el manejo del cronómetro.

**Modelo teórico**

En equilibrio, el nivel de agua en los dos lados del tubo es el mismo (figura 3a). Cuando se sopla por un extremo del tubo el sistema se desequilibra (figura 3b) y, al liberar el sistema, el nivel $x$ del agua oscila en torno al de equilibrio. No es difícil demostrar que, en ausencia de fricción, esta oscilación es armónica:

$$x = A \cos(\omega_0 t) \quad (1)$$

con periodo de oscilación $T_0 = 2\pi/\omega_0$ dado por:

$$T_0 = 2\pi\sqrt{\frac{V}{2\pi g R^2}} \quad (2)$$

donde $g$ es la aceleración de la gravedad, $R$ el radio del tubo y $V$ el volumen de agua.

En ausencia de fricción, la amplitud de oscilación $A$ sería constante en el tiempo. Un tratamiento más realista debe tener en cuenta la fricción del agua con las paredes del tubo. Si se considera una fuerza de fricción proporcional a la velocidad del agua, se obtiene:

$$x = A_0\, e^{-\gamma t} \cos(\omega t) \quad (3)$$

donde $\gamma$ es el llamado coeficiente de amortiguamiento. El resultado (3) representa una oscilación armónica con frecuencia angular $\omega = 2\pi/T$ y amplitud $A$ exponencialmente decreciente (figura 4):

$$A(t) = A_0\, e^{-\gamma t} \quad (4)$$

En particular, la amplitud al cabo de $n$ oscilaciones completas, es decir en $t_n = nT$, es (figura 4):

$$A_n = A_0\, e^{-\gamma n T} \quad (5)$$

Si el amortiguamiento es débil ($\gamma \ll \omega_0$), como es nuestro caso, la frecuencia $\omega$ coincide aproximadamente con la frecuencia $\omega_0$ en ausencia de amortiguamiento, de forma que la expresión (2) para el periodo de oscilación sigue siendo aproximadamente válida.

Pero, debido también a la fricción del agua con las paredes, la columna de agua no oscila "en bloque", es decir como un todo (la capa de agua en contacto con las paredes prácticamente no se mueve). Como consecuencia, el radio efectivo del tubo es inferior al real, y por tanto el periodo de oscilación es mayor que el previsto en ausencia de fricción, de forma que:

$$T = 2\pi\sqrt{\frac{V}{2\pi g R_{ef}^2}} \quad (6)$$

con $R_{ef} < R$ y $T > T_0$.

En la primera parte de esta prueba experimental se van a realizar una serie de medidas para determinar los radios efectivo $R_{ef}$ y real $R$ del tubo. En nuestro montaje, estos dos radios son claramente diferentes, es decir la diferencia entre ambos es mayor que sus incertidumbres experimentales. En la segunda parte se obtendrá el coeficiente de amortiguamiento $\gamma$.

---

**Medidas y preguntas.**

**1ª parte. Determinación de $R_{ef}$ y $R$.**

**1.a)** Mediante la jeringa graduada, añada agua dentro del tubo de forma que el volumen de agua sea sucesivamente $V = 30, 40, 50 \ldots 100\text{ cm}^3$. En cada uno de estos casos:

- Mida con el cronómetro el periodo de oscilación del agua en torno a su nivel de equilibrio. Sugerencia: mida cuatro veces el tiempo de cuatro oscilaciones completas ($4T_1$, $4T_2$, $4T_3$ y $4T_4$) y deduzca el periodo promedio $\bar{T}$. Presente sus medidas y resultados en una tabla 1 como la de la figura 5.
- Para cada $V$, marque con bolígrafo en los dos lados del tubo la posición del nivel de agua en equilibrio. La distancia entre estas dos marcas, que se medirá más tarde cuando se vacíe y estire el tubo, permitirá determinar su radio $R$. Tenga cuidado de que estas marcas no se borren.

**1.b)** Represente gráficamente en un papel milimetrado los puntos experimentales $T^2$ (en ordenadas) frente a $V$ (en abscisas).

**1.c)** Obtenga la pendiente de la recta que mejor se ajusta a estos puntos.

**1.d)** Deduzca el valor del radio efectivo del tubo, $R_{ef}$.

**1.e)** Haga una estimación de la incertidumbre (margen de error) del radio efectivo, $\Delta R_{ef}$.

**1.f)** Desmonte con cuidado un lado del tubo y vacíe el agua en un vaso. Desmonte completamente el tubo y estírelo sobre la mesa, mida la distancia $L$ entre las marcas simétricas que ha hecho para cada $V$ y deduzca en cada caso el radio $R$ del tubo. Anote los valores de $L$ y $R$ en las columnas correspondientes de la tabla 1.

**1.g)** Calcule el valor medio de $R$ y haga una estimación de su incertidumbre.

*(Tabla 1 — figura 5: columnas $V\text{ (cm}^3)$, $4T_1\text{ (s)}$, $4T_2\text{ (s)}$, $4T_3\text{ (s)}$, $4T_4\text{ (s)}$, $\bar{T}\text{ (s)}$, $T^2\text{ (s}^2)$, $L\text{ (cm)}$, $R\text{ (mm)}$; filas $V = 30, 40, 50, 60, 70, 80, 90, 100$.)*

---

**2ª parte. Determinación de $\gamma$.**

Vuelva a sujetar el tubo en U al listón de madera. Introduzca $60\text{ cm}^3$ de agua y marque en el listón el nivel de agua en equilibrio. Haga otra marca unos 20 cm por encima. Ésta será la posición inicial del nivel de agua, $A_0$, en todas las medidas posteriores. Antes de medir debe adquirir práctica en conseguir enrasar el nivel de agua con esta marca, soplando por el otro lado hasta alcanzar un nivel un poco más alto, tapando el tubo con el dedo y dejando entrar un poco de aire hasta que el nivel alcance la marca.

**2.a)** Mida las amplitudes $A_1$, $A_2$ y $A_3$ al cabo de una, dos y tres oscilaciones completas, respectivamente, es decir en $t_1 = T$, $t_2 = 2T$ y $t_3 = 3T$ (el periodo $T$ para este volumen de agua ya ha sido medido previamente). Repita la observación de la oscilación amortiguada todas las veces que sea necesario para, mediante aproximaciones y marcas sucesivas, determinar estas amplitudes con suficiente precisión. Presente sus medidas en la tabla 2 (figura 6).

**2.b)** Transforme la expresión (4) para obtener una relación lineal entre $\ln(A_n/A_0)$ y $n$. Represente gráficamente en papel milimetrado los puntos experimentales $(n,\, \ln(A_n/A_0))$ para $n = 0, 1, 2, 3$.

**2.c)** Obtenga la pendiente de la recta que mejor se ajusta a estos puntos y deduzca el valor del coeficiente de amortiguamiento $\gamma$.

**2.d)** Haga una estimación de la incertidumbre $\Delta\gamma$.

<!--fig:start-->
![[_attachments/P-EXPERIMENTAL-OEF-2009/P-EXPERIMENTAL-OEF-2009_p1_f1.png]]
*Fig. 1: vertical wooden slat setup*
<!--fig:end-->
<!--fig:start-->
![[_attachments/P-EXPERIMENTAL-OEF-2009/P-EXPERIMENTAL-OEF-2009_p2_f2.png]]
*Fig. 2: U-tube clamped to slat*
<!--fig:end-->
<!--fig:start-->
![[_attachments/P-EXPERIMENTAL-OEF-2009/P-EXPERIMENTAL-OEF-2009_p3_f3.png]]
*Fig. 3a-3b: U-tube equilibrium and displaced*
<!--fig:end-->
<!--fig:start-->
![[_attachments/P-EXPERIMENTAL-OEF-2009/P-EXPERIMENTAL-OEF-2009_p3_f4.png]]
*Fig. 4: damped oscillation amplitude decay*
<!--fig:end-->
<!--fig:start-->
![[_attachments/P-EXPERIMENTAL-OEF-2009/P-EXPERIMENTAL-OEF-2009_p5_f5.png]]
*Fig. 5: Tabla 1 measurement table*
<!--fig:end-->
<!--fig:start-->
![[_attachments/P-EXPERIMENTAL-OEF-2009/P-EXPERIMENTAL-OEF-2009_p6_f6.png]]
*Fig. 6: Tabla 2 amplitude measurements*
<!--fig:end-->

**Topic:** [[Fluid Mechanics]], [[Oscillations & Waves]]
**Metodi:** [[Simple Harmonic Motion Analysis (metodo)|Simple Harmonic Motion Analysis]], [[Graph Linearization (metodo)|Graph Linearization]], [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Physical Modeling (metodo)|Physical Modeling]], [[Error Propagation (metodo)|Error Propagation]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Graph Linearization (competenza)|Graph Linearization]], [[Error Propagation (competenza)|Error Propagation]]
**Objects:** [[Pipe-Tube (object)|Pipe/Tube]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1cGiCm1VZUDe9nQCzDnh65q11YBBhy6sJ/view)


<div class="qlang-split" data-lang="it"></div>

**Prova sperimentale. Oscillazioni smorzate di un pendolo d'acqua.**

**Obiettivi**

Si studieranno sperimentalmente le oscillazioni della colonna d'acqua contenuta in un tubo cilindrico piegato a forma di U. A causa dell'attrito dell'acqua con le pareti del tubo, questa oscillazione è smorzata e, dopo poche oscillazioni, si raggiunge l'equilibrio. In particolare, si determineranno sperimentalmente il raggio effettivo del tubo e il coefficiente di smorzamento.

**Materiali**

- Tubo di gomma lungo 170 cm.
- Listello di legno.
- Sergenti e tasselli di legno per fissare la listella alla gamba del tavolo.
- 4 pinze per fissare il tubo alla listella.
- Nastro adesivo e forbici.
- Siringa graduata da 60 cm³.
- Cinta metrica.
- Cronometro.
- Bottiglia d'acqua.
- Recipiente di plastica.

**Montaggio e procedura sperimentale**

- La stecca di legno viene posizionata verticalmente, appoggiata al pavimento e al lato del tavolo. Si collocano i cunei di legno tra la stecca e la gamba del tavolo e si fissano con le morsette, come indicato nella figura 1.
- Il tubo viene fissato alla listella mediante le pinze, come indicato nella figura 2. Se necessario, si può utilizzare del nastro adesivo per fissare definitivamente il tubo e dargli la forma a U desiderata.
- Bisogna assicurarsi che il tubo mantenga la sezione circolare, vale a dire che non si pieghi nella parte inferiore curva né venga schiacciato con le pinze. Inoltre, i due lati del tubo devono rimanere verticali.
- È necessario che nella parte superiore dei due lati rimanga un tratto di tubo libero, e che uno di questi tratti sia sufficientemente lungo da poterci soffiare attraverso.
- Il volume desiderato di acqua viene introdotto nel tubo mediante una siringa graduata. Occorre evitare, per quanto possibile, le bolle d'aria all'interno della siringa e nella colonna d'acqua all'interno del tubo.
- Per forzare l'oscillazione della colonna d'acqua, soffiare da un'estremità del tubo finché l'acqua non raggiunge il livello desiderato e tappare con un dito l'altra estremità. Quando si toglie il dito che chiude il tubo, inizia l'oscillazione della colonna d'acqua. Lo spostamento iniziale dell'acqua deve essere sufficiente affinché si possano osservare quattro oscillazioni complete prima che il sistema raggiunga l'equilibrio.
- Attenzione: quando si soffia da un'estremità del tubo, bisogna evitare che l'acqua trabocchi dall'altra estremità. Se ciò dovesse accadere, sarebbe necessario svuotare il tubo e ricominciare la misurazione, poiché non si conoscerebbe il volume d'acqua rimasto all'interno del tubo.
- Prima di effettuare le misurazioni, è consigliabile acquisire pratica con il metodo di forzare l'oscillazione dell'acqua e con l'uso del cronometro.

**Modello teorico**

In equilibrio, il livello dell'acqua sui due lati del tubo è lo stesso (figura 3a). Quando si soffia da un'estremità del tubo, il sistema perde l'equilibrio (figura 3b) e, quando si lascia andare il sistema, il livello $x$ dell'acqua oscilla attorno al livello di equilibrio. Non è difficile dimostrare che, in assenza di attrito, questa oscillazione è armonica:

$$x = A \cos(\omega_0 t) \quad (1)$$

con periodo di oscillazione $T_0 = 2\pi/\omega_0$ dato da:

$$T_0 = 2\pi\sqrt{\frac{V}{2\pi g R^2}} \quad (2)$$

dove $g$ è l'accelerazione di gravità, $R$ è il raggio del tubo e $V$ è il volume d'acqua.

In assenza di attrito, l'ampiezza dell'oscillazione $A$ sarebbe costante nel tempo. Un trattamento più realistico deve tenere conto dell'attrito dell'acqua sulle pareti del tubo. Se si considera una forza di attrito proporzionale alla velocità dell'acqua, si ottiene:

$$x = A_0\, e^{-\gamma t} \cos(\omega t) \quad (3)$$

dove $\gamma$ è il cosiddetto coefficiente di smorzamento. Il risultato (3) rappresenta un'oscillazione armonica con frequenza angolare $\omega = 2\pi/T$ e ampiezza $A$ decrescente esponenzialmente (figura 4):

$$A(t) = A_0\, e^{-\gamma t} \quad (4)$$

In particolare, l'ampiezza dopo $n$ oscillazioni complete, cioè in $t_n = nT$, è (figura 4):

$$A_n = A_0\, e^{-\gamma n T} \quad (5)$$

Se l'ammortamento è debole ($\gamma \ll \omega_0$), come nel nostro caso, la frequenza $\omega$ coincide approssimativamente con la frequenza $\omega_0$ in assenza di ammortamento, cosicché l'espressione (2) per il periodo di oscillazione rimane approssimativamente valida.

Tuttavia, anche a causa dell'attrito dell'acqua con le pareti, la colonna d'acqua non oscilla "in blocco", cioè come un tutto unico (lo strato d'acqua a contatto con le pareti praticamente non si muove). Di conseguenza, il raggio effettivo del tubo è inferiore a quello reale, e pertanto il periodo di oscillazione è maggiore di quanto previsto in assenza di attrito, in modo che:

$$T = 2\pi\sqrt{\frac{V}{2\pi g R_{ef}^2}} \quad (6)$$

con $R_{ef} < R$ e $T > T_0$.

Nella prima parte di questa prova sperimentale si effettuerà una serie di misure per determinare i raggi effettivo $R_{ef}$ e reale $R$ del tubo. Nel nostro montaggio, questi due raggi sono chiaramente diversi, vale a dire che la differenza tra i due è maggiore delle loro incertezze sperimentali. Nella seconda parte si otterrà il coefficiente di smorzamento $\gamma$.

---

**Misure e domande.**

**1ª parte. Determinazione di $R_{ef}$ e $R$.**

**1.a)** Mediante la siringa graduata, aggiunga acqua all'interno del tubo in modo che il volume d'acqua sia successivamente $V = 30, 40, 50 \ldots 100\text{ cm}^3$. In ciascuno di questi casi:

- Misuri con il cronometro il periodo di oscillazione dell'acqua attorno al suo livello di equilibrio. Suggerimento: misuri quattro volte la durata di quattro oscillazioni complete ($4T_1$, $4T_2$, $4T_3$ e $4T_4$) e ricavi il periodo medio $\bar{T}$. Presenti le sue misure e i suoi risultati in una tabella 1 come quella della figura 5.
- Per ciascun $V$, con una penna a sfera segni, su entrambi i lati del tubo, la posizione del livello dell'acqua in equilibrio. La distanza tra queste due marcature, che verrà misurata in seguito quando il tubo sarà svuotato e allungato, permetterà di determinare il suo raggio $R$. Presti attenzione a non far sbiadire queste marcature.

**1.b)** Rappresenti graficamente su carta millimetrata i punti sperimentali $T^2$ (sulle ordinate) in funzione di $V$ (sulle ascisse).

**1.c)** Ottenga la pendenza della retta che meglio si adatta a questi punti.

**1.d)** Determini il valore del raggio effettivo del tubo, $R_{ef}$.

**1.e)** Effettui una stima dell'incertezza (margine di errore) del raggio effettivo, $\Delta R_{ef}$.

**1.f)** Smonti con cautela un lato del tubo e versi l'acqua in un bicchiere. Smonti completamente il tubo e stendalo sul tavolo, misuri la distanza $L$ tra le marcature simmetriche che ha fatto per ciascun $V$ e, in ogni caso, ricavi il raggio $R$ del tubo. Annoti i valori di $L$ e $R$ nelle colonne corrispondenti della tabella 1.

**1.g)** Calcoli il valore medio di $R$ e faccia una stima della sua incertezza.

*(Tabella 1 — figura 5: colonne $V\text{ (cm}^3)$, $4T_1\text{ (s)}$, $4T_2\text{ (s)}$, $4T_3\text{ (s)}$, $4T_4\text{ (s)}$, $\bar{T}\text{ (s)}$, $T^2\text{ (s}^2)$, $L\text{ (cm)}$, $R\text{ (mm)}$; righe $V = 30, 40, 50, 60, 70, 80, 90, 100$.)*

---

**2ª parte. Determinazione di $\gamma$.**

Rifissi il tubo a U alla stecca di legno. Introduca $60\text{ cm}^3$ di acqua e segni sulla stecca il livello dell'acqua in equilibrio. Faccia un altro segno a circa 20 cm sopra. Questo sarà la posizione iniziale del livello dell'acqua, $A_0$, in tutte le misurazioni successive. Prima di misurare, deve fare pratica per portare il livello dell'acqua a filo con questo segno, soffiando dall'altro lato finché il livello non diventa un po' più alto, tappando il tubo con il dito e lasciando entrare un po' d'aria finché il livello non raggiunge il segno.

**2.a)** Misuri le ampiezze $A_1$, $A_2$ e $A_3$ al termine di una, due e tre oscillazioni complete, rispettivamente, cioè in $t_1 = T$, $t_2 = 2T$ e $t_3 = 3T$ (il periodo $T$ per questo volume d'acqua è già stato misurato in precedenza). Ripeta l'osservazione dell'oscillazione smorzata tutte le volte che sia necessario per determinare queste ampiezze con sufficiente precisione, mediante approssimazioni e marcature successive. Presenti le sue misure nella tabella 2 (figura 6).

**2.b)** Trasformi l'espressione (4) per ottenere una relazione lineare tra $\ln(A_n/A_0)$ e $n$. Rappresenti graficamente su carta millimetrata i punti sperimentali $(n,\, \ln(A_n/A_0))$ per $n = 0, 1, 2, 3$.

**2.c)** Ottenga la pendenza della retta che meglio si adatta a questi punti e deduca il valore del coefficiente di smorzamento $\gamma$.

**2.d)** Effettui una stima dell'incertezza $\Delta\gamma$.

<!--fig:start-->
![[_attachments/P-EXPERIMENTAL-OEF-2009/P-EXPERIMENTAL-OEF-2009_p1_f1.png]]
*Fig. 1: disposizione di stecche di legno verticali*
<!--fig:end-->
<!--fig:start-->
![[_attachments/P-EXPERIMENTAL-OEF-2009/P-EXPERIMENTAL-OEF-2009_p2_f2.png]]
*Fig. 2: Tubo a U fissato alla stecca*
<!--fig:end-->
<!--fig:start-->
![[_attachments/P-EXPERIMENTAL-OEF-2009/P-EXPERIMENTAL-OEF-2009_p3_f3.png]]
*Fig. 3a-3b: Equilibrio e spostamento del tubo a U*
<!--fig:end-->
<!--fig:start-->
![[_attachments/P-EXPERIMENTAL-OEF-2009/P-EXPERIMENTAL-OEF-2009_p3_f4.png]]
*Fig. 4: decadimento dell'ampiezza dell'oscillazione smorzata*
<!--fig:end-->
<!--fig:start-->
![[_attachments/P-EXPERIMENTAL-OEF-2009/P-EXPERIMENTAL-OEF-2009_p5_f5.png]]
*Fig. 5: Tabella delle misurazioni Tabella 1*
<!--fig:end-->
<!--fig:start-->
![[_attachments/P-EXPERIMENTAL-OEF-2009/P-EXPERIMENTAL-OEF-2009_p6_f6.png]]
*Fig. 6: Tabella 2 - misurazioni dell'ampiezza*
<!--fig:end-->

**Topic:** [[Fluid Mechanics]], [[Oscillations & Waves]]
**Metodi:** [[Simple Harmonic Motion Analysis (metodo)|Simple Harmonic Motion Analysis]], [[Graph Linearization (metodo)|Graph Linearization]], [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Physical Modeling (metodo)|Physical Modeling]], [[Error Propagation (metodo)|Error Propagation]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Graph Linearization (competenza)|Graph Linearization]], [[Error Propagation (competenza)|Error Propagation]]
**Objects:** [[Pipe-Tube (object)|Pipe/Tube]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1cGiCm1VZUDe9nQCzDnh65q11YBBhy6sJ/view)

<div class="qlang-split" data-lang="en"></div>

**Experimental test. Damped oscillations of a water pendulum.**

**Objectives**

The oscillations of the water column contained in a cylindrical tube bent into a U shape will be studied experimentally. Due to the friction between the water and the walls of the tube, these oscillations are damped, and equilibrium is reached after a few oscillations. Specifically, the effective radius of the tube and the damping coefficient will be determined experimentally.

**Materials**

- Rubber tube 170 cm long.
- Wooden strip.
- Sergeants and wooden pegs for securing the strip to the table leg.
- 4 clamps to secure the tube to the strip.
- Adhesive tape and scissors.
- 60 cm³ graduated syringe.
- Measuring tape.
- Stopwatch.
- Water bottle.
- Plastic container.

Assembly and experimental procedure

- The wooden strip is placed vertically, supported by the floor and by the side of the table. Wooden blocks are placed between the strip and the table leg and secured with clamps, as shown in Figure 1.
- The tube is secured to the strip using the clamps, as shown in Figure 2. If necessary, adhesive tape can be used to complete the securing of the tube and to give it the desired U shape.
- Care must be taken to ensure that the tube retains its circular cross-section—that is, that it does not bend at the curved lower part nor be crushed by the pliers. Furthermore, both sides of the tube must remain vertical.
- It is necessary that a piece of tube be left free at the top on both sides, with one of them being long enough to blow through.
- The desired volume of water is introduced into the tube using a graduated syringe. Air bubbles within the syringe and in the water column inside the tube should be avoided as far as possible.
- To force the water column to oscillate, blow into one end of the tube until the water reaches the desired level, and then plug the other end with a finger. When the finger that is blocking the tube is removed, the water column begins to oscillate. The initial displacement of the water must be sufficient to allow four complete oscillations to be observed before the system reaches equilibrium.
- Attention: when blowing through one end of the tube, care must be taken to prevent water from overflowing from the other end. If this were to happen, it would be necessary to empty the tube and start the measurement over, since the volume of water remaining inside the tube would be unknown.
- Before taking measurements, it is advisable to gain practice with the method of forcing the water to oscillate and with using the stopwatch.

Theoretical model

In equilibrium, the water level on both sides of the tube is the same (figure 3a). When air is blown through one end of the tube, the system becomes unbalanced (figure 3b), and when the system is released, the water level $x$ oscillates around the equilibrium level. It is not difficult to show that, in the absence of friction, this oscillation is harmonic:

$$x = A \cos(\omega_0 t) \quad (1)$$

with an oscillation period $T_0 = 2\pi/\omega_0$ given by:

$$T_0 = 2\pi\sqrt{\frac{V}{2\pi g R^2}} \quad (2)$$

where $g$ is the acceleration due to gravity, $R$ is the radius of the tube, and $V$ is the volume of water.

In the absence of friction, the oscillation amplitude $A$ would remain constant over time. A more realistic treatment must take into account the friction of the water against the walls of the tube. If a frictional force proportional to the water's velocity is considered, one obtains:

$$x = A_0\, e^{-\gamma t} \cos(\omega t) \quad (3)$$

where $\gamma$ is the so-called damping coefficient. Result (3) represents a harmonic oscillation with angular frequency $\omega = 2\pi/T$ and amplitude $A$ that decreases exponentially (Figure 4):

$$A(t) = A_0\, e^{-\gamma t} \quad (4)$$

In particular, the amplitude after $n$ complete oscillations, that is, at $t_n = nT$, is (Figure 4):

$$A_n = A_0\, e^{-\gamma n T} \quad (5)$$

If the damping is weak ($\gamma \ll \omega_0$), as is our case, the frequency $\omega$ approximately coincides with the frequency $\omega_0$ in the absence of damping, so that expression (2) for the oscillation period remains approximately valid.

But, also due to the friction between the water and the walls, the water column does not oscillate "as a whole"—that is, as one unit (the layer of water in contact with the walls hardly moves at all). As a consequence, the effective radius of the tube is less than the actual radius, and therefore the oscillation period is greater than that expected in the absence of friction, so that:

$$T = 2\pi\sqrt{\frac{V}{2\pi g R_{ef}^2}} \quad (6)$$

with $R_{ef} < R$ and $T > T_0$.

In the first part of this experimental test, a series of measurements will be carried out to determine the effective radius $R_{ef}$ and the actual radius $R$ of the tube. In our setup, these two radii are clearly different—that is, the difference between them is greater than their experimental uncertainties. In the second part, the damping coefficient $\gamma$ will be obtained.

---

**Measures and questions.**

**1st Part. Determination of $R_{ef}$ and $R$.**

**1.a)** Using the graduated syringe, add water to the tube so that the volume of water is successively $V = 30, 40, 50 \ldots 100\text{ cm}^3$. In each of these cases:

- Measure the period of oscillation of the water about its equilibrium level using a stopwatch. Suggestion: measure the time for four complete oscillations ($4T_1$, $4T_2$, $4T_3$, and $4T_4$) four times, and deduce the average period $\bar{T}$. Present your measurements and results in Table 1 like the one in Figure 5.
- For each $V$, use a pen to mark the position of the equilibrium water level on both sides of the tube. The distance between these two marks—which will be measured later, once the tube has been emptied and stretched—will make it possible to determine its radius $R$. Be careful that these marks do not rub off.

**1.b)** Graphically represent the experimental points $T^2$ (on the ordinate axis) versus $V$ (on the abscissa axis) on graph paper.

**1.c)** Obtain the slope of the line that best fits these points.

**1.d)** Derive the value of the effective radius of the tube, $R_{ef}$.

**1.e)** Estimate the uncertainty (margin of error) of the effective radius, $\Delta R_{ef}$.

**1.f)** Carefully disassemble one side of the tube and pour the water into a glass. Completely disassemble the tube and stretch it out on the table; measure the distance $L$ between the symmetrical marks you have made for each $V$, and in each case deduce the radius $R$ of the tube. Record the values of $L$ and $R$ in the corresponding columns of Table 1.

**1.g)** Calculate the mean value of $R$ and estimate its uncertainty.

*(Table 1 — Figure 5: columns $V\text{ (cm}^3)$, $4T_1\text{ (s)}$, $4T_2\text{ (s)}$, $4T_3\text{ (s)}$, $4T_4\text{ (s)}$, $\bar{T}\text{ (s)}$, $T^2\text{ (s}^2)$, $L\text{ (cm)}$, $R\text{ (mm)}$; rows $V = 30, 40, 50, 60, 70, 80, 90, 100$.)*

---

**Part 2. Determination of $\gamma$.**

Reattach the U-tube to the wooden strip. Pour in $60\text{ cm}^3$ of water and mark the equilibrium water level on the strip. Make another mark about 20 cm above this one. This will be the initial water-level position, $A_0$, for all subsequent measurements. Before measuring, you must practice aligning the water level with this mark by blowing through the other end until the level is a little higher, covering the tube with your finger, and letting in a little air until the level reaches the mark.

**2.a)** Measure the amplitudes $A_1$, $A_2$, and $A_3$ after one, two, and three complete oscillations, respectively—that is, at $t_1 = T$, $t_2 = 2T$, and $t_3 = 3T$ (the period $T$ for this volume of water has already been measured previously). Repeat the observation of the damped oscillation as many times as necessary to determine these amplitudes with sufficient precision by means of successive approximations and markings. Present your measurements in Table 2 (Figure 6).

**2.b)** Transform expression (4) to obtain a linear relationship between $\ln(A_n/A_0)$ and $n$. Graphically plot the experimental points $(n,\, \ln(A_n/A_0))$ versus $n = 0, 1, 2, 3$ on graph paper.

**2.c)** Obtain the slope of the straight line that best fits these points and deduce the value of the damping coefficient $\gamma$.

**2.d)** Estimate the uncertainty $\Delta\gamma$.

<!--fig:start-->
![[_attachments/P-EXPERIMENTAL-OEF-2009/P-EXPERIMENTAL-OEF-2009_p1_f1.png]]
*Fig. 1: vertical wooden slat setup*
<!--fig:end-->
<!--fig:start-->
![[_attachments/P-EXPERIMENTAL-OEF-2009/P-EXPERIMENTAL-OEF-2009_p2_f2.png]]
*Fig. 2: U-tube clamped to slat*
<!--fig:end-->
<!--fig:start-->
![[_attachments/P-EXPERIMENTAL-OEF-2009/P-EXPERIMENTAL-OEF-2009_p3_f3.png]]
*Fig. 3a-3b: U-tube equilibrium and displaced*
<!--fig:end-->
<!--fig:start-->
![[_attachments/P-EXPERIMENTAL-OEF-2009/P-EXPERIMENTAL-OEF-2009_p3_f4.png]]
*Fig. 4: damped oscillation amplitude decay*
<!--fig:end-->
<!--fig:start-->
![[_attachments/P-EXPERIMENTAL-OEF-2009/P-EXPERIMENTAL-OEF-2009_p5_f5.png]]
*Fig. 5: Table 1 measurement table*
<!--fig:end-->
<!--fig:start-->
![[_attachments/P-EXPERIMENTAL-OEF-2009/P-EXPERIMENTAL-OEF-2009_p6_f6.png]]
*Fig. 6: Table 2 amplitude measurements*
<!--fig:end-->

**Topic:** [[Fluid Mechanics]], [[Oscillations & Waves]]
**Metodi:** [[Simple Harmonic Motion Analysis (metodo)|Simple Harmonic Motion Analysis]], [[Graph Linearization (metodo)|Graph Linearization]], [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Physical Modeling (metodo)|Physical Modeling]], [[Error Propagation (metodo)|Error Propagation]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Graph Linearization (competenza)|Graph Linearization]], [[Error Propagation (competenza)|Error Propagation]]
**Objects:** [[Pipe-Tube (object)|Pipe/Tube]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1cGiCm1VZUDe9nQCzDnh65q11YBBhy6sJ/view)
