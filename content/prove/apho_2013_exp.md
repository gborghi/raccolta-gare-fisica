---
title: APhO 2013 — Sperimentale
tipo: prova
tags:
  - kg/prova
  - paese/asia
  - comp/APhO
description: >-
  APhO 2013 — Sperimentale: 1 quesito (Asia, Internazionale). Argomenti
  principali: Circuits, Fluid Mechanics.
---
<div class="atom-reader" data-prova="apho_2013_exp"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="APhO 2013 — Sperimentale — Quesito 1" data-tags="kg/prova,paese/Asia,comp/APhO,topic/fluid-mechanics,argomento/fluidi,difficolta/4,multidisciplina/multi,object/ball,object/pendulum,object/wire,topic/circuits"></span>

<div class="qlang-switch" data-default="en"></div>



**Wind Power and Its Metrologies**

### I. Apparatus

![[APhO_2013_exp_p1_f1.png]]
*Figure 1. Overall setup.*

1. Wind tunnel with nichrom (nickel-chromium) wire
2. Computer fan: with frequency sensor
3. Ping pong ball
4. Hotwire filament: Please be careful not to touch the filament
5. Electronic box for hotwire
6. Turbine: with frequency sensor
7. Digital MultiMeter (DMM) #1: for frequency measurement
8. DMM #2 and #3
9. Power Supply: with adjustable output 15 V max and 9 V max
10. Ruler (50 cm)
11. Static stand
12. Cables with banana jacks on both ends (3 pairs)
13. Cable with banana jack and crocodile jack on each end (1 pair)

### Constants & Data

| Quantity | Symbol | Value |
|---|---|---|
| Gravitational acceleration | $g$ | $9.81\ \text{m/s}^2$ |
| Mass density of air | $\rho_A$ | $1.2\ \text{kg/m}^3$ |
| Ping pong ball diameter | $d_B$ | $(39.5 \pm 0.1)\ \text{mm}$ |

Error analysis is not required.

### II. Introduction

Wind power is a rapidly expanding source of renewable and clean energy and is becoming more important to power our growing population. The wind power can be converted to useful electrical power using a wind turbine as shown in Figure 2.

We will explore the physics of wind power and wind turbine and their related metrologies. We will investigate two methods of measuring wind speed, i.e. ping pong ball anemometer and hot wire anemometer. Finally we will also explore the physics of the wind turbine and its power conversion efficiency. We will use a wind tunnel with a suction fan on one end that provides a laminar (not turbulent) wind flow.[^1]

This experiment is divided into five sections:

- A. Theoretical background
- B. The wind tunnel
- C. Ping pong ball anemometer
- D. Hot wire anemometer:
  - (1) Constant Temperature Method
  - (2) Constant Current Method
- E. Wind turbine

*Figure 2. An array of wind turbines in a wind farm.*

[^1]: In contrast, a wind tunnel with a fan blowing into the tunnel has more turbulent wind flow.

### III. Experiment & Questions

#### [A] Theoretical Background [1.0 pt]

We will explore basic theoretical aspects of wind power and power conversion efficiency of a wind turbine.

![[APhO_2013_exp_p3_f1.png]]
*Figure 3. (a) A tubular packet of wind. (b) A wind turbine intercepting the wind flow.*

**[A.1]** Consider a packet of air with mass density $\rho_A$ flowing through a tube with a cross section area $A_0$ as shown in Figure 3(a). Show that the power contained in the wind is:

$$
P_W = \frac{1}{2}\,\rho_A\,A_0\,v_0^{\,n} \tag{1}
$$

What is the value of $n$? We will also determine $n$ experimentally in part B.2.
[0.4 pt]

**[A.2]** Now consider a wind turbine with a rotor area $A_0$, intercepting a tubular section of the wind of the same cross section area as shown in Figure 3(b). The velocity at the rotor can be assumed to be $(v_0 + v_2)/2$. The maximum power that can be extracted by the wind turbine can be written as:

$$
P_R = \frac{1}{4}\,\rho_A\,A_0\,(v_0 + v_2)\,(v_0^2 - v_2^2) \tag{2}
$$

The downstream wind slows down by a factor $\lambda$, where $\lambda = v_2/v_0$. For the turbine to extract maximum power, $\lambda$ cannot be too low (as the wind flow will stop) or too high (which means the turbine captures very little power from the wind). Find the optimum value of $\lambda$ that will yield the maximum power for the wind turbine.
[0.4 pt]

**[A.3]** We define rotor efficiency (or power coefficient) $C_P$ as the power that can be extracted by the rotor of the wind turbine $P_R$ over the available wind power $P_W$:

$$
C_P = \frac{P_R}{P_W} \tag{3}
$$

Based on your answer in question A.2, find the maximum value of $C_P$. This value is called Betz efficiency[^2] which sets the theoretical limit of maximum power conversion efficiency of a wind turbine.
[0.2 pt]

[^2]: Albert Betz, a German physicist who derived this formula in 1919.

#### [B] The Wind Tunnel [3.2 pt]

We will use a wind tunnel with a computer fan to serve as wind generator by blowing the wind out of the wind tunnel (a suction type wind tunnel) to achieve a more laminar flow of wind.

Measuring the rotation speed of the motor or wind turbine is important in wind power engineering. We will use a simple optoelectronic-sensor circuit as shown below to measure the rotation frequency of the motor. The opto-sensor consists of a pair of infrared light emitter and detector that will detect a reflective strip on the blade as the motor rotates (Figure 4).

**Instruction & Warnings:**

- **A.** Connect the opto-sensor circuit as shown in Figure 4.
- **B.** **WARNING:** Please be careful with the crocodile jacks on the battery for the opto-sensor, they are quite fragile.
- **C.** **WARNING:** If you don't need to read the motor frequency please disconnect the battery to avoid draining its power.
- **D.** **WARNING:** If you need to read the voltage from the power supply, you can use a DMM (digital multimeter) to get more significant figures.
- **E.** **WARNING:** If you are using the DMM as an ampere-meter beware of the range limit. If you blow the DMM fuse only one replacement is provided.

![[APhO_2013_exp_p4_f1.png]]
*Figure 4. Opto-sensor output connection to the DMM #1 that works as voltmeter or frequency meter.*

**[B.1]** With no power to the motor, switch DMM #1 to voltmeter mode (labeled V on the DMM) and rotate the fan manually and slowly and you will see the voltage is changing. Roughly plot the opto-sensor's signal as a function of blade rotation (or time). Indicate the period of the signal.
[0.8 pt]

The wind speed inside the tunnel is mainly determined by the rotation frequency ($f_M$) of the wind generator motor. The relationship between the wind speed (measured at the center of the tunnel) and the motor frequency has been measured as shown in Figure 5 below and follows a simple linear relationship:

$$
v = 0.0873\ \text{meter} \times f_M \tag{4}
$$

![[APhO_2013_exp_p5_f1.png]]
*Figure 5. Wind velocity (at the center of the tunnel) vs. the motor fan rotation frequency.*

