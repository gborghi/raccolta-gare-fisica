---
title: Spagna 2006
tipo: prova
tags:
  - kg/prova
  - anno/2006
  - paese/Spagna
  - comp/Spagna
  - cluster/Meccanica
description: >-
  Spagna 2006: 1 quesito. Argomenti principali: Circuits, Conservation of
  Energy, Electromagnetic Induction.
---
<div class="atom-reader" data-prova="pexp-oef-2006"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="Spagna 2006 — Quesito 1" data-tags="kg/prova,paese/Spagna,comp/Spagna,cluster/Meccanica,object/coil,object/magnet,object/battery,object/resistor,object/pulley,object/wire,topic/circuits,topic/electromagnetic-induction,topic/conservation-of-energy"></span>

<div class="qlang-switch" data-default="es"></div>



**Prueba experimental — Características de un pequeño motor.**

**Objetivo y fundamento.**

Se trata de determinar algunas características de un pequeño motor de corriente continua, del tipo de los utilizados en juguetería.

Un motor de corriente continua es, básicamente, una bobina de hilo conductor arrollada en torno a un eje, que interacciona con un campo magnético producido por un imán u otra bobina auxiliar. Mediante un generador (por ej., una batería), se hace pasar una corriente eléctrica continua por la bobina. Su interacción con el campo magnético consiste en un sistema de fuerzas sobre el eje y, por tanto, sobre lo que esté mecánicamente unido a él (la carga del motor), haciéndolo girar.

Desde el punto de vista energético, el motor recibe energía eléctrica mediante la corriente que se hace pasar por la bobina, y realiza trabajo mecánico mediante la rotación de su eje. Sin embargo, alguna energía se disipa por efecto Joule en el hilo con el que está construida la bobina.

Mientras el fundamento teórico es simple, la realización práctica está sujeta a una gran cantidad de condicionantes, entre ellos la geometría del conjunto, para optimizar sus características, especialmente su rendimiento energético.

**Materiales suministrados.**

- Motor de corriente continua.
- Polea para el motor (se inserta a presión en el eje del motor). Su diámetro es de $6{,}0 \pm 0{,}1$ mm.
- Porta pilas para las dos pilas. Brida para sujetar el motor.
- 3 resistencias de 15 $\Omega$.
- 4 pinzas para las sondas de los multímetros.
- Listón largo de madera.
- Escuadra metálica para sujetar el listón.
- Sargento para sujetar la escuadra a la mesa.
- Hilo de 0,1 mm de diámetro.
- Arandelas (se usan como pesas). Las cuatro arandelas tienen una masa de $11{,}6$ g, y la pequeña, de $5{,}9$ g.
- Cinta métrica.
- Cronómetro.
- 2 multímetros.
- Clip.
- 2 pilas de 1,5 V.
- 3 pinzas metálicas.
- Tijeras.

---

**Determinación de la resistencia interna, $R$, del motor.**

Si el motor no se deja girar se comporta como una resistencia, $R$, correspondiente al hilo que forma el bobinado. Puesto que el valor de $R$ es pequeño, la medida directa de esta resistencia con el polímetro puede dar un error apreciable. Por ello, es conveniente un procedimiento basado en tomar varias medidas de intensidad y voltaje en un circuito que incluye el motor.

**Modo de operación (Circuito II).**

El motor se alimenta con una batería, conectándolo en serie con un conductor de resistencia $R_{\text{ext}}$. Con distintos valores de $R_{\text{ext}}$, se obtienen distintas intensidades en el motor; para ello se utiliza, en cada caso, una combinación distinta (en serie o en paralelo) de 3 resistencias de 15 $\Omega$, para lo cual se enrollan sus terminales. Para cada valor de $R_{\text{ext}}$ se miden la intensidad y la tensión en el motor, sujetando el eje del motor para impedir que gire.

**Medidas.**

1. Haga una tabla de valores $R_{\text{ext}}$, $V$ e $I$ correspondiente a las medidas realizadas en el circuito anterior. Puesto que el motor bloqueado se comporta como una resistencia, la ley de Ohm permite calcular su valor, $R$.

2. Haga la representación gráfica $V$–$I$.

3. A partir de ella, calcule el valor de la resistencia $R$.

---

**Relación entre la fuerza contraelectromotriz $\varepsilon'$ y la velocidad angular $\omega$ del motor.**

