---
title: APhO 2015 — Sperimentale
tipo: prova
tags:
  - kg/prova
  - paese/asia
  - comp/APhO
description: >-
  APhO 2015 — Sperimentale: 1 quesito (Asia, Internazionale). Argomenti
  principali: Circuits, Oscillations & Waves.
---
<div class="atom-reader" data-prova="apho_2015_exp"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="APhO 2015 — Sperimentale — Quesito 1" data-tags="kg/prova,paese/Asia,comp/APhO,topic/circuits,argomento/elettromagnetismo,difficolta/4,multidisciplina/multi,object/capacitor,object/inductor,object/spring,topic/oscillations-e-waves"></span>

<div class="qlang-switch" data-default="en"></div>



### The Piezoelectric Effect And Its Applications

#### 1. Introduction

The piezoelectric effect refers to the process whereby electric charge accumulates in solid materials in response to applied mechanical stress (see Figure 1(a)). It is reversible, which means that materials exhibiting the piezoelectric effect also exhibit the **converse piezoelectric effect**, i.e. the internal generation of a mechanical strain resulting from an applied electric field (see Figure 1(b)).

<!--fig:start-->
![[APhO_2015_exp_p3_f1.png]]
*Figure 1. (a) The piezoelectric effect. Left: a yellow piezoelectric cube under no mechanical stress. Right: the electric charge accumulates on opposite surfaces of the cube in response to applied mechanical stress. (b) The converse piezoelectric effect. Left: without applying an electric field, the cube is un-stressed and remains in its natural shape. Right: the cube is stressed and deformed resulting from an applied electric field.*
<!--fig:end-->

Piezoelectric materials are used in a wide range of applications, from industrial and manufacturing to daily life, such as the production and detection of sound, generation of high voltages, microbalances, ultra-fine focusing of optical assemblies, ignition source for cigarette lighters, push-start propane barbecues, and quartz watches.

In addition, piezoelectric materials are actively used in scientific research. As very high electric fields correspond to only tiny changes in the dimensions of the piezoelectric materials, they are the most important tool for positioning objects with extreme accuracy. They are the basis of some commonly used tools in surface science, the scanning tunneling microscope (STM) and its variants. The 1986 Nobel Prize in physics was awarded to Gerd Binnig and Heinrich Rohrer for their design of the STM. Another merit of piezoelectric materials is that they can enable conversion of signals between different modes such as mechanical, electrical and optical. With the help of ultra-low temperatures and state-of-the-art electronics, researchers have been able to cool down the mechanical mode to its ground state and observe the quantization of motion. The experiment of creating such a quantum machine, a mechanical resonator made of piezoelectric aluminum nitride, was titled "Breakthrough of the Year 2010" by *Science* magazine.

There are many piezoelectric materials, both natural and synthetic. Some naturally occurring materials include quartz, bone and silk; synthetic materials include ceramics, semiconductors and polymers. Lead zirconate titanate ($\mathrm{Pb[Zr}_x\mathrm{Ti}_{1-x}\mathrm{]O}_3$), known as **PZT**, is the most common piezoelectric ceramic in use today, exhibiting strong piezoelectricity.

In this APhO 2015 experiment, we explore the properties of PZT and its applications. For a given PZT plate, we measure its piezoelectric coefficient via the resonant method and estimate its Curie temperature by linear extrapolation. We make a transducer out of a PZT plate to produce mechanical motions and sound waves in a medium, and a sensor out of a PZT plate for sensing the strength of sound waves. With the hand-made transducer and sensor, we measure the longitudinal and transverse wave velocities of sound in an aluminum rod. Finally, we use sound waves to resonantly locate an artificially-designed defect in another aluminum rod.

#### 2. General Safety Precautions

1. Be sure to switch off the equipment before plugging its power cord in/out. Otherwise damage can occur.
2. Do not turn on the thermostat water bath if the heating unit is not covered by water.
3. Be careful not to spill the water onto nearby electronics and the electrical power socket.
4. Be careful of the hot water.
5. Be careful of electric shock.
6. Do not drink/consume any of the materials provided for the experiment.

#### 3. Apparatus

1. A signal generator which can output simple repetitive electrical waveforms over a wide range of frequencies.
2. A digital multimeter (DMM).
3. 5 PZT plates. The two flat surfaces of each plate are coated with thin films of silver.
4. A Vernier caliper.
5. An electronic weighing scale.
6. A Kelvin clip. The Kelvin clip features a crocodile clip with two isolated jaws, connected to two banana plugs respectively. It is used to clamp a PZT plate.
7. A cable with two banana plugs connecting to two crocodile clips. One jaw of each crocodile clip is wrapped by a black tube, so it is important to have the correct polarity when clamping.
8. A thermostat water bath.
9. A plastic bag.
10. Paper towels.
11. A plastic clip.
12. A pebble.
13. An aluminum rod.
14. A steel tape measure.
15. A spring.
16. An eraser.
17. A transparent plastic box to accommodate the aluminum rod and the PZT plates together.
18. A black plastic box with an aluminum rod inside. A defect, invisible from outside the box, is artificially engineered at a spot along the rod.
19. A pair of earplugs.
20. 1.5 L bottled water.

##### Instructions for the electronic weighing scale (see Figure 2)

- Place the scale on a flat, very stable surface.
- Press the "ON/OFF" button to turn on the scale.
- Wait until the reading is stable. If the reading is not zero, press the "TARE" button to re-zero it.
- Press the "MODE" button to toggle units between "g", "gn", "oz", "ozt", "dwt", "ct" and "tl". It is recommended that you use the unit "g" (gram).

<!--fig:start-->
![[APhO_2015_exp_p7_f2.png]]
*Figure 2. An electronic weighing scale.*
<!--fig:end-->

##### Instructions for the signal generator (see Figure 3)

- To turn on the machine, connect the detachable USB power cord (with the AC adapter) to the rear panel receptacle and turn on the front panel power button.
- The "Display Panel" shows the wave frequency and the wave type (sine, square, or triangle). We recommend sine for the experiment.
- Use the "Amplitude" knob to adjust the signal amplitude. Use the "Adjust" knob to change the signal frequency. Use the "◄" or "►" button to move the cursor.
- Be careful when tuning the "DC offset" knob. This knob changes the DC offset of the signal. A big DC offset may cause signal clipping (see Figure 4(a)). It is recommended that you calibrate the DC offset before using the signal generator: while using the DMM to monitor the DC voltage of the output, adjust the "DC Offset" knob until the DC voltage reaches zero.
- It is also recommended that you do not tune the "Amplitude" knob to maximum, to avoid signal clipping (see Figure 4(b)). You can tune the output amplitude to $3.0\ \mathrm{V}$ (rms) for the experiment: while using the DMM to monitor the AC voltage of the output at a frequency of, e.g., $1\ \mathrm{kHz}$, adjust the "Amplitude" knob until the AC voltage reaches about $3.0\ \mathrm{V}$ (rms).
- If you press a button by mistake and do not know how to return to the original configuration, restart the machine to restore the default configuration.

<!--fig:start-->
![[APhO_2015_exp_p8_f3.png]]
*Figure 3. A signal generator.*
<!--fig:end-->

<!--fig:start-->
![[APhO_2015_exp_p8_f4.png]]
*Figure 4. Two symptoms of signal clipping. (a) Signal clipping when the DC offset is nonzero. (b) Signal clipping when the output amplitude is too large.*
<!--fig:end-->

##### Instructions for the digital multimeter (DMM; see Figure 5)

- Use the "V$\Omega$" and "COM" inlets for measuring voltage, resistance and capacitance.
- Use the "mA" and "COM" inlets for measuring current.
- Use the rotary switch to select the proper function and measuring range.
- Toggle between the AC and DC modes by pressing the YELLOW button.
- The DMM enters the "Sleep mode" and blanks the display if it remains inactive for more than 20 minutes. Turn the rotary switch to OFF and back to wake it up. To disable the Sleep mode, hold down the YELLOW button while turning the DMM on.
- **Attention:** although it is usable for the experiment with frequencies up to $40\ \mathrm{kHz}$, the DMM is not designed for accurately measuring the amplitude values of AC signals above $1\ \mathrm{kHz}$. To calibrate the output voltage of the signal generator using the DMM, you should set the signal frequency to $1\ \mathrm{kHz}$ or below.

