---
title: APhO 2018 — Sperimentale
tipo: prova
tags:
  - kg/prova
  - paese/asia
  - comp/APhO
description: >-
  APhO 2018 — Sperimentale: 1 quesito (Asia, Internazionale). Argomenti
  principali: Circuits, Magnetism.
---
<div class="atom-reader" data-prova="apho_2018_exp"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="APhO 2018 — Sperimentale — Quesito 1" data-tags="kg/prova,paese/Asia,comp/APhO,topic/magnetism,argomento/elettromagnetismo,difficolta/4,multidisciplina/multi,object/coil,object/resistor,object/magnet,object/battery,topic/circuits"></span>

<div class="qlang-switch" data-default="en"></div>



**Giant Magnetoresistance (GMR)**

### I. Introduction

Magnetoresistance is the dependence of electrical resistance of a sample on the strength of an external magnetic field. It is characterized by the following formula:

$$
\delta(B) = \frac{R(B) - R(0)}{R(0)} \tag{1}
$$

where $R(B)$ is the resistance of the sample in the magnetic field $B$, and $R(0)$ corresponds to $B = 0$; $\delta(B)$ is called the relative change of resistance.

There exist several "normal" magnetoresistance effects whose relative change of resistance is small at relatively weak magnetic field, typically in the order of less than several percent. For instance, one of the magnetoresistance effects may arise from the direct action of magnetic field on electric current. Due to the Lorentz force, the flow of the charge carriers is deflected, leading to the effective reduction in the mobility. Hence, the electric conductivity will decrease with increasing magnetic field, and the resistance of the sample will increase. It occurs in a relatively large range of change in the strength of the magnetic field.

Giant magnetoresistance arises from the interaction of the spin of conduction electrons with the magnetic moments in the solid. This effect consists of the reduction of the electrical resistance in multilayer structures composed of alternating ferromagnetic and non-ferromagnetic layers with thickness of several nanometers when an external magnetic field is applied. The change of the electric resistance is large in relatively weak field; therefore it is called Giant Magneto Resistance (GMR) effect. Due to the practical significance of GMR, its discoverers, Albert Fert and Peter Grünberg, were awarded the Nobel Prize in Physics, in 2007.

In such a multilayer, two adjacent ferromagnetic layers have spontaneous magnetization with opposite directions in the absence of an external magnetic field. Let us suppose that scattering of conduction electrons with magnetic moments of the solid is weak for electrons with spin parallel to the magnetization direction and is strong for electrons with spin antiparallel to the magnetization direction. Thus, both the parallel-spin and antiparallel-spin electrons are scattered strongly within one of the ferromagnetic layers. Therefore, in this case the total resistivity of the multilayer is high (see Fig. 1a).

If a sufficiently strong magnetic field is applied parallel to the plane of the layers, then all ferromagnetic layers are magnetized in the same direction of the magnetic field. As a consequence, the electrons with spin parallel to the magnetization direction pass through the structure almost without scattering on magnetic moments. On the contrary, the electrons with spin antiparallel to the magnetization are scattered strongly within the ferromagnetic layers. Since conduction occurs in parallel for the two spin channels, the total resistance of the multilayer is determined mainly by the highly-conductive parallel-spin electrons and appears to be low (see Fig. 1b). In Figure 1, $R$ denotes the high resistance of the layer with strong scattering, and $r$ the low resistance of the layer with weak scattering. $R_0$ is the resistance of the structure in a zero magnetic field, and $R_B$ is that in a sufficiently strong magnetic field which makes the two adjacent ferromagnetic layers magnetized in the same direction. The equivalent electrical model (so-called "two resistor" model) of the GMR effect is shown at the bottom of Figure 1. The circuit of the model represents one GMR element.

![Figure 1](_attachments/APhO_2018_exp/APhO_2018_exp_p2_f1.png)

**Figure 1:** GMR effect model. (1) magnetization; (2) electron path; (3) electron spin

One of the applications of GMR is the magnetic sensor, also called magnetometer, which can be used to measure the strength of an applied magnetic field. A widely used GMR magnetic sensor consists of four GMR elements connected in a Wheatstone bridge as shown in Fig. 2b. Each GMR element consists of a multilayer structure as described in the above model. Two of these elements are shielded to prevent the applied magnetic field from reaching them, hence they are not sensitive to the external magnetic field. The magnetic sensor is packaged in an 8-pin device as shown in Fig. 2a. The supply voltage is connected to pins 4 and 8. The signal output is taken from pins 1 and 5. This is the normal way of operation. However, during solving the problem, you can connect the power supply to any other pair of pins without destroying the sensor. The axis of sensitivity of the sensor is indicated by the arrow on Fig. 2a. The magnetic sensor is not sensitive to an applied magnetic field which is perpendicular to this axis.

![Figure 2](_attachments/APhO_2018_exp/APhO_2018_exp_p2_f2.png)

**Figure 2**

We call the resistance of the elements $a$, $b$, $c$, $d$ as shown in Fig. 2b.

Please note that resistance of the elements can be considered not dependent on current.

To fabricate sensors with different sensitivities, an integrated flux concentrator is used. Thanks to it, the magnetic field acting on the elements inside the sensor is stronger than the applied magnetic field. Due to the presence of ferromagnetic materials in the flux concentrator and in the magnetic layers of the multilayer structure, there exists hysteresis in electrical characteristics of the sensor.

The aims of the experiment are:

1. Investigation of the GMR effect.
2. Investigation of the GMR magnetic sensor.
3. Study of some applications of the GMR magnetic sensor.

### II. Apparatus

![Figure 3](_attachments/APhO_2018_exp/APhO_2018_exp_p4_f1.png)

**Figure 3**

| # | Item | # | Item |
|---|------|---|------|
| 1 | Leads | 12 | Platform with longitudinal rail |
| 2 | Rheostat | 13 | Magnetic sensor |
| 3 | 220-V AC supply cord | 14 | Sensor holder |
| 4 | Battery *) | 15 | Round table graduated in degrees, fixed on the support with short pole (not seen in the picture) |
| 5 | Flat coil | 16 | Sensor connection box *) |
| 6 | Adjustable DC current source (with its adapter [6a]) | 17 | Connection box |
| 7 | Support with tall pole | 18 | Ferromagnetic sheets |
| 8 | Circular coil | 19 | Plate of permanent magnet |
| 9 | Printed circuit boards with buried electric circuit | 20 | Multimeters *) (3 pcs) |
| 10 | Transverse rail | 21 | Double-filament electric bulb |
| 11 | Turntable | | |

*) See more details in the Appendix

**Warning:** The 220 V AC voltage is used only for the table lamp (it is not shown in the Figure 3) and the adapter (6a) of the adjustable DC current source. Plugging any other device to this voltage is strictly forbidden.

### III. Experiment

#### A. Understanding of magnetic fields (1.0 point)

In this experimental problem, the magnetic field may be

