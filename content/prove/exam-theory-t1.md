---
title: IPhO 2024 — Teorica — T1
tipo: prova
tags:
  - kg/prova
  - paese/international
  - comp/IPhO
description: >-
  IPhO 2024 — Teorica — T1: 1 quesito (International, Internazionale). Argomenti
  principali: Astrophysics, Conservation of Energy, Thermodynamics.
---
<div class="atom-reader" data-prova="exam-theory-t1"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="IPhO 2024 — Teorica — T1 — Quesito 1" data-tags="kg/prova,paese/International,comp/IPhO,tipo-gara/individuale,livello/internazionale,difficolta/5,multidisciplina/multi,topic/thermodynamics,topic/astrophysics,topic/conservation-of-energy,argomento/meccanica,object/planet,object/star"></span>

<div class="qlang-switch" data-default="it"></div>



## L’effetto serra

Nel 2021 Syukuro Manabe e Klaus Hasselmann hanno ricevuto metà del premio Nobel per la fisica per il modello del clima terrestre e per la previsione accurata del riscaldamento globale dovuto alle attività industriali umane. In questo problema si studia un modello semplice di quel riscaldamento, dovuto all’effetto serra. I gas serra modificano il modo in cui l’atmosfera trasmette o assorbe la radiazione infrarossa della Terra, e la temperatura media del pianeta sale.

Ogni corpo, a seconda della temperatura, emette radiazione termica. La grandezza $u(\lambda,T)\,d\lambda$ è la potenza termica irraggiata per unità di area da un corpo a temperatura $T$, tra le lunghezze d’onda $\lambda$ e $\lambda+d\lambda$. Per la teoria di Planck del corpo nero

$$
u(\lambda,T)=\frac{2\pi hc^{2}}{\lambda^{5}}\frac{1}{\exp\!\left(\dfrac{hc}{\lambda k_B T}\right)-1}, \tag{1}
$$

con $hc=1{,}24\times 10^{3}\,\mathrm{eV\cdot nm}$ e $k_B=8{,}62\times 10^{-5}\,\mathrm{eV/K}$. La lunghezza d’onda a cui $u(\lambda,T)$ è massima segue dalla legge dello spostamento di Wien, $\lambda_{\max}T=b$. Dalla (1) si ricava

$$b=\frac{hc}{x_m k_B},$$

dove la grandezza adimensionale $x_m$ è la radice non banale di un’equazione $f(x)=0$. La funzione $f(x)$ va ricavata in uno dei punti seguenti.

La potenza irraggiata per unità di area da un corpo nero, su tutte le lunghezze d’onda, è data dalla legge di Stefan-Boltzmann,

$$U(T)=\sigma T^{4},$$

con $\sigma=5{,}67\times 10^{-8}\,\mathrm{W/m^{2}K^{4}}$.

Per la legge di Kirchhoff, in equilibrio termico un corpo che assorbe una certa frazione della radiazione incidente a una data lunghezza d’onda emette, a quella stessa lunghezza d’onda, la stessa frazione della radiazione di corpo nero.

In tutto il problema il Sole è un corpo nero alla temperatura media di superficie $T_S=5{,}77\times 10^{3}\,\mathrm{K}$. Il raggio del Sole è $R_S=6{,}96\times 10^{8}\,\mathrm{m}$ e la distanza media Terra-Sole è $d=1{,}50\times 10^{11}\,\mathrm{m}$. Si indica con $\tilde{u}_S(\lambda)$ la potenza spettrale solare che arriva su un’area unitaria della Terra, normale alla direzione della radiazione. L’integrale su tutte le lunghezze d’onda,

$$S_0=\int\tilde{u}_S(\lambda)\,d\lambda,$$

è la costante solare.

La Terra è in equilibrio termico e ha la stessa temperatura in ogni punto della superficie. In ogni parte si esprima la grandezza richiesta in funzione dei dati del problema, e se ne dia poi il valore numerico con tre cifre significative. Le unità richieste sono sul foglio delle risposte.

## A. La Terra come corpo nero

In questa parte la superficie della Terra è un corpo nero e si trascura l’atmosfera.

**A-1.** Determinare la costante solare $S_0$. (0,6 pt)

**A-2.** Determinare la temperatura della Terra $T_E$. (0,6 pt)