<!--fig:start-->
![[APhO_2015_exp_p9_f5.png]]
*Figure 5. A digital multimeter.*
<!--fig:end-->

##### Instructions for the thermostat water bath (see Figure 6)

- Surfaces can become hot during use.
- It is strictly prohibited to turn on the machine if the heating unit is not covered by water.
- Be careful not to spill water onto the nearby electronics and the power socket.
- Fill in bottled water for the bath to be about half full. Properly connect the power cord and turn the bath on.
- To set the target temperature, press the "Set" button to enter the "Set" mode (the "Set" indicator will illuminate). Use the "Increasing" ("Decreasing") button to increase (decrease) the displayed value to the target temperature. Press the "Set" button again to exit the "Set" mode and the water bath will start heating automatically. Check the "Temperature display" for actual temperature readings.
- During heating, the "Heat" indicator illuminates. After reaching the set temperature, the "Keep" indicator will illuminate and heating will stop.
- It is recommended that you ramp up the temperature gradually from low to high during the experiment.

<!--fig:start-->
![[APhO_2015_exp_p10_f6.png]]
*Figure 6. A thermostat water bath.*
<!--fig:end-->

---

### Experiment A — Basic measurement [3.0 pts]

In this experiment, you are required to measure the dimensions, the mass and the capacitance of a PZT plate, and then calculate its density $\rho$ and relative permittivity $\varepsilon_r$.

Please choose a PZT plate. You are supposed to perform Experiments A, B and C using this same plate.

In Experiments A to E, error analysis is required if it is explicitly stated; it is not required if it is not stated.

**A.1** [1.6 pts]
Choose a PZT plate and use the Vernier caliper to measure its length $l$, width $w$, and thickness $t$. Use the electronic weighing scale to measure its mass $m$. Use the DMM and the Kelvin clip to measure its capacitance $C$ (at ambient temperature).
Considering the slight non-uniformity in the dimensions of the PZT plate and the uncertainties of instrumental readings, repeat each measurement several times and then calculate the mean and the standard error.

> **Attention:** The relative permittivity of the PZT plate is temperature dependent (see Experiment C). You are supposed to perform the capacitance measurement at ambient temperature. Avoid the direct warming up of the plate by your hand.

**A.2** [1.4 pts]
Now calculate the density $\rho$ and the relative permittivity $\varepsilon_r$ of the PZT plate. Based on the standard errors obtained from A.1, carry out the error analysis to estimate the uncertainties of $\rho$ and $\varepsilon_r$ (vacuum permittivity $\varepsilon_0 = 8.85\times10^{-12}\ \mathrm{F/m}$).

---

### Experiment B — The resonant method to measure the piezoelectric coefficient [4.5 pts]

<!--fig:start-->
![[APhO_2015_exp_p12_f7.png]]
*Figure 7. The PZT plate.*
<!--fig:end-->

As described in the introduction, the piezoelectric plate produces distortion (also called strain $S$) when subjected to an electric field. The proportionality coefficient $d$ of the strain $S$ versus the electric field strength $E$ is defined as the **piezoelectric coefficient**:

$$d = \frac{S}{E}.$$

In reality, the PZT plate is anisotropic. There is a special direction called the **polarization direction**. During production of the PZT plate, a strong DC electric field is applied along its thickness direction ($z$-axis in Figure 7) to align the molecular dipoles of the ceramic at a temperature higher than the Curie temperature (see Experiment C). This polarization remains after the temperature is reduced below the Curie temperature and the DC electric field is removed.

The top and bottom flat surfaces of the plate are coated with silver films as electrodes (see Figure 7). The electric field is along the $z$-axis (3) when the electrodes are connected to a voltage source, and we shall denote it as $E_3$. Here we define

$$d_{31} = \frac{S_1}{E_3}, \qquad d_{33} = \frac{S_3}{E_3},$$

where $S_1 = \Delta l / l$ and $S_3 = \Delta t / t$ are the strains along the $x$-axis (1) and $z$-axis (3), respectively. Note that the strain is not necessarily parallel to the electric field $E_3$. For PZT materials, $d_{31}$ is roughly half of $d_{33}$. According to the parameters in Experiment A, it can be shown that the length $l$ changes the most when a voltage $V$ is applied across the electrodes, i.e.,

$$\Delta l = l\,d_{31}E_3 = \frac{l}{t}\,d_{31}V,$$
$$\Delta w = \frac{w}{t}\,d_{31}V,$$
$$\Delta t = t\,d_{33}E_3 = d_{33}V \approx 2\,d_{31}V,$$

where $l/t \gg w/t \gg 2$. To simplify the theoretical treatment, for such a long thin plate, vibrations along the width ($y$-axis) and thickness ($z$-axis) directions can be neglected and the problem reduces to a one-dimensional vibration problem. As such we remove the redundant subscript and simply denote $d_{31}$ as $d$. In Experiments D and E the ignored vibration along the width ($y$-axis) direction may cause slight imperfection to the measurement.

The PZT plate performs like a pure capacitor (with a capacitance $C$ from A.1) when driven by low-frequency signals. However, as frequency increases, the vibration of the PZT plate changes its circuitry behavior significantly. At certain frequencies called **resonant frequencies**, the plate vibrates strongly and its impedance reaches a minimum. Along with the resonant frequencies, there are also frequencies where the impedance reaches a maximum, and we call them **antiresonant frequencies**.

The first resonant frequency $f_r$ of the plate is associated with its fundamental vibration mode along the length direction ($x$-axis). Near $f_r$, the PZT plate can be approximated by a simple circuit, with two capacitors ($C_0$ and $C_1$) and an inductor ($L_1$) being arranged as shown in Figure 8.

<!--fig:start-->
![[APhO_2015_exp_p13_f8.png]]
*Figure 8. The equivalent circuit model (in response to an external signal drive) of the PZT plate near its first resonant frequency. The PZT plate vibrates in its fundamental mode. Under the free boundary condition, the middle point along the length direction is the node.*
<!--fig:end-->

**B.1** [1.0 pts]
Derive the expressions for the resonant frequency $f_r$ and the antiresonant frequency $f_a$ of the equivalent circuit.

The piezoelectric coefficient $d$ can be calculated by the following formula:

$$d = \sqrt{\dfrac{\varepsilon_0\,\varepsilon_r}{128\,f_r^4\,l^2\,\rho\left[\dfrac{1}{(2\pi f_a)^2 - (2\pi f_r)^2} + \dfrac{1}{32 f_r^2}\right]}}\,.$$

Now we perform the experiment to locate $f_r$ and $f_a$. See the circuit schematics in Figure 9. We keep the output amplitude (the voltage $V$) of the signal generator constant, such that the impedance of the PZT plate correlates with the AC current in the circuit.

<!--fig:start-->
![[APhO_2015_exp_p14_f9.png]]
*Figure 9. Circuit schematics for measuring the resonant and antiresonant frequencies.*
<!--fig:end-->

**B.2** [3.5 pts]
Measure the AC current $I$ through the PZT plate as a function of the signal frequency $f$. Draw the $I$–$f$ curve and find the resonant frequency $f_r$ and the antiresonant frequency $f_a$. Calculate the piezoelectric coefficient $d$ accordingly.