- the magnetic field created by
  - a circular coil carrying an electric current;
  - a flat coil carrying an electric current;
  - a plate of permanent magnet.
- the magnetic field of the Earth.

**1. Understanding of magnetic field created by a circular coil**

The circular coil [8] has an average diameter $d = 10.0$ cm and the number of turns $N = 500$. The magnetic field created by this coil at its center when a current $I$ flows in it can be approximated to that of a circular current loop with radius equal to the average radius of the circular coil and a current equal to $500\,I$.

**A.1** *(0.5 pt)* The magnitude of the magnetic field at the center of the circular coil can be written in the form $B = kI$. Calculate the numerical value of $k$ if $B$ is measured in mT and $I$ — in mA.

**2. Understanding of the Earth's magnetic field**

The Earth's magnetic field exists everywhere. It can be considered as a uniform magnetic field in a large region of space around each given point. The magnitude of the horizontal component of the Earth's magnetic field is denoted as $B_h$.

**A.2** *(0.5 pt)* Write down the expression for the magnitude $B_\beta$ of the Earth's magnetic field measured in the horizontal plane and in the direction making an angle $\beta$ with the horizontal component of the Earth's magnetic field in terms of $\beta$ and $B_h$.

*Note: Always take into account the effect of the Earth's magnetic field on the magnetic measurements.*

#### B. Investigation of the GMR effect using a GMR magnetic sensor (7 points)

*Note: This part is relatively independent of the remaining parts. You can also solve parts C and D without having to solve part B.*

In this part, we investigate the dependence on the external magnetic field of the resistance of each element inside the magnetic sensor. The circular coil [8] stands on the longitudinal rail. The sensor holder [14] is screwed on the round plate [15] in the horizontal position, with the magnetic sensor [13] at the center of the circular coil, and the sensor axis perpendicular to the plane of the coil. By changing the electric current in the coil, we vary the magnetic field acting on the sensor. Be sure that the axis of sensitivity of the magnetic sensor is oriented along the West–East direction (marked on the experiment table) so that the Earth's magnetic field does not affect your measurements. Note that the West–East direction has been determined locally using a magnetic compass.

The magnetic sensor is supplied by the battery [4]. The circular coil is fed by current from the adjustable DC current source [6].

**1. Determination of resistance of GMR elements**

**a. Resistance of the elements at $B = 0$.**

Set the current in the circular coil at $I = 0$.

**B.1** *(1.25 pt)* Sketch the diagrams of the experiment and find the expressions for calculating the resistance of each element in terms of measurement data.

**B.2** *(1.25 pt)* Perform the measurements and calculations to determine the resistance of the elements $a$, $b$, $c$ and $d$ at $B = 0$.

**b. Resistance of the elements at maximum external magnetic field.**

Set the current $I$ in the coil to the highest possible value.

**B.3** *(0.5 pt)* Perform the measurements and calculations to determine the resistance of the elements $a$, $b$, $c$ and $d$ in the maximum external magnetic field.

**c. Properties of the elements.**

**B.4** *(0.25 pt)* Indicate which elements are sensitive to the magnetic field.

**2. Characteristics of a GMR element**

In this section, you will study the properties of one of the two GMR elements which are not shielded. Choose one of such GMR elements and determine $\delta(B)$ — the dependence on the external magnetic field of the relative change of resistance.

**B.5** *(0.75 pt)* Give the name of the chosen GMR element. Sketch diagrams of the experiment and find the expressions for calculating $\delta(B)$ in terms of measurement data.

**B.6** *(1.25 pt)* Perform the measurements and calculations to determine $\delta(B)$ with the external magnetic field $B$, in the range from zero to the maximum possible value. Fill the table with the values of the measured quantities and determine $\delta(B)$ corresponding to the values of the current $I$ and the external magnetic field $B$.

**B.7** *(0.5 pt)* Plot on a graph $\delta(B)$ as a function of the external magnetic field $B$ (Graph 1).

**B.8** *(0.25 pt)* Determine the average slope $\alpha = \dfrac{\triangle\delta(B)}{\triangle B}$ of the curve $\delta(B)$ in the region in which $\delta(B)$ depends strongly on $B$.

**B.9** *(0.25 pt)* Determine the GMR coefficient $\delta = \dfrac{\triangle R_{max}}{R(0)}$ of the element. Here $\triangle R_{max}$ is the maximum change of the resistance in a magnetic field.

**B.10** *(0.75 pt)* Find the value of the resistances $R$ and $r$ of the GMR element according to the model given in Figure 1 and the ratio $\gamma = \dfrac{r}{R}$.

#### C. Study of GMR magnetic sensor (6 points)

In this part, we investigate the most important characteristics of the magnetic sensor [13]. The circular coil [8] stands on the longitudinal rail [12]. The sensor holder [14] is screwed on the round plate [15] in the horizontal position, such that the sensor is at the center of the circular coil, and the sensor axis is perpendicular to the plane of the coil. By changing the electric current in the coil, we vary the magnetic field acting on the sensor. Be sure that the axis of sensitivity of the magnetic sensor is oriented along the East–West direction so that the Earth's magnetic field does not affect your measurements.

**1. Characteristics of sensor output signal**

The magnetic sensor is supplied by the battery [4] at maximum voltage. The supply voltage is connected to pins 4 and 8. The circular coil is fed by the adjustable DC current source [6].

a. First, set the current $I$ in the coil to the highest possible value. The voltage between pins 1 and 5 is the output signal $S$ of the sensor.

b. While gradually decreasing the current in the coil to $I = 0$, read the value of $S$ corresponding to each value of $I$.

c. Change the direction of current $I$ in the coil. While gradually increasing the current to its maximum value, read the value of $S$ corresponding to each value of $I$.

d. While gradually decreasing the current to $I = 0$, read the value of $S$ corresponding to each value of $I$.

e. Change the direction of current $I$ in the coil. While gradually increasing the current to its maximum value, read the value of $S$ corresponding to each value of $I$.

**C.1** *(1.0 pt)* Fill the table with the values of $S$ corresponding to the values of the current $I$ in the coil and the external magnetic field $B$ during the above measuring process.

**C.2** *(1.0 pt)* Plot the graph $S(B)$ of the output signal $S$ as a function of the external magnetic field $B$ (Graph 2).

**C.3** *(0.5 pt)*
1. Circle the region of saturation in the curve $S(B)$ and label it with "S".
2. Circle the region of linearity in the curve $S(B)$ and label it with "L". For this region, find the average value of the slope $m = \dfrac{\triangle S}{\triangle B}$.

**C.4** *(0.5 pt)* From the graph $S(B)$, determine the coercive field $B_C$, which is the external magnetic field needed to make $S$ minimum after being magnetized in the opposite direction with a saturation field.

