---
title: Spagna 2016
tipo: prova
tags:
  - kg/prova
  - anno/2016
  - paese/Spagna
  - comp/Spagna
  - cluster/Termodinamica
description: 'Spagna 2016: 1 quesito. Argomenti principali: Circuits, Thermodynamics.'
---
<div class="atom-reader" data-prova="2016-segunda_prueba_2016"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="Spagna 2016 — Quesito 1" data-tags="kg/prova,paese/Spagna,comp/Spagna,cluster/Termodinamica,object/resistor,topic/thermodynamics,topic/circuits"></span>

<div class="qlang-switch" data-default="es"></div>



**Problema experimental. Calibrado de un termistor.**

Como bien sabes, un *termómetro* es un dispositivo que permite medir la temperatura. Los termómetros clásicos se basan en el fenómeno de dilatación térmica de un líquido (mercurio o alcohol) que, al aumentar la temperatura, asciende por una columna adecuadamente graduada, es decir, calibrada.

Los *termistores* son dispositivos cuya resistencia eléctrica, $R$, varía con la temperatura, $T$. Si se conoce la dependencia $R(T)$ y se mide $R$ puede deducirse $T$, de forma que pueden emplearse como termómetros.

En los termistores llamados NTC (Negative Temperature Coefficient), la resistencia eléctrica disminuye al aumentar la temperatura. Estos termistores son muy utilizados en amplios rangos de temperatura, de $-200\,°C$ a $+1500\,°C$, ya que ofrecen gran sensibilidad y un cambio continuo en su resistencia eléctrica.

En un termistor NTC la dependencia $R(T)$ no es lineal, sino exponencial. En concreto, se ajusta bien a una dependencia del tipo

$$R = R_0 \exp\!\left[\beta\!\left(\frac{1}{T} - \frac{1}{T_0}\right)\right] \quad (1)$$

donde $T$ es la temperatura absoluta, $\beta$ es una constante característica del termistor y $R_0$ es la resistencia a la temperatura de referencia $T_0$.

Tomando logaritmos en la ecuación (1) se obtiene

$$\ln R = \beta\,\frac{1}{T} + \ln R_0 - \frac{\beta}{T_0} \quad (2)$$

Es decir, se espera una dependencia lineal entre las variables $y = \ln R$ y $x = 1/T$.

En esta prueba experimental vamos a realizar el calibrado de un termistor, es decir a determinar los valores de los parámetros $\beta$ y $R_0$, para una cierta $T_0$, a partir de una serie de medidas experimentales.

El calibrado puede llevarse a cabo introduciendo el termistor en un baño termostático cuya temperatura se puede variar de forma controlada. La resistencia del termistor se mide con un polímetro a diferentes temperaturas del baño, que se miden con un termómetro patrón. Los resultados de las medidas se presentan en la siguiente tabla:

| $T$ (°C) | 25 | 35 | 45 | 55 | 65 | 75 | 85 | 95 |
|---|---|---|---|---|---|---|---|---|
| $R$ (Ω) | 125 | 111 | 88 | 77 | 70 | 58 | 49 | 45 |

a) Representa gráficamente en el papel milimetrado los ocho puntos $(x, y)$ que se obtienen a partir de los datos de la tabla. Recuerda que, en las expresiones (1) y (2), $T$ es la temperatura absoluta.

b) Ajusta una línea recta a los puntos experimentales de la gráfica anterior.

c) A partir de este ajuste, determina los valores de $\beta$ y $R_0$ para $T_0 = 298\,\text{K}$.

d) Haz una estimación de las incertidumbres de $\beta$ y $R_0$.

<!--fig:start-->
![[_attachments/2016 segunda_prueba_2016/2016 segunda_prueba_2016_p2_f1.png]]
*NTC thermistor component photo*
<!--fig:end-->