**[B.2]** The motor fan has fairly fixed mechanical efficiency (ratio of the wind power $P_W$ generated over the input electrical power to the motor fan $P_M$) for the rated voltage: $3\ \text{V} < V_M < 12\ \text{V}$. This mechanical efficiency is given by $\eta_M = P_W/P_M$. Perform an experiment to determine the mechanical efficiency $\eta_M$ and the power factor $n$ for the wind power $P_W$ in Eq. 1. Sketch your connection diagram.
[2.4 pt]

#### [C] Ping Pong Ball Anemometer [3.5 pt]

Measuring wind speed is a primary metrology activity in wind power engineering. We will investigate a very simple method to measure wind speed using a ping pong ball pendulum as shown in Figure 6.

![[APhO_2013_exp_p5_f2.png]]
*Figure 6. Ping pong ball anemometer experiment.*

The principle of operation is very simple, the wind will impose a drag force and deflect the ping pong pendulum by an angle $\theta$. This drag force is given by:

$$
F_D = \frac{1}{2}\,C_D\,\rho_A\,A_B\,v^{\,m} \tag{5}
$$

where $C_D$ is the drag coefficient of the object, $\rho_A$ is the density of the fluid (air), $A_B$ is the cross section of the ping pong ball, $v$ is the velocity of the ball relative to the fluid and $m$ is the power factor. Mass of the ping pong ball $m_B$ (in gram) is written on the ball as shown in Figure 6(c). Please refer to Constants & Data on pg. 2 for other data.

**Instructions & Warning:**

- **A.** Insert the pendulum thread into the slot with the imprinted ruler as shown in Figure 6(d). Position the ping pong ball at the center of the tunnel. The imprinted ruler helps you to calculate the deflection angle $\theta$.
- **B.** **WARNING:** The joint between the thread and the ping pong ball is fragile. Please be gentle.
- **C.** **WARNING:** Please make sure that the ping pong pendulum moves freely.
- **D.** **WARNING:** If you do not need to read the motor frequency, please disconnect the 9 V battery to avoid draining its power.

**[C.1]** Relate the wind speed $v$ as a function of the deflection angle $\theta$. Draw the force diagram. Express your answer in terms of, among others, the mass density of the air ($\rho_A$) and the ping pong ball mass ($m_B$).
[0.7 pts]

**[C.2]** Perform an experiment to determine $C_D$ and $m$.
[2.8 pts]

#### [D] Hot Wire Anemometer [6.7 pt]

The ping pong ball anemometer we studied just now is not really suitable for practical applications that usually require electrical read-out. Thus, we will investigate another method of measuring wind speed: hot-wire anemometer (HWA). HWA utilizes a filament that becomes hot as electrical current is passed through it. As the wind blows, it introduces forced convection that takes away heat from the filament so the temperature (and thus the resistance) of the filament will drop as shown in Figure 7 (unless compensated by increasing the electrical power). This phenomenon can be exploited to measure the wind speed. In this experiment we will study the characteristics of the hot wire with respect to varying wind velocity.

![[APhO_2013_exp_p6_f1.png]]
*Figure 7. Hot wire anemometer with wind blowing into the plane.*

We use a metal (tungsten) filament from an ordinary light bulb where the bulb is intentionally broken to expose the filament. For a small change of temperature, the filament resistance follows a linear relationship:

$$
R_w = R_0\,[1 + \alpha\,(T_w - T_0)] \tag{6}
$$

where $R_w$ is the filament's resistance at temperature $T_w$, $R_0$ is the resistance at temperature $T_0$ and $\alpha$ is the temperature coefficient of the resistance. For tungsten, the value is $\alpha = 4.5\times10^{-3}\ /^{\circ}\text{C}$.