*Note: In the case you want to use the linear region of the curve $S(B)$, a small plate of permanent magnet [19] is provided. Just place the permanent magnet on the sensor holder [14], near the sensor [13], and change the relative position of the magnet to the sensor to choose the working point on the curve. Once the suitable working point is found, you can fix the magnet on the holder by means of adhesive tape. This process is called biasing.*

**2. Dependence of output signal on supply voltage**

The magnetic sensor is supplied by the battery [4]. By connecting the sensor to different sockets on the battery box, you can change the supply voltage $E$. The current $I$ in the circular coil is set at a value corresponding to the linear region on the curve $S(B)$.

**C.5** *(0.25 pt)* Fill the table with the values of $S$ corresponding to the values of $E$.

**C.6** *(0.25 pt)* Plot a graph of $S$ as a function of $E$.

**C.7** *(0.5 pt)* Derive an analytical expression relating the output signal $S$ of the sensor with the slope $\alpha$ of the GMR element found in B.8, the supply voltage $E$ and the applied magnetic field $B$. Here, we assume that $\alpha$ is the same for the two elements and there is no hysteresis in the characteristics of the elements. Besides, we assume here that in the absence of a magnetic field, values of resistance of all 4 elements are the same.

**3. Study of effects of a flux concentrator**

The integrated flux concentrator inside the magnetic sensor consists of two thin-film ferromagnetic structures with thickness in the order of micrometers, with length in the order of some hundreds of micrometers. The purpose of the flux concentrator is to magnify the magnetic field in the gap between the structures.

In order to study the effect of a flux concentrator on a magnetic sensor, we use an external flux concentrator made of two ferromagnetic sheets (as shown in Fig. 4) placed near the two ends of the sensor, with length $L_2$, and mutual distance $L_1$.

![Figure 4](_attachments/APhO_2018_exp/APhO_2018_exp_p9_f1.png)

**Figure 4.** Diagram of the flux concentrator

Once the sensor with a flux concentrator is put in a uniform magnetic field of magnitude $B_0$, the effective magnetic field acting on the sensor is $B$. In a not very large range of change of $L_1$, $B$ can be approximately found by using the empirical formula:

$$
\frac{B}{B_0} = n\frac{L_2}{L_1} + 1 \tag{2}
$$

You are asked to perform an experiment with the magnetic sensor and the two ferromagnetic sheets [18] to determine the value of $n$ in formula (2).

**C.8** *(0.25 pt + 0.75 pt = 1.0 pt)* Which magnetic field in the following will you use in this experiment?

- **A.** The field of the circular coil carrying an electric current
- **B.** The field of the flat coil carrying an electric current
- **C.** The field of the plate of permanent magnet
- **D.** The magnetic field of the Earth

Sketch diagrams of the experiment and find expressions to determine the value of $n$ in terms of measurement data.

**C.9** *(0.5 pt)* Perform the experiment to find $B/B_0$ for different values of $L_1$ and fill the table with the measurement data.

**C.10** *(0.5 pt)* Plot a graph of $B/B_0$ as a function of an appropriate variable to determine the value of $n$ (Graph 4). Give the value of $n$.

#### D. Applications of GMR magnetic sensors (6 points)

In this part, we consider some applications of the magnetic sensor.

**1. Measuring the Earth's magnetic field**

You are asked to use the magnetic sensor to determine some parameters of the Earth's magnetic field. Some extra graph sheets are provided, in case you need them for solving this question.

**a. Magnitude of the horizontal component of the Earth's magnetic field**

Fix the round plate [15] in the horizontal plane. The sensor holder [14] is screwed on the round plate. By rotating the sensor holder on the round plate, you can determine the component in the horizontal plane of the Earth's magnetic field in different directions of the sensor axis.

**D.1** *(0.5 pt)* Sketch diagrams of the experiment and find expressions for calculating the magnitude $B_h$ of the horizontal component of the Earth's magnetic field in terms of measurement data.

**D.2** *(0.25 pt)* Perform the measurements and calculations to find $B_h$.

**b. Magnitude of the Earth's magnetic field and magnetic inclination**

The magnetic inclination is defined as the angle $\theta$ between the Earth's magnetic field vector $\vec{B}_{Earth}$ and the horizontal plane.

Fix the round plate [15] to the tall pole [7], with the round plate in the vertical plane containing the South–North direction. The sensor holder [14] is screwed on the round plate. By rotating the sensor holder on the round plate, you can determine the component of the Earth's magnetic field in different directions of the sensor axis.

**D.3** *(0.75 pt)* Sketch diagrams of the experiment and find expressions for calculating the Earth's magnetic field $B_{Earth}$ and the magnetic inclination $\theta$ in terms of measurement data.

**D.4** *(0.5 pt)* Perform measurements and calculations to find $B_{Earth}$ and $\theta$.

**2. DC wattmeter**

In this section, you use the magnetic sensor to form the circuit of a wattmeter. The flat coil [5] wraps around the sensor. This flat coil is connected in series with the load, so the electric current $I$ in the flat coil is the same as that in the load. The current $I$ in the flat coil creates the magnetic field which acts on the sensor, and the voltage $U$ across the load is used to supply the sensor.

The output signal $S$ of the sensor is used to determine the power $P$ dissipated in the load.

The double-filament electric bulb [21] is used as the load. By using the three terminals of the bulb in different ways, you may obtain several values of the load's resistance $R_L$.

In many cases, the Wheatstone bridge of the magnetic sensor is unbalanced even when there is no external magnetic field acting on it. This is due to a small difference in the resistance of the elements and remanence of the ferromagnetic layers. In this case, you need to balance the bridge before using it in the circuit of the wattmeter. The sensor holder [14] is screwed on the round plate [15] in the horizontal position. The sensor is supplied by the battery [4] with the highest voltage. Orient the sensor perpendicular to the Earth's magnetic field. Observe the output signal $S$ on a multimeter. If $S = 0$, the bridge is balanced, and you do not need to do anything else. If $S \neq 0$, the bridge is unbalanced, and you need to balance it. Connect the rheostat [2] in parallel with one of the elements $a$, $b$, $c$, and $d$, for which once the rheostat is connected to it, $S$ decreases its magnitude. Adjust the rheostat to reduce $S$ to zero. Now the bridge is balanced. This process is called balancing.

In some cases, the use of the rheostat cannot help to balance the bridge. In such cases, it suffices to rotate the sensor holder by a small angle such that the output signal $S$ is reduced to $S = 0$.

**D.5** *(0.5 pt)* Sketch the diagram of the wattmeter circuit together with the load and the multimeters used in the measurements.

Use the Connection Box [17] to build the circuit of the wattmeter according to your diagram. Vary the resistance $R_L$ of the load and adjust the output of the DC current source [6] to change the voltage $U$ across the load.

**D.6** *(0.75 pt)* Fill the table with the values of the sensor output signal $S$ corresponding to the values of $I$ and $U$, and of $P = U \cdot I$.