**Topic:** [[Thermodynamics]], [[Circuits]]
**Metodi:** [[Graph Linearization (metodo)|Graph Linearization]], [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Error Propagation (metodo)|Error Propagation]]
**Competenze:** [[Graph Linearization (competenza)|Graph Linearization]], [[Experimental Data Analysis (competenza)|Experimental Data Analysis]]
**Objects:** [[Resistor (object)|Resistor]]
**Fonte:** [Testo (PDF) — p.2](https://drive.google.com/file/d/1UE2OVAByaRmnKsTK-5tBBj0B4BaGNgtx/view)


<div class="qlang-split" data-lang="it"></div>

**Problema sperimentale. Taratura di un termistore.**

Come ben sai, un *termometro* è un dispositivo che permette di misurare la temperatura. I termometri classici si basano sul fenomeno della dilatazione termica di un liquido (mercurio o alcol) che, all'aumentare della temperatura, sale lungo una colonna adeguatamente graduata, cioè calibrata.

I *termistori* sono dispositivi la cui resistenza elettrica, $R$, varia con la temperatura, $T$. Se si conosce la dipendenza $R(T)$ e si misura $R$, si può dedurre $T$, cosicché possono essere impiegati come termometri.

Nei termistori chiamati NTC (Negative Temperature Coefficient), la resistenza elettrica diminuisce all'aumentare della temperatura. Questi termistori sono molto utilizzati in ampi intervalli di temperatura, da $-200\,°C$ a $+1500\,°C$, poiché offrono una grande sensibilità e una variazione continua della loro resistenza elettrica.

In un termistore NTC, la dipendenza $R(T)$ non è lineare, bensì esponenziale. In particolare, si adatta bene a una dipendenza del tipo

$$R = R_0 \exp\!\left[\beta\!\left(\frac{1}{T} - \frac{1}{T_0}\right)\right] \quad (1)$$

dove $T$ è la temperatura assoluta, $\beta$ è una costante caratteristica del termistore e $R_0$ è la resistenza alla temperatura di riferimento $T_0$.

Prendendo i logaritmi nell'equazione (1), si ottiene

$$\ln R = \beta\,\frac{1}{T} + \ln R_0 - \frac{\beta}{T_0} \quad (2)$$

Cioè, si prevede una dipendenza lineare tra le variabili $y = \ln R$ e $x = 1/T$.

In questa prova sperimentale effettueremo la calibrazione di un termistore, ossia determineremo i valori dei parametri $\beta$ e $R_0$, per un certo $T_0$, a partire da una serie di misure sperimentali.

La calibrazione può essere effettuata inserendo il termistore in un bagno termostatico la cui temperatura può essere variata in modo controllato. La resistenza del termistore viene misurata con un multimetro a diverse temperature del bagno, misurate con un termometro campione. I risultati delle misurazioni sono riportati nella tabella seguente:

| $T$ (°C) | 25 | 35 | 45 | 55 | 65 | 75 | 85 | 95 |
|---|---|---|---|---|---|---|---|---|
| $R$ (Ω) | 125 | 111 | 88 | 77 | 70 | 58 | 49 | 45 |

a) Rappresenta graficamente su carta millimetrata i otto punti $(x, y)$ ottenuti dai dati della tabella. Ricorda che, nelle espressioni (1) e (2), $T$ è la temperatura assoluta.

b) Adatta una linea retta ai punti sperimentali del grafico precedente.

c) A partire da questo aggiustamento, determina i valori di $\beta$ e $R_0$ per $T_0 = 298\,\text{K}$.

d) Fai una stima delle incertezze di $\beta$ e $R_0$.

<!--fig:start-->
![[_attachments/2016 segunda_prueba_2016/2016 segunda_prueba_2016_p2_f1.png]]
*Foto del componente termistore NTC*
<!--fig:end-->