Now, we will consider the heat transfer between the filament and its surrounding, which can happen through natural convection (without external source of wind/fluid movement), forced convection (with external source of disturbance), conduction (mainly to the filament's holder and base) and radiation.

Consider the case where the filament is heated by external power such as by electric current, and is transferring the heat to its surrounding by all the processes above. After the system has reached equilibrium, the power balance can be expressed as:

$$Q_{input} = Q_{\text{forced convection}} + Q_{\text{natural convection}} + Q_{\text{conduction}} + P_{\text{radiation}},$$

$$
V_W\,I_W = h'\,A_W\,(T_W - T_0) + Q_{nc} + Q_{\text{conduction}} + A_W\,\sigma\,\varepsilon\,(T_W^4 - T_0^4) \tag{7}
$$

where $A_W$ is the surface area of the filament, $T_0$ the room/surrounding temperature (presumably the original temperature of the filament), $\sigma$ the Stefan-Boltzmann constant, $\varepsilon$ the emissivity and $h'$ the forced convection heat transfer coefficient.

For the forced convection of the hot wire filament, the forced convection process can be expressed as King's law: $h' = a' + b\,v^{\,c}$, where $a'$ and $b$ are constants and $c$ is the power factor of the wind velocity. The filament's length is much larger than its width hence the heat transfer by means of conduction can be ignored. For small temperature difference ($T_w \sim T_0$), $T_w^4 - T_0^4 \sim T_0^3\,(T_w - T_0)$, so the radiation heat transfer can be written as $4\,A_W\,\sigma\,\varepsilon\,T_0^3\,(T_W - T_0) \to k\,(T_W - T_0)$ and $Q_{nc}$ can be considered constant. After taking into account all these we can rewrite Eq. (6) as:

$$
V_W\cdot I_W = (a + b\,v^{\,c})\,(T_W - T_0) \tag{8}
$$

with $a = a' + Q_{nc}/(T_w - T_0) + 4\,A_W\,\sigma\,\varepsilon\,T_0^3$.

Now we will perform experiments to determine the value of $b/a$ and $c$ with two different methods: hotwire with constant temperature and with constant current flowing through it.

Mount the hotwire filament to a steel rod as shown in Figure 8(a) and put it inside the wind tunnel through the hole (you can rotate the wind tunnel). When you insert the hotwire into the wind tunnel, make sure you have the correct orientation: the largest cross section of the hotwire filament is perpendicular to the wind flow, see Figure 8(b). **WARNING:** Please don't touch the filament.

![[APhO_2013_exp_p8_f1.png]]
*Figure 8. (a) Hotwire filament. (b) Hotwire filament in the wind tunnel.*

The two experiments require some electronic circuit to perform which we provide in an electronic box, see Figure 9 below. To perform each of the experiments, you will only need one side of the circuit. There is a small switch on the top of the box to toggle between the two, labeled as CTA (Constant Temperature Anemometer) and CCA (Constant Current Anemometer).

![[APhO_2013_exp_p8_f2.png]]
*Figure 9. (a) Hotwire electronic box. (b) Constant Temperature Anemometer (CTA) circuit. (c) Constant Current Anemometer (CCA) circuit.*

![[APhO_2013_exp_p9_f1.png]]
*Figure 10. (a) Constant temperature anemometer (CTA) setup on the left. (b) Constant current anemometer (CCA) setup on the right.*

##### [D.1] Constant Temperature Method [3.2 pts]

The constant temperature method is performed by keeping the temperature of the hotwire (and thus its resistance) constant for different wind speeds. To achieve this we use a Wheatstone bridge with a variable (POT) resistor across the hotwire to balance the bridge as shown in Figure 9(b).

First we balance the bridge by tuning the potentiometer (POT) to set the $V_{CALIBRATION}$ to zero. When the wind speed increases, $R_W$ reduces and the bridge goes out of balance. To restore $R_W$ and rebalance the bridge we need to increase $V_W$ (by increasing $V_{INPUT}$) to increase power dissipation.

The following formula is used in the constant temperature experiment:

$$
\frac{V_W^2}{R_W} = (a + b\,v^{\,c})\,(T_w - T_0) \tag{9}
$$

with $V_W$ and $R_W$ being the potential and resistance across the hotwire. We do not measure the hotwire potential, instead we measure the potential drop through the Wheatstone bridge ($V_{INPUT}$). With this substitution, Eq. 9 above can be rewritten as:

$$
V_{INPUT}^2 = A + B\,v^{\,c} \tag{10}
$$

**[D.1.1]** Find an expression for $A$ and $B$.
[0.4 pt]

Eq. 10 can be rewritten into a linear form that you can use in linear regression:

$$
y = \ln\frac{b}{a} + c\,\ln v \tag{11}
$$

**[D.1.2]** What is $y$?
[0.3 pt]

**[D.1.3]** Perform the experiment and obtain $b/a$ and $c$!
[2.5 pt]

**Instructions & Warning:**

- **A.** Switch the electronics box to constant temperature (CTA) mode.
- **B.** Connect the wires and jacks according to Figure 9(b) and Figure 10(a). Use the 9 V variable voltage source from the power supply for the hotwire electronic box.
- **C.** **WARNING:** Please be careful not to touch and damage the hotwire filament. If you damage the hotwire, you will be provided with only 1 replacement hotwire during the whole experiment.
- **D.** Carefully inspect that you have all the connections correct and make sure all the knobs on the power supply are turned all the way down (left) before you turn it on.
- **E.** Turn on the power supply and slowly increase the voltage to the electronic box to around 1 V. After this, you have to adjust the potentiometer on the Wheatstone bridge so that $V_{CALIB}$ is zero. Before the wind is blowing, adjust the potentiometer so that $V_{CALIB}$ is zero. We call the bridge in this condition balanced.
(f) Once balanced you do not need to vary the resistance with the potentiometer for subsequent measurement.
(g) **WARNING:** do not use voltage higher than 2 V when there is no wind, you may damage the hotwire. The hotwire is damaged if it glows. Remember: only 1 replacement hotwire is allowed for the whole experiment.
(h) Increase wind speed, adjust $V_{INPUT}$ so that the bridge is balanced again, i.e. the hotwire resistance has returned to the initial value.
(i) Repeat step (h) until you have enough data. Record your data on the answer sheet and plot your graph to determine $b/a$ and $c$.
(j) **WARNING:** Do not turn down the power to the motor before you turn off the power to the hotwire. If you do, the hotwire will overheat and may be damaged. Remember: only 1 replacement hotwire is allowed for the whole experiment.

##### [D.2] Constant Current Method [3.5 pts]

The constant current experiment is done by keeping the current through the hotwire constant using the electronic box that serves as a constant current source. The current can be adjusted by tuning the potentiometer on the box.

The following formula is used for the constant current experiment:

$$
\frac{V_W}{I_W} = \frac{R_0 + \alpha\,R_0\,(R_W - R_0)}{a + b\,v^{\,c}} \tag{12}
$$

which is obtained from Eq. 8 with the following substitution:

$$T_w - T_0 = \frac{R_w - R_0}{\alpha\,R_0}.$$

In this experiment, we first need to measure $R_0$, which is done when there is no wind ($v = 0$). Eq. (12) can be rewritten as:

$$
\frac{R_W\,V_W}{I_W} = R_0 + k\,V_W \tag{13}
$$

**[D.2.1]** Find an expression for $k$.
[0.2 pt]

**[D.2.2]** Perform an experiment to determine the value of $R_0$.
[1.2 pts]

**Instruction & Warnings:**

- **A.** Switch the electronics box to constant current (CCA) mode.
- **B.** Connect the wires and jacks according to Figure 9(c) and Figure 10(b). Carefully inspect that they are correct and make sure all the knobs on the power supply are turned all the way down (left) before you turn it on.
- **C.** **WARNING:** do not use current higher than 180 mA, you may damage the hotwire. The hotwire is damaged if it glows. Remember: only 1 hotwire replacement is allowed.
- **D.** Turn on the power supply and slowly increase the voltage or current to the hotwire.
- **E.** Notice that you can limit the current to the hotwire by adjusting the potentiometer on the box (i.e. the current and voltage across the hotwire will not increase even when you increase the voltage on the power supply). We suggest you set the voltage from the power supply to 7.5 V to have a stable working voltage for the electronics box.
(f) Make sure the DMM to measure the current is working properly, i.e. the reading is not zero. The current measurement circuit on a DMM is protected by a fuse. If the fuse is broken, the DMM will still appear to be working but the current measurement will always be zero.
(g) Record the current and voltage across the hotwire.
(h) Repeat step (g) until you have enough data. Record your data on the answer sheet and plot your graph to determine $k$ and $R_0$.

Now we are ready to determine $b/a$ and $c$ like in the constant temperature case. Rewrite Eq. 12 into the following form:

$$
y = \ln\frac{b}{a} + c\,\ln v \tag{14}
$$

**[D.2.3]** What is $y$ in this case?
[0.2 pt]

**[D.2.4]** Perform an experiment to determine $b/a$ and $c$.
[1.9 pt]

**Instructions & Warnings:**

- **A.** Make sure all the knobs on the power supply are turned all the way down (left) before you turn it on. Turn on the power supply and slowly increase the voltage/current to the hotwire.
- **B.** Adjust the potentiometer to the working current that you desire. **WARNING:** do not use current higher than 180 mA, you may damage the hotwire. The hotwire is damaged if it glows. Remember: only 1 hotwire replacement is allowed.
- **C.** Turn up the motor wind generator voltage to generate wind.
- **D.** Record the current and voltage across the hotwire for this wind speed.
- **E.** Readjust the wind speed and repeat step (d) until you have enough data.
(f) Record your data on the answer sheet and plot your graph to determine $b/a$ and $c$.

#### [E] Wind Turbine [5.6 pt]

![[APhO_2013_exp_p12_f1.png]]
*Figure 11. The wind turbine experiment setup.*

We will explore the physics of the wind turbine and investigate its power conversion efficiency. In this experiment we use a simple DC motor to serve as a wind turbine that converts the mechanical power from the rotor into electrical power.

One factor that determines the efficiency of a wind turbine is the external load. In this experiment, we will investigate the load that generates maximum efficiency for a wind turbine, by using a resistive nickel-chromium (nichrom) wire to simulate a low resistive load (< 2 ohm). This load can be changed by varying the length of the wire. Use the crocodile clips to contact the wire.

One key parameter that influences the wind turbine efficiency is the Tip Speed Ratio (TSR), which is defined as:

$$
\text{TSR} = \frac{\Omega\,R}{v} \tag{15}
$$

where $\Omega$ is the angular speed of the blade, $R$ is the radius of the blade swept area and $v$ is the wind speed coming on the rotor at the tip of the blade. We assume the wind speed is uniform across the cross section of the tunnel.

The motor turbine has an equivalent internal circuit as shown below. A rotating coil provides electromotive force (emf) voltage when the motor rotates. There is an effective series resistance $R_M$, which is the sum of the resistance of the rotor coil inside the motor. $R_M$ is small but not negligible (< 2 $\Omega$). Thus the real motor can be modeled as an ideal motor (whose coil has no resistance) plus a series resistance $R_M$ as shown below.

![[APhO_2013_exp_p13_f1.png]]
*Figure 12. The equivalent circuit of the motor (wind turbine).*

**[E.1]** Determine the internal series resistance of the motor turbine $R_M$. Note that the moving contact between the rotor and stator brush of the DC motor (see Figure 12) may add extra resistance that varies with the position of the turbine blade.
[0.4 pt]

**[E.2]** Determine the resistance per unit length of the nichrom wire, $\lambda_R$ (in $\Omega/\text{m}$). Note that the range of resistance of the nichrom wire is low (< 7 ohm) comparable to the cable resistance of the digital multimeter (DMM).
[1.2 pt]

If you need a constant current source you can use the hotwire electronic box in Constant Current Anemometer (CCA) mode. If you need to use an ampere-meter use DMM #2 or #3 and please be careful not to exceed the rating or to blow the fuse.

**Instructions:**

- **A.** Place the turbine inside the wind tunnel. First, route the banana and crocodile jacks of the turbine through the small hole on the top of the wind tunnel from inside the tunnel. Then insert the mounted steel rod (use the one for hotwire) into the hole and put the turbine at the end of it, see Figure 11.
- **B.** You will need to measure two frequencies in this experiment: the wind generator frequency (to obtain the wind speed) and the wind turbine frequency. You can do this by combining the connection as shown in Figure 13(a). You can use the black crocodile clip to switch between reading wind generator or wind turbine.
- **C.** Connect the nichrom wire as load to the motor turbine using crocodile clips. You can measure the voltage across the wire section separately by simply connecting the voltmeter at both ends of the nichrom wire as shown in Figure 13(b).

![[APhO_2013_exp_p14_f1.png]]
*Figure 13. (a) Connection to read two frequencies. (b) Connection to the nichrom wire as a load. Note that the voltmeter is connected at both ends of the nichrom wire.*

**[E.3]** Perform an experiment to determine the optimum load $R_L$ for maximum power transfer. Plot the power delivered to $R_L$ vs. $R_L$ or nichrom length $l$. What do you expect theoretically for $R_L$?
[2.4 pt]

The wind turbine efficiency $\eta_{WT}$ is defined as the ratio of power delivered to the load $R_L$ to the available wind power $P_W$.

**[E.4]** Using the optimum load $R_L$ that you found experimentally in E.3, plot $\eta_{WT}$ vs. TSR.
[1.6 pt]

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/14_eGV1_sBHoAczp4XCgmXi1UsUU_3sP9/view)
**Topic:** [[Fluid Mechanics]], [[Circuits]]
**Metodi:** [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Graph Linearization (metodo)|Graph Linearization]], [[Conservation of Energy (metodo)|Conservation of Energy]], [[Dimensional Analysis (metodo)|Dimensional Analysis]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Measurement & Instrumentation (competenza)|Measurement & Instrumentation]], [[Graph Linearization (competenza)|Graph Linearization]], [[Curve Fitting (competenza)|Curve Fitting]]
**Objects:** [[Ball (object)|Ball]], [[Pendulum (object)|Pendulum]], [[Wire (object)|Wire]]