**D.7** *(0.5 pt)* Plot a graph of $P$ as a function of $S$ (Graph 5).

The curve $P = f(S)$ is called the calibration curve of the wattmeter.

**D.8** *(0.25 pt)* Find the form of the function $P = f(S)$ of the calibration curve and determine values of its coefficients.

**3. Detection of buried electrical circuits**

In this section, you are asked to use the magnetic sensor to form a device for finding the shapes of two buried electric circuits. The electric circuit is made on the hidden surface of a printed circuit board. A grid sheet attached on the reversed surface of the printed circuit board serves as a system of coordinates.

You may carry out this experiment in the following way. Set the round plate [15] in the horizontal position and fixed to the short pole. The sensor holder [14] is screwed on the round plate. The printed circuit board with the buried electric circuit [9] lies flat on the turntable [11]. The turntable is free to rotate in the horizontal plane, and also to move in two perpendicular directions along the rails [10] and [12]. Connect the conductors of the printed circuit board to the adjustable DC current source [6], with the red conductor at the positive terminal. Adjust the DC current source to choose a value of the current in the circuit. By moving the printed circuit board relatively to the magnetic sensor [13], and looking at the change in the output signal $S$ of the sensor, you can detect the position and the shape of the buried circuit and also the direction of the current in the buried circuit. Some larger scale Grid Sheets are provided, in case you need them in solving this question.

**D.9** *(2.0 pt)* Draw a diagram of the buried electric circuits together with the direction of the current in them on the grid sheets in the Answer Sheet.

### Appendix

**1. Instructions for the multimeter**

![Figure A1](_attachments/APhO_2018_exp/APhO_2018_exp_p12_f1.png)

**Figure A1**

| # | Item | # | Item |
|---|------|---|------|
| 1 | Display | 7 | Measuring terminal (mA) |
| 2 | REL Key | 8 | Measuring terminal (A) |
| 3 | HOLD Key | 9 | Function Selector Switch |
| 4 | Hz/DUTY Key | 10 | RESET Key |
| 5 | Measuring terminal (COM) | 11 | SELECT Key |
| 6 | Measuring terminal (V/Ω/Hz) | 12 | RANGE Key |

- To avoid complications do not use the following keys: REL Key [2], HOLD Key [3], Hz, DUTY Key [4], RESET Key [10].
- To power on the multimeter and begin a measurement, rotate the Function Selector Switch [9] to the desired function.
- Use the Measuring terminal (V/Ω/Hz) [6] and Measuring terminal (COM) [5] for measuring voltage and resistance.
- Use the Measuring terminal (A) [8] and Measuring terminal (COM) [5] and Function A for measuring current.
- The multimeter is automatically switched off about 30 minutes after power on. Rotate the Function Selector Switch to OFF and then back to the function to continue the measurement.

To avoid automatic switching off, press the SELECT Key while rotating the Function Selector Switch to the desired function.

**2. The battery**

The circuit of the battery is given in Fig. A2. The battery is switched on when the button is pressed, and is switched off when the button is released.

![Figure A2](_attachments/APhO_2018_exp/APhO_2018_exp_p13_f2.png)

**Figure A2**

**3. Sensor connection box**

Before using the sensor, its cable needs to be plugged to the sensor connection box. Once the sensor is connected to this box, the numbers labeled on the box correspond to the pin numbers in Figure 2.

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/15CCvN-EJpWVhyGGMXpY5ch0_vH0jIhKK/view)
**Topic:** [[Magnetism]], [[Circuits]]
**Metodi:** [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Equivalent Circuit Reduction (metodo)|Equivalent Circuit Reduction]], [[Kirchhoff's Laws (metodo)|Kirchhoff's Laws]], [[Graph Linearization (metodo)|Graph Linearization]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Measurement & Instrumentation (competenza)|Measurement & Instrumentation]], [[Graph Linearization (competenza)|Graph Linearization]], [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]]
**Objects:** [[Coil (object)|Coil]], [[Resistor (object)|Resistor]], [[Magnet (object)|Magnet]], [[Battery (object)|Battery]]


<div class="qlang-split" data-lang="it"></div>

**Giant Magnetoresistance (GMR)**

### I. Introduzione

La magnetoresistenza è la dipendenza della resistenza elettrica di un campione dall'intensità di un campo magnetico esterno. È caratterizzata dalla seguente formula:

$$
\delta(B) = \frac{R(B) - R(0)}{R(0)} \tag{1}
$$

dove $R(B)$ è la resistenza del campione nel campo magnetico $B$, e $R(0)$ corrisponde a $B = 0$; $\delta(B)$ è chiamata variazione relativa della resistenza.

Esistono diversi effetti di magnetoresistenza "normali" il cui cambiamento relativo della resistenza è piccolo in presenza di un campo magnetico relativamente debole, tipicamente dell'ordine di meno di alcuni percentuali. Ad esempio, uno degli effetti di magnetoresistenza può derivare dall'azione diretta del campo magnetico sulla corrente elettrica. A causa della forza di Lorentz, il flusso dei portatori di carica viene deviato, il che comporta una riduzione effettiva della mobilità. Di conseguenza, la conduttività elettrica diminuirà all'aumentare del campo magnetico, e la resistenza del campione aumenterà. Ciò si verifica in un intervallo relativamente ampio di variazione dell'intensità del campo magnetico.

La magnetoresistenza gigante deriva dall'interazione dello spin degli elettroni di conduzione con i momenti magnetici presenti nel solido. Questo effetto consiste nella riduzione della resistenza elettrica in strutture multistrato composte da strati alternati ferromagnetici e non ferromagnetici, con uno spessore di diversi nanometri, quando viene applicato un campo magnetico esterno. La variazione della resistenza elettrica è considerevole in presenza di un campo relativamente debole; per questo motivo l'effetto è chiamato effetto di magnetoresistenza gigante (GMR). In virtù dell'importanza pratica della GMR, i suoi scopritori, Albert Fert e Peter Grünberg, sono stati insigniti del Premio Nobel per la Fisica nel 2007.

In un multilivello di questo tipo, due strati ferromagnetici adiacenti presentano una magnetizzazione spontanea con direzioni opposte in assenza di un campo magnetico esterno. Supponiamo che la diffusione degli elettroni di conduzione da parte dei momenti magnetici del solido sia debole per gli elettroni il cui spin è parallelo alla direzione di magnetizzazione, e forte per gli elettroni il cui spin è antiparallelo alla direzione di magnetizzazione. Pertanto, sia gli elettroni con spin parallelo sia quelli con spin antiparallelo vengono diffusi fortemente all'interno di uno dei strati ferromagnetici. Di conseguenza, in questo caso la resistività totale del multilivello è elevata (vedi Fig. 1a).