Instructions:
1. Connect the signal generator, the DMM and the PZT plate according to Figure 9. Note that the PZT plate should be clamped at the middle point along the length direction using the Kelvin clip, since the middle point is the node under the free boundary condition.
2. The amplitude of the output signal changes little with frequency if the "Amplitude" knob of the signal generator remains untouched. However, the DMM may not respond to signals with a frequency above $40\ \mathrm{kHz}$. Data above $40\ \mathrm{kHz}$ are not required.
3. **Attention:** keep the clamped PZT plate intact during the experiment. Slight movement may cause drifting of the current reading.
4. **Attention:** as mentioned in A.1, you are supposed to perform the measurement at ambient temperature. Avoid the direct warming up of the plate by your hand.
5. **Attention:** if you do not hear any high pitch sound from your testing plate after sweeping frequency and you are confident with your measurement setup, you should contact the organizer as your instruments might be faulty.

---

### Experiment C — The Curie temperature of the PZT plate [4.0 pts]

Most insulators have a dielectric susceptibility which is insensitive to temperature variation. However, the static relative permittivity of the PZT ceramics changes with temperature according to the relation

$$\varepsilon_r = A + \frac{B}{T - T_c}, \qquad \text{where } T > T_c.$$

Here $A$ and $B$ are constants independent of temperature. This relation is known as the **Curie–Weiss law**. The parameters $B$ and $T_c$ are called the **Curie constant** and the **Curie temperature** respectively, named after Pierre Curie.

A phase transition occurs at the transition temperature $T_c$. Above $T_c$, the substance is in the paraelectric phase, in which the elementary dipoles of the various unit cells in the crystal are oriented randomly. Below $T_c$, the elementary dipoles interact with each other, giving rise to an internal field, which lines up the dipoles. A spontaneous polarization appears in the absence of an applied electric field. The relative permittivity below $T_c$ is given as

$$\varepsilon_r = 1 + \frac{B}{2(T_c - T)}, \qquad \text{where } T < T_c.$$

<!--fig:start-->
![[APhO_2015_exp_p15_f0.png]]
*Pierre Curie.*
<!--fig:end-->

From Experiment A we know that $\varepsilon_r \gg 1$. We can ignore the constant term to obtain an approximation of the static relative permittivity as

$$\varepsilon_r = \frac{B}{2(T_c - T)}, \qquad \text{where } T < T_c.$$

Therefore the capacitance of the PZT plate obtained from A.1 could vary with temperature as well. Since the Curie temperature of the PZT plate is much higher than the boiling temperature of water, we will estimate its Curie temperature by linear extrapolation.

**C.1** [1.5 pts]
Now measure the capacitance of the PZT plate at various temperatures and record the data.

Instructions:
1. Use the cable with two banana plugs and two crocodile clips to connect the PZT plate to the DMM. Pay attention to the polarity of the two crocodile clips when clamping the PZT plate. Do not use the Kelvin clip because its ABS plastics will soften when heated.
2. Put the PZT plate inside the plastic bag. Use the plastic clip to clamp the cable and the bag. **Warning:** one side of the bag is open. Do not tear the other side!
3. Pour the $1.5\ \mathrm{L}$ bottled water into the water bath. Immerse the plastic bag in the water. Use the pebble to keep the plastic bag in the water.
4. Turn on the water bath and set the target temperature. **Warning:** it is strictly prohibited to turn on the machine if the heating unit is not covered by water.
5. **Warning:** be very careful with the hot water in the water bath. Remember that water at temperatures higher than $50\ ^\circ\mathrm{C}$ can cause burns. For safety please do not set the temperature higher than $90\ ^\circ\mathrm{C}$.
6. The temperature will rise slowly. Please record the capacitance $C$ of the PZT plate at different temperatures.
7. Turn off the water bath and unplug the power cord from the power socket when the measurement is finished.
8. **Hint:** to speed up the experiment, you can choose to set the target temperature to $90\ ^\circ\mathrm{C}$ and record the capacitance as the temperature rises.

**C.2** [2.5 pts]
Analyze the data, draw a proper plot and calculate the Curie temperature accordingly.

---

### Experiment D — Application: measuring the speed of sound in aluminum [6.5 pts]

In solids, sound can be transmitted as both longitudinal waves and transverse waves. The medium movements responsible for the two types of waves are illustrated below.

<!--fig:start-->
![[APhO_2015_exp_p17_f10.png]]
*Figure 10. Longitudinal and transverse waves in solids.*
<!--fig:end-->

In **longitudinal waves**, oscillation occurs in the longitudinal direction or the direction of wave propagation. Longitudinal waves can be generated in liquids, as well as in solids, because the energy travels through the atomic structure by a series of compression and expansion movements.

In **transverse waves**, displacement of the medium is perpendicular to the direction of wave propagation. Transverse waves require a solid medium for propagation, and cannot effectively propagate in liquids or gases.

In this experiment, we will measure the longitudinal and transverse wave velocities of sound in an aluminum rod. We will first measure the transverse wave velocity, and then the longitudinal wave velocity.

**D.1** [0.6 pts]
Assume that the length of the aluminum rod is $L$ and the wave velocity is $u$. Under the free boundary condition, derive the equation for the frequencies $f_n$ of the standing (resonant) waves along the long rod. Then derive the equation for the wave velocity $u$ from $f_n$.

Now, we use a PZT plate as a transducer to produce sound waves in the aluminum rod, and use another PZT plate as a vibration sensor to detect the reflected sound waves.

First we measure the transverse wave velocity. As discussed in Experiment B, the vibration along the length direction is dominant. We position the transducer and the sensor at one end of the rod, as illustrated in Figure 11. The vibration of the transducer will propagate into the rod via friction, forming transverse waves.

<!--fig:start-->
![[APhO_2015_exp_p18_f11.png]]
*Figure 11. Illustration of the setup for measuring the transverse wave velocity (top view).*
<!--fig:end-->

**D.2** [1.6 pts]
Use the steel tape measure to read the length $L$ of the aluminum rod. Please repeat the measurement several times and calculate the mean and the standard error.

While changing the frequency of the sound waves produced by the transducer, record the peak values monitored by the sensor. Draw a spectrum containing all measured resonant peaks, similar to that shown in Figure 12.

Instructions:
1. Follow steps 2 to 4 to arrange the experimental setup as illustrated in Figure 11. Note that the plastic box is specifically designed to accommodate the setup.
2. Place the aluminum rod in the long trough of the plastic box, and use the eraser to press the PZT plates against one end of the aluminum rod, as illustrated in Figure 11. The two plates should not touch each other.
3. Put the spring on the other end of the trough to gently push the rod against the PZT plates.
4. Connect one PZT plate to the signal generator as the transducer. Connect the other PZT plate to the DMM as the sensor. Pay attention to the polarity when using the crocodile clips.
5. The PZT plate is fragile and there is no extra supply.
6. Use earplugs if you are annoyed by the high pitch sound.
7. It is recommended that you sweep the frequency in the range between $0$ and $40\ \mathrm{kHz}$.

<!--fig:start-->
![[APhO_2015_exp_p19_f12.png]]
*Figure 12. Exemplary spectrum showing all resonant peaks.*
<!--fig:end-->

**D.3** [1.4 pts]
Identify the resonant peaks likely resulting from the transverse waves. Calculate the transverse wave velocity accordingly and carry out the error analysis.

> **Attention:** there might be irrelevant peaks caused by imperfection of the experimental setup, e.g. imperfect free boundary condition. You need to make a judgement and ignore the irrelevant peaks during your analysis.

By changing the contact style between the PZT plates and the rod, we can also measure the longitudinal wave velocity in the rod. Attach the transducer and the sensor to the rod as illustrated in Figure 13. Vibration along the length direction of the transducer will propagate into the rod via compression, forming longitudinal waves.

<!--fig:start-->
![[APhO_2015_exp_p20_f13.png]]
*Figure 13. Illustration of the setup for measuring the longitudinal wave velocity.*
<!--fig:end-->

As discussed in Experiment B, although vibration along the length direction is dominant, vibrations along other directions also exist, which could produce sound waves in the rod and introduce extra resonant peaks in the spectrum as well. Note that vibrations along other directions only introduce transverse waves. Therefore the extra resonant peaks will not coincide with the peaks caused by the longitudinal standing waves.

