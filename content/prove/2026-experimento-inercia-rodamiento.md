---
title: Spagna 2026
tipo: prova
tags:
  - kg/prova
  - anno/2026
  - paese/Spagna
  - comp/Spagna
  - cluster/Meccanica
description: >-
  Spagna 2026: 1 quesito. Argomenti principali: Conservation of Energy,
  Newtonian Mechanics, Rotational Dynamics.
---
<div class="atom-reader" data-prova="2026-experimento-inercia-rodamiento"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="Spagna 2026 — Quesito 1" data-tags="kg/prova,paese/Spagna,comp/Spagna,cluster/Meccanica,object/cylinder,object/inclined-plane,topic/rotational-dynamics,topic/conservation-of-energy,topic/newtonian-mechanics"></span>

<div class="qlang-switch" data-default="es"></div>



**OBTENCIÓN DEL MOMENTO DE INERCIA DE UN DISPOSITIVO CILÍNDRICO**

El momento de inercia de un cuerpo viene dado por la expresión:

$$I = \sum m_i r_i^2$$

En el caso de un cilindro macizo y homogéneo esta expresión, para el momento de inercia respecto a su eje principal, toma la expresión sencilla $I = 0{,}5 \cdot mr^2$, siendo $m$ la masa total del cilindro y $r$ su radio. En el caso en que el cilindro sea hueco y tenga toda su masa en el exterior, la expresión toma la forma $I = mr^2$.

Se nos pide que obtengamos el momento de inercia de un cilindro, de 400 g de masa y 12 cm de diámetro exterior, respecto de su eje principal. El cilindro es un rodamiento como el de la figura, que tiene una estructura heterogénea, haciéndose difícil utilizar expresiones analíticas. Sin embargo, vamos a usar un procedimiento indirecto para obtenerlo.

Para ello disponemos de un plano inclinado de 1,2 metros de largo y 30º de inclinación sobre el que vamos a dejar caer rodando, sin deslizar, el cilindro anterior.

El momento de inercia del cilindro podremos expresarlo en función de su masa y del radio exterior del cilindro de la forma:

$$I = Amr^2 \quad \text{donde } A \text{ es un factor entre 0,5 y 1} \quad (1)$$

Si colocamos el cilindro en el plano inclinado y lo dejamos caer rodando, sin deslizamiento, deberá cumplirse que la energía potencial que posee cuando está arriba se convierte en su parte inferior en energía cinética de traslación más energía cinética de rotación. Es decir:

$$mgh = \frac{1}{2}mv^2 + \frac{1}{2}I\omega^2 = \frac{1}{2}mv^2 + \frac{1}{2}Amr^2\omega^2$$

Y si el cilindro no desliza, $v = r\omega$:

$$mgh = \frac{1}{2}mv^2 + \frac{1}{2}Amr^2\omega^2 = \frac{1}{2}mv^2 + \frac{1}{2}Amv^2 = \frac{1}{2}mv^2(1+A)$$

Por lo que:

$$gh = \frac{1}{2}v^2(1+A) \qquad \text{o bien} \qquad \frac{(1+A)}{2} = \frac{h}{v^2}\,g \quad (2)$$

Se ha situado el cilindro a diferentes distancias, medidas desde su parte inferior, y se han calculado sus velocidades teniendo en cuenta que el movimiento es uniformemente acelerado y por tanto debe cumplirse, si parte del reposo, que:

$$v = v_0 + at = at \qquad \text{y} \qquad s = v_0 t + \frac{1}{2}at^2 = \frac{1}{2}at^2$$

Midiendo por tanto el tiempo que tarda en caer y sabiendo el espacio recorrido podemos obtener la aceleración y con ella la velocidad final. Ese valor podemos sustituirlo en (2) y a partir de ahí, teniendo en cuenta la ecuación (1), obtener el valor de $A$ necesario para saber el momento de inercia.

En nuestro experimento, al dejar caer el cilindro desde el reposo, desde distintas distancias $s$, se han obtenido las medidas del tiempo que se recogen en la tabla:

| $s$ (m) | $t$ (s) | $t^2$ (s²) | $h$ (m) | $a$ (m s⁻²) | $v$ (m s⁻¹) | $v^2$ (m² s⁻²) |
|---------|---------|------------|---------|-------------|-------------|----------------|
| 1,20 | 0,900 | | | | | |
| 1,00 | 0,820 | | | | | |
| 0,90 | 0,779 | | | | | |
| 0,80 | 0,743 | | | | | |
| 0,60 | 0,646 | | | | | |
| 0,50 | 0,569 | | | | | |
| 0,40 | 0,533 | | | | | |
| 0,30 | 0,462 | | | | | |
| 0,20 | 0,364 | | | | | |