Se si applica un campo magnetico sufficientemente intenso parallelamente al piano degli strati, allora tutti gli strati ferromagnetici vengono magnetizzati nella stessa direzione del campo magnetico. Di conseguenza, gli elettroni con spin parallelo alla direzione di magnetizzazione attraversano la struttura quasi senza subire scattering sui momenti magnetici. Al contrario, gli elettroni con spin antiparallelo alla magnetizzazione subiscono un forte scattering all'interno degli strati ferromagnetici. Poiché la conduzione avviene in parallelo per i due canali di spin, la resistenza totale del multilayer è determinata principalmente dagli elettroni a spin parallelo, altamente conduttivi, e risulta bassa (vedi Fig. 1b). Nella Figura 1, $R$ indica l'alta resistenza dello strato con forte scattering, mentre $r$ indica la bassa resistenza dello strato con debole scattering. $R_0$ è la resistenza della struttura in assenza di campo magnetico, e $R_B$ è la resistenza in presenza di un campo magnetico sufficientemente intenso che magnetizza i due strati ferromagnetici adiacenti nella stessa direzione. Il modello elettrico equivalente (cosiddetto modello a "due resistori") dell'effetto GMR è mostrato in fondo alla Figura 1. Il circuito del modello rappresenta un elemento GMR.

![Figura 1](_attachments/APhO_2018_exp/APhO_2018_exp_p2_f1.png)

**Figura 1:** Modello dell'effetto GMR. (1) magnetizzazione; (2) traiettoria dell'elettrone; (3) spin dell'elettrone

Una delle applicazioni del GMR è il sensore magnetico, detto anche magnetometro, che può essere utilizzato per misurare l'intensità di un campo magnetico applicato. Un sensore magnetico GMR ampiamente utilizzato è costituito da quattro elementi GMR collegati in ponte di Wheatstone, come mostrato nella Fig. 2b. Ciascun elemento GMR è costituito da una struttura multistrato come descritto nel modello sopra riportato. Due di questi elementi sono schermati per impedire che il campo magnetico applicato li raggiunga; pertanto, non sono sensibili al campo magnetico esterno. Il sensore magnetico è incapsulato in un dispositivo a 8 pin, come mostrato nella Fig. 2a. La tensione di alimentazione viene collegata ai pin 4 e 8. L'uscita del segnale viene prelevata dai pin 1 e 5. Questo è il modo normale di funzionamento. Tuttavia, durante la risoluzione del problema, è possibile collegare l'alimentazione a qualsiasi altra coppia di pin senza distruggere il sensore. L'asse di sensibilità del sensore è indicato dalla freccia nella Fig. 2a. Il sensore magnetico non è sensibile a un campo magnetico applicato perpendicolare a questo asse.

![Figura 2](_attachments/APhO_2018_exp/APhO_2018_exp_p2_f2.png)

**Figura 2**

Chiamiamo resistenza degli elementi $a$, $b$, $c$, $d$ come mostrato nella Fig. 2b.

Si prega di notare che la resistenza degli elementi può essere considerata indipendente dalla corrente.

Per fabbricare sensori con sensibilità diverse, si utilizza un concentratore di flusso integrato. Grazie a esso, il campo magnetico che agisce sugli elementi all'interno del sensore è più intenso del campo magnetico applicato. A causa della presenza di materiali ferromagnetici nel concentratore di flusso e negli strati magnetici della struttura multistrato, nelle caratteristiche elettriche del sensore si verifica l'isteresi.

Gli obiettivi dell'esperimento sono:

1. Indagine sull'effetto GMR.
2. Indagine sul sensore magnetico GMR.
3. Studio di alcune applicazioni del sensore magnetico GMR.

### II. Apparato

![Figura 3](_attachments/APhO_2018_exp/APhO_2018_exp_p4_f1.png)

**Figura 3**

| # | Articolo | # | Articolo |
|---|------|---|------|
| 1 | Conduttori | 12 | Piattaforma con guida longitudinale |
| 2 | Reostato | 13 | Sensore magnetico |
| 3 | Cavo di alimentazione in CA da 220 V | 14 | Supporto del sensore |
| 4 | Batteria *) | 15 | Tavola rotonda graduata in gradi, fissata sul supporto con asta corta (non visibile in figura) |
| 5 | Bobina piatta | 16 | Cassetta di collegamento del sensore *) |
| 6 | Sorgente di corrente continua regolabile (con il proprio adattatore [6a]) | 17 | Cassetta di collegamento |
| 7 | Supporto con asta alta | 18 | Lamine ferromagnetiche |
| 8 | Bobina circolare | 19 | Piastra di magnete permanente |
| 9 | Schede a circuito stampato con circuito elettrico nascosto | 20 | Multimetri *) (3 pezzi) |
| 10 | Guida trasversale | 21 | Lampadina elettrica a doppio filamento |
| 11 | Piatto girevole | | |

*) Per maggiori dettagli, vedere l'Appendice

**Avvertenza:** La tensione di 220 V in corrente alternata viene utilizzata solo per la lampada da tavolo (non è mostrata nella Figura 3) e per l'adattatore (6a) della sorgente di corrente continua regolabile. È strettamente vietato collegare qualsiasi altro dispositivo a questa tensione.

### III. Esperimento

#### A. Comprensione dei campi magnetici (1,0 punto)

In questo problema sperimentale, il campo magnetico può essere

- il campo magnetico creato da
- una bobina circolare percorsa da corrente elettrica;
- una bobina piatta attraversata da corrente elettrica;
- una piastra di magnete permanente.
- il campo magnetico della Terra.

**1. Comprensione del campo magnetico generato da una bobina circolare**

La bobina circolare [8] ha un diametro medio di $d = 10.0$ cm e un numero di spire pari a $N = 500$. Il campo magnetico generato da questa bobina nel suo centro quando vi scorre una corrente di $I$ può essere approssimato a quello di un anello di corrente circolare con raggio pari al raggio medio della bobina circolare e corrente pari a $500\,I$.

**A.1** *(0,5 pt)* Il modulo del campo magnetico al centro della bobina circolare può essere espresso nella forma $B = kI$. Calcola il valore numerico di $k$ se $B$ è misurato in mT e $I$ in mA.

**2. Comprensione del campo magnetico terrestre**

Il campo magnetico terrestre esiste ovunque. Può essere considerato un campo magnetico uniforme in una vasta regione dello spazio attorno a ciascun punto dato. L'intensità della componente orizzontale del campo magnetico terrestre è indicata con $B_h$.

**A.2** *(0,5 pt)* Scrivere l'espressione per la grandezza $B_\beta$ del campo magnetico terrestre misurata nel piano orizzontale e nella direzione che forma un angolo $\beta$ con la componente orizzontale del campo magnetico terrestre, in termini di $\beta$ e $B_h$.

*Nota: Tenere sempre conto dell'effetto del campo magnetico terrestre sulle misurazioni magnetiche.*

#### B. Indagine sull'effetto GMR mediante un sensore magnetico GMR (7 punti)

