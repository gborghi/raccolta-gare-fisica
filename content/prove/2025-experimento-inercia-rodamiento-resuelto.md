---
tipo: prova
prova_id: prova_2025 Experimento Inercia rodamiento resuelto
competition: Spagna Physics Olympiad
comp_code: Spagna
country: Spagna
year: '2025'
level: ''
pdf: >-
  gare di altri paesi/Spagna/Jaen/2025 Experimento Inercia rodamiento
  resuelto.pdf
cluster: Meccanica
n_problemi: '1'
tags:
  - topic/rotational-dynamics
  - topic/conservation-of-energy
  - kg/prova
  - anno/2025
  - paese/Spagna
  - comp/Spagna
  - cluster/Meccanica
title: Spagna 2025 · Experimento Inercia rodamiento · Soluzioni
description: >-
  Spagna 2025 · Experimento Inercia rodamiento · Soluzioni: 1 quesito della
  Raccolta Gare di Fisica.
---


**Fonte:** `gare di altri paesi/Spagna/Jaen/2025 Experimento Inercia rodamiento resuelto.pdf` · [Apri PDF](https://drive.google.com/file/d/1oU9-7LzYEdNgAA2TpRFT-oLF7eSJzG5r/view) · apri PDF p.1
**Cluster:** [[Meccanica]]

## Problema 1

**OBTENCIÓN DEL MOMENTO DE INERCIA DE UN DISPOSITIVO CILÍNDRICO**

El momento de inercia de un cuerpo viene dado por la expresión:

$$I = \sum m_i r_i^2$$

En el caso de un cilindro macizo y homogéneo esta expresión, para el momento de inercia respecto a su eje principal, toma la expresión sencilla $I = 0{,}5 \cdot m r^2$, siendo $m$ la masa total del cilindro y $r$ su radio. En el caso en que el cilindro sea hueco y tenga toda su masa en el exterior la expresión toma la forma $I = m r^2$.

Se nos pide que obtengamos el momento de inercia de un cilindro, de 400 g de masa y 12 cm de diámetro exterior, respecto de su eje principal. El cilindro es un rodamiento que tiene una estructura heterogénea, haciéndose difícil utilizar expresiones analíticas. Sin embargo, vamos a usar un procedimiento indirecto para obtenerlo.

Para ello disponemos de un plano inclinado de 1,2 metros de largo y 30° de inclinación sobre el que vamos a dejar caer rodando, sin deslizar, el cilindro anterior.

El momento de inercia del cilindro podremos expresarlo en función de su masa y del radio exterior del cilindro de la forma

$$I = A m r^2 \quad \text{donde } A \text{ es un factor entre 0,5 y 1} \quad (1)$$

Si colocamos el cilindro en el plano inclinado y lo dejamos caer deberá cumplirse que la energía potencial que posee cuando está arriba se convierte en su parte inferior en energía cinética de traslación más energía cinética de rotación. Es decir:

$$mgh = \frac{1}{2}mv^2 + \frac{1}{2}I\omega^2 = \frac{1}{2}mv^2 + \frac{1}{2}Amr^2\omega^2$$

Y si el cilindro no desliza, $v = r \cdot \omega$:

$$mgh = \frac{1}{2}mv^2 + \frac{1}{2}Amr^2\omega^2 = \frac{1}{2}mv^2 + \frac{1}{2}Amv^2 = \frac{1}{2}mv^2(1+A)$$

Por lo que

$$gh = \frac{1}{2}v^2(1+A) \quad \text{o bien} \quad h = \frac{(1+A)}{2g}v^2 \quad (2)$$

Se ha situado el cilindro a diferentes distancias $s$ medidas desde su parte inferior, y se han calculado sus velocidades teniendo en cuenta que el movimiento es uniformemente acelerado y por tanto debe cumplirse, si parte del reposo, que $v = at$ y $s = \frac{1}{2}at^2$.

Midiendo por tanto el tiempo que tarda en caer y sabiendo el espacio recorrido podemos obtener la aceleración y con ella la velocidad final. Ese valor podemos sustituirlo en (2) y a partir de ahí, teniendo en cuenta la ecuación (1), obtener el valor de $A$ necesario para saber el momento de inercia.

En nuestro experimento, al dejar caer el cilindro desde el reposo, desde distintas distancias $s$, se han obtenido las medidas del tiempo que se recogen en la tabla:

| $s$ (m) | $t$ (s) | $t^2$ (s²) | $h$ (m) | $a$ (m s⁻²) | $v$ (m s⁻¹) | $v^2$ (m² s⁻²) |
|---------|---------|------------|---------|-------------|-------------|----------------|
| 1,20 | 0,900 | 0,810 | 0,60 | 2,962 | 2,666 | 7,108 |
| 1,00 | 0,820 | 0,673 | 0,50 | 2,972 | 2,438 | 5,944 |
| 0,90 | 0,779 | 0,625 | 0,45 | 2,880 | 2,243 | 5,033 |
| 0,80 | 0,743 | 0,552 | 0,40 | 2,900 | 2,154 | 4,640 |
| 0,60 | 0,646 | 0,417 | 0,30 | 2,879 | 1,859 | 3,454 |
| 0,50 | 0,569 | 0,324 | 0,25 | 3,084 | 1,756 | 3,084 |
| 0,40 | 0,533 | 0,284 | 0,20 | 2,813 | 1,500 | 2,251 |
| 0,30 | 0,462 | 0,208 | 0,15 | 2,885 | 1,333 | 1,777 |
| 0,20 | 0,364 | 0,132 | 0,10 | 3,025 | 1,100 | 1,210 |

a) Rellene los valores de la tabla (utilice tres cifras decimales para que los resultados sean más precisos).

b) Con los valores obtenidos en la tabla represente $h$ frente a $v^2$ en el papel milimetrado que se le ha facilitado y a partir de la gráfica obtenga el valor de $A$ teniendo en cuenta la ecuación (2). Tome para $g$ el valor de 9,81 m s⁻².

c) Obtenga el valor de $A$.

d) Obtenga el valor del error cometido en $A$, mediante un procedimiento gráfico.

e) Conociendo el valor de $A$, obtenga el valor del momento de inercia del cilindro problema mediante la ecuación (1).

<!--fig:start-->
![[_attachments/2025 Experimento Inercia rodamiento resuelto/2025 Experimento Inercia rodamiento resuelto_p1_f1.png]]
*Bearing (rodamiento) cylindrical device photo*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2025 Experimento Inercia rodamiento resuelto/2025 Experimento Inercia rodamiento resuelto_p2_f2.png]]
*h vs v² graph with linear fit y=0.0855x*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2025 Experimento Inercia rodamiento resuelto/2025 Experimento Inercia rodamiento resuelto_p3_f3.png]]
*h vs v² graph with max and min slope lines*
<!--fig:end-->

**Topic:** [[Rotational Dynamics]], [[Conservation of Energy]]
**Metodi:** [[Energy Conservation Method (metodo)|Energy Conservation Method]], [[Graph Linearization (metodo)|Graph Linearization]], [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Error Propagation (metodo)|Error Propagation]]
**Competenze:** [[Graph Linearization (competenza)|Graph Linearization]], [[Experimental Data Analysis (competenza)|Experimental Data Analysis]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1oU9-7LzYEdNgAA2TpRFT-oLF7eSJzG5r/view)