Cuando gira un motor, además del efecto principal (la fuerza de interacción electromagnética), se tiene un efecto secundario inseparable del anterior: una bobina (muchas espiras acopladas) girando en un campo magnético produce una fuerza electromotriz (fem) inducida que, de acuerdo con la ley de Faraday-Lenz, se opone al paso de la corriente. Por esta razón, en los motores se habla de fuerza contraelectromotriz, que se designa con el símbolo $\varepsilon'$.

Según el esquema del Circuito III, la tensión $V$ entre los terminales del motor cumple:

$$V = \varepsilon' + IR$$

**Modo de operación.**

- Se define previamente la altura $h$ a la que el motor elevará la carga, y se anota este valor.
- Se cuelgan distintas pesas del hilo y, al cerrar el circuito, el motor gira, enrolla el hilo y levanta la pesa una altura $h$.

**Medidas.**

Combinando las pesas del modo apropiado se puede conseguir una serie de masas creciente $m$ (se puede ignorar la masa del clip).

4. Hacer una tabla con los valores de la masa empleados y, para cada uno de ellos, con las medidas obtenidas de:
   - (a) el tiempo que tarda en subir la altura $h$;
   - (b) la tensión $V$ en los terminales del motor;
   - (c) la intensidad $I$ que circula.

   Es conveniente medir separadamente (repitiendo la elevación) el tiempo, y la tensión e intensidad. Se sugiere tomar 5 medidas del tiempo para cada pesa. Para la intensidad y la tensión, 3 medidas son suficientes.

**Cálculos y gráficas.**

5. La tabla se ha de completar calculando, para cada una de las masas utilizadas, los correspondientes valores de:
   - la fuerza contraelectromotriz $\varepsilon'$,
   - la velocidad $v$ con que se levanta la pesa (que se supondrá constante durante cada ascenso),
   - el error $\Delta v$ en la velocidad,
   - la velocidad angular $\omega = 2v/d$ (donde $d = 6{,}0$ mm es el diámetro de la polea),
   - el error $\Delta\omega$ en la velocidad angular.

6. Haga la representación gráfica $\varepsilon'$–$\omega$. A partir de ella, determine la constante de proporcionalidad $k$ tal que $\varepsilon' = k\omega$, y calcule su error.

7. Calcule la potencia mecánica útil $P_{\text{mec}} = mgv$ y la potencia eléctrica total $P_{\text{elec}} = VI$ para cada masa. Determine el rendimiento energético $\eta = P_{\text{mec}}/P_{\text{elec}}$ en función de la masa y comente los resultados.

<!--fig:start-->
![[_attachments/Pexp-OEF-2006/Pexp-OEF-2006_p2_f1.png]]
*Circuito II: voltmeter, ammeter, Rext, motor*
<!--fig:end-->
<!--fig:start-->
![[_attachments/Pexp-OEF-2006/Pexp-OEF-2006_p4_f2.png]]
*Circuito III: generator, motor, R, ε'*
<!--fig:end-->

**Topic:** [[Circuits]], [[Electromagnetic Induction]], [[Conservation of Energy]]
**Metodi:** [[Kirchhoff's Laws (metodo)|Kirchhoff's Laws]], [[Graph Linearization (metodo)|Graph Linearization]], [[Error Propagation (metodo)|Error Propagation]], [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Faraday's Law of Induction (metodo)|Faraday's Law of Induction]], [[Energy Conservation Method (metodo)|Energy Conservation Method]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Error Propagation (competenza)|Error Propagation]]
**Objects:** [[Coil (object)|Coil]], [[Magnet (object)|Magnet]], [[Battery (object)|Battery]], [[Resistor (object)|Resistor]], [[Pulley (object)|Pulley]], [[Wire (object)|Wire]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1ybFYGZE6K4MvkmFt8zWzRFT-RH4IRbSD/view)


<div class="qlang-split" data-lang="it"></div>

**Prova sperimentale — Caratteristiche di un piccolo motore.**

**Obiettivo e fondamento.**

Si tratta di determinare alcune caratteristiche di un piccolo motore a corrente continua, del tipo di quelli utilizzati nel settore dei giocattoli.

Un motore a corrente continua è, fondamentalmente, una bobina di filo conduttore avvolta attorno a un albero, che interagisce con un campo magnetico prodotto da un magnete o da un'altra bobina ausiliaria. Mediante un generatore (ad esempio, una batteria), si fa passare una corrente elettrica continua attraverso la bobina. La sua interazione con il campo magnetico consiste in un sistema di forze sull'albero e, quindi, su ciò che è meccanicamente collegato ad esso (il carico del motore), facendolo ruotare.

