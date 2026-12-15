---
title: IPhO 2019 — Sperimentale — E2 appendice
tipo: prova
tags:
  - kg/prova
  - paese/international
  - comp/IPhO
description: >-
  IPhO 2019 — Sperimentale — E2 appendice: 2 quesiti (International,
  Internazionale). Argomenti principali: Thermodynamics, Electromagnetic
  Induction.
---
<div class="atom-reader" data-prova="e2_appendix"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="IPhO 2019 — Sperimentale — E2 appendice — Quesito 1" data-tags="kg/prova,paese/International,comp/IPhO,tipo-gara/individuale,livello/internazionale,difficolta/5,multidisciplina/bi,topic/thermodynamics,topic/electromagnetic-induction,argomento/meccanica,object/rod"></span>

<div class="qlang-switch" data-default="it"></div>



**Wiedemann-Franz law – Appendix, Part A: regime quasi-stazionario e correzione della conducibilità termica**

Si usa un semplice modello per analizzare il trasporto di calore attraverso la barretta. Un riscaldatore fornisce potenza $P_0$ a un'estremità. In ogni punto vale:

$$P_T = -\kappa A \frac{\partial T}{\partial x}$$

dove $P_T$ è la corrente di calore nel punto $x$. Idealmente $P_T$ dovrebbe essere costante lungo la barretta. Tuttavia, due meccanismi modificano questo comportamento: (a) la potenza dissipata per variare la temperatura del materiale; (b) la perdita di potenza verso l'ambiente. L'equazione completa è:

$$\frac{\partial P}{\partial x} = -\rho c_p A \frac{\partial T}{\partial t} - K(T - T_0)$$

dove $c_p$ è il calore specifico, $\rho$ la densità, $K$ il parametro di perdita termica radiale per unità di lunghezza, e $T_0$ la temperatura ambiente.

La scala temporale del processo di riscaldamento è 2 minuti e 30 secondi, per cui si raggiunge il 95% del valore finale dopo 7 minuti e 30 secondi (come mostrato nel grafico in alto). Tuttavia, questo è valido solo per un sistema ideale. Nel sistema reale, il collegamento al serbatoio termico non è ideale e vi sono perdite radiali. Il sistema è modellizzato come una barretta collegata tramite resistenza termica a una corta barretta di alluminio (che rappresenta la pentola e il dissipatore termico), a sua volta connessa a un serbatoio d'acqua.

**Part A – Sistema ideale e correzione al prim'ordine**

Per un sistema ideale (barretta connessa solo a un serbatoio ideale), si ottiene un gradiente di temperatura costante:

$$\frac{\Delta T}{\Delta x} = -\frac{P}{\kappa A} \quad \Rightarrow \quad \kappa = \frac{P}{A \cdot \text{Slope}}$$

che fornisce $\kappa = 385\,\mathrm{W/(m\cdot K)}$.

I meccanismi di perdita influenzano il flusso di calore ma esiste sempre una relazione locale tra il gradiente di temperatura e il calore locale. Il gradiente vicino al riscaldatore è determinato dalla potenza $P$, mentre il gradiente vicino al serbatoio è determinato da $P - P_{\text{loss}}$. La correzione al prim'ordine alla pendenza è:

$$\frac{\Delta T_1 / \Delta x_1}{\Delta T_2 / \Delta x_2} = \frac{P - P_{\text{absorb}} - P_{\text{loss}}}{P} = 1 - \frac{c_p m}{P}\frac{\partial T}{\partial t} - \frac{P_{\text{loss}}}{P}$$

Con queste due correzioni l'accuratezza migliora a meno dell'1%, rispetto all'8% senza correzione.