<div class="qlang-split" data-lang="it"></div>

**L'energia eolica e le sue metrologie**

### I. Apparato

![[APhO_2013_exp_p1_f1.png]]
*Figura 1. Configurazione complessiva.*

1. Galleria del vento con filo di nicromo (nichel-cromo)
2. Ventola per computer: con sensore di frequenza
3. Palla da ping pong
4. Filamento del filo caldo: fate attenzione a non toccare il filamento.
5. Scatola elettronica per hotwire
6. Turbine: con sensore di frequenza
7. Multimetro digitale (DMM) n. 1: per la misurazione della frequenza
8. DMM n. 2 e n. 3
9. Alimentazione: con uscita regolabile, 15 V max e 9 V max
10. Righello (50 cm)
11. Supporto statico
12. Cavi con connettori a banana a entrambe le estremità (3 coppie)
13. Cavo con connettore banana e connettore a coccodrillo a ciascuna estremità (1 coppia)

### Costanti e dati

| Quantità | Simbolo | Valore |
|---|---|---|
| Accelerazione di gravità | $g$ | $9.81\ \text{m/s}^2$ |
| Densità di massa dell'aria | $\rho_A$ | $1.2\ \text{kg/m}^3$ |
| Diametro della palla da ping pong | $d_B$ | $(39.5 \pm 0.1)\ \text{mm}$ |

L'analisi degli errori non è richiesta.

### II. Introduzione

L'energia eolica è una fonte di energia rinnovabile e pulita in rapida espansione, e sta diventando sempre più importante per alimentare la nostra popolazione in crescita. L'energia eolica può essere convertita in energia elettrica utilizzabile mediante una turbina eolica, come mostrato nella Figura 2.

Esploreremo la fisica dell'energia eolica e delle turbine eoliche, nonché le relative metrologie. Indagheremo due metodi per misurare la velocità del vento, ossia l'anemometro a palla da ping pong e l'anemometro a filo caldo. Infine, esploreremo anche la fisica della turbina eolica e l'efficienza di conversione di potenza di quest'ultima. Utilizzeremo una galleria del vento dotata, all'estremità, di un ventilatore di aspirazione che genera un flusso d'aria laminare (non turbolento).[^1]

Questo esperimento è suddiviso in cinque sezioni:

- A. Quadro teorico di riferimento
- B. La galleria del vento
- C. Anemometro a palline da ping pong
- D. Anemometro a filo caldo:
- (1) Metodo della temperatura costante
- (2) Metodo a corrente costante
- E. Turbina eolica

*Figura 2. Un insieme di turbine eoliche in un parco eolico.*

[^1]: Al contrario, una galleria del vento con un ventilatore che soffia all'interno della galleria presenta un flusso d'aria più turbolento.

### III. Esperimento e domande

#### [A] Quadro teorico [1,0 pt]

Esploreremo gli aspetti teorici di base dell'energia eolica e l'efficienza di conversione dell'energia di una turbina eolica.