**(a)** Rellene los valores de la tabla (utilice tres cifras decimales para que los resultados sean más precisos).

**(b)** Con los valores obtenidos en la tabla represente $h$ frente a $v^2$ en el papel milimetrado que se le ha facilitado.

**(c)** Obtenga el valor de $A$ teniendo en cuenta la ecuación (2). Tome para $g$ el valor de $9{,}81\,\text{m s}^{-2}$.

**(d)** Obtenga el valor del error cometido en $A$, mediante un procedimiento gráfico.

**(e)** Conociendo el valor de $A$, obtenga el valor del momento de inercia del cilindro problema mediante la ecuación (1).

**(f)** Obtenga finalmente el valor de la incertidumbre calculada de $I$ y exprese el resultado correctamente.

<!--fig:start-->
![[_attachments/2026 Experimento Inercia rodamiento/2026 Experimento Inercia rodamiento_p1_f1.png]]
*Bearing cylinder cross-section*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2026 Experimento Inercia rodamiento/2026 Experimento Inercia rodamiento_p1_f2.png]]
*Cylinder on inclined plane setup*
<!--fig:end-->

**Topic:** [[Rotational Dynamics]], [[Conservation of Energy]], [[Newtonian Mechanics]]
**Metodi:** [[Energy Conservation Method (metodo)|Energy Conservation Method]], [[Graph Linearization (metodo)|Graph Linearization]], [[Kinematic Equations (metodo)|Kinematic Equations]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Graph Linearization (competenza)|Graph Linearization]], [[Error Propagation (competenza)|Error Propagation]]
**Objects:** [[Cylinder (object)|Cylinder]], [[Inclined Plane (object)|Inclined Plane]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1UTbItlCsLgIAeParQkPHt7Fr_wWHSN51/view)


<div class="qlang-split" data-lang="it"></div>

**OTTENIMENTO DEL MOMENTO D'INERZIA DI UN DISPOSITIVO CILINDRICO**

Il momento d'inerzia di un corpo è dato dall'espressione:

$$I = \sum m_i r_i^2$$

Nel caso di un cilindro massiccio e omogeneo, questa espressione, per il momento d'inerzia rispetto al suo asse principale, assume la forma semplice $I = 0{,}5 \cdot mr^2$, essendo $m$ la massa totale del cilindro e $r$ il suo raggio. Nel caso in cui il cilindro sia cavo e abbia tutta la sua massa all'esterno, l'espressione assume la forma $I = mr^2$.

Ci viene chiesto di determinare il momento d'inerzia di un cilindro, avente una massa di 400 g e un diametro esterno di 12 cm, rispetto al suo asse principale. Il cilindro è un cuscinetto come quello della figura; esso ha una struttura eterogenea, il che rende difficile l'uso di espressioni analitiche. Tuttavia, utilizzeremo una procedura indiretta per ottenerlo.

A tal fine, disponiamo di un piano inclinato lungo 1,2 metri e con inclinazione di 30º, sul quale faremo rotolare, senza scivolare, il cilindro precedente facendolo cadere.

Il momento d'inerzia del cilindro potremo esprimerlo in funzione della sua massa e del raggio esterno del cilindro nella forma:

$$I = Amr^2 \quad \text{donde } A \text{ es un factor entre 0,5 y 1} \quad (1)$$

Se collochiamo il cilindro sul piano inclinato e lo lasciamo cadere rotolando, senza slittamento, dovrà valere che l'energia potenziale che possiede quando si trova in alto, nella parte inferiore, si trasforma in energia cinetica di traslazione più energia cinetica di rotazione. Vale a dire:

$$mgh = \frac{1}{2}mv^2 + \frac{1}{2}I\omega^2 = \frac{1}{2}mv^2 + \frac{1}{2}Amr^2\omega^2$$

E se il cilindro non scivola, $v = r\omega$:

$$mgh = \frac{1}{2}mv^2 + \frac{1}{2}Amr^2\omega^2 = \frac{1}{2}mv^2 + \frac{1}{2}Amv^2 = \frac{1}{2}mv^2(1+A)$$

