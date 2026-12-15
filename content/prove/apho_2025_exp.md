---
title: APhO 2025 — Sperimentale
tipo: prova
tags:
  - kg/prova
  - paese/asia
  - comp/APhO
description: >-
  APhO 2025 — Sperimentale: 1 quesito (Asia, Internazionale). Argomenti
  principali: Circuits, Electromagnetic Induction.
---
<div class="atom-reader" data-prova="apho_2025_exp"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="APhO 2025 — Sperimentale — Quesito 1" data-tags="kg/prova,paese/Asia,comp/APhO,topic/electromagnetic-induction,argomento/elettromagnetismo,difficolta/4,multidisciplina/multi,object/coil,object/capacitor,object/resistor,topic/circuits"></span>

<div class="qlang-switch" data-default="en"></div>



### Physics of Induction Cooking

#### A. Introduction

![[_attachments/APhO_2025_exp/APhO_2025_exp_p1_f1.png]]
*Figure 1. An induction cooker.*

This problem presents a very interesting kitchen physics: an induction cooker. Such a device consists mainly of a coil, which is driven by an alternating current that heats up a metal pan above it. It is a modern alternative for cooking that provides several benefits such as a safer cooking environment (no fire or flammable gas involved), cleaner utensils (no soot), faster cooking and is more environmentally friendly (can be powered by renewable electricity). In this experiment, we will explore the basic fascinating physics of an induction cooker.

There are three parts in the experiment. Firstly, we will measure the coil's inductance ($L$) and its internal resistance ($R_L$). Secondly, we will investigate the skin-depth phenomena in metals, which is important for induction cooking. Thirdly, we will determine the specific heat capacity ($c$) of different metal pans and their effective load resistance ($R_{\text{LOAD}}$).

#### B. Experimental Components

![[_attachments/APhO_2025_exp/APhO_2025_exp_p2_f1.png]]
*Figure 2. Experimental setup. The components are described in the list below.*

1. Function generator (FG) (operating frequency: $20\ \text{Hz}$ to $100\ \text{kHz}$).
2. Digital oscilloscope "Zoyi" + BNC cable probe (1 pc).
3. Identical coil mounted on a plastic base (2 pcs).
4. Stopwatch (1 pc).
5. Banana to banana-jack cables, two pairs (4 pcs).
6. Banana jack to pin cables, two pairs (4 pcs).
7. Yellow metal resistor "$R_1$" ($1\ \Omega$, $100\ \text{W}$), mounted on a black box (1 pc).
8. Black box with four female banana jack sockets (1 pc).
9. Capacitors $470\ \text{nF}$ (brown), $470\ \mu\text{F}$, $1000\ \mu\text{F}$, $2200\ \mu\text{F}$ (dark blue cylinders) (1 pc each).
10. M3 Allen (L) key (1 pc).
11. Aluminium "pan" with NTC (negative temperature coefficient) thermistor attached, size $= 2\ \text{cm} \times 2\ \text{cm}$, thickness $= 0.73\ \text{mm}$ (1 pc). Both surfaces appearance: silvery / silvery.
12. Stainless steel SS410 "pan" with NTC thermistor attached, size $= 2\ \text{cm} \times 2\ \text{cm}$, thickness $= 0.76\ \text{mm}$ (1 pc). Both surfaces appearance: mirror-like / mirror-like.
13. Aluminium plates, size $= 2.7\ \text{cm} \times 4.6\ \text{cm}$, thickness $= 0.73\ \text{mm}$, relative magnetic permeability $\mu_r = 1$ (5 pcs). Both surfaces appearance: silvery / silvery.
14. Copper plates, size $= 2.7\ \text{cm} \times 4.6\ \text{cm}$, thickness $= 0.71\ \text{mm}$, relative magnetic permeability $\mu_r = 1$ (5 pcs). Both surfaces appearance: orange-red / orange-red.
15. Stainless steel "SS304" plates, size $= 2.7\ \text{cm} \times 4.6\ \text{cm}$, thickness $= 0.72\ \text{mm}$, relative magnetic permeability $\mu_r = 1$ (4 pcs). Surface appearance: one side mirror, the other dull.
16. Stainless steel "SS410" plates, size $= 2.7\ \text{cm} \times 4.6\ \text{cm}$, thickness $= 0.76\ \text{mm}$, relative magnetic permeability $\mu_r = 700$ (4 pcs). Surface appearance: mirror-like / mirror-like.
17. Charger and USB-C cable for the digital handheld oscilloscope (1 pc).

![[_attachments/APhO_2025_exp/APhO_2025_exp_p3_f1.png]]
*Figure 3. The induction cooker setup, (1): coil pin terminals, (2): clamps, (3): coil#1, (4): coil#2.*

##### Parameters and Constants

| Parameter / Constant | Symbol | Value |
|---|---|---|
| Stefan–Boltzmann | $\sigma_S$ | $5.670 \times 10^{-8}\ \text{W}\,\text{m}^{-2}\,\text{K}^{-4}$ |
| Magnetic permeability in vacuum | $\mu_0$ | $4\pi \times 10^{-7}\ \text{H/m}$ |
| Mass density of Al | $\rho_{\text{Al}}$ | $2700\ \text{kg/m}^3$ |
| Mass density of SS410 | $\rho_{\text{SS410}}$ | $7700\ \text{kg/m}^3$ |
| Emissivity of Al | $e_{\text{Al}}$ | $0.65$ |
| Emissivity of SS410 | $e_{\text{SS410}}$ | $0.8$ |