**A-3.** Determinare la funzione $f(x)$. (0,4 pt)

**A-4.** Calcolare il valore numerico di $x_m$ e, da questo, il valore di $b$. (0,4 pt)

**A-5.** Determinare $\lambda_{\max}$ per il Sole e per la Terra. (0,2 pt)

Nella figura 1 sono riportate $\gamma\tilde{u}_S(\lambda)$ e $u(\lambda,T_E)$ in funzione di $\lambda$. Il coefficiente adimensionale $\gamma$ riscala $\tilde{u}_S(\lambda)$ in modo che i due massimi coincidano.

**A-6.** Determinare $\gamma$. (0,8 pt)

Figura 1. Grafico di $u(\lambda,T_E)$ (in rosso) e di $\gamma\tilde{u}_S(\lambda)$ (in blu) in funzione di $\lambda$.

## B. L’effetto serra

L’atmosfera è uno strato sottile, a piccola distanza dalla superficie, così che la differenza tra l’area dello strato e l’area della superficie si può trascurare (figura 2). Nel seguito si supponga che la parte principale della radiazione termica della Terra e del Sole sia emessa a lunghezze d’onda vicine a $\lambda_{\max}$ di ciascuna delle due. Lo strato di atmosfera riflette una frazione $r_A=0{,}255$ della radiazione visibile-ultravioletta che vi incide dall’alto o dal basso, e trasmette il resto. Non riflette l’infrarosso: ne assorbe una frazione $\varepsilon$ e trasmette il resto. Questo è l’effetto serra, e cambia la temperatura media della Terra. La superficie terrestre, dal canto suo, riflette una frazione $r_E$ della radiazione visibile-ultravioletta, assorbe il resto di quella radiazione e assorbe tutto l’infrarosso.

Figura 2. Flussi termici tra la Terra e l’atmosfera.

**B-1.** Si ponga $\varepsilon=1$ e $r_E=0$. Calcolare la temperatura della Terra $T_E$ e la temperatura dell’atmosfera $T_A$. (1,0 pt)

Si supponga ora $r_E\neq 0$. Il sistema Terra più atmosfera riflette una frazione diversa della radiazione solare: è l’albedo, indicata con $\alpha$.

**B-2.** Esprimere l’albedo $\alpha$ in funzione di $r_E$ e $r_A$. Calcolarne poi il valore numerico per $r_E=0{,}102$ e $r_A=0{,}255$. (1,6 pt)

**B-3.**

a) Esprimere la temperatura della Terra in funzione di $\sigma$, $\alpha$, $S_0$ ed $\varepsilon$.

b) Con i dati del problema e con l’albedo calcolata, determinare il valore di $\varepsilon$ che dà la temperatura media attuale della Terra, $T_E=288\,\mathrm{K}$.

(1,0 pt)

**B-4.** Determinare $\mathrm{d}T_E/\mathrm{d}\varepsilon$ e di quanto aumenta la temperatura della Terra se $\varepsilon$ cresce dell’un per cento. (0,8 pt)

Si assumano ora $T_A=245\,\mathrm{K}$ e $T_E=288\,\mathrm{K}$. Questi valori vengono dai dati reali e possono differire da quelli ottenuti nei punti precedenti. Dalla Terra all’atmosfera è mantenuto un flusso termico non radiativo (per esempio convettivo)

$$J_{NR}=k(T_E-T_A),$$

dove $k$ è una costante. $J_{NR}$ è la potenza trasmessa per unità di area.

**B-5.** Calcolare $\varepsilon$ e $k$ in funzione di $T_E$, $T_A$, $\sigma$, $\alpha$ e $S_0$. (1,6 pt)

**B-6.**

a) Derivando rispetto a $\varepsilon$ le equazioni ottenute in B-5, scrivere le due equazioni algebriche soddisfatte da $\mathrm{d}T_A/\mathrm{d}\varepsilon$ e $\mathrm{d}T_E/\mathrm{d}\varepsilon$.

b) Con queste equazioni, determinare di quanto varia la temperatura della Terra se $\varepsilon$ aumenta dell’un per cento.

(1,0 pt)