Pertanto:

$$gh = \frac{1}{2}v^2(1+A) \qquad \text{o bien} \qquad \frac{(1+A)}{2} = \frac{h}{v^2}\,g \quad (2)$$

Se si è posizionato il cilindro a diverse distanze, misurate a partire dalla sua parte inferiore, e si sono calcolate le sue velocità tenendo conto che il moto è uniformemente accelerato e che, pertanto, se parte da fermo, deve valere che:

$$v = v_0 + at = at \qquad \text{y} \qquad s = v_0 t + \frac{1}{2}at^2 = \frac{1}{2}at^2$$

Misurando quindi il tempo che impiega a cadere e conoscendo lo spazio percorso, possiamo ottenere l'accelerazione e, con essa, la velocità finale. Possiamo sostituire tale valore in (2) e, da lì, tenendo conto dell'equazione (1), ottenere il valore di $A$ necessario per determinare il momento d'inerzia.

Nel nostro esperimento, facendo cadere il cilindro da fermo da diverse distanze $s$, si sono ottenute le misure del tempo riportate nella tabella:

| $s$ (m) | $t$ (s) | $t^2$ (s²) | $h$ (m) | $a$ (m s⁻²) | $v$ (m s⁻¹) | $v^2$ (m² s⁻²) |
|---------|---------|------------|---------|-------------|-------------|----------------|
| 1,20 | 0,900 | | | | | |
| 1,00 | 0,820 | | | | | |
| 0,90 | 0,779 | | | | | |
| 0,80 | 0,743 | | | | | |
| 0,60 | 0,646 | | | | | |
| 0,50 | 0,569 | | | | | |
| 0,40 | 0,533 | | | | | |
| 0,30 | 0,462 | | | | | |
| 0,20 | 0,364 | | | | | |

**(a)** Compili i valori della tabella (utilizzi tre cifre decimali affinché i risultati siano più precisi).

**(b)** Con i valori ottenuti nella tabella, rappresenti $h$ in funzione di $v^2$ sul foglio millimetrato che le è stato fornito.

**(c)** Ottenga il valore di $A$ tenendo conto dell'equazione (2). Per $g$, si assuma il valore di $9{,}81\,\text{m s}^{-2}$.

**(d)** Ottenga il valore dell'errore commesso in $A$, mediante una procedura grafica.

**(e)** Conoscendo il valore di $A$, si determini il valore del momento d'inerzia del cilindro in esame mediante l'equazione (1).

**(f)** Ottenga finalmente il valore dell'incertezza calcolata di $I$ e esprima il risultato correttamente.

<!--fig:start-->
![[_attachments/2026 Experimento Inercia rodamiento/2026 Experimento Inercia rodamiento_p1_f1.png]]
*Sezione trasversale del cilindro del cuscinetto*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2026 Experimento Inercia rodamiento/2026 Experimento Inercia rodamiento_p1_f2.png]]
*Configurazione del cilindro sul piano inclinato*
<!--fig:end-->

**Topic:** [[Rotational Dynamics]], [[Conservation of Energy]], [[Newtonian Mechanics]]
**Metodi:** [[Energy Conservation Method (metodo)|Energy Conservation Method]], [[Graph Linearization (metodo)|Graph Linearization]], [[Kinematic Equations (metodo)|Kinematic Equations]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Graph Linearization (competenza)|Graph Linearization]], [[Error Propagation (competenza)|Error Propagation]]
**Objects:** [[Cylinder (object)|Cylinder]], [[Inclined Plane (object)|Inclined Plane]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1UTbItlCsLgIAeParQkPHt7Fr_wWHSN51/view)

<div class="qlang-split" data-lang="en"></div>

Determination of the Moment of Inertia of a Cylindrical Device

The moment of inertia of a body is given by the expression:

$$I = \sum m_i r_i^2$$

For a solid, homogeneous cylinder, this expression for the moment of inertia about its principal axis takes the simple form $I = 0{,}5 \cdot mr^2$, where $m$ is the total mass of the cylinder and $r$ is its radius. If the cylinder is hollow and all of its mass lies on the outside, the expression takes the form $I = mr^2$.

We are asked to determine the moment of inertia of a cylinder with a mass of 400 g and an outer diameter of 12 cm about its principal axis. The cylinder is a bearing like the one in the figure; it has a heterogeneous structure, making it difficult to use analytical expressions. However, we will use an indirect procedure to obtain it.