**Topic:** [[Thermodynamics]], [[Circuits]]
**Metodi:** [[Graph Linearization (metodo)|Graph Linearization]], [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Error Propagation (metodo)|Error Propagation]]
**Competenze:** [[Graph Linearization (competenza)|Graph Linearization]], [[Experimental Data Analysis (competenza)|Experimental Data Analysis]]
**Objects:** [[Resistor (object)|Resistor]]
**Fonte:** [Testo (PDF) — p.2](https://drive.google.com/file/d/1UE2OVAByaRmnKsTK-5tBBj0B4BaGNgtx/view)

<div class="qlang-split" data-lang="en"></div>

Experimental problem. Calibration of a thermistor.

As you well know, a *thermometer* is a device that makes it possible to measure temperature. Classical thermometers are based on the phenomenon of thermal expansion of a liquid (mercury or alcohol) which, as the temperature rises, rises up a suitably graduated—that is, calibrated—column.

Thermistors are devices whose electrical resistance, $R$, varies with temperature, $T$. If the dependence $R(T)$ is known and $R$ is measured, $T$ can be deduced, so they can be used as thermometers.

In thermistors known as NTC (Negative Temperature Coefficient) thermistors, electrical resistance decreases as temperature increases. These thermistors are widely used over broad temperature ranges, from $-200\,°C$ to $+1500\,°C$, since they offer high sensitivity and a continuous change in their electrical resistance.

In an NTC thermistor, the $R(T)$ dependence is not linear but exponential. Specifically, it fits well with a dependence of the type

$$R = R_0 \exp\!\left[\beta\!\left(\frac{1}{T} - \frac{1}{T_0}\right)\right] \quad (1)$$

where $T$ is the absolute temperature, $\beta$ is a constant characteristic of the thermistor, and $R_0$ is the resistance at the reference temperature $T_0$.

Taking logarithms in equation (1) yields

$$\ln R = \beta\,\frac{1}{T} + \ln R_0 - \frac{\beta}{T_0} \quad (2)$$

That is, a linear dependence between the variables $y = \ln R$ and $x = 1/T$ is expected.

In this experimental test, we will calibrate a thermistor—that is, determine the values of the parameters $\beta$ and $R_0$ for a given $T_0$, based on a series of experimental measurements.

Calibration can be carried out by placing the thermistor in a thermostatic bath whose temperature can be varied in a controlled manner. The resistance of the thermistor is measured with a multimeter at different bath temperatures, which are measured with a reference thermometer. The measurement results are presented in the following table:

| $T$ (°C) | 25 | 35 | 45 | 55 | 65 | 75 | 85 | 95 |
|---|---|---|---|---|---|---|---|---|
| $R$ (Ω) | 125 | 111 | 88 | 77 | 70 | 58 | 49 | 45 |

a) Graphically represent on the graph paper the eight points $(x, y)$ obtained from the data in the table. Remember that, in expressions (1) and (2), $T$ is the absolute temperature.

b) Fit a straight line to the experimental points in the previous graph.

c) Starting from this adjustment, determine the values of $\beta$ and $R_0$ for $T_0 = 298\,\text{K}$.

d) Estimate the uncertainties of $\beta$ and $R_0$.

<!--fig:start-->
![[_attachments/2016 segunda_prueba_2016/2016 segunda_prueba_2016_p2_f1.png]]
*Photo of NTC thermistor component*
<!--fig:end-->

**Topic:** [[Thermodynamics]], [[Circuits]]
**Metodi:** [[Graph Linearization (metodo)|Graph Linearization]], [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Error Propagation (metodo)|Error Propagation]]
**Competenze:** [[Graph Linearization (competenza)|Graph Linearization]], [[Experimental Data Analysis (competenza)|Experimental Data Analysis]]
**Objects:** [[Resistor (object)|Resistor]]
**Fonte:** [Testo (PDF) — p.2](https://drive.google.com/file/d/1UE2OVAByaRmnKsTK-5tBBj0B4BaGNgtx/view)