*Nota: questa parte è relativamente indipendente dalle altre. È inoltre possibile risolvere le parti C e D senza dover risolvere la parte B.*

In questa parte, indaghiamo la dipendenza dalla campo magnetico esterno della resistenza di ciascun elemento all'interno del sensore magnetico. La bobina circolare [8] poggia sul binario longitudinale. Il supporto del sensore [14] è avvitato sulla piastra rotonda [15] in posizione orizzontale, con il sensore magnetico [13] al centro della bobina circolare e l'asse del sensore perpendicolare al piano della bobina. Variando la corrente elettrica nella bobina, facciamo variare il campo magnetico che agisce sul sensore. Assicurati che l'asse di sensibilità del sensore magnetico sia orientato lungo la direzione Ovest–Est (indicata sul tavolo sperimentale), in modo che il campo magnetico terrestre non influenzi le tue misurazioni. Nota che la direzione Ovest–Est è stata determinata localmente utilizzando una bussola magnetica.

Il sensore magnetico è alimentato dalla batteria [4]. La bobina circolare è alimentata da corrente proveniente dalla sorgente di corrente continua regolabile [6].

**1. Determinazione della resistenza degli elementi GMR**

**a. Resistenza degli elementi a $B = 0$.**

Imposta la corrente nella bobina circolare a $I = 0$.

**B.1** *(1,25 pt)* Disegna gli schemi dell'esperimento e determina le espressioni per calcolare la resistenza di ciascun elemento in funzione dei dati di misura.

**B.2** *(1,25 pt)* Eseguire le misurazioni e i calcoli per determinare la resistenza degli elementi $a$, $b$, $c$ e $d$ a $B = 0$.

**b. Resistenza degli elementi al campo magnetico esterno massimo.**

Imposta il valore attuale di $I$ nella bobina al valore più alto possibile.

**B.3** *(0,5 pt)* Eseguire le misurazioni e i calcoli per determinare la resistenza degli elementi $a$, $b$, $c$ e $d$ nel campo magnetico esterno massimo.

**c. Proprietà degli elementi.**

**B.4** *(0,25 pt)* Indica quali elementi sono sensibili al campo magnetico.

**2. Caratteristiche di un elemento GMR**

In questa sezione studierai le proprietà di uno dei due elementi GMR non schermati. Scegli uno di tali elementi GMR e determina $\delta(B)$ — la dipendenza dalla campo magnetico esterno della variazione relativa della resistenza.

**B.5** *(0,75 pt)* Indica il nome dell'elemento GMR scelto. Disegna gli schemi dell'esperimento e determina le espressioni per calcolare $\delta(B)$ in funzione dei dati di misura.

**B.6** *(1,25 pt)* Eseguire le misurazioni e i calcoli per determinare $\delta(B)$ con il campo magnetico esterno $B$, nell'intervallo da zero al valore massimo possibile. Compilare la tabella con i valori delle grandezze misurate e determinare $\delta(B)$ corrispondente ai valori della corrente $I$ e del campo magnetico esterno $B$.

**B.7** *(0,5 pt)* Rappresenta graficamente $\delta(B)$ in funzione del campo magnetico esterno $B$ (Grafico 1).

**B.8** *(0,25 pt)* Determinare la pendenza media $\alpha = \dfrac{\triangle\delta(B)}{\triangle B}$ della curva $\delta(B)$ nella regione in cui $\delta(B)$ dipende fortemente da $B$.

**B.9** *(0,25 pt)* Determinare il coefficiente GMR $\delta = \dfrac{\triangle R_{max}}{R(0)}$ dell'elemento. Qui $\triangle R_{max}$ è la variazione massima della resistenza in un campo magnetico.

**B.10** *(0,75 pt)* Determinare il valore delle resistenze $R$ e $r$ dell'elemento GMR secondo il modello riportato nella Figura 1 e il rapporto $\gamma = \dfrac{r}{R}$.

#### C. Studio del sensore magnetico GMR (6 punti)

In questa parte, esaminiamo le caratteristiche più importanti del sensore magnetico [13]. La bobina circolare [8] poggia sul binario longitudinale [12]. Il supporto del sensore [14] è avvitato sulla piastra rotonda [15] in posizione orizzontale, in modo che il sensore si trovi al centro della bobina circolare e l'asse del sensore sia perpendicolare al piano della bobina. Variando la corrente elettrica nella bobina, facciamo variare il campo magnetico che agisce sul sensore. Assicurati che l'asse di sensibilità del sensore magnetico sia orientato lungo la direzione est-ovest, così che il campo magnetico terrestre non influenzi le tue misurazioni.

**1. Caratteristiche del segnale di uscita del sensore**

Il sensore magnetico è alimentato dalla batteria [4] alla tensione massima. La tensione di alimentazione è collegata ai pin 4 e 8. La bobina circolare è alimentata dalla sorgente di corrente continua regolabile [6].

a. Innanzitutto, imposta l'$I$ corrente nell'avvolgimento al valore più alto possibile. La tensione tra i pin 1 e 5 è il segnale di uscita $S$ del sensore.

b. Riducendo gradualmente la corrente nella bobina fino a $I = 0$, leggere il valore di $S$ corrispondente a ciascun valore di $I$.

c. Cambiare il verso della corrente $I$ nella bobina. Mentre si aumenta gradualmente la corrente fino al suo valore massimo, leggere il valore di $S$ corrispondente a ciascun valore di $I$.

d. Mentre si riduce gradualmente la corrente fino a $I = 0$, leggere il valore di $S$ corrispondente a ciascun valore di $I$.

e. Invertire il verso della corrente $I$ nel avvolgimento. Mentre si aumenta gradualmente la corrente fino al suo valore massimo, leggere il valore di $S$ corrispondente a ciascun valore di $I$.

**C.1** *(1,0 pt)* Compila la tabella con i valori di $S$ corrispondenti ai valori della corrente $I$ nella bobina e del campo magnetico esterno $B$ durante il processo di misurazione sopra descritto.

**C.2** *(1,0 pt)* Traccia il grafico $S(B)$ del segnale di uscita $S$ in funzione del campo magnetico esterno $B$ (Grafico 2).

**C.3** *(0,5 pt)*
1. Cerchia la regione di saturazione sulla curva $S(B)$ e contrassegnala con "S".
2. Cerchia la regione di linearità della curva $S(B)$ e contrassegnala con "L". Per questa regione, determina il valore medio della pendenza $m = \dfrac{\triangle S}{\triangle B}$.

**C.4** *(0.5 pt)* A partire dal grafico $S(B)$, determina il campo coercitivo $B_C$, che è il campo magnetico esterno necessario per rendere minimo $S$ dopo che il materiale è stato magnetizzato nella direzione opposta con un campo di saturazione.