<!--fig:start-->
![[_attachments/E2_appendix/E2_appendix_p1_f1.png]]
*Temperatura vs tempo verso regime stazionario*
<!--fig:end-->
<!--fig:start-->
![[_attachments/E2_appendix/E2_appendix_p1_f2.png]]
*Simulazione confrontata con dati misurati*
<!--fig:end-->
<!--fig:start-->
![[_attachments/E2_appendix/E2_appendix_p2_f3.png]]
*Accuratezza della correzione al prim'ordine*
<!--fig:end-->

**Topic:** [[Thermodynamics]], [[Electromagnetic Induction]]
**Metodi:** [[First Law of Thermodynamics (metodo)|First Law of Thermodynamics]], [[Differential Equations (metodo)|Differential Equations]], [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Rod (object)|Rod]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1zJu5mhqxPf2YzTjGndfTtU9LQIwL0BWu/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/1Jzwu5_-Nj1XrRSKoY-XNJV2RWk5ry0Rs/view)


<div class="qlang-split" data-lang="en"></div>

Wiedemann-Franz law – Appendix, Part A: quasi-stationary regime and correction of thermal conductivity

A simple model is used to analyze heat transfer through the bar. A heater supplies power $P_0$ to one end. At every point, the following holds:

$$P_T = -\kappa A \frac{\partial T}{\partial x}$$

where $P_T$ is the heat current at point $x$. Ideally, $P_T$ should be constant along the bar. However, two mechanisms modify this behavior: (a) the power dissipated to change the material's temperature; (b) the power loss to the environment. The complete equation is:

$$\frac{\partial P}{\partial x} = -\rho c_p A \frac{\partial T}{\partial t} - K(T - T_0)$$

where $c_p$ is the specific heat, $\rho$ is the density, $K$ is the radial heat-loss parameter per unit length, and $T_0$ is the ambient temperature.

The timescale of the heating process is 2 minutes and 30 seconds, so 95% of the final value is reached after 7 minutes and 30 seconds (as shown in the graph above). However, this applies only to an ideal system. In the real system, the connection to the thermal tank is not ideal, and there are radial losses. The system is modeled as a rod connected via thermal resistance to a short aluminum rod (which represents the pot and the heat sink), which in turn is connected to a water tank.

**Part A – Ideal System and First-Order Correction**

For an ideal system (a rod connected only to an ideal tank), a constant temperature gradient is obtained:

$$\frac{\Delta T}{\Delta x} = -\frac{P}{\kappa A} \quad \Rightarrow \quad \kappa = \frac{P}{A \cdot \text{Slope}}$$

which provides $\kappa = 385\,\mathrm{W/(m\cdot K)}$.

Loss mechanisms affect the heat flow, but there is always a local relationship between the temperature gradient and the local heat. The gradient near the heater is determined by the power $P$, whereas the gradient near the tank is determined by $P - P_{\text{loss}}$. The first-order correction to the slope is:

$$\frac{\Delta T_1 / \Delta x_1}{\Delta T_2 / \Delta x_2} = \frac{P - P_{\text{absorb}} - P_{\text{loss}}}{P} = 1 - \frac{c_p m}{P}\frac{\partial T}{\partial t} - \frac{P_{\text{loss}}}{P}$$

With these two corrections, the accuracy improves to less than 1%, compared with 8% without correction.

<!--fig:start-->
![[_attachments/E2_appendix/E2_appendix_p1_f1.png]]
Temperature vs. time toward steady state
<!--fig:end-->
<!--fig:start-->
![[_attachments/E2_appendix/E2_appendix_p1_f2.png]]
*Simulation compared with measured data*
<!--fig:end-->
<!--fig:start-->
![[_attachments/E2_appendix/E2_appendix_p2_f3.png]]
Accuracy of the first-order correction
<!--fig:end-->

**Topic:** [[Thermodynamics]], [[Electromagnetic Induction]]
**Metodi:** [[First Law of Thermodynamics (metodo)|First Law of Thermodynamics]], [[Differential Equations (metodo)|Differential Equations]], [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]]
**Objects:** [[Rod (object)|Rod]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1zJu5mhqxPf2YzTjGndfTtU9LQIwL0BWu/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/1Jzwu5_-Nj1XrRSKoY-XNJV2RWk5ry0Rs/view)