![[APhO_2013_exp_p3_f1.png]]
*Figura 3. (a) Un pacchetto tubolare di vento. (b) Una turbina eolica che intercetta il flusso di vento.*

**[A.1]** Si consideri un pacchetto d'aria con densità di massa $\rho_A$ che fluisce attraverso un tubo con area della sezione trasversale $A_0$, come mostrato nella Figura 3(a). Dimostrare che la potenza contenuta nel vento è:

$$
P_W = \frac{1}{2}\,\rho_A\,A_0\,v_0^{\,n} \tag{1}
$$

Qual è il valore di $n$? Determiniamo inoltre $n$ sperimentalmente nella parte B.2. [0.4 pt]

**[A.2]** Ora si consideri una turbina eolica con un'area del rotore pari a $A_0$, che intercetta una sezione tubolare del vento avente la stessa area della sezione trasversale, come mostrato nella Figura 3(b). La velocità al livello del rotore può essere assunta pari a $(v_0 + v_2)/2$. La potenza massima che può essere estratta dalla turbina eolica può essere espressa come:

$$
P_R = \frac{1}{4}\,\rho_A\,A_0\,(v_0 + v_2)\,(v_0^2 - v_2^2) \tag{2}
$$

Il vento a valle rallenta di un fattore $\lambda$, dove $\lambda = v_2/v_0$. Affinché la turbina estragga la potenza massima, $\lambda$ non può essere troppo basso (poiché il flusso di vento si fermerà) né troppo alto (il che significa che la turbina cattura pochissima potenza dal vento). Determina il valore ottimale di $\lambda$ che fornirà la potenza massima per la turbina eolica. [0.4 pt]

**[A.3]** Definiamo l'efficienza del rotore (o coefficiente di potenza) $C_P$ come il rapporto tra la potenza che può essere estratta dal rotore dell'aerogeneratore $P_R$ e la potenza eolica disponibile $P_W$:

$$
C_P = \frac{P_R}{P_W} \tag{3}
$$

Sulla base della tua risposta alla domanda A.2, determina il valore massimo di $C_P$. Questo valore è chiamato efficienza di Betz[^2] e costituisce il limite teorico dell'efficienza massima di conversione di potenza di una turbina eolica. [0.2 pt]

[^2]: Albert Betz, fisico tedesco che ricavò questa formula nel 1919.

#### [B] La galleria del vento [3,2 pt]

Utilizzeremo una galleria del vento dotata di una ventola per computer, da impiegare come generatore di vento, soffiando il vento fuori dalla galleria del vento (una galleria del vento di tipo aspirante) per ottenere un flusso d'aria più laminare.

Misurare la velocità di rotazione del motore o dell'aerogeneratore è importante nell'ingegneria dell'energia eolica. Utilizzeremo un semplice circuito a sensore optoelettronico, come mostrato di seguito, per misurare la frequenza di rotazione del motore. Il sensore ottico è costituito da una coppia di emettitore e rilevatore di luce infrarossa che rileverà una striscia riflettente sull'elica mentre il motore ruota (Figura 4).

**Istruzioni e avvertenze:**

- **A.** Collegare il circuito del foto-sensore come mostrato nella Figura 4.
- **B.** **AVVERTENZA:** Si prega di fare attenzione ai connettori a coccodrillo sulla batteria per l'optosensore: sono piuttosto fragili.
- **C.** **AVVISO:** Se non hai bisogno di leggere la frequenza del motore, scollega la batteria per evitare di scaricarla.
- **D.** **AVVISO:** Se devi leggere la tensione proveniente dall'alimentatore, puoi utilizzare un DMM (multimetro digitale) per ottenere un maggior numero di cifre significative.
- **E.** **ATTENZIONE:** se si utilizza il DMM come amperometro, fare attenzione al limite di portata. Se si fa bruciare il fusibile del DMM, viene fornito un solo ricambio.

![[APhO_2013_exp_p4_f1.png]]
*Figura 4. Collegamento dell'uscita del fotosenore al DMM #1, che funziona come voltmetro o frequenzimetro.*

**[B.1]** In assenza di alimentazione al motore, imposta il DMM n. 1 in modalità voltmetro (contrassegnata con V sul DMM) e ruota la ventola manualmente e lentamente: vedrai che la tensione varia. Traccia approssimativamente il segnale dell'optosensore in funzione della rotazione delle pale (o del tempo). Indica il periodo del segnale. [0.8 pt]

La velocità del vento all'interno del tunnel è determinata principalmente dalla frequenza di rotazione ($f_M$) del motore del generatore eolico. La relazione tra la velocità del vento (misurata al centro del tunnel) e la frequenza del motore è stata misurata come mostrato nella Figura 5 qui sotto e segue una semplice relazione lineare:

$$
v = 0.0873\ \text{meter} \times f_M \tag{4}
$$

![[APhO_2013_exp_p5_f1.png]]
*Figura 5. Velocità del vento (al centro della galleria) in funzione della frequenza di rotazione della ventola del motore.*

**[B.2]** Il ventilatore a motore presenta un'efficienza meccanica piuttosto fissa (rapporto tra la potenza eolica $P_W$ generata e la potenza elettrica in ingresso al ventilatore a motore $P_M$) per la tensione nominale: $3\ \text{V} < V_M < 12\ \text{V}$. Tale efficienza meccanica è data da $\eta_M = P_W/P_M$. Esegui un esperimento per determinare l'efficienza meccanica $\eta_M$ e il fattore di potenza $n$ per la potenza eolica $P_W$ nell'Eq. 1. Disegna uno schizzo del tuo schema di collegamento. [2,4 pt]

#### [C] Anemometro a palla da ping pong [3.5 pt]

La misurazione della velocità del vento è un'attività metrologica primaria nell'ingegneria dell'energia eolica. Indagheremo un metodo molto semplice per misurare la velocità del vento utilizzando un pendolo a sfera da ping pong, come mostrato nella Figura 6.

![[APhO_2013_exp_p5_f2.png]]
*Figura 6. Esperimento con anemometro a palline da ping pong.*

Il principio di funzionamento è molto semplice: il vento eserciterà una forza di trascinamento e devierà il pendolo da ping pong di un angolo $\theta$. Questa forza di trascinamento è data da:

$$
F_D = \frac{1}{2}\,C_D\,\rho_A\,A_B\,v^{\,m} \tag{5}
$$

dove $C_D$ è il coefficiente di resistenza dell'oggetto, $\rho_A$ è la densità del fluido (aria), $A_B$ è la sezione trasversale della pallina da ping pong, $v$ è la velocità della pallina rispetto al fluido e $m$ è il fattore di potenza. La massa della pallina da ping pong $m_B$ (in grammi) è indicata sulla pallina come mostrato nella Figura 6(c). Per altri dati, si rimanda a Costanti e dati a pag. 2.

**Istruzioni e avvertenza:**