Dal punto di vista energetico, il motore riceve energia elettrica tramite la corrente che viene fatta passare nella bobina e compie lavoro meccanico mediante la rotazione del proprio albero. Tuttavia, una parte dell'energia si dissipa per effetto Joule nel filo con cui è costruita la bobina.

Mentre il fondamento teorico è semplice, la realizzazione pratica è soggetta a un gran numero di condizionanti, tra cui la geometria dell'insieme, al fine di ottimizzarne le caratteristiche, in particolare l'efficienza energetica.

**Materiali forniti.**

- Motore a corrente continua.
- Puleggia per il motore (si inserisce a pressione sull'albero del motore). Il suo diametro è di $6{,}0 \pm 0{,}1$ mm.
- Supporto per le due batterie. Flangia per fissare il motore.
- 3 resistenze da 15 $\Omega$.
- 4 pinze per le sonde dei multimetri.
- Listello lungo di legno.
- Squadra metallica per fissare la listella.
- Sergente per fissare il squadro al tavolo.
- Filo di 0,1 mm di diametro.
- Rondelle (se vengono usate come pesi). Le quattro rondelle hanno una massa complessiva di $11{,}6$ g, e quella piccola ha una massa di $5{,}9$ g.
- Cinta metrica.
- Cronometro.
- 2 multimetri.
- Clip.
- 2 pile da 1,5 V.
- 3 pinze metalliche.
- Forbici.

---

**Determinazione della resistenza interna, $R$, del motore.**

Se il motore non può essere fatto girare, si comporta come una resistenza, $R$, corrispondente al filo che forma l'avvolgimento. Poiché il valore di $R$ è piccolo, la misura diretta di questa resistenza con il multimetro può dare un errore apprezzabile. Pertanto, è opportuno adottare una procedura basata sulla rilevazione di più misure di intensità e tensione in un circuito che include il motore.

**Modalità di funzionamento (Circuito II).**

Il motore è alimentato da una batteria, collegandolo in serie con un conduttore di resistenza $R_{\text{ext}}$. Con valori diversi di $R_{\text{ext}}$, si ottengono correnti diverse nel motore; a tal fine, in ogni caso, si utilizza una combinazione diversa (in serie o in parallelo) di 3 resistenze da 15 $\Omega$, per cui si avvolgono i loro terminali. Per ogni valore di $R_{\text{ext}}$ si misurano la corrente e la tensione nel motore, tenendo fermo l'albero del motore per impedirne la rotazione.

**Misure.**

1. Elabori una tabella dei valori $R_{\text{ext}}$, $V$ e $I$ corrispondenti alle misure effettuate nel circuito precedente. Poiché il motore bloccato si comporta come una resistenza, la legge di Ohm consente di calcolarne il valore, $R$.

2. Tracciare la rappresentazione grafica $V$–$I$.

3. A partire da essa, calcoli il valore della resistenza $R$.

---

**Relazione tra la forza controelettromotrice $\varepsilon'$ e la velocità angolare $\omega$ del motore.**

Quando un motore ruota, oltre all'effetto principale (la forza di interazione elettromagnetica), si ha un effetto secondario inscindibile dal precedente: una bobina (molte spire accoppiate) che ruota in un campo magnetico produce una forza elettromotrice (fem) indotta che, secondo la legge di Faraday-Lenz, si oppone al passaggio della corrente. Per questa ragione, nei motori si parla di forza controelettromotrice, indicata con il simbolo $\varepsilon'$.

Secondo lo schema del Circuito III, la tensione $V$ tra i morsetti del motore soddisfa:

$$V = \varepsilon' + IR$$

**Modalità di funzionamento.**

- Si definisce in anticipo l'altezza $h$ a cui il motore solleverà il carico, e si annota questo valore.
- Se si appendono pesi diversi al filo e, chiudendo il circuito, il motore gira, avvolge il filo e solleva il peso di un'altezza $h$.

**Misure.**

Combinando i pesi nel modo appropriato, si può ottenere una serie di masse crescenti $m$ (si può ignorare la massa della clip).

4. Creare una tabella con i valori della massa utilizzati e, per ciascuno di essi, con le misure ottenute da:
- (a) il tempo che impiega a salire l'altezza $h$;
- (b) la tensione $V$ ai morsetti del motore;
- (c) l'intensità $I$ che circola.

È opportuno misurare separatamente (ripetendo l'innalzamento) il tempo, la tensione e l'intensità. Si suggerisce di effettuare 5 misurazioni del tempo per ogni peso. Per l'intensità e la tensione, 3 misurazioni sono sufficienti.

**Calcoli e grafici.**

5. La tabella deve essere completata calcolando, per ciascuna delle masse utilizzate, i corrispondenti valori di:
- la forza controelettromotrice $\varepsilon'$,
- la velocità $v$ con cui si solleva il peso (che si supporrà costante durante ogni sollevamento),
- l'errore $\Delta v$ nella velocità,
- la velocità angolare $\omega = 2v/d$ (dove $d = 6{,}0$ mm è il diametro della puleggia),
- l'errore $\Delta\omega$ nella velocità angolare.

6. Tracciate la rappresentazione grafica $\varepsilon'$–$\omega$. A partire da essa, determinate la costante di proporzionalità $k$ tale che $\varepsilon' = k\omega$, e calcolate il suo errore.

7. Calcoli la potenza meccanica utile $P_{\text{mec}} = mgv$ e la potenza elettrica totale $P_{\text{elec}} = VI$ per ogni massa. Determini l'efficienza energetica $\eta = P_{\text{mec}}/P_{\text{elec}}$ in funzione della massa e commenti i risultati.

<!--fig:start-->
![[_attachments/Pexp-OEF-2006/Pexp-OEF-2006_p2_f1.png]]
*Circuito II: voltmetro, amperometro, Rext, motore*
<!--fig:end-->
<!--fig:start-->
![[_attachments/Pexp-OEF-2006/Pexp-OEF-2006_p4_f2.png]]
*Circuito III: generatore, motore, R, ε'*
<!--fig:end-->

**Topic:** [[Circuits]], [[Electromagnetic Induction]], [[Conservation of Energy]]
**Metodi:** [[Kirchhoff's Laws (metodo)|Kirchhoff's Laws]], [[Graph Linearization (metodo)|Graph Linearization]], [[Error Propagation (metodo)|Error Propagation]], [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Faraday's Law of Induction (metodo)|Faraday's Law of Induction]], [[Energy Conservation Method (metodo)|Energy Conservation Method]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Error Propagation (competenza)|Error Propagation]]
**Objects:** [[Coil (object)|Coil]], [[Magnet (object)|Magnet]], [[Battery (object)|Battery]], [[Resistor (object)|Resistor]], [[Pulley (object)|Pulley]], [[Wire (object)|Wire]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1ybFYGZE6K4MvkmFt8zWzRFT-RH4IRbSD/view)