*Nota: Se si desidera utilizzare la regione lineare della curva $S(B)$, è prevista una piccola piastra di magnete permanente [19]. Basta posizionare il magnete permanente sul supporto del sensore [14], vicino al sensore [13], e modificare la posizione relativa del magnete rispetto al sensore per scegliere il punto di lavoro sulla curva. Una volta individuato il punto di lavoro adeguato, è possibile fissare il magnete sul supporto mediante nastro adesivo. Questo processo è chiamato polarizzazione.*

**2. Dipendenza del segnale di uscita dalla tensione di alimentazione**

Il sensore magnetico è alimentato dalla batteria [4]. Collegando il sensore a prese diverse sulla scatola della batteria, è possibile modificare la tensione di alimentazione $E$. La corrente $I$ nella bobina circolare viene impostata a un valore corrispondente alla regione lineare della curva $S(B)$.

**C.5** *(0,25 pt)* Compila la tabella con i valori di $S$ corrispondenti ai valori di $E$.

**C.6** *(0,25 pt)* Traccia un grafico di $S$ in funzione di $E$.

**C.7** *(0,5 pt)* Deriva un'espressione analitica che metta in relazione il segnale di uscita $S$ del sensore con la pendenza $\alpha$ dell'elemento GMR individuato in B.8, la tensione di alimentazione $E$ e il campo magnetico applicato $B$. Qui si assume che $\alpha$ sia lo stesso per i due elementi e che non vi sia isteresi nelle caratteristiche degli elementi. Inoltre, si assume qui che, in assenza di campo magnetico, i valori di resistenza di tutti e 4 gli elementi siano uguali.

**3. Studio degli effetti di un concentratore di flusso**

Il concentratore di flusso integrato all'interno del sensore magnetico è costituito da due strutture ferromagnetiche a film sottile, con uno spessore dell'ordine dei micrometri e una lunghezza dell'ordine di alcune centinaia di micrometri. Lo scopo del concentratore di flusso è amplificare il campo magnetico nello spazio tra le strutture.

Al fine di studiare l'effetto di un concentratore di flusso su un sensore magnetico, utilizziamo un concentratore di flusso esterno costituito da due lamine ferromagnetiche (come mostrato in Fig. 4), collocate vicino alle due estremità del sensore, con lunghezza $L_2$ e distanza reciproca $L_1$.

![Figura 4](_attachments/APhO_2018_exp/APhO_2018_exp_p9_f1.png)

**Figura 4.** Diagramma del concentratore di flusso

Una volta che il sensore dotato di concentratore di flusso viene collocato in un campo magnetico uniforme di intensità $B_0$, il campo magnetico efficace che agisce sul sensore è $B$. In un intervallo non troppo ampio di variazione di $L_1$, $B$ può essere determinato approssimativamente utilizzando la formula empirica:

$$
\frac{B}{B_0} = n\frac{L_2}{L_1} + 1 \tag{2}
$$

Ti si chiede di eseguire un esperimento con il sensore magnetico e le due lamiere ferromagnetiche [18] per determinare il valore di $n$ nella formula (2).

**C.8** *(0,25 pt + 0,75 pt = 1,0 pt)* Quale campo magnetico tra i seguenti utilizzerai in questo esperimento?

- **A.** Il campo della bobina circolare percorsa da corrente elettrica
- **B.** Il campo della bobina piatta percorsa da corrente elettrica
- **C.** Il campo del piatto del magnete permanente
- **D.** Il campo magnetico della Terra

Disegna degli schemi dell'esperimento e trova delle espressioni per determinare il valore di $n$ in funzione dei dati di misurazione.

**C.9** *(0,5 pt)* Esegui l'esperimento per determinare $B/B_0$ per diversi valori di $L_1$ e compila la tabella con i dati di misurazione.

**C.10** *(0,5 pt)* Traccia un grafico di $B/B_0$ in funzione di una variabile appropriata per determinare il valore di $n$ (Grafico 4). Indica il valore di $n$.

#### D. Applicazioni dei sensori magnetici GMR (6 punti)

In questa parte, consideriamo alcune applicazioni del sensore magnetico.

**1. Misurazione del campo magnetico terrestre**

Ti si chiede di utilizzare il sensore magnetico per determinare alcuni parametri del campo magnetico terrestre. Sono forniti alcuni fogli grafici aggiuntivi, nel caso ti servissero per risolvere questa domanda.

**a. Entità della componente orizzontale del campo magnetico terrestre**

Fissa la piastra rotonda [15] nel piano orizzontale. Il supporto del sensore [14] è avvitato sulla piastra rotonda. Ruotando il supporto del sensore sulla piastra rotonda, è possibile determinare la componente del campo magnetico terrestre nel piano orizzontale in diverse direzioni dell'asse del sensore.

**D.1** *(0,5 pt)* Disegna gli schemi dell'esperimento e trova le espressioni per calcolare il modulo $B_h$ della componente orizzontale del campo magnetico terrestre in funzione dei dati di misura.

**D.2** *(0,25 pt)* Esegui le misurazioni e i calcoli per trovare $B_h$.

**b. Intensità del campo magnetico terrestre e inclinazione magnetica**

L'inclinazione magnetica è definita come l'angolo $\theta$ tra il vettore del campo magnetico terrestre $\vec{B}_{Earth}$ e il piano orizzontale.

Fissa la piastra rotonda [15] all'asta alta [7], con la piastra rotonda nel piano verticale che contiene la direzione sud-nord. Il supporto del sensore [14] è avvitato sulla piastra rotonda. Ruotando il supporto del sensore sulla piastra rotonda, è possibile determinare la componente del campo magnetico terrestre in diverse direzioni dell'asse del sensore.

**D.3** *(0,75 pt)* Disegna gli schemi dell'esperimento e trova le espressioni per calcolare il campo magnetico terrestre $B_{Earth}$ e l'inclinazione magnetica $\theta$ in funzione dei dati di misura.

**D.4** *(0,5 pt)* Esegui misurazioni e calcoli per determinare $B_{Earth}$ e $\theta$.

**2. Wattmetro DC**

In questa sezione, si utilizza il sensore magnetico per formare il circuito di un wattmetro. La bobina piatta [5] avvolge il sensore. Questa bobina piatta è collegata in serie con il carico, per cui la corrente elettrica $I$ nella bobina piatta è la stessa che nel carico. La corrente $I$ nella bobina piatta genera il campo magnetico che agisce sul sensore, e la tensione $U$ ai capi del carico viene utilizzata per alimentare il sensore.

Il segnale di uscita $S$ del sensore viene utilizzato per determinare la potenza $P$ dissipata nel carico.

La lampadina elettrica a doppio filamento [21] viene utilizzata come carico. Utilizzando in modi diversi i tre terminali della lampadina, è possibile ottenere diversi valori della resistenza del carico $R_L$.