<span class="atom-split" id="q02" data-atom="q02" data-title="IPhO 2019 — Sperimentale — E2 appendice — Quesito 2" data-tags="kg/prova,paese/International,comp/IPhO,tipo-gara/individuale,livello/internazionale,difficolta/5,multidisciplina/mono,topic/thermodynamics,argomento/meccanica,object/rod"></span>

<div class="qlang-switch" data-default="it"></div>



**Wiedemann-Franz law – Appendix, Part B: ciclo raffreddamento–riscaldamento–raffreddamento**

Lo scopo di questa sezione è ottenere la perdita di calore $P_{\text{loss}}$ e la capacità termica $C = c_p m$ della barretta, al fine di correggere l'errore dell'8% del risultato della Parte A. Si disconnette la barretta dal serbatoio termico, si isola l'estremità libera e si riscalda fino a circa la temperatura della sezione precedente.

Si esegue un ciclo **raffreddamento–riscaldamento–raffreddamento** per ottenere $c_p m$ e $P_{\text{loss}}$.

**Metodo (a) – basato sulla pendenza di $T(t)$:**

Durante il raffreddamento:
$$\left.\frac{\partial T_{\text{av}}}{\partial t}\right|_{\text{Cooling}} = -\frac{P_{\text{loss}}}{c_p m}$$

Durante il riscaldamento:
$$\left.\frac{\partial T_{\text{av}}}{\partial t}\right|_{\text{Heating}} - \left.\frac{\partial T_{\text{av}}}{\partial t}\right|_{\text{Cooling}} = \frac{P_{\text{in}}}{c_p m}$$

permettendo di ricavare $c_p \cdot m$.

**Metodo (b) – basato sull'energia totale:**

Il calore totale immesso durante l'intervallo di riscaldamento, $P_{\text{in}} \cdot \Delta t_{\text{Heating}}$, è legato a $\Delta T_{\text{Heating}}$ (lo spostamento verticale tra le rette di raffreddamento $T(t)$ prima e dopo il riscaldamento) dalla relazione:

$$P_{\text{in}} \Delta t_{\text{Heating}} = c_p m \,\Delta T_{\text{Heating}}$$

Entrambi i metodi riproducono la conducibilità termica entro l'1%, con $c_p = 386\,\mathrm{J/(kg\cdot K)}$.

La perdita di calore totale è:
$$P_{\text{loss}} = -c_p \cdot m \cdot \left.\frac{\partial T_{\text{av}}}{\partial t}\right|_{\text{Cooling}} = 0.34\,\mathrm{J/s}$$

Nota: un contributo significativo alla capacità termica proviene dall'isolamento e da altri componenti del sistema; si deve pertanto usare una massa efficace maggiore della massa reale. Questo è rilevante solo per ottenere il corretto $c_p$, mentre per il resto dell'esperimento si usa solo il prodotto $c_p m$.

A seconda del metodo, il risultato di $C$ può deviare del 5%, producendo un errore trascurabile di meno dello 0.5% nel risultato della conducibilità termica.
<!--fig:start-->
![[_attachments/E2_appendix/E2_appendix_p3_f4.png]]
*Simulazione ciclo raffreddamento-riscaldamento-raffreddamento*
<!--fig:end-->
<!--fig:start-->
![[_attachments/E2_appendix/E2_appendix_p3_f5.png]]
*Misurazione tipica del ciclo con termometri*
<!--fig:end-->

<!--fig:start-->
![[_attachments/E2_appendix/E2_appendix_p4_f6.png]]
*Grafico T(t) con ΔT e Δt_Heating indicati*
<!--fig:end-->