**D.4** [1.5 pts]
While changing the frequency of the sound waves produced by the transducer, record the peak values monitored by the sensor. Draw a spectrum containing all measured resonant peaks, similar to that shown in Figure 12.

Instructions:
1. Follow steps 2 to 5 to arrange the experimental setup as illustrated in Figure 13. Note that the plastic box is specifically designed to accommodate the setup.
2. Align the two PZT plates in the two slim slots, respectively, on one end of the plastic box.
3. With the long aluminum rod in the trough, use the eraser as a cushion to press the PZT plates against one end of the rod.
4. Insert the spring on the other end to gently push the rod against the PZT plates.
5. Connect one PZT plate to the signal generator as the transducer. Connect the other PZT plate to the DMM as the sensor. Note the polarity when using the crocodile clips.
6. **Attention:** the style of contact between the PZT plates and the rod is crucial. Please have the edges of the PZT plates fully in touch with the side of the rod, so as to avoid point or partial contact.
7. **Attention:** if you find too many resonant peaks in the spectrum, you can try to reduce the signal amplitude from the signal generator and/or slightly release the pressure between the PZT plates and the rod to reduce the production of transverse waves. You can also try to remove the spring on the other end if the contact between the PZT plates and the rod is still decent without the spring.
8. It is recommended that you sweep the frequency between $0$ and $40\ \mathrm{kHz}$.

**D.5** [1.4 pts]
Compare with the result in D.2, identify the resonant peaks caused by the transverse waves. Select the resonant peaks resulting from the longitudinal waves and calculate the longitudinal wave velocity accordingly. Carry out the error analysis.

---

### Experiment E — Application: locating a defect in an aluminum rod [2.0 pts]

<!--fig:start-->
![[APhO_2015_exp_p22_f14.png]]
*Figure 14. Illustration of the setup for locating a defect in an aluminum rod.*
<!--fig:end-->

After knowing the longitudinal wave velocity from Experiment D, here we attempt to locate an artificially-engineered defect, a deep cut, along the long aluminum rod.

Sound waves through solid materials have been used to detect hidden cracks, voids, and other internal discontinuities in metals, composites, plastics, and ceramics. Industrial ultrasonic testing is done by repeatedly generating a several-megahertz short pulse with an amplitude up to several hundred volts to drive the transducer, and then by amplifying the received signal to see if there is any reflection from a flaw. This is technically too complicated for our current setup. Instead, as a simple demonstration, we use the resonant method again to detect a deep, flat cut in the rod. Different from the case in Experiment D, sound waves will be bounced back at the spot of the deep cut instead of the far end of the rod. Therefore the arrangement of the resonant peaks in the spectrum will be different from that in Experiment D, which can be the criterion for locating the spot of the deep cut. The detection can be done using longitudinal waves.

**E.1** [1.2 pts]
While changing the frequency of the sound waves produced by the transducer, record the peak values monitored by the sensor. Draw a spectrum containing all measured resonant peaks, similar to that shown in Figure 12.

**E.2** [0.8 pts]
In the measured spectrum, identify the resonant peaks corresponding to the existence of the deep cut. Estimate the distance from the spot of the cut to the end of the rod that is in contact with the PZT plates.

**Fonte:** [Testo (PDF) — p.3](https://drive.google.com/file/d/1yQ9dA9qBEEjkxRMzbEH_Rp4pVpVEPPZu/view)
**Topic:** [[Circuits]], [[Oscillations & Waves]]
**Metodi:** [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Equivalent Circuit Reduction (metodo)|Equivalent Circuit Reduction]], [[Error Propagation (metodo)|Error Propagation]], [[Wave Equation (metodo)|Wave Equation]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Measurement & Instrumentation (competenza)|Measurement & Instrumentation]], [[Error Propagation (competenza)|Error Propagation]], [[Graph Linearization (competenza)|Graph Linearization]]
**Objects:** [[Capacitor (object)|Capacitor]], [[Inductor (object)|Inductor]], [[Spring (object)|Spring]]


<div class="qlang-split" data-lang="it"></div>

### L'effetto piezoelettrico e le sue applicazioni

#### 1. Introduzione

L'effetto piezoelettrico indica il processo mediante il quale carica elettrica si accumula nei materiali solidi in risposta a uno sforzo meccanico applicato (vedi Figura 1(a)). È reversibile, il che significa che i materiali che presentano l'effetto piezoelettrico presentano anche l'**effetto piezoelettrico inverso**, ossia la generazione interna di una deformazione meccanica derivante da un campo elettrico applicato (vedi Figura 1(b)).

<!--fig:start-->
![[APhO_2015_exp_p3_f1.png]]
*Figura 1. (a) L'effetto piezoelettrico. A sinistra: un cubo piezoelettrico giallo privo di sollecitazioni meccaniche. A destra: la carica elettrica si accumula sulle facce opposte del cubo in risposta a una sollecitazione meccanica applicata. (b) L'effetto piezoelettrico inverso. A sinistra: senza applicare un campo elettrico, il cubo non è sollecitato e conserva la sua forma naturale. A destra: il cubo è sollecitato e si deforma a seguito dell'applicazione di un campo elettrico.*
<!--fig:end-->

I materiali piezoelettrici vengono impiegati in un'ampia gamma di applicazioni, dall'ambito industriale e manifatturiero a quello della vita quotidiana, come la produzione e il rilevamento del suono, la generazione di alte tensioni, le microbilance, la messa a fuoco ultrafine degli assiemi ottici, la sorgente di accensione per accendini per sigarette, i barbecue a propano con avviamento a spinta e gli orologi al quarzo.

Inoltre, i materiali piezoelettrici vengono utilizzati attivamente nella ricerca scientifica. Poiché campi elettrici molto elevati corrispondono a variazioni solo minime delle dimensioni dei materiali piezoelettrici, questi costituiscono lo strumento più importante per posizionare oggetti con estrema precisione. Essi sono alla base di alcuni strumenti comunemente impiegati nella scienza delle superfici: il microscopio a effetto tunnel (STM) e le sue varianti. Il Premio Nobel per la fisica del 1986 è stato assegnato a Gerd Binnig e Heinrich Rohrer per la progettazione dello STM. Un altro merito dei materiali piezoelettrici è che possono consentire la conversione dei segnali tra modalità diverse, come quelle meccanica, elettrica e ottica. Con l'aiuto di temperature ultra-basse e di elettronica all'avanguardia, i ricercatori sono riusciti a raffreddare la modalità meccanica fino al suo stato fondamentale e a osservare la quantizzazione del moto. L'esperimento volto a creare una macchina quantistica di questo tipo, un resonatore meccanico realizzato in nitruro di alluminio piezoelettrico, è stato definito dalla rivista *Science* "Scoperta dell'anno 2010".

Esistono molti materiali piezoelettrici, sia naturali che sintetici. Alcuni materiali di origine naturale includono il quarzo, l'osso e la seta; i materiali sintetici includono ceramiche, semiconduttori e polimeri. Il titanato di piombo e zirconato di piombo ($\mathrm{Pb[Zr}_x\mathrm{Ti}_{1-x}\mathrm{]O}_3$), noto come **PZT**, è la ceramica piezoelettrica più comune oggi in uso e presenta una forte piezoelettricità.

In questo esperimento dell'APhO 2015, esploriamo le proprietà del PZT e le sue applicazioni. Per una data piastra di PZT, misuriamo il suo coefficiente piezoelettrico tramite il metodo di risonanza e stimiamo la sua temperatura di Curie mediante estrapolazione lineare. Realizziamo un trasduttore con una piastra di PZT per generare movimenti meccanici e onde sonore in un mezzo, e un sensore con una piastra di PZT per rilevare l'intensità delle onde sonore. Con il trasduttore e il sensore realizzati a mano, misuriamo le velocità delle onde sonore longitudinali e trasversali in una sbarra di alluminio. Infine, utilizziamo le onde sonore per localizzare per risonanza un difetto progettato artificialmente in un'altra sbarra di alluminio.