In molti casi, il ponte di Wheatstone del sensore magnetico è sbilanciato anche quando non agisce su di esso alcun campo magnetico esterno. Ciò è dovuto a una piccola differenza nella resistenza degli elementi e alla remanenza degli strati ferromagnetici. In questo caso, è necessario bilanciare il ponte prima di utilizzarlo nel circuito del wattmetro. Il supporto del sensore [14] viene avvitato sulla piastra rotonda [15] in posizione orizzontale. Il sensore è alimentato dalla batteria [4] con la tensione più alta. Orientare il sensore perpendicolarmente al campo magnetico terrestre. Osservare il segnale di uscita $S$ con un multimetro. Se $S = 0$, il ponte è bilanciato e non è necessario fare altro. Se $S \neq 0$, il ponte è sbilanciato e occorre bilanciarlo. Collegare il reostato [2] in parallelo a uno degli elementi $a$, $b$, $c$ e $d$, per il quale, una volta collegato il reostato a esso, $S$ ne riduce l'ampiezza. Regolare il reostato per ridurre $S$ a zero. Ora il ponte è bilanciato. Questo processo è chiamato bilanciamento.

In alcuni casi, l'uso del reostato non può contribuire a bilanciare il ponte. In tali casi, basta ruotare il supporto del sensore di un piccolo angolo in modo che il segnale di uscita $S$ venga ridotto a $S = 0$.

**D.5** *(0,5 pt)* Disegna lo schema del circuito del wattmetro insieme al carico e ai multimetri utilizzati nelle misurazioni.

Utilizzare la scatola di connessione [17] per realizzare il circuito del wattmetro secondo il proprio schema. Variare la resistenza $R_L$ del carico e regolare l'uscita della sorgente di corrente continua [6] per modificare la tensione $U$ ai capi del carico.

**D.6** *(0,75 pt)* Compila la tabella con i valori del segnale di uscita del sensore $S$ corrispondenti ai valori di $I$ e $U$, e di $P = U \cdot I$.

**D.7** *(0,5 pt)* Traccia un grafico di $P$ in funzione di $S$ (Grafico 5).

La curva $P = f(S)$ è chiamata curva di calibrazione del wattmetro.

**D.8** *(0,25 pt)* Determina la forma della funzione $P = f(S)$ della curva di calibrazione e determina i valori dei suoi coefficienti.

**3. Rilevamento di circuiti elettrici interrati**

In questa sezione, ti viene chiesto di utilizzare il sensore magnetico per realizzare un dispositivo finalizzato a individuare le forme di due circuiti elettrici interrati. Il circuito elettrico è realizzato sulla superficie nascosta di una scheda a circuito stampato. Una lamina a griglia fissata sulla superficie inversa della scheda a circuito stampato funge da sistema di coordinate.

È possibile eseguire questo esperimento nel modo seguente. Portare il disco rotondo [15] in posizione orizzontale e fissarlo all'asta corta. Il supporto del sensore [14] viene avvitato sul disco rotondo. La scheda a circuito stampato con il circuito elettrico interrato [9] giace piatta sul piatto girevole [11]. Il piatto girevole può ruotare liberamente nel piano orizzontale e può anche muoversi in due direzioni perpendicolari lungo i binari [10] e [12]. Collegare i conduttori della scheda a circuito stampato alla sorgente di corrente continua regolabile [6], con il conduttore rosso al terminale positivo. Regolare la sorgente di corrente continua per scegliere un valore della corrente nel circuito. Spostando la scheda a circuito stampato rispetto al sensore magnetico [13] e osservando la variazione del segnale di uscita $S$ del sensore, è possibile rilevare la posizione e la forma del circuito interrato, nonché la direzione della corrente nel circuito interrato. Sono forniti alcuni fogli a griglia su scala maggiore, nel caso in cui siano necessari per risolvere questa questione.

**D.9** *(2,0 pt)* Disegna, sui fogli a griglia della Scheda delle risposte, uno schema dei circuiti elettrici interrati insieme alla direzione della corrente al loro interno.

### Appendice

**1. Istruzioni per il multimetro**

![Figura A1](_attachments/APhO_2018_exp/APhO_2018_exp_p12_f1.png)

**Figura A1**

| # | Elemento | # | Elemento |
|---|------|---|------|
| 1 | Display | 7 | Terminale di misura (mA) |
| 2 | Tasto REL | 8 | Terminale di misura (A) |
| 3 | Tasto HOLD | 9 | Interruttore selettore funzione |
| 4 | Tasto Hz/DUTY | 10 | Tasto RESET |
| 5 | Terminale di misura (COM) | 11 | Tasto SELECT |
| 6 | Terminale di misura (V/Ω/Hz) | 12 | Tasto RANGE |

- Per evitare complicazioni, non utilizzare i seguenti tasti: tasto REL [2], tasto HOLD [3], Hz, tasto DUTY [4], tasto RESET [10].
- Per accendere il multimetro e iniziare una misurazione, ruotare l'interruttore selettore delle funzioni [9] sulla funzione desiderata.
- Utilizzare il terminale di misura (V/Ω/Hz) [6] e il terminale di misura (COM) [5] per misurare la tensione e la resistenza.
- Utilizzare il terminale di misura (A) [8] e il terminale di misura (COM) [5], nonché la funzione A, per misurare la corrente.
- Il multimetro si spegne automaticamente circa 30 minuti dopo l'accensione. Ruotare l'interruttore selettore delle funzioni su OFF e poi riportarlo sulla funzione desiderata per continuare la misurazione.

Per evitare lo spegnimento automatico, premere il tasto SELECT mentre si ruota l'interruttore di selezione della funzione sulla funzione desiderata.

**2. La batteria**

Il circuito della batteria è mostrato nella Fig. A2. La batteria viene attivata quando si preme il pulsante e disattivata quando si rilascia il pulsante.

![Figura A2](_attachments/APhO_2018_exp/APhO_2018_exp_p13_f2.png)

**Figura A2**

**3. Cassetta di collegamento dei sensori**

Prima di utilizzare il sensore, è necessario collegare il suo cavo alla cassetta di collegamento del sensore. Una volta che il sensore è collegato a questa cassetta, i numeri indicati sulla cassetta corrispondono ai numeri dei pin riportati nella Figura 2.

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/15CCvN-EJpWVhyGGMXpY5ch0_vH0jIhKK/view)
**Topic:** [[Magnetism]], [[Circuits]]
**Metodi:** [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Equivalent Circuit Reduction (metodo)|Equivalent Circuit Reduction]], [[Kirchhoff's Laws (metodo)|Kirchhoff's Laws]], [[Graph Linearization (metodo)|Graph Linearization]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Measurement & Instrumentation (competenza)|Measurement & Instrumentation]], [[Graph Linearization (competenza)|Graph Linearization]], [[Diagrammatic Reasoning (competenza)|Diagrammatic Reasoning]]
**Objects:** [[Coil (object)|Coil]], [[Resistor (object)|Resistor]], [[Magnet (object)|Magnet]], [[Battery (object)|Battery]]