<div class="qlang-split" data-lang="en"></div>

**Experimental Test — Characteristics of a Small Motor.**

**Objective and rationale.**

The aim is to determine certain characteristics of a small direct-current motor of the type used in toys.

A direct-current motor is, basically, a coil of conducting wire wound around a shaft, and it interacts with a magnetic field produced by a magnet or another auxiliary coil. Using a generator (e.g., a battery), a direct electric current is passed through the coil. Its interaction with the magnetic field results in a system of forces acting on the shaft and, therefore, on whatever is mechanically attached to it (the motor load), causing it to rotate.

From an energy standpoint, the motor receives electrical energy through the current passed through the coil and performs mechanical work via the rotation of its shaft. However, some energy is dissipated by Joule heating in the wire of which the coil is made.

While the theoretical foundation is simple, the practical implementation is subject to a large number of constraints, including the geometry of the assembly, in order to optimize its characteristics, especially its energy performance.

**Materials supplied.**

- DC motor.
- Pulley for the motor (it is pressed onto the motor shaft). Its diameter is $6{,}0 \pm 0{,}1$ mm.
- Battery holder for the two batteries. Flange for securing the motor.
- 3 resistors of 15 $\Omega$.
- 4 clips for multimeter probes.
- Long wooden strip.
- Metal square for holding the strip in place.
- Sergeant to secure the square to the table.
- Thread with a diameter of 0.1 mm.
- Washers (used as weights). The four washers have a mass of $11{,}6$ g, and the small one has a mass of $5{,}9$ g.
- Measuring tape.
- Stopwatch.
- 2 multimeters.
- Clip.
- 2 batteries of 1.5 V.
- 3 metal pliers.
- Scissors.

---

Determination of the internal resistance, $R$, of the motor.

If the motor is not allowed to rotate, it behaves like a resistor, $R$, corresponding to the wire that forms the winding. Since the value of $R$ is small, a direct measurement of this resistance with a multimeter may yield a noticeable error. Therefore, a procedure based on taking several measurements of current and voltage in a circuit that includes the motor is advisable.