To this end, we have an inclined plane 1.2 meters long with an inclination of 30º; on this plane, we will let the aforementioned cylinder roll down without sliding.

The moment of inertia of the cylinder can be expressed in terms of its mass and the outer radius of the cylinder as follows:

$$I = Amr^2 \quad \text{donde } A \text{ es un factor entre 0,5 y 1} \quad (1)$$

If we place the cylinder on the inclined plane and let it roll down without slipping, then the potential energy it has when it is at the top must be converted, at the bottom, into translational kinetic energy plus rotational kinetic energy. That is:

$$mgh = \frac{1}{2}mv^2 + \frac{1}{2}I\omega^2 = \frac{1}{2}mv^2 + \frac{1}{2}Amr^2\omega^2$$

And if the cylinder does not slide, $v = r\omega$:

$$mgh = \frac{1}{2}mv^2 + \frac{1}{2}Amr^2\omega^2 = \frac{1}{2}mv^2 + \frac{1}{2}Amv^2 = \frac{1}{2}mv^2(1+A)$$

Therefore:

$$gh = \frac{1}{2}v^2(1+A) \qquad \text{o bien} \qquad \frac{(1+A)}{2} = \frac{h}{v^2}\,g \quad (2)$$

The cylinder has been positioned at different distances measured from its lower part, and its velocities have been calculated taking into account that the motion is uniformly accelerated and that, therefore, if it starts from rest, the following must hold:

$$v = v_0 + at = at \qquad \text{y} \qquad s = v_0 t + \frac{1}{2}at^2 = \frac{1}{2}at^2$$

Thus, by measuring the time it takes to fall and knowing the distance traveled, we can determine the acceleration and, from that, the final velocity. We can substitute that value into (2) and, from there, taking equation (1) into account, obtain the value of $A$ needed to determine the moment of inertia.

In our experiment, when the cylinder was dropped from rest from different distances $s$, the time measurements listed in the table were obtained:

| $s$ (m) | $t$ (s) | $t^2$ (s²) | $h$ (m) | $a$ (m s⁻²) | $v$ (m s⁻¹) | $v^2$ (m² s⁻²) |
|---------|---------|------------|---------|-------------|-------------|----------------|
| 1,20 | 0,900 | | | | | |
| 1,00 | 0,820 | | | | | |
| 0,90 | 0,779 | | | | | |
| 0,80 | 0,743 | | | | | |
| 0,60 | 0,646 | | | | | |
| 0,50 | 0,569 | | | | | |
| 0,40 | 0,533 | | | | | |
| 0,30 | 0,462 | | | | | |
| 0,20 | 0,364 | | | | | |

**(a)** Fill in the values in the table (use three decimal places so that the results are more precise).

**(b)** Using the values obtained in the table, plot $h$ against $v^2$ on the graph paper provided to you.

**(c)** Obtain the value of $A$ taking equation (2) into account. Use the value of $9{,}81\,\text{m s}^{-2}$ for $g$.

**(d)** Obtain the value of the error committed in $A$ by means of a graphical procedure.

**(e)** Knowing the value of $A$, obtain the value of the moment of inertia of the cylinder in question using equation (1).

**(f)** Finally, obtain the value of the calculated uncertainty of $I$ and express the result correctly.

<!--fig:start-->
![[_attachments/2026 Experimento Inercia rodamiento/2026 Experimento Inercia rodamiento_p1_f1.png]]
*Bearing cylinder cross-section*
<!--fig:end-->
<!--fig:start-->
![[_attachments/2026 Experimento Inercia rodamiento/2026 Experimento Inercia rodamiento_p1_f2.png]]
*Cylinder on inclined plane setup*
<!--fig:end-->

**Topic:** [[Rotational Dynamics]], [[Conservation of Energy]], [[Newtonian Mechanics]]
**Metodi:** [[Energy Conservation Method (metodo)|Energy Conservation Method]], [[Graph Linearization (metodo)|Graph Linearization]], [[Kinematic Equations (metodo)|Kinematic Equations]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Graph Linearization (competenza)|Graph Linearization]], [[Error Propagation (competenza)|Error Propagation]]
**Objects:** [[Cylinder (object)|Cylinder]], [[Inclined Plane (object)|Inclined Plane]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1UTbItlCsLgIAeParQkPHt7Fr_wWHSN51/view)