#### 2. Precauzioni generali di sicurezza

1. Assicurarsi di spegnere l'attrezzatura prima di collegare o scollegare il cavo di alimentazione. In caso contrario, potrebbero verificarsi danni.
2. Non accendere il bagno d'acqua termostatico se l'unità di riscaldamento non è immersa nell'acqua.
3. Fai attenzione a non versare l'acqua sugli apparecchi elettronici vicini e sulla presa elettrica.
4. Fai attenzione all'acqua calda.
5. Fate attenzione alle scosse elettriche.
6. Non bere né consumare alcuno dei materiali forniti per l'esperimento.

#### 3. Apparato

1. Un generatore di segnali in grado di erogare forme d'onda elettriche semplici e ripetitive su un'ampia gamma di frequenze.
2. Un multimetro digitale (DMM).
3. 5 piastre PZT. Le due superfici piane di ciascuna piastra sono rivestite da sottili film di argento.
4. Un calibro a vernier.
5. Una bilancia elettronica.
6. Morsetto Kelvin. Il morsetto Kelvin è costituito da un morsetto a coccodrillo con due ganasce isolate, collegate rispettivamente a due spinotti banana. Viene utilizzato per stringere una piastra PZT.
7. Un cavo con due spinotti banana collegati a due morsetti a coccodrillo. Una delle due ganasce di ciascun morsetto a coccodrillo è avvolta da un tubo nero, quindi è importante avere la polarità corretta durante la presa.
8. Bagno d'acqua termostatato.
9. Un sacchetto di plastica.
10. Carta assorbente per piatti.
11. Una clip di plastica.
12. Un sassolino.
13. Una barra di alluminio.
14. Un metro a nastro d'acciaio.
15. Una molla.
16. Una gomma.
17. Una scatola di plastica trasparente per contenere insieme la barra di alluminio e le piastre PZT.
18. Una scatola di plastica nera con all'interno una barra di alluminio. In un punto lungo la barra è stato creato artificialmente un difetto, invisibile dall'esterno della scatola.
19. Una coppia di tappi per le orecchie.
20. Acqua in bottiglia da 1,5 L.

##### Istruzioni per la bilancia elettronica (vedi Figura 2)

- Posizionare la bilancia su una superficie piana e molto stabile.
- Premere il pulsante "ON/OFF" per accendere la bilancia.
- Attendi che la lettura si stabilizzi. Se la lettura non è zero, premi il pulsante "TARE" per riportarla a zero.
- Premere il pulsante "MODE" per alternare le unità tra "g", "gn", "oz", "ozt", "dwt", "ct" e "tl". Si consiglia di utilizzare l'unità "g" (grammo).

<!--fig:start-->
![[APhO_2015_exp_p7_f2.png]]
*Figura 2. Una bilancia elettronica.*
<!--fig:end-->

##### Istruzioni per il generatore di segnali (vedi Figura 3)