> **NOTE:**
> 1. Please read section D: "Equipment Operating Procedures".
> 2. In all experiments we need a capacitor $C$ to form a series RLC circuit configuration, because without a capacitor (i.e. only RL configuration) the coil could become very hot.
> 3. In all experiments error analysis is not required.
> 4. For all experiments, please set the Function Generator's "Waveform" selection to the "Sine" function.
> 5. Limit the current to the coil at maximum approximately $2\ \text{A-peak}$.
> 6. For the digital oscilloscope, the "oscilloscope" mode is used to measure voltage, frequency and view the waveforms. The "multimeter" mode is used to measure resistance.
> 7. You can connect the oscilloscope probe (item #2) to a banana-to-banana cable (#5) to make it easier to connect to various "banana" terminals.

#### C. The Experiment

##### C.1 Experiment #1: Characterisation of the induction coil (4.5 pts)

The first key component in the induction cooker is the coil. In this experiment we will measure the self inductance ($L$) of coil#1 (the top coil) as shown in Fig. 3b. This coil can be modeled as an ideal inductor $L$ in series with an internal coil resistance $R_L$.

We will use a series RLC circuit with the yellow metal resistor $R_1$, coil#1 and a capacitor. There are four different capacitors. Please note that the Function Generator (FG) output voltage might vary as you change the frequency, as the load impedance may change.

**1.1** *(0.4 pt)* — Sketch your circuit and label all the relevant parts. The resistance from all cables ($R_C$), which contributes to the total resistance ($R_{\text{TOT}}$) in the circuit, is not negligible. Determine $R_C$ using the ohmmeter.

**1.2** *(1.2 pt)* — Determine the resonance frequency of the RLC circuit with two different capacitors: $C = 470\ \text{nF}$ and $2200\ \mu\text{F}$. Record your experimental data in a table. Plot an appropriate resonance curve and determine $L$.

**1.3** *(0.5 pt)* — We also want to determine the coil resistance $R_L$. You might notice that the resonance data of one capacitor is insufficient to determine $L$ accurately. Therefore, develop an alternative linear equation model so you can extract both $L$ and $R_L$ from the series RLC experiment.

**1.4** *(1.4 pt)* — Perform the experiment for the other two capacitors: $C = 470\ \mu\text{F}$ and $1000\ \mu\text{F}$. Record your data. Analyze all four RLC datasets using your new model. Focus on the appropriate range of frequencies and plot appropriate graphs.

**1.5** *(1.0 pt)* — Determine $R_L$ and $L$ for all experiments with the four capacitors. Calculate their averages.

##### C.2 Experiment #2: Mutual Induction and Skin Depth (8.1 pt)

> **NOTE:**
> 1. In this experiment #2 please use a series RLC circuit with $C = 1000\ \mu\text{F}$ to drive the coil.
> 2. If the voltage signal is too low for the digital oscilloscope, you can: (1) Amplify the signal by 10x by choosing MENU > F4 to toggle "PROBE" between 1x and 10x. (2) Press "HOLD/SAVE" to freeze the display.
> 3. When using the digital oscilloscope to measure voltage, the "VMAX" reading can be inaccurate if there are noise or "spikes". Please read the signal amplitude directly from the waveform.

###### A. Mutual inductance

In this experiment #2 we will use the two coils as shown in Fig. 4, but without any metal plates. First, we will measure the mutual inductance $M$ between both coils. Following Faraday's law, the change in current in the first coil will induce a voltage in the second coil.

**2.1** *(0.4 pt)* — Sketch your experimental setup to determine the mutual inductance between the two coils.

**2.2** *(1.0 pt)* — You need to perform the measurement for the mutual inductance $M$ twice, by reversing the roles of the coils. Perform the measurements, record the data and plot the appropriate graphs for each configuration.

**2.3** *(0.4 pt)* — Determine the mutual inductance $M$ for each configuration.

###### B. Skin depth experiment

![[_attachments/APhO_2025_exp/APhO_2025_exp_p5_f1.png]]
*Figure 4. Skin depth experiment, (1): coil pin terminals, (2): coil#1, (3): metal plates, (4): coil#2.*

The "skin-depth" concept plays an important role in the induction cooker. The "skin-depth" characterizes the penetration depth of the alternating current (AC) induced electromagnetic field into metal. In this experiment we will investigate the skin depth of various metals that can be used as cooking pans. We will investigate its frequency-dependence and measure the electrical conductivity ($\sigma$) of the metals.

We set coil#1 as the primary coil and coil#2 as the secondary coil. Since the total metal thickness ($\sim 3\ \text{mm}$) is small compared to the coil–coil distance ($15\ \text{mm}$), we can assume that the magnetic field at the bottom, near the secondary coil, is approximately constant (if there is no metal).

Following Maxwell's equations, when an oscillating electric or magnetic field penetrates a conductor, the field inside the conductor decreases exponentially with the penetration distance $z$:

$$
B(z) = B_0\, e^{-z/\delta} \cos\!\left(\omega t - z/\delta + \phi\right) \tag{1}
$$

where $B_0$ is the magnetic field amplitude before it enters the conductor, $\delta$ is the "skin depth" and $\phi$ is the phase. Note: we ignore the phase factor $(-z/\delta + \phi)$ in this experiment.

The skin depth in a conductor is given as:

$$
\delta = \sqrt{\frac{\sigma^m f^n}{\pi \mu}} \tag{2}
$$

where $\sigma$ is the electrical conductivity, $f$ is frequency, $\mu = \mu_r \times \mu_0$ is the magnetic permeability, and $m$ and $n$ are power factors which are integers and to be determined in this experiment.

We will perform experiments on four metals: (1) Aluminium, (2) Copper, (3) Stainless steel "SS304" and (4) Stainless steel "SS410". By inserting the metals in between the coils, the voltage in the secondary coil will drop due to magnetic field "shielding" of the eddy current in the metal.

> **Note:** First explore the appropriate range of frequencies that yield significant changes in secondary coil voltage.

**2.4** *(5.5 pt)* — Develop a model with equations and perform the experiment to determine $n$ for each metal (rounded to the nearest integer). Record your data; you may use linear regression to analyze the data as necessary to obtain data points to plot the final graphs for each metal, to get $n$ and $\sigma$ (which will be asked in Q2.6). Identify one metal that does not yield good data due to an extreme value of skin depth, and thus you can ignore it for Q2.5 and Q2.6.

**2.5** *(0.2 pt)* — Using dimensional analysis, deduce the conductivity power factor $m$ from the previous result.

**2.6** *(0.6 pt)* — Determine $\sigma$ for the three metals that yield good data in Q2.4.

##### C.3 Experiment #3, "Cooking": Specific heat capacity and the effective load resistance (7.4 pt)

> **NOTES:**
> 1. In this experiment #3 please use a series RLC circuit with $C = 1000\ \mu\text{F}$ to drive the coil.
> 2. **WARNING:** Please limit the maximum current to the coil to approximately $2\ \text{A-peak}$ to prevent overheating.
> 3. To operate the "induction cooker" please use frequency approximately $f = 40\ \text{kHz}$.

![[_attachments/APhO_2025_exp/APhO_2025_exp_p7_f1.png]]
*Figure 5. The induction cooking experiment setup, (1): coil#1, (2): metal plates, (3): coil#2, (4): NTC.*

In this experiment we will use the Aluminium and the SS410 metal as the "cooking pan". First you will mount the Aluminium "pan" (item #11), clamp it on the top platform and then you flip it upside down as shown in Fig. 5. You will use coil#2, which is well separated from the "pan", so that there is no heat transfer between them by conduction.

Place the setup inside the black box (item #8) so the convection loss is negligible. Since the metal "pan" sits on a plastic platform (a thermal insulator), we also assume no heat loss due to conduction. Thus the only heat loss is due to radiation to the surroundings. The radiation power of a body with temperature $T$ is given as:

$$
P_{RAD} = e A \sigma_S T^4 \tag{3}
$$

where $e$ is the emissivity, $\sigma_S$ is the Stefan–Boltzmann constant and $A$ is the radiating surface area.

We can measure the temperature of the metal "pan" by measuring the resistance of the NTC thermistor (attached), which is given as:

$$
R_{NTC} = R_0\, \exp\!\left[B\left(\frac{1}{T} - \frac{1}{T_0}\right)\right] \tag{4}
$$

where $R_0 = 10\ \text{k}\Omega$ is the nominal resistance at reference temperature $T_0 = 298\ \text{K}$, $B = 3950\ \text{K}$ is a constant, and $T$ is the thermistor temperature (in K).

**3.1** *(0.2 pt)* — Draw a diagram to illustrate how the induction cooker works. Label all physical quantities involved.

**3.2** *(0.5 pt)* — Develop a physical model with equations to determine the specific heat ($c$) of the metal pans.

**3.3** *(1.5 pt)* — Perform an experiment to determine the specific heat of the aluminium pan and plot appropriate graphs. Use coil#2 to heat the pan.

**3.4** *(1.5 pt)* — Repeat Q3.3 for the SS410 "pan".

![[_attachments/APhO_2025_exp/APhO_2025_exp_p8_f1.png]]
*Figure 6. Equivalent model for an induction cooker.*

Finally, we can model the heating of the metal "pan" as if it introduces a "load resistance" $R_{\text{LOAD}}$ to the circuit as shown in Fig. 6. In other words, the coil and metal pan system can be modeled as coil inductance $L$, coil resistance $R_L$ and the "load resistance" $R_{\text{LOAD}}$.

**3.5** *(1.6 pt)* — Develop a model and perform an experiment to determine $R_{\text{LOAD}}$ for the Al "pan". Plot the appropriate data. Suggestion: Perform measurements after approximately 30 sec of applying power to ensure that the coil delivers steady power and so that the heat is distributed more uniformly.

**3.6** *(1.5 pt)* — Repeat Q3.5 for the SS410 "pan".

**3.7** *(0.1 pt)* — Which one works better as a cooking pan? Choose one: (a) Aluminium or (b) SS410.

**3.8** *(0.1 pt)* — What physical parameter plays the most dominant role in the induction heating effect in your choice above? Choose one: (a) Electrical conductivity, (b) Magnetic permeability, (c) Mass density, (d) Specific heat or (e) Thermal conductivity.

**3.9** *(0.4 pt)* — The induction cooking efficiency ($\eta$) is defined as the ratio of power delivered to the plate to the power delivered to the coil. Calculate the efficiency for both metal pans.

#### D. Equipment Operating Procedures

##### D.1. Function Generator Box

![[_attachments/APhO_2025_exp/APhO_2025_exp_p9_f1.png]]
*Figure 7. The function generator box.*

Components:

1. Power LED indicator.
2. Amplitude knob: to adjust the amplitude of the output signal.
3. Frequency range knob: to choose the frequency range.
4. Coarse and fine knobs: to adjust the frequency within the range.
5. Waveform knob: to choose "sine", "triangle" or "square" waveform. In these experiments: **always choose "sine" function**.
6. BNC output before amplification: **not used here**. It is used to monitor the original signal before the amplifier.
7. Output with banana jack terminal.
8. Power socket.
9. Power button: to turn on or off.
10. Fuse box.

##### D.2. Digital Oscilloscope

![[_attachments/APhO_2025_exp/APhO_2025_exp_p10_f1.png]]
*Figure 8. Digital oscilloscope.*

**1. PANEL KEY FUNCTIONS.** These keys allow you to navigate through settings, select functions, and adjust measurements.

1. **F1–F4 keys:** These keys correspond to the function menu displayed at the bottom of the screen.
2. **HOLD/SAVE key:**
   - In oscilloscope mode: Short press: Freeze or resume the waveform display. Long press: save the currently displayed waveform data.
   - In multimeter mode: Short press: Freeze or resume the measurement reading.
3. **MODE key:** To switch between "Oscilloscope" mode or "Multimeter" mode.
4. **POWER key:** Press for $\sim 2$ sec to turn on or off the unit.
5. **AUTO-RANGE key:** To automatically adjust the range.
6. **MENU key:**
   - Press MENU to open the extended system function menu.
   - Use the left/right direction keys to navigate through the expanded menu options.
   - Use F1–F4 keys to customize corresponding system functions.
7. **Direction (Up, Down, Left and Right) keys.** To adjust settings (e.g. voltage, time scale), move cursor position, and navigate through menus.

**2. OSCILLOSCOPE MEASUREMENT MODE:** In oscilloscope mode, the device only measures voltage and displays the waveform as a function of time. This mode can measure voltage signal with very high frequency up to $1\ \text{MHz}$.

1. **Input:** use BNC cable probe (item #2) and connect to the BNC terminal on the top; make sure to lock it by turning it clockwise.
2. **Probe Attenuation Setting:** The probe includes an attenuation switch that affects the signal measurement. It can be set to either X1 or X10.
   **IMPORTANT:** Always ensure the probe's attenuation setting is X1. If necessary, you can adjust the oscilloscope software setting: Press MENU to open the extended menu and press F4 to toggle "PROBE" between X1 and X10.
3. **Oscilloscope Settings:**
   - (a) **Auto Range.** To automatically adjust the vertical and horizontal scales.
   - (b) **Vertical / Horizontal Scale and Position Vertical / Horizontal Scale** Adjustment: Press F1 to select the VOL/TIME menu. Use the Up/Down direction keys to adjust the voltage scale. Use the left/right direction keys to adjust the time scale.
   - (c) **Vertical / Horizontal Position Adjustment:** Press F2 to select the MOVE menu. Use the up/down direction keys to move the waveform vertically. Use Left/Right direction keys to move the waveform horizontally. The trigger cursor will move along with the waveform.
   - (d) **Triggering System Trigger Cursor Setting:** Press F3 to select the TRIG menu. Press up and down direction keys to adjust the trigger position Trigger Mode: Press MENU to expand the pop-up menu, press F2 to the trigger mode. You can select between Auto, Normal, and Single. Trigger Edge: Press MENU to expand the pop-up menu. Press F3 to select the trigger edge mode. You can select between rising edge and falling edge trigger.
   - (e) **Coupling Setting.** Press F4 to switch between AC coupling and DC coupling. For this experiment, use AC coupling only.
   - (f) **Additional tips:** In reading the voltage signal you can obtain the amplitude from the signal waveform on the readout "VPP" (peak-to-peak voltage) or "Vmax" for the maximum voltage or the amplitude. WARNING: Occasionally if there is noise or voltage spikes the "Vmax" reading maybe higher than the actual voltage amplitude. Please verify or use oscilloscope waveform reading for more reliable result.

**3. MULTIMETER MEASUREMENT MODE:** In multimeter mode, the device is used to measure electrical parameters such as voltage and resistance. In AC voltmeter mode it can capture maximal readings with up to 4 significant figures but the frequency is only limited between $40\ \text{Hz}$ to $1\ \text{kHz}$.

1. **Input:** Connect cables with banana jack to the banana input terminal on the front panel.
2. **Measuring voltage:**
   - (a) Press F1 to measure voltage.
   - (b) Press F1 again to toggle between AC and DC voltage ranges (we only use AC voltage mode in this experiment).
   - (c) **NOTE:** For AC voltage measurements in multimeter mode, the frequency range is limited only between $40\ \text{Hz}$ to $1\ \text{kHz}$ range. Please use "Oscilloscope" mode if you want to measure AC voltage with frequency larger than $1\ \text{kHz}$.
3. **Measuring resistance:** Press F2 to measure resistance. If you press F2 again it will cycle through the following modes: resistance, continuity, diode, and capacitance. Make sure to select "resistance" mode.

**4. ADDITIONAL FUNCTIONS:**

1. **Automatic shutdown ("Auto Off"):**
   - (a) Press the MENU key to open the extended system menu.
   - (b) Press F2 to select the automatic shutdown time setting.
   - (c) It is recommended to set it to 15 minutes, to conserve battery power when the device is idle.
2. **Backlight Brightness ("BK Light"):**
   - (a) Press the MENU key to open the extended system menu.
   - (b) Press F3 to adjust the backlight brightness adjustment.

**5. CHARGING THE DIGITAL OSCILLOSCOPE.** To ensure the device is always ready to use, keep track of the battery levels.

1. Battery indicator is displayed at the top right of the display.
2. Charge the handheld oscilloscope using the type-C USB cable and adapter provided.
3. It is not recommended to use the handheld oscilloscope while it is charging, as this may introduce unintended noise.
4. To maintain battery level, we recommend charging the multimeter when it's not in use and also using the automatic shutdown feature.

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1H2lhK7RUFoYdMUcPzFGoOHVoXOFY_Jdh/view)
**Topic:** [[Electromagnetic Induction]], [[Circuits]]
**Metodi:** [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Faraday's Law of Induction (metodo)|Faraday's Law of Induction]], [[Graph Linearization (metodo)|Graph Linearization]], [[Curve Fitting (metodo)|Curve Fitting]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Measurement & Instrumentation (competenza)|Measurement & Instrumentation]], [[Curve Fitting (competenza)|Curve Fitting]], [[Graph Linearization (competenza)|Graph Linearization]]
**Objects:** [[Coil (object)|Coil]], [[Capacitor (object)|Capacitor]], [[Resistor (object)|Resistor]]


<div class="qlang-split" data-lang="it"></div>

### Fisica della cottura a induzione

#### A. Introduzione

![[_attachments/APhO_2025_exp/APhO_2025_exp_p1_f1.png]]
*Figura 1. Una cucina a induzione.*

Questo problema presenta una fisica della cucina molto interessante: una cucina a induzione. Un dispositivo del genere è costituito principalmente da una bobina, alimentata da una corrente alternata che riscalda una padella metallica posta sopra di essa. Si tratta di un'alternativa moderna per cucinare, che offre diversi vantaggi, come un ambiente di cottura più sicuro (senza fuoco né gas infiammabili), utensili più puliti (senza fuliggine), una cottura più rapida e una maggiore sostenibilità ambientale (può essere alimentata da elettricità proveniente da fonti rinnovabili). In questo esperimento esploreremo la fascinante fisica di base di una cucina a induzione.

L'esperimento si compone di tre parti. Innanzitutto, misureremo l'induttanza della bobina ($L$) e la sua resistenza interna ($R_L$). In secondo luogo, esamineremo i fenomeni di profondità di penetrazione nella pelle nei metalli, che sono importanti per la cottura a induzione. In terzo luogo, determineremo la capacità termica specifica ($c$) di diverse padelle metalliche e la loro resistenza di carico efficace ($R_{\text{LOAD}}$).

#### B. Componenti sperimentali

![[_attachments/APhO_2025_exp/APhO_2025_exp_p2_f1.png]]
*Figura 2. Configurazione sperimentale. I componenti sono descritti nell'elenco sottostante.*

1. Generatore di funzioni (FG) (frequenza di funzionamento: da $20\ \text{Hz}$ a $100\ \text{kHz}$).
2. Oscilloscopio digitale "Zoyi" + sonda con cavo BNC (1 pz).
3. Bobina identica montata su una base in plastica (2 pezzi).
4. Cronometro (1 pz).
5. Cavi banana-banana-jack, due coppie (4 pezzi).
6. Cavi da banana jack a pin, due coppie (4 pezzi).
7. Resistore in metallo giallo "$R_1$" ($1\ \Omega$, $100\ \text{W}$), montato su una scatola nera (1 pz).
8. Scatola nera con quattro prese banana femmina (1 pz).
9. Condensatori $470\ \text{nF}$ (marrone), $470\ \mu\text{F}$, $1000\ \mu\text{F}$, $2200\ \mu\text{F}$ (cilindri blu scuro) (1 pezzo ciascuno).
10. Chiave a brugola M3 (L) (1 pz).
11. "Padella" in alluminio con termistore NTC (coefficiente di temperatura negativo) attaccato, dimensioni $= 2\ \text{cm} \times 2\ \text{cm}$, spessore $= 0.73\ \text{mm}$ (1 pz). Aspetto di entrambe le superfici: argenteo / argenteo.
12. "Padella" in acciaio inossidabile SS410 con termistore NTC fissato, dimensioni $= 2\ \text{cm} \times 2\ \text{cm}$, spessore $= 0.76\ \text{mm}$ (1 pz). Aspetto di entrambe le superfici: speculare / speculare.
13. Piastre di alluminio, dimensioni $= 2.7\ \text{cm} \times 4.6\ \text{cm}$, spessore $= 0.73\ \text{mm}$, permeabilità magnetica relativa $\mu_r = 1$ (5 pezzi). Aspetto di entrambe le superfici: argenteo / argenteo.
14. Piastre di rame, dimensione $= 2.7\ \text{cm} \times 4.6\ \text{cm}$, spessore $= 0.71\ \text{mm}$, permeabilità magnetica relativa $\mu_r = 1$ (5 pezzi). Aspetto di entrambe le superfici: arancione-rosso / arancione-rosso.
15. Piastre in acciaio inossidabile "SS304", dimensioni $= 2.7\ \text{cm} \times 4.6\ \text{cm}$, spessore $= 0.72\ \text{mm}$, permeabilità magnetica relativa $\mu_r = 1$ (4 pezzi). Aspetto superficiale: un lato a specchio, l'altro opaco.
16. Piastre in acciaio inossidabile "SS410", dimensioni $= 2.7\ \text{cm} \times 4.6\ \text{cm}$, spessore $= 0.76\ \text{mm}$, permeabilità magnetica relativa $\mu_r = 700$ (4 pezzi). Aspetto superficiale: speculare / speculare.
17. Alimentatore e cavo USB-C per l'oscilloscopio portatile digitale (1 pezzo).

![[_attachments/APhO_2025_exp/APhO_2025_exp_p3_f1.png]]
*Figura 3. Configurazione della cucina a induzione, (1): morsetti dei pin della bobina, (2): morsetti, (3): bobina n. 1, (4): bobina n. 2.*

##### Parametri e costanti

| Parametro / Costante | Simbolo | Valore |
|---|---|---|
| Stefan–Boltzmann | $\sigma_S$ | $5.670 \times 10^{-8}\ \text{W}\,\text{m}^{-2}\,\text{K}^{-4}$ |
| Permeabilità magnetica nel vuoto | $\mu_0$ | $4\pi \times 10^{-7}\ \text{H/m}$ |
| Densità di massa dell'Al | $\rho_{\text{Al}}$ | $2700\ \text{kg/m}^3$ |
| Densità di massa dell'SS410 | $\rho_{\text{SS410}}$ | $7700\ \text{kg/m}^3$ |
| Emissività dell'Al | $e_{\text{Al}}$ | $0.65$ |
| Emissività dell'SS410 | $e_{\text{SS410}}$ | $0.8$ |

> **NOTA:** > 1. Si prega di leggere la sezione D: "Procedure operative per le apparecchiature". > 2. In tutti gli esperimenti è necessario un condensatore $C$ per formare una configurazione di circuito RLC in serie, poiché senza condensatore (ossia con una configurazione RL soltanto) la bobina potrebbe surriscaldarsi molto. > 3. In tutti gli esperimenti non è richiesta l'analisi degli errori. > 4. Per tutti gli esperimenti, si prega di impostare la selezione "Waveform" del generatore di funzioni sulla funzione "Sine". > 5. Limitare la corrente nella bobina a un massimo di circa $2\ \text{A-peak}$. > 6. Per l'oscilloscopio digitale, la modalità "oscilloscopio" viene utilizzata per misurare la tensione, la frequenza e visualizzare le forme d'onda. La modalità "multimetro" viene utilizzata per misurare la resistenza. > 7. È possibile collegare la sonda dell'oscilloscopio (articolo n. 2) a un cavo banana-banana (n. 5) per facilitare il collegamento a vari terminali "banana".

#### C. L'esperimento

##### C.1 Esperimento n. 1: Caratterizzazione della bobina di induzione (4,5 punti)

Il primo componente chiave della cucina a induzione è la bobina. In questo esperimento misureremo l'autoinduttanza ($L$) della bobina n. 1 (la bobina superiore), come mostrato nella Fig. 3b. Questa bobina può essere modellata come un induttore ideale $L$ in serie con una resistenza interna della bobina $R_L$.

Utilizzeremo un circuito RLC in serie con la resistenza metallica gialla $R_1$, la bobina n. 1 e un condensatore. Ci sono quattro condensatori diversi. Si noti che la tensione di uscita del generatore di funzioni (FG) potrebbe variare quando si modifica la frequenza, poiché l'impedenza del carico potrebbe cambiare.

**1.1** *(0.4 pt)* — Disegna uno schizzo del tuo circuito e etichetta tutte le parti rilevanti. La resistenza di tutti i cavi ($R_C$), che contribuisce alla resistenza totale ($R_{\text{TOT}}$) nel circuito, non è trascurabile. Determina $R_C$ usando l'ohmmetro.

**1.2** *(1.2 pt)* — Determina la frequenza di risonanza del circuito RLC con due condensatori diversi: $C = 470\ \text{nF}$ e $2200\ \mu\text{F}$. Registra i tuoi dati sperimentali in una tabella. Traccia una curva di risonanza appropriata e determina $L$.

**1.3** *(0.5 pt)* — Vogliamo anche determinare la resistenza della bobina $R_L$. Potresti notare che i dati di risonanza di un singolo condensatore non sono sufficienti per determinare $L$ con precisione. Pertanto, sviluppa un modello alternativo basato su equazioni lineari, in modo da poter ricavare sia $L$ sia $R_L$ dall'esperimento RLC in serie.

**1.4** *(1.4 pt)* — Esegui l'esperimento per gli altri due condensatori: $C = 470\ \mu\text{F}$ e $1000\ \mu\text{F}$. Registra i tuoi dati. Analizza tutti e quattro i set di dati RLC utilizzando il tuo nuovo modello. Concentrati sull'intervallo di frequenze appropriato e traccia grafici adeguati.

**1.5** *(1.0 pt)* — Determina $R_L$ e $L$ per tutti gli esperimenti con i quattro condensatori. Calcola le loro medie.

##### C.2 Esperimento n. 2: Induzione mutua e profondità di penetrazione (8,1 pt)

> **NOTA:** > 1. In questo esperimento n. 2, si prega di utilizzare un circuito RLC in serie con $C = 1000\ \mu\text{F}$ per eccitare la bobina. > 2. Se il segnale di tensione è troppo basso per l'oscilloscopio digitale, è possibile: (1) amplificare il segnale di 10x selezionando MENU > F4 per alternare "PROBE" tra 1x e 10x. (2) Premere "HOLD/SAVE" per congelare la visualizzazione. > 3. Quando si utilizza l'oscilloscopio digitale per misurare la tensione, la lettura di "VMAX" può risultare imprecisa in presenza di rumore o "picchi". Si prega di leggere l'ampiezza del segnale direttamente dalla forma d'onda.

###### A. Induttanza mutua

In questo esperimento n. 2 utilizzeremo le due bobine come mostrato nella Fig. 4, ma senza alcuna piastra metallica. Innanzitutto misureremo l'induttanza mutua $M$ tra le due bobine. Secondo la legge di Faraday, la variazione di corrente nella prima bobina indurrà una tensione nella seconda bobina.

**2.1** *(0,4 pt)* — Disegna lo schema del tuo apparato sperimentale per determinare l'induttanza mutua tra le due bobine.

**2.2** *(1.0 pt)* — È necessario effettuare due volte la misurazione dell'induttanza mutua $M$, invertendo i ruoli delle bobine. Eseguite le misurazioni, registrate i dati e tracciate i grafici appropriati per ciascuna configurazione.

**2.3** *(0.4 pt)* — Determinare l'induttanza mutua $M$ per ciascuna configurazione.

###### B. Esperimento sulla profondità di penetrazione

![[_attachments/APhO_2025_exp/APhO_2025_exp_p5_f1.png]]
*Figura 4. Esperimento sulla profondità di penetrazione, (1): morsetti dei pin della bobina, (2): bobina n. 1, (3): piastre metalliche, (4): bobina n. 2.*

Il concetto di "profondità di penetrazione della corrente parassita" svolge un ruolo importante nella cucina a induzione. La "profondità di penetrazione della corrente parassita" caratterizza la profondità di penetrazione, nel metallo, del campo elettromagnetico indotto da corrente alternata (CA). In questo esperimento esamineremo la profondità di penetrazione della corrente parassita di vari metalli che possono essere utilizzati come padelle da cucina. Esamineremo la sua dipendenza dalla frequenza e misureremo la conduttività elettrica ($\sigma$) dei metalli.

Impostiamo la bobina n. 1 come bobina primaria e la bobina n. 2 come bobina secondaria. Poiché lo spessore totale del metallo ($\sim 3\ \text{mm}$) è piccolo rispetto alla distanza tra le bobine ($15\ \text{mm}$), possiamo supporre che il campo magnetico in fondo, vicino alla bobina secondaria, sia approssimativamente costante (se non c'è metallo).

In base alle equazioni di Maxwell, quando un campo elettrico o magnetico oscillante penetra in un conduttore, il campo all'interno del conduttore decresce esponenzialmente con la distanza di penetrazione $z$:

$$
B(z) = B_0\, e^{-z/\delta} \cos\!\left(\omega t - z/\delta + \phi\right) \tag{1}
$$

dove $B_0$ è l'ampiezza del campo magnetico prima che esso entri nel conduttore, $\delta$ è la "profondità di penetrazione" e $\phi$ è la fase. Nota: in questo esperimento si trascura il fattore di fase $(-z/\delta + \phi)$.

La profondità di penetrazione nella pelle in un conduttore è data da:

$$
\delta = \sqrt{\frac{\sigma^m f^n}{\pi \mu}} \tag{2}
$$

dove $\sigma$ è la conduttività elettrica, $f$ è la frequenza, $\mu = \mu_r \times \mu_0$ è la permeabilità magnetica, e $m$ e $n$ sono fattori di potenza, interi e da determinare in questo esperimento.

Condurremo esperimenti su quattro metalli: (1) alluminio, (2) rame, (3) acciaio inossidabile "SS304" e (4) acciaio inossidabile "SS410". Inserendo i metalli tra le bobine, la tensione nella bobina secondaria diminuirà a causa dello "schermamento" del campo magnetico sulle correnti parassite presenti nel metallo.

> **Note:** In primo luogo, esplora l'intervallo di frequenze appropriato che produce variazioni significative nella tensione della bobina secondaria.

**2.4** *(5.5 pt)* — Sviluppa un modello con equazioni e conduci l'esperimento per determinare $n$ per ogni metallo (arrotondato al numero intero più vicino). Registra i tuoi dati; se necessario, puoi utilizzare la regressione lineare per analizzare i dati al fine di ottenere i punti dati da utilizzare per tracciare i grafici finali di ciascun metallo, per ottenere $n$ e $\sigma$ (che saranno richiesti in Q2.6). Identifica un metallo che non fornisce dati validi a causa di un valore estremo della profondità di penetrazione, e pertanto puoi trascurarlo per Q2.5 e Q2.6.

**2.5** *(0.2 pt)* — Utilizzando l'analisi dimensionale, deduci il fattore di potenza della conduttività $m$ dal risultato precedente.

**2.6** *(0.6 pt)* — Determinare $\sigma$ per i tre metalli che forniscono dati validi in Q2.4.

##### C.3 Esperimento n. 3, "Cucina": Calore specifico e resistenza effettiva del carico (7,4 punti)

> **NOTE:** > 1. In questo esperimento n. 3, si prega di utilizzare un circuito RLC in serie con $C = 1000\ \mu\text{F}$ per pilotare la bobina. > 2. **AVVERTENZA:** Si prega di limitare la corrente massima nella bobina a circa $2\ \text{A-peak}$ per evitare il surriscaldamento. > 3. Per far funzionare la "piastra a induzione", si prega di utilizzare una frequenza di circa $f = 40\ \text{kHz}$.

![[_attachments/APhO_2025_exp/APhO_2025_exp_p7_f1.png]]
*Figura 5. Configurazione sperimentale per la cottura a induzione, (1): bobina n. 1, (2): piastre metalliche, (3): bobina n. 2, (4): NTC.*

In questo esperimento utilizzeremo l'alluminio e il metallo SS410 come "padella". Per prima cosa monterete la "padella" in alluminio (articolo n. 11), la fisserete con le morse sulla piattaforma superiore e poi la capovolgerete, come mostrato nella Fig. 5. Utilizzerete la bobina n. 2, che è ben separata dalla "padella", in modo che non vi sia trasferimento di calore per conduzione tra le due.

Collocare il setup all'interno della scatola nera (articolo n. 8) in modo che la perdita per convezione sia trascurabile. Poiché la "padella" metallica poggia su una piattaforma di plastica (un isolante termico), si assume inoltre che non vi siano perdite di calore per conduzione. Pertanto, l'unica perdita di calore è dovuta alla radiazione verso l'ambiente circostante. La potenza radiativa di un corpo a temperatura $T$ è data da:

$$
P_{RAD} = e A \sigma_S T^4 \tag{3}
$$

dove $e$ è l'emissività, $\sigma_S$ è la costante di Stefan-Boltzmann e $A$ è l'area della superficie radiante.

Possiamo misurare la temperatura della "padella" metallica misurando la resistenza del termistore NTC (allegato), che è data da:

$$
R_{NTC} = R_0\, \exp\!\left[B\left(\frac{1}{T} - \frac{1}{T_0}\right)\right] \tag{4}
$$

dove $R_0 = 10\ \text{k}\Omega$ è la resistenza nominale alla temperatura di riferimento $T_0 = 298\ \text{K}$, $B = 3950\ \text{K}$ è una costante e $T$ è la temperatura del termistore (in K).

**3.1** *(0,2 pt)* — Disegna uno schema per illustrare il funzionamento della cucina a induzione. Etichetta tutte le grandezze fisiche coinvolte.

**3.2** *(0.5 pt)* — Sviluppare un modello fisico con equazioni per determinare il calore specifico ($c$) delle padelle metalliche.

**3.3** *(1,5 pt)* — Esegui un esperimento per determinare il calore specifico della padella di alluminio e traccia grafici appropriati. Usa la bobina n. 2 per riscaldare la padella.

**3.4** *(1.5 pt)* — Ripetere la Q3.3 per la SS410 "pan".

![[_attachments/APhO_2025_exp/APhO_2025_exp_p8_f1.png]]
*Figura 6. Modello equivalente per una cucina a induzione.*

Infine, possiamo modellare il riscaldamento della "padella" metallica come se essa introducesse una "resistenza di carico" $R_{\text{LOAD}}$ nel circuito, come mostrato nella Fig. 6. In altre parole, il sistema costituito dalla bobina e dalla padella metallica può essere modellato come induttanza della bobina $L$, resistenza della bobina $R_L$ e "resistenza di carico" $R_{\text{LOAD}}$.

**3.5** *(1.6 pt)* — Sviluppare un modello e condurre un esperimento per determinare $R_{\text{LOAD}}$ per la "padella" in Al. Rappresentare graficamente i dati appropriati. Suggerimento: effettuare le misurazioni dopo circa 30 s dall'applicazione dell'alimentazione, per assicurarsi che la bobina fornisca una potenza costante e che il calore si distribuisca in modo più uniforme.

**3.6** *(1,5 pt)* — Ripeti Q3.5 per il SS410 "pan".

**3.7** *(0,1 pt)* — Quale funziona meglio come padella da cucina? Scegli una opzione: (a) alluminio oppure (b) SS410.

**3.8** *(0,1 pt)* — Quale parametro fisico svolge il ruolo più predominante nell'effetto del riscaldamento a induzione nella tua scelta sopra? Scegline uno: (a) Conduttività elettrica, (b) Permeabilità magnetica, (c) Densità di massa, (d) Calore specifico oppure (e) Conduttività termica.

**3.9** *(0,4 pt)* — L'efficienza della cottura a induzione ($\eta$) è definita come il rapporto tra la potenza fornita alla piastra e la potenza fornita alla bobina. Calcola l'efficienza per entrambe le padelle metalliche.

#### D. Procedure operative per le attrezzature

##### D.1. Scatola del generatore di funzioni

![[_attachments/APhO_2025_exp/APhO_2025_exp_p9_f1.png]]
*Figura 7. La scatola del generatore di funzioni.*

Componenti:

1. Indicatore LED di alimentazione.
2. Manopola dell'ampiezza: per regolare l'ampiezza del segnale di uscita.
3. Manopola della gamma di frequenza: per selezionare la gamma di frequenza.
4. Manopole grossa e fine: per regolare la frequenza all'interno dell'intervallo.
5. Manopola della forma d'onda: per scegliere la forma d'onda "seno", "triangolare" o "quadra". In questi esperimenti: **scegliere sempre la funzione "seno"**.
6. Uscita BNC prima dell'amplificazione: **non utilizzata qui**. Viene utilizzata per monitorare il segnale originale prima dell'amplificatore.
7. Uscita con morsetto banana.
8. Presa di corrente.
9. Pulsante di accensione: per accendere o spegnere.
10. Quadro elettrico.

##### D.2. Oscilloscopio digitale

![[_attachments/APhO_2025_exp/APhO_2025_exp_p10_f1.png]]
*Figura 8. Oscilloscopio digitale.*

**1. FUNZIONI PRINCIPALI DEI TASTI DEL PANNELLO.** Questi tasti consentono di navigare tra le impostazioni, selezionare le funzioni e regolare le misurazioni.

1. **Tasti F1–F4:** Questi tasti corrispondono al menu delle funzioni visualizzato in fondo allo schermo.
2. **Tasto HOLD/SAVE:**
- In modalità oscilloscopio: pressione breve: congela o riprende la visualizzazione della forma d'onda. Pressione lunga: salva i dati della forma d'onda attualmente visualizzata.
- In modalità multimetro: Pressione breve: congela o riprende la lettura della misurazione.
3. **Tasto MODE:** Per passare dalla modalità "Oscilloscopio" a quella "Multimetro" o viceversa.
4. **Tasto POWER:** Premere per $\sim 2$ s per accendere o spegnere l'unità.
5. **Tasto AUTO-RANGE:** per regolare automaticamente l'intervallo.
6. **Tasto MENU:**
- Premi MENU per aprire il menu esteso delle funzioni di sistema.
- Usa i tasti direzionali sinistro/destro per spostarti tra le opzioni del menu espanso.
- Utilizzare i tasti F1–F4 per personalizzare le corrispondenti funzioni di sistema.
7. **Tasti di direzione (Su, Giù, Sinistra e Destra).** Per regolare le impostazioni (ad es. tensione, scala temporale), spostare la posizione del cursore e navigare nei menu.

**2. MODALITÀ DI MISURA DELL'OSCILLOSCOPIO:** In modalità oscilloscopio, il dispositivo misura solo la tensione e visualizza la forma d'onda in funzione del tempo. In questa modalità è possibile misurare segnali di tensione a frequenza molto elevata fino a $1\ \text{MHz}$.

1. **Ingresso:** utilizzare la sonda con cavo BNC (articolo n. 2) e collegarla alla terminale BNC in alto; assicurarsi di bloccarla ruotandola in senso orario.
2. **Impostazione dell'attenuazione della sonda:** La sonda dispone di un interruttore di attenuazione che influisce sulla misurazione del segnale. Può essere impostato su X1 o X10.
**IMPORTANTE:** Assicurarsi sempre che l'impostazione di attenuazione della sonda sia X1. Se necessario, è possibile regolare l'impostazione del software dell'oscilloscopio: premere MENU per aprire il menu esteso e premere F4 per alternare "PROBE" tra X1 e X10. 3. **Impostazioni dell'oscilloscopio:**
- (a) **Intervallo automatico.** Per regolare automaticamente le scale verticale e orizzontale.
- (b) **Regolazione della scala e della posizione verticale/orizzontale, scala verticale/orizzontale**: premere F1 per selezionare il menu VOL/TIME. Utilizzare i tasti direzionali Su/Giù per regolare la scala di tensione. Utilizzare i tasti direzionali Sinistra/Destra per regolare la scala temporale.
- (c) **Regolazione della posizione verticale/orizzontale:** Premere F2 per selezionare il menu MOVE. Utilizzare i tasti direzionali su/giù per spostare la forma d'onda verticalmente. Utilizzare i tasti direzionali sinistra/destra per spostare la forma d'onda orizzontalmente. Il cursore di trigger si sposterà insieme alla forma d'onda.
- (d) **Impostazione del cursore di trigger del sistema di trigger:** premere F3 per selezionare il menu TRIG. Premere i tasti direzionali su e giù per regolare la posizione del trigger. Modalità trigger: premere MENU per espandere il menu a comparsa, premere F2 per la modalità trigger. È possibile scegliere tra Auto, Normale e Singolo. Bordo di trigger: premere MENU per espandere il menu a comparsa. Premere F3 per selezionare la modalità del bordo di trigger. È possibile scegliere tra trigger a fronte di salita e trigger a fronte di discesa.
- (e) **Impostazione dell'accoppiamento.** Premi F4 per passare dall'accoppiamento AC all'accoppiamento DC. Per questo esperimento, usa solo l'accoppiamento AC.
- (f) **Suggerimenti aggiuntivi:** Leggendo il segnale di tensione, è possibile ottenere l'ampiezza dalla forma d'onda del segnale sulle indicazioni "VPP" (tensione di picco-picco) oppure "Vmax" per la tensione massima o l'ampiezza. AVVERTENZA: occasionalmente, in presenza di rumore o picchi di tensione, la lettura "Vmax" potrebbe risultare superiore all'ampiezza effettiva della tensione. Si prega di verificare oppure di utilizzare la lettura della forma d'onda tramite oscilloscopio per ottenere un risultato più affidabile.

**3. MODALITÀ DI MISURA DEL MULTIMETRO:** In modalità multimetro, il dispositivo viene utilizzato per misurare parametri elettrici come la tensione e la resistenza. In modalità voltmetro CA, può acquisire letture massime con fino a 4 cifre significative, ma la frequenza è limitata solo tra $40\ \text{Hz}$ e $1\ \text{kHz}$.

1. **Ingresso:** Collegare i cavi con connettore banana alla morsettiera di ingresso a banana sul pannello frontale.
2. **Misurazione della tensione:**
- (a) Premere F1 per misurare la tensione.
- (b) Premere di nuovo F1 per passare dalle gamme di tensione AC a quelle DC (in questo esperimento utilizziamo solo la modalità di tensione AC).
- (c) **NOTA:** Per le misurazioni della tensione alternata in modalità multimetro, l'intervallo di frequenza è limitato esclusivamente all'intervallo da $40\ \text{Hz}$ a $1\ \text{kHz}$. Si prega di utilizzare la modalità "Oscilloscope" se si desidera misurare una tensione alternata con frequenza superiore a $1\ \text{kHz}$.
3. **Misurazione della resistenza:** Premi F2 per misurare la resistenza. Se premi di nuovo F2, verrai fatto scorrere tra le seguenti modalità: resistenza, continuità, diodo e capacità. Assicurati di selezionare la modalità "resistenza".

**4. FUNZIONI AGGIUNTIVE:**

1. **Spegnimento automatico ("Auto Off"):**
- (a) Premere il tasto MENU per aprire il menu di sistema esteso.
- (b) Premere F2 per selezionare l'impostazione dell'orario di spegnimento automatico.
- (c) Si raccomanda di impostarlo a 15 minuti per risparmiare energia della batteria quando il dispositivo è inattivo.
2. **Luminosità della retroilluminazione ("BK Light"):**
- (a) Premere il tasto MENU per aprire il menu di sistema esteso.
- (b) Premere F3 per regolare la luminosità della retroilluminazione.

**5. CARICAMENTO DELL'OSCILLOSCOPIO DIGITALE.** Per garantire che il dispositivo sia sempre pronto all'uso, tieni traccia dei livelli di carica della batteria.

1. L'indicatore della batteria viene visualizzato nell'angolo in alto a destra dello schermo.
2. Carica l'oscilloscopio portatile utilizzando il cavo USB di tipo C e l'adattatore forniti.
3. Non si raccomanda di utilizzare l'oscilloscopio portatile mentre è in carica, poiché ciò potrebbe introdurre rumore non intenzionale.
4. Per mantenere il livello della batteria, consigliamo di ricaricare il multimetro quando non è in uso e di utilizzare anche la funzione di spegnimento automatico.

**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1H2lhK7RUFoYdMUcPzFGoOHVoXOFY_Jdh/view)
**Topic:** [[Electromagnetic Induction]], [[Circuits]]
**Metodi:** [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Faraday's Law of Induction (metodo)|Faraday's Law of Induction]], [[Graph Linearization (metodo)|Graph Linearization]], [[Curve Fitting (metodo)|Curve Fitting]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Measurement & Instrumentation (competenza)|Measurement & Instrumentation]], [[Curve Fitting (competenza)|Curve Fitting]], [[Graph Linearization (competenza)|Graph Linearization]]
**Objects:** [[Coil (object)|Coil]], [[Capacitor (object)|Capacitor]], [[Resistor (object)|Resistor]]