- **A.** Inserisci il filo del pendolo nella fessura con la riga stampata, come mostrato nella Figura 6(d). Posiziona la palla da ping pong al centro del tunnel. La riga stampata ti aiuta a calcolare l'angolo di deviazione $\theta$.
- **B.** **ATTENZIONE:** Il giunto tra la filettatura e la palla da ping pong è fragile. Si prega di procedere con delicatezza.
- **C.** **AVVISO:** Assicurarsi che il pendolo da ping pong si muova liberamente.
- **D.** **AVVISO:** Se non hai bisogno di leggere la frequenza del motore, scollega la batteria da 9 V per evitare di esaurirne la carica.

**[C.1]** Relaziona la velocità del vento $v$ in funzione dell'angolo di deviazione $\theta$. Disegna il diagramma delle forze. Esprimi la risposta in termini, tra gli altri, della densità di massa dell'aria ($\rho_A$) e della massa della palla da ping pong ($m_B$). [0,7 punti]

**[C.2]** Esegui un esperimento per determinare $C_D$ e $m$. [2,8 punti]

#### [D] Anemometro a filo caldo [6.7 pt]

L'anemometro a pallina da ping pong che abbiamo appena studiato non è davvero adatto per applicazioni pratiche che di solito richiedono una lettura elettrica. Pertanto, esamineremo un altro metodo per misurare la velocità del vento: l'anemometro a filo caldo (HWA). L'HWA utilizza un filamento che si riscalda quando vi si fa passare una corrente elettrica. Quando soffia il vento, questo induce una convezione forzata che sottrae calore al filamento, cosicché la temperatura (e quindi la resistenza) del filamento diminuirà, come mostrato nella Figura 7 (a meno che non venga compensata aumentando la potenza elettrica). Questo fenomeno può essere sfruttato per misurare la velocità del vento. In questo esperimento studieremo le caratteristiche del filo caldo in relazione alla variazione della velocità del vento.

![[APhO_2013_exp_p6_f1.png]]
*Figura 7. Anemometro a filo caldo con vento che soffia verso il piano.*

Utilizziamo un filamento metallico (di tungsteno) proveniente da una comune lampadina, la quale viene intenzionalmente rotta per mettere a nudo il filamento. Per una piccola variazione di temperatura, la resistenza del filamento segue una relazione lineare:

$$
R_w = R_0\,[1 + \alpha\,(T_w - T_0)] \tag{6}
$$

dove $R_w$ è la resistenza del filamento alla temperatura $T_w$, $R_0$ è la resistenza alla temperatura $T_0$ e $\alpha$ è il coefficiente termico di resistenza. Per il tungsteno, il valore è $\alpha = 4.5\times10^{-3}\ /^{\circ}\text{C}$.

Ora considereremo il trasferimento di calore tra il filamento e l'ambiente circostante, il quale può avvenire per convezione naturale (senza fonte esterna di vento/movimento del fluido), per convezione forzata (con fonte esterna di disturbo), per conduzione (principalmente verso il supporto e la base del filamento) e per irraggiamento.

Si consideri il caso in cui il filamento venga riscaldato da una sorgente di potenza esterna, ad esempio da una corrente elettrica, e trasferisca il calore all'ambiente circostante tramite tutti i processi sopra indicati. Dopo che il sistema ha raggiunto l'equilibrio, il bilancio di potenza può essere espresso come:

$$Q_{input} = Q_{\text{forced convection}} + Q_{\text{natural convection}} + Q_{\text{conduction}} + P_{\text{radiation}},$$

$$
V_W\,I_W = h'\,A_W\,(T_W - T_0) + Q_{nc} + Q_{\text{conduction}} + A_W\,\sigma\,\varepsilon\,(T_W^4 - T_0^4) \tag{7}
$$

dove $A_W$ è l'area superficiale del filamento, $T_0$ è la temperatura della stanza/dell'ambiente circostante (presumibilmente la temperatura iniziale del filamento), $\sigma$ è la costante di Stefan-Boltzmann, $\varepsilon$ è l'emissività e $h'$ è il coefficiente di trasferimento di calore per convezione forzata.

Per la convezione forzata del filamento del filo caldo, il processo di convezione forzata può essere espresso mediante la legge di King: $h' = a' + b\,v^{\,c}$, dove $a'$ e $b$ sono costanti e $c$ è il fattore di potenza della velocità del vento. La lunghezza del filamento è molto maggiore della sua larghezza; pertanto, il trasferimento di calore per conduzione può essere trascurato. Per una piccola differenza di temperatura ($T_w \sim T_0$), $T_w^4 - T_0^4 \sim T_0^3\,(T_w - T_0)$, quindi il trasferimento di calore per irraggiamento può essere espresso come $4\,A_W\,\sigma\,\varepsilon\,T_0^3\,(T_W - T_0) \to k\,(T_W - T_0)$ e $Q_{nc}$ può essere considerato costante. Dopo aver tenuto conto di tutto ciò, possiamo riscrivere l'Eq. (6) come:

$$
V_W\cdot I_W = (a + b\,v^{\,c})\,(T_W - T_0) \tag{8}
$$

con $a = a' + Q_{nc}/(T_w - T_0) + 4\,A_W\,\sigma\,\varepsilon\,T_0^3$.

Ora condurremo degli esperimenti per determinare il valore di $b/a$ e $c$ con due metodi diversi: il filo caldo a temperatura costante e il filo caldo con corrente costante che vi scorre attraverso.

Montare il filamento del filo caldo su una barra d'acciaio come mostrato nella Figura 8(a) e introdurlo all'interno della galleria del vento attraverso il foro (è possibile ruotare la galleria del vento). Quando si inserisce il filo caldo nella galleria del vento, assicurarsi di aver scelto l'orientamento corretto: la sezione trasversale più grande del filamento del filo caldo è perpendicolare al flusso d'aria, vedi Figura 8(b). **AVVERTENZA:** Si prega di non toccare il filamento.

![[APhO_2013_exp_p8_f1.png]]
*Figura 8. (a) Filamento del filo caldo. (b) Filamento del filo caldo nella galleria del vento.*

I due esperimenti richiedono un certo circuito elettronico per essere eseguiti; tale circuito ci forniamo in una scatola elettronica, vedi la Figura 9 qui sotto. Per eseguire ciascuno degli esperimenti, ti servirà solo un lato del circuito. Sulla parte superiore della scatola c'è un piccolo interruttore per passare dall'uno all'altro lato; i due lati sono contrassegnati come CTA (Anemometro a temperatura costante) e CCA (Anemometro a corrente costante).

![[APhO_2013_exp_p8_f2.png]]
*Figura 9. (a) Scatola elettronica a filo caldo. (b) Circuito dell'anemometro a temperatura costante (CTA). (c) Circuito dell'anemometro a corrente costante (CCA).*

![[APhO_2013_exp_p9_f1.png]]
*Figura 10. (a) Configurazione dell'anemometro a temperatura costante (CTA) a sinistra. (b) Configurazione dell'anemometro a corrente costante (CCA) a destra.*

##### [D.1] Metodo della temperatura costante [3,2 punti]