**Topic:** [[Thermodynamics]], [[Astrophysics]], [[Conservation of Energy]]
**Metodi:** [[Energy Conservation Method (metodo)|Energy Conservation Method]], [[Physical Modeling (metodo)|Physical Modeling]], [[Photon Energy Relation (metodo)|Photon Energy Relation]], [[Calculus-Integration (metodo)|Calculus-Integration]], [[Differential Equations (metodo)|Differential Equations]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Planet (object)|Planet]], [[Star (object)|Star]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/12bTwop7zUlS7OgUz9RYRdXBVrb_YkAzL/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/16il1lSEyRaHe7Leh01FP_4NqeWr2YAv_/view)


<div class="qlang-split" data-lang="en"></div>

**u(λ, T) = 2πhc2**

The Greenhouse Effect In 2021, Syukuro Manabe and Klaus Hasselmann were awarded half of the Nobel Prize in Physics for their work in modeling Earth's climate and accurately predicting the global warming caused by human industrial activities. In this problem, we will examine a simple model of global warming due to the greenhouse effect. The greenhouse gases alter the optical properties of Earth's atmosphere in transmitting or absorbing Earth's infrared radiation, resulting in a rise in the average temperature of the planet. All objects, at different temperatures, emit thermal radiation. The quantity indicates the thermal radiative power per unit area of an object at temperature between the wavelengths and . According to Planck’s theory of blackbody radiation, we have , (1) in which and . The wavelength corresponding to the maximum of comes from the relation (Wien’s displacement law). Indeed, using equation (1), it can be shown that , where the dimensionless quantity is the non-trivial root of an equation of the form ; you are asked to find the function in one of the following tasks. Total radiative power per unit area of a blackbody in all wavelengths is given by the Stefan-Boltzmann law as where . Moreover, according to Kirchhoff’s law of radiation, at thermal equilibrium a body absorbing a certain fraction of the incident radiation at a specific wavelength will radiate the same fraction of the blackbody radiation at that same wavelength. Throughout this problem assume that the Sun is a blackbody at its average surface temperature of . The Sun’s radius is and the average distance between the Earth and the Sun is . We denote by , the spectral solar power radiated into a unit area of the Earth normal to the direction of radiation. The integral of this quantity over all wavelengths, i.e. , is called the solar constant. In this problem assume that the Earth is in thermal equilibrium and has the same temperature at all points on its surface. In all parts of the problem, express the desired quantity in parametric form in terms of the data given in the problem and then find its numerical value accurate to three significant figures. The required units are indicated on the answer sheet.
A. Earth as a Blackbody
$u(\lambda$, $T)d\lambda$ T $\lambda$ $\lambda$ + $d\lambda$ $u(\lambda$, T) = $2\pi hc2$ $\lambda5$ 1 exp( hc $\lambda kBT$ ) $-1$ hc = 1.24 $\times$ 103 eV $\cdot nm$ kB = 8.62 $\times 10-5$ eV/K $u(\lambda$, T) $\lambda maxT$ = b b = hc xmkB xm f(x) = 0 f(x) U(T) = $\sigma T$ 4 $\sigma$ = 5.67 $\times 10-8$ W/m2K4 TS = 5.77 $\times$ 103 K RS = 6.96 $\times$ 108 m d = 1.50 $\times$ 1011 m $\tilde{u}_S(\lambda)$ S0 = $\tilde{\int}uS(\lambda)d\lambda$ Points: 30 Time: 5.0 Hours IPhO 2024 Theory, English (Official) Page 1 of 16

In this part, consider the Earth's surface as a blackbody and neglect the Earth's atmosphere. A-1 Find the solar constant, S0. 0.6 pt A-2 Find the Earth's temperature, TE. 0.6 pt A-3 Find the function f(x). 0.4 pt A-4 Calculate the numerical value of xm, and from this value of xm, find the value of TE. 0.4 pt A-5 Find b for the Sun and the Earth. 0.2 pt In Figure 1, the functions f(x) and b are plotted versus xm, where b is a dimensionless coefficient to rescale such that the values of the two peaks coincide. A-6 Determine TE. 0.8 pt S0 TE f(x) xm xm b $\lambda max$ $\tilde{\gamma}uS(\lambda$) $u(\lambda$, TE) $\lambda$ $\gamma$ $\tilde{u}_S(\lambda)$ $\gamma$ Points: 30 Time: 5.0 Hours IPhO 2024 Theory, English (Official) Page 2 of 16