**Topic:** [[Thermodynamics]]
**Metodi:** [[First Law of Thermodynamics (metodo)|First Law of Thermodynamics]], [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Graph Linearization (competenza)|Graph Linearization]]
**Objects:** [[Rod (object)|Rod]]
**Fonte:** [Testo (PDF) — p.3](https://drive.google.com/file/d/1zJu5mhqxPf2YzTjGndfTtU9LQIwL0BWu/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/1Jzwu5_-Nj1XrRSKoY-XNJV2RWk5ry0Rs/view)


<div class="qlang-split" data-lang="en"></div>

Wiedemann-Franz law – Appendix, Part B: cooling–heating–cooling cycle

The purpose of this section is to obtain the heat loss $P_{\text{loss}}$ and the heat capacity $C = c_p m$ of the bar, in order to correct the 8% error in the result of Part A. The bar is disconnected from the thermal reservoir, its free end is insulated, and the bar is heated to approximately the temperature of the previous section.

A cooling–heating–cooling cycle is performed to obtain $c_p m$ and $P_{\text{loss}}$.

**Method (a) – based on the slope of $T(t)$:**

During cooling: $$\left.\frac{\partial T_{\text{av}}}{\partial t}\right|_{\text{Cooling}} = -\frac{P_{\text{loss}}}{c_p m}$$

During the warm-up: $$\left.\frac{\partial T_{\text{av}}}{\partial t}\right|_{\text{Heating}} - \left.\frac{\partial T_{\text{av}}}{\partial t}\right|_{\text{Cooling}} = \frac{P_{\text{in}}}{c_p m}$$

Allowing $c_p \cdot m$ to be derived.

**Method (b) – based on total energy:**

The total heat input during the heating interval, $P_{\text{in}} \cdot \Delta t_{\text{Heating}}$, is related to $\Delta T_{\text{Heating}}$ (the vertical displacement between the cooling lines $T(t)$ before and after heating) by the relation:

$$P_{\text{in}} \Delta t_{\text{Heating}} = c_p m \,\Delta T_{\text{Heating}}$$

Both methods reproduce the thermal conductivity within 1%, with $c_p = 386\,\mathrm{J/(kg\cdot K)}$.

The total heat loss is: $$P_{\text{loss}} = -c_p \cdot m \cdot \left.\frac{\partial T_{\text{av}}}{\partial t}\right|_{\text{Cooling}} = 0.34\,\mathrm{J/s}$$

Note: A significant contribution to the heat capacity comes from the insulation and other components of the system; therefore, an effective mass greater than the actual mass must be used. This is relevant only for obtaining the correct $c_p$, whereas for the rest of the experiment, only the product $c_p m$ is used.

Depending on the method, the result of $C$ may deviate by 5%, resulting in a negligible error of less than 0.5% in the thermal conductivity result.
<!--fig:start-->
![[_attachments/E2_appendix/E2_appendix_p3_f4.png]]
*Cooling-heating-cooling cycle simulation*
<!--fig:end-->
<!--fig:start-->
![[_attachments/E2_appendix/E2_appendix_p3_f5.png]]
*Typical measurement of the cycle using thermometers*
<!--fig:end-->

<!--fig:start-->
![[_attachments/E2_appendix/E2_appendix_p4_f6.png]]
*T(t) graph with ΔT and Δt_Heating indicated*
<!--fig:end-->

**Topic:** [[Thermodynamics]]
**Metodi:** [[First Law of Thermodynamics (metodo)|First Law of Thermodynamics]], [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Physical Modeling (metodo)|Physical Modeling]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Graph Linearization (competenza)|Graph Linearization]]
**Objects:** [[Rod (object)|Rod]]
**Fonte:** [Testo (PDF) — p.3](https://drive.google.com/file/d/1zJu5mhqxPf2YzTjGndfTtU9LQIwL0BWu/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/1Jzwu5_-Nj1XrRSKoY-XNJV2RWk5ry0Rs/view)