Il metodo della temperatura costante viene attuato mantenendo costante la temperatura del filo caldo (e quindi la sua resistenza) per diverse velocità del vento. Per ottenere ciò, utilizziamo un ponte di Wheatstone con un resistore variabile (POT) collegato in parallelo al filo caldo, al fine di bilanciare il ponte come mostrato nella Figura 9(b).

Innanzitutto bilanciamo il ponte regolando il potenziometro (POT) per portare $V_{CALIBRATION}$ a zero. Quando la velocità del vento aumenta, $R_W$ diminuisce e il ponte perde l'equilibrio. Per ripristinare $R_W$ e riequilibrare il ponte, dobbiamo aumentare $V_W$ (aumentando $V_{INPUT}$) per incrementare la dissipazione di potenza.

Nell'esperimento a temperatura costante si utilizza la seguente formula:

$$
\frac{V_W^2}{R_W} = (a + b\,v^{\,c})\,(T_w - T_0) \tag{9}
$$

con $V_W$ e $R_W$ che rappresentano il potenziale e la resistenza ai capi del filo caldo. Non misuriamo il potenziale del filo caldo; misuriamo invece la caduta di potenziale attraverso il ponte di Wheatstone ($V_{INPUT}$). Con questa sostituzione, l'Eq. 9 sopra può essere riscritta come:

$$
V_{INPUT}^2 = A + B\,v^{\,c} \tag{10}
$$

**[D.1.1]** Trova un'espressione per $A$ e $B$. [0.4 pt]

L'Eq. 10 può essere riscritta in forma lineare, che si può utilizzare nella regressione lineare:

$$
y = \ln\frac{b}{a} + c\,\ln v \tag{11}
$$

**[D.1.2]** Che cos'è $y$? [0,3 pt]

**[D.1.3]** Esegui l'esperimento e ottieni $b/a$ e $c$! [2.5 pt]

**Istruzioni e avvertenza:**

- **A.** Passare la scatola elettronica alla modalità di temperatura costante (CTA).
- **B.** Collegare i fili e le prese secondo la Figura 9(b) e la Figura 10(a). Utilizzare la sorgente di tensione variabile da 9 V dell'alimentatore per la scatola elettronica del filo caldo.
- **C.** **AVVERTENZA:** Si prega di fare attenzione a non toccare e danneggiare il filamento del filo caldo. Se si danneggia il filo caldo, per l'intero esperimento verrà fornito un solo filo caldo di ricambio.
- **D.** Controlla attentamente che tutte le connessioni siano corrette e assicurati che tutte le manopole dell'alimentatore siano ruotate completamente in senso antiorario (a sinistra) prima di accenderlo.
- **E.** Accendi l'alimentatore e aumenta lentamente la tensione applicata alla cassetta elettronica fino a circa 1 V. Successivamente, devi regolare il potenziometro del ponte di Wheatstone in modo che $V_{CALIB}$ sia zero. Prima che soffi il vento, regola il potenziometro in modo che $V_{CALIB}$ sia zero. In queste condizioni, il ponte è detto bilanciato.
(f) Una volta bilanciato, non è necessario variare la resistenza con il potenziometro per le misurazioni successive. (g) **AVVERTENZA:** quando non c'è vento, non utilizzare una tensione superiore a 2 V: si potrebbe danneggiare il filo caldo. Il filo caldo si danneggia se si arrossa. Ricorda: per l'intero esperimento è consentito utilizzare un solo filo caldo di ricambio. (h) Aumenta la velocità del vento e regola $V_{INPUT}$ in modo che il ponte sia di nuovo bilanciato, cioè che la resistenza del filo caldo sia tornata al valore iniziale. (i) Ripeti il passaggio (h) finché non hai dati sufficienti. Registra i tuoi dati sul foglio delle risposte e traccia il grafico per determinare $b/a$ e $c$. (j) **AVVERTENZA:** non ridurre la potenza fornita al motore prima di disattivare l'alimentazione del filo caldo. In caso contrario, il filo caldo si surriscalderà e potrebbe danneggiarsi. Ricorda: per l'intero esperimento è consentito utilizzare un solo filo caldo di ricambio.

##### [D.2] Metodo della corrente costante [3,5 punti]

L'esperimento a corrente costante viene eseguito mantenendo costante la corrente che attraversa il filo caldo, mediante la scatola elettronica che funge da sorgente di corrente costante. La corrente può essere regolata agendo sul potenziometro presente sulla scatola.

Per l'esperimento a corrente costante si utilizza la seguente formula:

$$
\frac{V_W}{I_W} = \frac{R_0 + \alpha\,R_0\,(R_W - R_0)}{a + b\,v^{\,c}} \tag{12}
$$

che si ottiene dall'Eq. 8 con la seguente sostituzione:

$$T_w - T_0 = \frac{R_w - R_0}{\alpha\,R_0}.$$

In questo esperimento, dobbiamo prima misurare $R_0$; ciò si fa quando non c'è vento ($v = 0$). L'Eq. (12) può essere riscritta come:

$$
\frac{R_W\,V_W}{I_W} = R_0 + k\,V_W \tag{13}
$$

**[D.2.1]** Trova un'espressione per $k$. [0.2 pt]

**[D.2.2]** Esegui un esperimento per determinare il valore di $R_0$. [1,2 punti]

**Istruzioni e avvertenze:**