- Per accendere la macchina, collegare il cavo di alimentazione USB rimovibile (con l'adattatore AC) alla presa sul pannello posteriore e premere il pulsante di accensione sul pannello frontale.
- Il "Pannello di visualizzazione" mostra la frequenza dell'onda e il tipo di onda (senoidale, quadrata o triangolare). Per l'esperimento, consigliamo l'onda senoidale.
- Utilizzare la manopola "Amplitude" per regolare l'ampiezza del segnale. Utilizzare la manopola "Adjust" per modificare la frequenza del segnale. Utilizzare il pulsante "◄" o "►" per spostare il cursore.
- Fai attenzione quando regoli la manopola "DC offset". Questa manopola modifica l'offset CC del segnale. Un offset CC elevato può causare il clipping del segnale (vedi Figura 4(a)). Si raccomanda di calibrare l'offset CC prima di utilizzare il generatore di segnali: mentre si utilizza un multimetro digitale per monitorare la tensione CC in uscita, regola la manopola "DC Offset" finché la tensione CC non raggiunge lo zero.
- Si raccomanda inoltre di non regolare la manopola "Amplitude" al massimo, per evitare il clipping del segnale (vedi Figura 4(b)). Per l'esperimento, è possibile regolare l'ampiezza di uscita a $3.0\ \mathrm{V}$ (rms): mentre si utilizza il DMM per monitorare la tensione alternata in uscita a una frequenza di, ad esempio, $1\ \mathrm{kHz}$, regolare la manopola "Amplitude" finché la tensione alternata non raggiunge circa $3.0\ \mathrm{V}$ (rms).
- Se premi un pulsante per errore e non sai come tornare alla configurazione originale, riavvia la macchina per ripristinare la configurazione predefinita.

<!--fig:start-->
![[APhO_2015_exp_p8_f3.png]]
*Figura 3. Un generatore di segnali.*
<!--fig:end-->

<!--fig:start-->
![[APhO_2015_exp_p8_f4.png]]
*Figura 4. Due sintomi di clipping del segnale. (a) Clipping del segnale quando lo scostamento di corrente continua non è nullo. (b) Clipping del segnale quando l'ampiezza di uscita è troppo elevata.*
<!--fig:end-->

##### Istruzioni per il multimetro digitale (DMM; vedere la Figura 5)

- Utilizzare le prese d'ingresso "V$\Omega$" e "COM" per misurare tensione, resistenza e capacità.
- Utilizzare le prese "mA" e "COM" per misurare la corrente.
- Utilizzare l'interruttore rotativo per selezionare la funzione e l'intervallo di misura appropriati.
- Passa dalla modalità AC a quella DC premendo il pulsante GIALLO.
- Il DMM entra in "modalità di riposo" e cancella il display se rimane inattivo per più di 20 minuti. Girare l'interruttore rotativo su OFF e poi di nuovo indietro per riattivarlo. Per disabilitare la modalità di riposo, tenere premuto il pulsante GIALLO mentre si accende il DMM.
- **Attenzione:** sebbene sia utilizzabile per l'esperimento con frequenze fino a $40\ \mathrm{kHz}$, il DMM non è progettato per misurare con precisione i valori di ampiezza dei segnali AC superiori a $1\ \mathrm{kHz}$. Per calibrare la tensione di uscita del generatore di segnali utilizzando il DMM, si dovrebbe impostare la frequenza del segnale a $1\ \mathrm{kHz}$ o a un valore inferiore.

<!--fig:start-->
![[APhO_2015_exp_p9_f5.png]]
*Figura 5. Un multimetro digitale.*
<!--fig:end-->

##### Istruzioni per il bagno d'acqua termostatico (vedi Figura 6)

- Le superfici possono diventare calde durante l'uso.
- È assolutamente vietato accendere la macchina se l'unità di riscaldamento non è coperta d'acqua.
- Fai attenzione a non versare acqua sugli apparecchi elettronici vicini e sulla presa di corrente.
- Riempi la vasca con acqua in bottiglia in modo che sia circa a metà. Collega correttamente il cavo di alimentazione e accendi la vasca.
- Per impostare la temperatura di destinazione, premere il pulsante "Set" per entrare nella modalità "Set" (l'indicatore "Set" si illuminerà). Utilizzare il pulsante "Aumento" ("Diminuzione") per aumentare (diminuire) il valore visualizzato fino a raggiungere la temperatura di destinazione. Premere di nuovo il pulsante "Set" per uscire dalla modalità "Set"; il bagno d'acqua inizierà automaticamente a riscaldarsi. Controllare il "Display della temperatura" per le letture effettive della temperatura.
- Durante il riscaldamento, l'indicatore "Heat" si accende. Una volta raggiunta la temperatura impostata, si accenderà l'indicatore "Keep" e il riscaldamento si fermerà.
- Si raccomanda di aumentare gradualmente la temperatura, da bassa ad alta, durante l'esperimento.

<!--fig:start-->
![[APhO_2015_exp_p10_f6.png]]
*Figura 6. Bagno d'acqua termostatico.*
<!--fig:end-->

---

### Esperimento A — Misurazione di base [3,0 punti]

In questo esperimento, è richiesto di misurare le dimensioni, la massa e la capacità di una piastra PZT, e poi di calcolarne la densità $\rho$ e la permittività relativa $\varepsilon_r$.

Si prega di scegliere una piastra PZT. Si deve eseguire gli esperimenti A, B e C utilizzando la stessa piastra.

Negli esperimenti da A a E, l'analisi degli errori è richiesta se viene dichiarata esplicitamente; non è richiesta se non viene dichiarata.

**A.1** [1,6 punti]
Scegli una piastra PZT e usa il calibro vernier per misurarne la lunghezza $l$, la larghezza $w$ e lo spessore $t$. Usa la bilancia elettronica per misurarne la massa $m$. Usa il multimetro digitale e la pinza Kelvin per misurarne la capacità $C$ (a temperatura ambiente). Tenendo conto della lieve non uniformità delle dimensioni della piastra PZT e delle incertezze delle letture strumentali, ripeti ciascuna misurazione più volte e poi calcola la media e l'errore standard.

> **Attenzione:** La permittività relativa della piastra PZT dipende dalla temperatura (vedi Esperimento C). Si deve effettuare la misurazione della capacità a temperatura ambiente. Evitare di riscaldare direttamente la piastra con la mano.

**A.2** [1,4 punti]
Ora calcolare la densità $\rho$ e la permittività relativa $\varepsilon_r$ della piastra PZT. Sulla base degli errori standard ottenuti da A.1, eseguire l'analisi degli errori per stimare le incertezze di $\rho$ e $\varepsilon_r$ (permittività del vuoto $\varepsilon_0 = 8.85\times10^{-12}\ \mathrm{F/m}$).

---

### Esperimento B — Il metodo risonante per misurare il coefficiente piezoelettrico [4,5 punti]

<!--fig:start-->
![[APhO_2015_exp_p12_f7.png]]
*Figura 7. La piastra PZT.*
<!--fig:end-->

Come descritto nell'introduzione, la piastra piezoelettrica produce distorsione (detta anche deformazione $S$) quando è sottoposta a un campo elettrico. Il coefficiente di proporzionalità $d$ della deformazione $S$ rispetto all'intensità del campo elettrico $E$ è definito come **coefficiente piezoelettrico**:

$$d = \frac{S}{E}.$$

In realtà, la piastra PZT è anisotropa. Esiste una direzione speciale chiamata **direzione di polarizzazione**. Durante la produzione della piastra PZT, si applica un forte campo elettrico continuo lungo la direzione dello spessore (asse $z$ nella Figura 7) per allineare i dipoli molecolari della ceramica a una temperatura superiore a quella di Curie (vedi Esperimento C). Questa polarizzazione persiste dopo che la temperatura è stata portata al di sotto di quella di Curie e il campo elettrico continuo è stato rimosso.

Le superfici piane superiore e inferiore della piastra sono rivestite con film d'argento che fungono da elettrodi (vedi Figura 7). Il campo elettrico è lungo l'asse $z$ (3) quando gli elettrodi sono collegati a una sorgente di tensione, e lo indicheremo con $E_3$. Qui definiamo

$$d_{31} = \frac{S_1}{E_3}, \qquad d_{33} = \frac{S_3}{E_3},$$

dove $S_1 = \Delta l / l$ e $S_3 = \Delta t / t$ sono le deformazioni lungo l'asse $x$ (1) e l'asse $z$ (3), rispettivamente. Si noti che la deformazione non è necessariamente parallela al campo elettrico $E_3$. Per i materiali PZT, $d_{31}$ è all'incirca la metà di $d_{33}$. Secondo i parametri dell'Esperimento A, si può dimostrare che la lunghezza $l$ varia di più quando una tensione $V$ viene applicata tra gli elettrodi, cioè,

$$\Delta l = l\,d_{31}E_3 = \frac{l}{t}\,d_{31}V,$$ $$\Delta w = \frac{w}{t}\,d_{31}V,$$ $$\Delta t = t\,d_{33}E_3 = d_{33}V \approx 2\,d_{31}V,$$

dove $l/t \gg w/t \gg 2$. Per semplificare l'analisi teorica, per una lastra lunga e sottile di questo tipo, si possono trascurare le vibrazioni lungo le direzioni della larghezza (asse $y$) e dello spessore (asse $z$), e il problema si riduce a un problema di vibrazione monodimensionale. Pertanto, rimuoviamo il pedice ridondante e indichiamo semplicemente $d_{31}$ come $d$. Negli esperimenti D ed E, la vibrazione trascurata lungo la direzione della larghezza (asse $y$) può causare una lieve imperfezione nella misurazione.

La piastra PZT si comporta come un condensatore puro (con una capacità $C$ secondo A.1) quando viene eccitata da segnali a bassa frequenza. Tuttavia, all'aumentare della frequenza, la vibrazione della piastra PZT modifica in modo significativo il comportamento del suo circuito. A certe frequenze, dette **frequenze di risonanza**, la piastra vibra intensamente e la sua impedenza raggiunge un valore minimo. Insieme alle frequenze di risonanza, esistono anche delle frequenze in cui l'impedenza raggiunge un valore massimo; le chiamiamo **frequenze di antirisonanza**.

La prima frequenza di risonanza $f_r$ della piastra è associata al suo modo di vibrazione fondamentale lungo la direzione della lunghezza (asse $x$). In prossimità di $f_r$, la piastra PZT può essere approssimata da un semplice circuito, in cui due condensatori ($C_0$ e $C_1$) e un induttore ($L_1$) sono disposti come mostrato nella Figura 8.

<!--fig:start-->
![[APhO_2015_exp_p13_f8.png]]
*Figura 8. Il modello di circuito equivalente (in risposta a un segnale di eccitazione esterno) della piastra PZT in prossimità della sua prima frequenza di risonanza. La piastra PZT vibra nel suo modo fondamentale. Nelle condizioni al contorno libere, il punto medio lungo la direzione della lunghezza è un nodo.*
<!--fig:end-->

**B.1** [1,0 punti]
Deriva le espressioni per la frequenza di risonanza $f_r$ e la frequenza di antirisonanza $f_a$ del circuito equivalente.

Il coefficiente piezoelettrico $d$ può essere calcolato mediante la seguente formula:

$$d = \sqrt{\dfrac{\varepsilon_0\,\varepsilon_r}{128\,f_r^4\,l^2\,\rho\left[\dfrac{1}{(2\pi f_a)^2 - (2\pi f_r)^2} + \dfrac{1}{32 f_r^2}\right]}}\,.$$

Ora eseguiamo l'esperimento per localizzare $f_r$ e $f_a$. Si vedano gli schemi del circuito nella Figura 9. Manteniamo costante l'ampiezza di uscita (la tensione $V$) del generatore di segnali, in modo che l'impedenza della piastra PZT correli con la corrente alternata nel circuito.

<!--fig:start-->
![[APhO_2015_exp_p14_f9.png]]
*Figura 9. Schemi dei circuiti per la misurazione delle frequenze di risonanza e di antirisonanza.*
<!--fig:end-->

**B.2** [3,5 punti]
Misura la corrente alternata $I$ che attraversa la piastra PZT in funzione della frequenza del segnale $f$. Traccia la curva $I$–$f$ e determina la frequenza di risonanza $f_r$ e la frequenza di antirisonanza $f_a$. Calcola di conseguenza il coefficiente piezoelettrico $d$.

Istruzioni: 1. Collegare il generatore di segnali, il multimetro digitale e la piastra PZT secondo la Figura 9. Si noti che la piastra PZT deve essere bloccata a metà lunghezza, nella direzione longitudinale, utilizzando la pinza Kelvin, poiché il punto medio è il nodo nella condizione al contorno libera. 2. L'ampiezza del segnale di uscita varia poco con la frequenza se la manopola "Amplitude" del generatore di segnali rimane invariata. Tuttavia, il multimetro digitale potrebbe non rispondere ai segnali con frequenza superiore a $40\ \mathrm{kHz}$. Non sono richiesti dati superiori a $40\ \mathrm{kHz}$. 3. **Attenzione:** mantenere intatta la piastra PZT bloccata durante l'esperimento. Un leggero spostamento potrebbe causare una deriva della lettura attuale. 4. **Attenzione:** come menzionato in A.1, si deve effettuare la misurazione a temperatura ambiente. Evitare di riscaldare direttamente la piastra con la mano. 5. **Attenzione:** se, dopo lo sweep di frequenza, non si sente alcun suono acuto provenire dalla piastra sottoposta a prova e si è certi della propria configurazione di misurazione, si deve contattare l'organizzatore, poiché gli strumenti potrebbero essere difettosi.

---

### Esperimento C — La temperatura di Curie della piastra di PZT [4,0 punti]

La maggior parte degli isolanti presenta una suscettività dielettrica insensibile alle variazioni di temperatura. Tuttavia, la permittività relativa statica delle ceramiche PZT varia con la temperatura secondo la relazione

$$\varepsilon_r = A + \frac{B}{T - T_c}, \qquad \text{where } T > T_c.$$

Qui $A$ e $B$ sono costanti indipendenti dalla temperatura. Questa relazione è nota come **legge di Curie-Weiss**. I parametri $B$ e $T_c$ sono chiamati rispettivamente **costante di Curie** e **temperatura di Curie**, in onore di Pierre Curie.

Si verifica una transizione di fase alla temperatura di transizione $T_c$. Al di sopra di $T_c$, la sostanza si trova nella fase paraelettrica, in cui i dipoli elementari delle varie celle unitarie del cristallo sono orientati casualmente. Al di sotto di $T_c$, i dipoli elementari interagiscono tra loro, generando un campo interno che allinea i dipoli. In assenza di un campo elettrico applicato, compare una polarizzazione spontanea. La permittività relativa al di sotto di $T_c$ è data da

$$\varepsilon_r = 1 + \frac{B}{2(T_c - T)}, \qquad \text{where } T < T_c.$$

<!--fig:start-->
![[APhO_2015_exp_p15_f0.png]]
*Pierre Curie.*
<!--fig:end-->

Dall'Esperimento A sappiamo che $\varepsilon_r \gg 1$. Possiamo trascurare il termine costante per ottenere un'approssimazione della permittività relativa statica pari a

$$\varepsilon_r = \frac{B}{2(T_c - T)}, \qquad \text{where } T < T_c.$$

Pertanto, anche la capacità della piastra di PZT ottenuta da A.1 potrebbe variare con la temperatura. Poiché la temperatura di Curie della piastra di PZT è molto superiore alla temperatura di ebollizione dell'acqua, stimeremo la sua temperatura di Curie mediante estrapolazione lineare.

**C.1** [1,5 punti]
Ora misura la capacità della piastra PZT a varie temperature e registra i dati.

Istruzioni: 1. Utilizzare il cavo con due spinotti banana e due pinze a coccodrillo per collegare la piastra PZT al multimetro digitale. Prestare attenzione alla polarità delle due pinze a coccodrillo quando si fissa la piastra PZT. Non utilizzare la pinza Kelvin perché le sue plastiche ABS si ammorbidiscono quando vengono riscaldate. 2. Mettere la piastra PZT all'interno del sacchetto di plastica. Utilizzare la clip di plastica per fissare il cavo e il sacchetto. **Avvertenza:** un lato del sacchetto è aperto. Non strappare l'altro lato! 3. Versare l'acqua in bottiglia $1.5\ \mathrm{L}$ nel bagno d'acqua. Immergere il sacchetto di plastica nell'acqua. Utilizzare il ciottolo per tenere il sacchetto di plastica nell'acqua. 4. Accendere il bagno d'acqua e impostare la temperatura di destinazione. **Avvertenza:** è strettamente vietato accendere la macchina se l'unità di riscaldamento non è coperta d'acqua. 5. **Avvertenza:** prestare molta attenzione all'acqua calda nel bagno d'acqua. Ricordare che l'acqua a temperature superiori a $50\ ^\circ\mathrm{C}$ può causare ustioni. Per motivi di sicurezza, si prega di non impostare una temperatura superiore a $90\ ^\circ\mathrm{C}$. 6. La temperatura aumenterà lentamente. Si prega di registrare la capacità $C$ della piastra PZT a diverse temperature. 7. Spegnere il bagno d'acqua e staccare il cavo di alimentazione dalla presa di corrente al termine della misurazione. 8. **Suggerimento:** per accelerare l'esperimento, si può scegliere di impostare la temperatura di destinazione a $90\ ^\circ\mathrm{C}$ e registrare la capacità man mano che la temperatura aumenta.

**C.2** [2,5 punti]
Analizza i dati, traccia un grafico appropriato e calcola di conseguenza la temperatura di Curie.

---

### Esperimento D — Applicazione: misurazione della velocità del suono nell'alluminio [6,5 punti]

Nei solidi, il suono può propagarsi sia come onde longitudinali sia come onde trasversali. Di seguito sono illustrati i movimenti del mezzo responsabili dei due tipi di onde.

<!--fig:start-->
![[APhO_2015_exp_p17_f10.png]]
*Figura 10. Onde longitudinali e trasversali nei solidi.*
<!--fig:end-->

Nelle **onde longitudinali**, l'oscillazione avviene nella direzione longitudinale o nella direzione di propagazione dell'onda. Le onde longitudinali possono essere generate nei liquidi così come nei solidi, poiché l'energia si propaga attraverso la struttura atomica tramite una serie di movimenti di compressione ed espansione.

Nelle **onde trasversali**, lo spostamento del mezzo è perpendicolare alla direzione di propagazione dell'onda. Le onde trasversali richiedono un mezzo solido per propagarsi e non possono propagarsi efficacemente nei liquidi o nei gas.

In questo esperimento, misureremo le velocità delle onde sonore longitudinali e trasversali in una barra di alluminio. Misureremo prima la velocità dell'onda trasversale, poi quella dell'onda longitudinale.

**D.1** [0,6 punti]
Si assuma che la lunghezza della barra di alluminio sia $L$ e che la velocità dell'onda sia $u$. Sotto la condizione al contorno libera, si ricavi l'equazione per le frequenze $f_n$ delle onde stazionarie (risonanti) lungo la barra lunga. Successivamente, si ricavi l'equazione per la velocità dell'onda $u$ a partire da $f_n$.

Ora, utilizziamo una piastra PZT come trasduttore per generare onde sonore all'interno della barra di alluminio, e utilizziamo un'altra piastra PZT come sensore di vibrazione per rilevare le onde sonore riflesse.

Innanzitutto misuriamo la velocità dell'onda trasversale. Come discusso nell'Esperimento B, la vibrazione lungo la direzione della lunghezza è dominante. Posizioniamo il trasduttore e il sensore all'estremità della barra, come illustrato nella Figura 11. La vibrazione del trasduttore si propagherà all'interno della barra per attrito, formando onde trasversali.

<!--fig:start-->
![[APhO_2015_exp_p18_f11.png]]
*Figura 11. Illustrazione della configurazione per la misurazione della velocità dell'onda trasversale (vista in pianta).*
<!--fig:end-->

**D.2** [1,6 punti]
Utilizzare il metro a nastro d'acciaio per leggere la lunghezza $L$ della barra di alluminio. Si prega di ripetere la misurazione più volte e di calcolare la media e l'errore standard.

Mentre si modifica la frequenza delle onde sonore prodotte dal trasduttore, registrare i valori di picco monitorati dal sensore. Tracciare uno spettro contenente tutti i picchi di risonanza misurati, simile a quello mostrato nella Figura 12.

Istruzioni: 1. Seguire i passaggi da 2 a 4 per disporre la configurazione sperimentale come illustrato nella Figura 11. Si noti che la scatola di plastica è progettata appositamente per contenere la configurazione. 2. Collocare la barra di alluminio nel canale lungo della scatola di plastica e usare la gomma per premere le piastre PZT contro un'estremità della barra di alluminio, come illustrato nella Figura 11. Le due piastre non devono toccarsi. 3. Mettere la molla sull'altra estremità del canale per spingere delicatamente la barra contro le piastre PZT. 4. Collegare una piastra PZT al generatore di segnali come trasduttore. Collegare l'altra piastra PZT al multimetro digitale come sensore. Prestare attenzione alla polarità quando si usano le pinze a coccodrillo. 5. La piastra PZT è fragile e non è disponibile alcuna piastra di ricambio. 6. Usare tappi per le orecchie se il suono acuto vi infastidisce. 7. Si raccomanda di eseguire una scansione della frequenza nell'intervallo compreso tra $0$ e $40\ \mathrm{kHz}$.

<!--fig:start-->
![[APhO_2015_exp_p19_f12.png]]
*Figura 12. Spettro esemplificativo che mostra tutti i picchi di risonanza.*
<!--fig:end-->

**D.3** [1,4 punti]
Identificare i picchi di risonanza che probabilmente derivano dalle onde trasversali. Calcolare di conseguenza la velocità delle onde trasversali ed effettuare l'analisi degli errori.

> **Attenzione:** potrebbero esserci picchi irrilevanti causati dall'imperfezione della configurazione sperimentale, ad esempio da una condizione al contorno libera non perfetta. È necessario valutare la situazione e ignorare i picchi irrilevanti durante l'analisi.

Modificando lo stile di contatto tra le piastre PZT e la sbarra, possiamo anche misurare la velocità dell'onda longitudinale nella sbarra. Fissare il trasduttore e il sensore alla sbarra come illustrato nella Figura 13. Le vibrazioni lungo la direzione longitudinale del trasduttore si propagheranno nella sbarra per compressione, formando onde longitudinali.

<!--fig:start-->
![[APhO_2015_exp_p20_f13.png]]
*Figura 13. Illustrazione della configurazione per misurare la velocità dell'onda longitudinale.*
<!--fig:end-->

Come discusso nell'Esperimento B, sebbene la vibrazione lungo la direzione della lunghezza sia dominante, esistono anche vibrazioni lungo altre direzioni, le quali potrebbero generare onde sonore all'interno della sbarra e introdurre ulteriori picchi di risonanza nello spettro. Si noti che le vibrazioni lungo altre direzioni introducono soltanto onde trasversali. Pertanto, gli ulteriori picchi di risonanza non coincideranno con i picchi causati dalle onde stazionarie longitudinali.

**D.4** [1,5 punti]
Mentre si modifica la frequenza delle onde sonore prodotte dal trasduttore, registrare i valori di picco monitorati dal sensore. Disegnare uno spettro contenente tutti i picchi di risonanza misurati, simile a quello mostrato nella Figura 12.

Istruzioni: 1. Seguire i passaggi da 2 a 5 per disporre la configurazione sperimentale come illustrato nella Figura 13. Si noti che la scatola di plastica è progettata appositamente per ospitare la configurazione. 2. Allineare le due piastre PZT, rispettivamente, nelle due fessure sottili all'estremità di un lato della scatola di plastica. 3. Con la lunga barra di alluminio inserita nel solco, utilizzare la gomma come cuscinetto per premere le piastre PZT contro un'estremità della barra. 4. Inserire la molla sull'altra estremità per spingere delicatamente la barra contro le piastre PZT. 5. Collegare una piastra PZT al generatore di segnali come trasduttore. Collegare l'altra piastra PZT al multimetro digitale come sensore. Prestare attenzione alla polarità quando si utilizzano le pinze a coccodrillo. 6. **Attenzione:** lo stile di contatto tra le piastre PZT e la barra è fondamentale. Assicurarsi che i bordi delle piastre PZT siano a pieno contatto con il fianco della barra, per evitare un contatto puntiforme o parziale. 7. **Attenzione:** se si riscontrano troppi picchi di risonanza nello spettro, si può provare a ridurre l'ampiezza del segnale proveniente dal generatore di segnali e/o a allentare leggermente la pressione tra le piastre PZT e la barra, per ridurre la generazione di onde trasversali. Si può anche provare a rimuovere la molla sull'altra estremità, se il contatto tra le piastre PZT e la barra è comunque adeguato senza la molla. 8. Si raccomanda di eseguire una scansione in frequenza tra $0$ e $40\ \mathrm{kHz}$.

**D.5** [1,4 punti]
Confronta con il risultato in D.2, identifica i picchi di risonanza causati dalle onde trasversali. Seleziona i picchi di risonanza derivanti dalle onde longitudinali e calcola di conseguenza la velocità dell'onda longitudinale. Effettua l'analisi degli errori.

---

### Esperimento E — Applicazione: localizzazione di un difetto in una barra di alluminio [2,0 punti]

<!--fig:start-->
![[APhO_2015_exp_p22_f14.png]]
*Figura 14. Illustrazione della configurazione per individuare un difetto in una barra di alluminio.*
<!--fig:end-->

Dopo aver determinato la velocità dell'onda longitudinale nell'Esperimento D, qui cerchiamo di individuare, lungo la lunga barra di alluminio, un difetto creato artificialmente, ossia un taglio profondo.

Le onde sonore che si propagano attraverso i materiali solidi sono state impiegate per rilevare crepe nascoste, cavità e altre discontinuità interne nei metalli, nei materiali compositi, nelle materie plastiche e nelle ceramiche. I test ultrasonici industriali vengono eseguiti generando ripetutamente un breve impulso di diversi megahertz con un'ampiezza fino a diverse centinaia di volt per azionare il trasduttore, e poi amplificando il segnale ricevuto per verificare se vi sia qualche riflessione proveniente da un difetto. Tecnicamente, ciò è troppo complicato per la nostra configurazione attuale. Invece, come semplice dimostrazione, utilizziamo di nuovo il metodo risonante per rilevare un taglio profondo e piatto sull'asta. A differenza di quanto avviene nell'Esperimento D, le onde sonore verranno rimandate indietro nel punto del taglio profondo anziché all'estremità lontana dell'asta. Pertanto, la disposizione dei picchi di risonanza nello spettro sarà diversa da quella dell'Esperimento D, e ciò potrà costituire il criterio per localizzare il punto del taglio profondo. Il rilevamento può essere effettuato utilizzando onde longitudinali.

**E.1** [1,2 punti]
Mentre si modifica la frequenza delle onde sonore prodotte dal trasduttore, registrare i valori di picco monitorati dal sensore. Tracciare uno spettro contenente tutti i picchi di risonanza misurati, simile a quello mostrato nella Figura 12.

**E.2** [0,8 punti]
Nel spettro misurato, identificare i picchi di risonanza corrispondenti all'esistenza del taglio profondo. Stimare la distanza dallo spot del taglio all'estremità dell'asta a contatto con le piastre PZT.

**Fonte:** [Testo (PDF) — p.3](https://drive.google.com/file/d/1yQ9dA9qBEEjkxRMzbEH_Rp4pVpVEPPZu/view)
**Topic:** [[Circuits]], [[Oscillations & Waves]]
**Metodi:** [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Equivalent Circuit Reduction (metodo)|Equivalent Circuit Reduction]], [[Error Propagation (metodo)|Error Propagation]], [[Wave Equation (metodo)|Wave Equation]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Measurement & Instrumentation (competenza)|Measurement & Instrumentation]], [[Error Propagation (competenza)|Error Propagation]], [[Graph Linearization (competenza)|Graph Linearization]]
**Objects:** [[Capacitor (object)|Capacitor]], [[Inductor (object)|Inductor]], [[Spring (object)|Spring]]