**Operating mode (Circuit II).**

The motor is powered by a battery, with the motor connected in series with a resistor of $R_{\text{ext}}$. With different values of $R_{\text{ext}}$, different currents are obtained in the motor; for this purpose, a different combination (series or parallel) of 3 resistors of 15 $\Omega$ is used in each case, and their terminals are wired for this purpose. For each value of $R_{\text{ext}}$, the current and voltage in the motor are measured while the motor shaft is held to prevent it from rotating.

**Measurements.**

1. Create a table of values $R_{\text{ext}}$, $V$, and $I$ corresponding to the measurements taken in the previous circuit. Since the locked motor behaves like a resistor, Ohm's law can be used to calculate its value, $R$.

2. Produce the graphical representation $V$–$I$.

3. From it, calculate the value of the resistance $R$.

---

Relationship between the back electromotive force $\varepsilon'$ and the angular velocity $\omega$ of the motor.

When a motor rotates, in addition to the main effect (the electromagnetic interaction force), there is a secondary effect inseparable from the former: a coil (many coupled turns) rotating in a magnetic field generates an induced electromotive force (emf) which, according to Faraday-Lenz's law, opposes the flow of current. For this reason, in motors one speaks of back electromotive force, denoted by the symbol $\varepsilon'$.

According to the Circuit III diagram, the voltage $V$ between the motor terminals satisfies:

$$V = \varepsilon' + IR$$

**Operating mode.**

- The height $h$ to which the motor will lift the load is defined in advance, and this value is recorded.
- Different weights are hung from the string, and when the circuit is closed, the motor rotates, winds the string, and lifts the weight by a height of $h$.

**Measurements.**

By combining the weights in the appropriate way, a series of increasing masses $m$ can be obtained (the mass of the clip can be ignored).

4. Create a table with the mass values used and, for each of them, with the measurements obtained from:
- (a) the time it takes for the height $h$ to rise;
- (b) the voltage $V$ at the motor terminals;
- (c) the intensity $I$ that flows.

It is advisable to measure time, tension, and intensity separately (repeating the elevation). It is suggested to take 5 measurements of time for each weight. For intensity and tension, 3 measurements are sufficient.

**Calculations and graphs.**

5. The table must be completed by calculating, for each of the masses used, the corresponding values of:
- the back electromotive force $\varepsilon'$,
- the velocity $v$ at which the weight is lifted (which will be assumed to be constant during each lift),
- the error $\Delta v$ in speed,
- the angular velocity $\omega = 2v/d$ (where $d = 6{,}0$ mm is the diameter of the pulley),
- the error $\Delta\omega$ in angular velocity.

6. Draw the graphical representation $\varepsilon'$–$\omega$. From it, determine the proportionality constant $k$ such that $\varepsilon' = k\omega$, and calculate its error.

7. Calculate the useful mechanical power $P_{\text{mec}} = mgv$ and the total electrical power $P_{\text{elec}} = VI$ for each mass. Determine the energy efficiency $\eta = P_{\text{mec}}/P_{\text{elec}}$ as a function of mass and comment on the results.

<!--fig:start-->
![[_attachments/Pexp-OEF-2006/Pexp-OEF-2006_p2_f1.png]]
*Circuit II: voltmeter, ammeter, Rext, motor*
<!--fig:end-->
<!--fig:start-->
![[_attachments/Pexp-OEF-2006/Pexp-OEF-2006_p4_f2.png]]
*Circuit III: generator, motor, R, ε'*
<!--fig:end-->

**Topic:** [[Circuits]], [[Electromagnetic Induction]], [[Conservation of Energy]]
**Metodi:** [[Kirchhoff's Laws (metodo)|Kirchhoff's Laws]], [[Graph Linearization (metodo)|Graph Linearization]], [[Error Propagation (metodo)|Error Propagation]], [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Faraday's Law of Induction (metodo)|Faraday's Law of Induction]], [[Energy Conservation Method (metodo)|Energy Conservation Method]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Error Propagation (competenza)|Error Propagation]]
**Objects:** [[Coil (object)|Coil]], [[Magnet (object)|Magnet]], [[Battery (object)|Battery]], [[Resistor (object)|Resistor]], [[Pulley (object)|Pulley]], [[Wire (object)|Wire]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1ybFYGZE6K4MvkmFt8zWzRFT-RH4IRbSD/view)