- **A.** Passare la cassetta elettronica alla modalità di corrente costante (CCA).
- **B.** Collegare i fili e le prese secondo la Figura 9(c) e la Figura 10(b). Controllare accuratamente che i collegamenti siano corretti e assicurarsi che tutte le manopole dell'alimentatore siano girate completamente in senso antiorario (a sinistra) prima di accenderlo.
- **C.** **AVVERTENZA:** non utilizzare una corrente superiore a 180 mA, poiché si potrebbe danneggiare il filo caldo. Il filo caldo è danneggiato se diventa incandescente. Ricorda: è consentita la sostituzione di un solo filo caldo.
- **D.** Accendi l'alimentatore e aumenta lentamente la tensione o la corrente destinata al filo caldo.
- **E.** Si noti che è possibile limitare la corrente nel filo caldo regolando il potenziometro presente sulla scatola (ossia, la corrente e la tensione ai capi del filo caldo non aumenteranno nemmeno quando si aumenta la tensione dell'alimentatore). Si suggerisce di impostare a 7,5 V la tensione fornita dall'alimentatore, così da avere una tensione di funzionamento stabile per la scatola elettronica.
(f) Assicurarsi che il DMM utilizzato per misurare la corrente funzioni correttamente, cioè che la lettura non sia zero. Il circuito di misura della corrente di un DMM è protetto da un fusibile. Se il fusibile è interrotto, il DMM sembrerà comunque funzionare, ma la misura della corrente risulterà sempre zero. (g) Registrare la corrente e la tensione ai capi del filo caldo. (h) Ripetere il passo (g) finché non si dispone di dati sufficienti. Registrare i propri dati sul foglio delle risposte e tracciare il grafico per determinare $k$ e $R_0$.

Ora siamo pronti a determinare $b/a$ e $c$ come nel caso della temperatura costante. Riscrivere l'Eq. 12 nella seguente forma:

$$
y = \ln\frac{b}{a} + c\,\ln v \tag{14}
$$

**[D.2.3]** Che cos'è $y$ in questo caso? [0.2 pt]

**[D.2.4]** Esegui un esperimento per determinare $b/a$ e $c$. [1.9 pt]

**Istruzioni e avvertenze:**

- **A.** Prima di accendere l'alimentatore, assicurati che tutte le manopole siano girate completamente al minimo (a sinistra). Accendi l'alimentatore e aumenta lentamente la tensione/la corrente destinata al filo caldo.
- **B.** Regola il potenziometro sulla corrente di funzionamento desiderata. **ATTENZIONE:** non utilizzare una corrente superiore a 180 mA, potresti danneggiare il filo caldo. Il filo caldo è danneggiato se si arrossa. Ricorda: è consentita una sola sostituzione del filo caldo.
- **C.** Aumenta la tensione del generatore eolico a motore per generare vento.
- **D.** Registrare la corrente e la tensione ai capi del filo caldo per questa velocità del vento.
- **E.** Riaddatta la velocità del vento e ripeti il passaggio (d) finché non avrai dati sufficienti.
(f) Registra i tuoi dati sul foglio delle risposte e traccia il tuo grafico per determinare $b/a$ e $c$.

#### [E] Turbina eolica [5.6 pt]

![[APhO_2013_exp_p12_f1.png]]
*Figura 11. Configurazione sperimentale della turbina eolica.*

Esploreremo la fisica della turbina eolica e indagheremo la sua efficienza di conversione della potenza. In questo esperimento utilizziamo un semplice motore a corrente continua che funge da turbina eolica, convertendo la potenza meccanica del rotore in potenza elettrica.

Un fattore che determina l'efficienza di una turbina eolica è il carico esterno. In questo esperimento, indagheremo il carico che genera la massima efficienza per una turbina eolica, utilizzando un filo resistivo di nichel-cromo (nichrome) per simulare un carico a bassa resistenza (< 2 ohm). Questo carico può essere modificato variando la lunghezza del filo. Utilizzare le pinze a coccodrillo per mettere in contatto il filo.

Un parametro chiave che influisce sull'efficienza della turbina eolica è il rapporto di velocità delle estremità delle pale (TSR), definito come:

$$
\text{TSR} = \frac{\Omega\,R}{v} \tag{15}
$$

dove $\Omega$ è la velocità angolare della pala, $R$ è il raggio dell'area spazzata dalla pala e $v$ è la velocità del vento che incide sul rotore all'estremità della pala. Si assume che la velocità del vento sia uniforme sull'intera sezione trasversale del tunnel.

La turbina motrice presenta un circuito interno equivalente come mostrato di seguito. Quando il motore ruota, una bobina rotante genera una tensione di forza elettromotrice (fem). Vi è una resistenza serie efficace $R_M$, che è la somma della resistenza della bobina del rotore all'interno del motore. $R_M$ è piccola ma non trascurabile (< 2 $\Omega$). Pertanto, il motore reale può essere modellato come un motore ideale (la cui bobina non ha resistenza) più una resistenza serie $R_M$, come mostrato di seguito.

![[APhO_2013_exp_p13_f1.png]]
*Figura 12. Il circuito equivalente del motore (turbina eolica).*

**[E.1]** Determinare la resistenza serie interna della turbina del motore $R_M$. Si noti che il contatto mobile tra il rotore e la spazzola dello statore del motore a corrente continua (vedi Figura 12) può introdurre una resistenza aggiuntiva che varia in funzione della posizione della pala della turbina. [0,4 pt]

**[E.2]** Determinare la resistenza per unità di lunghezza del filo di nicromo, $\lambda_R$ (in $\Omega/\text{m}$). Si noti che l'intervallo di resistenza del filo di nicromo è basso (< 7 ohm), paragonabile alla resistenza del cavo del multimetro digitale (DMM). [1.2 pt]

Se hai bisogno di una sorgente di corrente costante, puoi utilizzare la scatola elettronica a filo caldo in modalità anemometro a corrente costante (CCA). Se devi usare un amperometro, utilizza il DMM n. 2 o n. 3 e fai attenzione a non superare la portata o a non far saltare il fusibile.

**Istruzioni:**

- **A.** Collocare la turbina all'interno della galleria del vento. Per prima cosa, far passare dall'interno della galleria del vento, attraverso il foro piccolo sulla parte superiore della galleria stessa, le prese banana e coccodrillo della turbina. Quindi inserire nel foro la barra d'acciaio montata (utilizzare quella per il filo caldo) e posizionare la turbina all'estremità della barra; vedere la Figura 11.
- **B.** In questo esperimento, dovrai misurare due frequenze: la frequenza del generatore eolico (per ottenere la velocità del vento) e la frequenza della turbina eolica. Puoi farlo combinando il collegamento come mostrato nella Figura 13(a). Puoi usare la pinza coccodrillo nera per passare dalla lettura relativa al generatore eolico a quella relativa alla turbina eolica.
- **C.** Collegare il filo di nicromo come carico alla turbina del motore utilizzando morsetti a coccodrillo. È possibile misurare separatamente la tensione ai capi della sezione del filo semplicemente collegando il voltmetro alle due estremità del filo di nicromo, come mostrato nella Figura 13(b).

![[APhO_2013_exp_p14_f1.png]]
*Figura 13. (a) Collegamento per leggere due frequenze. (b) Collegamento al filo di nicromo come carico. Si noti che il voltmetro è collegato a entrambe le estremità del filo di nicromo.*

**[E.3]** Esegui un esperimento per determinare il carico ottimale $R_L$ per il trasferimento di potenza massimo. Traccia il grafico della potenza fornita a $R_L$ in funzione di $R_L$ o della lunghezza del nicromo $l$. Cosa ci si aspetta teoricamente per $R_L$? [2.4 pt]

L'efficienza della turbina eolica $\eta_{WT}$ è definita come il rapporto tra la potenza fornita al carico $R_L$ e la potenza eolica disponibile $P_W$.

**[E.4]** Utilizzando il carico ottimale $R_L$ individuato sperimentalmente in E.3, traccia il grafico di $\eta_{WT}$ in funzione di TSR. [1,6 pt]

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/14_eGV1_sBHoAczp4XCgmXi1UsUU_3sP9/view)
**Topic:** [[Fluid Mechanics]], [[Circuits]]
**Metodi:** [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Graph Linearization (metodo)|Graph Linearization]], [[Conservation of Energy (metodo)|Conservation of Energy]], [[Dimensional Analysis (metodo)|Dimensional Analysis]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Measurement & Instrumentation (competenza)|Measurement & Instrumentation]], [[Graph Linearization (competenza)|Graph Linearization]], [[Curve Fitting (competenza)|Curve Fitting]]
**Objects:** [[Ball (object)|Ball]], [[Pendulum (object)|Pendulum]], [[Wire (object)|Wire]]