Figure 1 - The plot of (red) and (blue) versus
B. The Greenhouse Effect
In this part, we introduce a simple model in which the Earth’s atmosphere is modeled as a thin layer at a small distance above the Earth’s surface so that the difference between the area of the atmosphere’s layer and the area of the Earth's surface can be neglected (see figure 2). In what follows assume that the major part of the thermal radiation from the Earth and the Sun are emitted at wavelengths near the for each one. Also assume that the “atmosphere layer” reflects a fraction of the visible-ultraviolet radiation incident from above or below, and completely transmits the rest. Assume that the atmosphere does not reflect any part of the infrared radiation; however, it absorbs a fraction of the infrared radiation and transmits the rest. This behavior, known as the greenhouse effect, changes the average temperature of the Earth. The Earth’s surface, on the other hand, reflects a fraction of the visible-ultraviolet radiation and absorbs the rest of this radiation and all the infrared radiation. $u(\lambda$, TE) $\tilde{\gamma}uS(\lambda$) $\lambda$ $\lambda max$ rA = 0. 255 $\epsilon$ rE Points: 30 Time: 5.0 Hours IPhO 2024 Theory, English (Official) Page 3 of 16

Figure 2 - Thermal flows between the Earth and the atmosphere B-1 Assume that and , and calculate the Earth's temperature and the atmosphere's temperature . 1.0 pt Now assume that . In this case, the combined system of “Earth + atmosphere” reflects a different fraction of the solar radiation, called “albedo” and denoted by . B-2 Determine the albedo, , in terms of and . Then calculate its numerical value assuming (and ). 1.6 pt $\epsilon$ = 1 rE = 0 TE TA rE $\neq0$ $\alpha$ $\alpha$ rE rA rE = 0. 102 rA = 0. 255 Points: 30 Time: 5.0 Hours IPhO 2024 Theory, English (Official) Page 4 of 16

B-3
a) Express the Earth’s temperature in terms of  ,
, , and .
b) Using the given data and the calculated albedo, find the numerical
whose value leads to the current average temperature of for the Earth. 1.0 pt B-4 Find and determine by how much the Earth's temperature increases if increases by one percent. 0.8 pt Assume and . These values come from real data and may differ from the results which you have obtained in the previous tasks. Now suppose that a non-radiative (e.g. convective) thermal flow is maintained from the Earth to the atmosphere, where is a constant. The quantity, , is the transmitted power per unit area. B-5 Calculate and in terms of , , , , and . 1.6 pt B-6
a) Differentiating the equations obtained in part B-5 with respect to , find
The two algebraic equations satisfied by and .
b) Use these equations to find the numerical value of the change in the Earth's
temperature as a result of a one percent increase in the value of . 1.0 pt $\sigma \alpha$ S0 $\epsilon$ $\epsilon$ TE = 288 K dTE $d\epsilon$ $\epsilon$ TA = 245 K TE = 288 K JNR = k(TE $-TA$) k JNR $\epsilon$ k TE TA $\sigma \alpha$ S0 $\epsilon$ dTA $d\epsilon$ dTE $d\epsilon$ $\epsilon$ Points: 30 Time: 5.0 Hours IPhO 2024 Theory, English (Official) Page 5 of 16

**Topic:** [[Thermodynamics]], [[Astrophysics]], [[Conservation of Energy]]
**Metodi:** [[Energy Conservation Method (metodo)|Energy Conservation Method]], [[Physical Modeling (metodo)|Physical Modeling]], [[Photon Energy Relation (metodo)|Photon Energy Relation]], [[Calculus-Integration (metodo)|Calculus-Integration]], [[Differential Equations (metodo)|Differential Equations]]
**Competenze:** [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Physical Reasoning (competenza)|Physical Reasoning]], [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** [[Planet (object)|Planet]], [[Star (object)|Star]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/12bTwop7zUlS7OgUz9RYRdXBVrb_YkAzL/view)
**Soluzione:** [Soluzioni (PDF)](https://drive.google.com/file/d/16il1lSEyRaHe7Leh01FP_4NqeWr2YAv_/view)
