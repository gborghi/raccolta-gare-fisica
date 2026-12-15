---
title: IPhO 2018 — Sperimentale — Q2
tipo: prova
tags:
  - kg/prova
  - paese/international
  - comp/IPhO
description: >-
  IPhO 2018 — Sperimentale — Q2: 1 quesito (International, Internazionale).
  Argomenti principali: Elasticity & Materials, Fluid Mechanics, Thermodynamics.
---
<div class="atom-reader" data-prova="exam-experiment-q2-italian"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="IPhO 2018 — Sperimentale — Q2 — Quesito 1" data-tags="kg/prova,paese/International,comp/IPhO,tipo-gara/individuale,livello/internazionale,difficolta/5,multidisciplina/multi,topic/elasticity-e-materials,topic/fluid-mechanics,topic/thermodynamics,argomento/meccanica,object/rope-string,object/spring,object/mirror"></span>

<div class="qlang-switch" data-default="it"></div>



Experiment
Q2-1
Italian (Italy)
Viscoleasticità di un filo di polimero (10 punti)
Attenzione: Il filo non deve essere stirato prima dell’inizio dell’esperimento!
Accendi subito la bilancia (il tempo di riscaldamento è circa 10 minuti). Non cambiare il
settaggio della bilancia.
Introduzione
Quando un materiale solido è sottoposto a una forza esterna si deforma. Per forze di piccola intensità
la deformazione è proporzionale alla forza (legge di Hooke) ed è reversibile, dunque il materiale ritorna
alla sua forma originaria se si rimuove la forza.
Per un solido, conviene descrivere il fenomeno usando i concetti di sforzo e deformazione. Lo sforzo σ
è definito come il rapporto tra la forza Fe la superficie S su cui agisce, mentre la deformazione εè la
variazione relativa di lunghezza:
σ= F
S
e
ε= $l-l0$
l0
,
(1)
dove le l0 sono rispettivamente la lunghezza finale e iniziale. Nel range di elasticità, lo sforzo è semplicemente proporzionale alla deformazione: σ= Eε(legge di Hooke) e il fattore di proporzionalità, E,
prende il nome di modulo di Young.
Il comportamento elastico descritto dalla legge di Hooke è un’approssimazione valida solo per deformazioni sufficientemente piccole. Per deformazioni più grandi le variazioni diventano gradualmente irreversibili e si entra nella zona di plasticità, nella quale i movimenti molecolari cominciano a non essere più
vincolati, in maniera simile a quanto accade in un fluido viscoso. In altre parole, sia nel caso di stiramento
sia in quello di compressione, oltre il limite di elasticità il materiale diventa asintoticamente fluido.
Materiali viscoelastici
Alcuni materiali combinano aspetti di un solido elastico e caratteristiche simili a quelle dei fluidi viscosi,
e sono perciò chiamati viscoelastici.
Nei materiali viscoelastici è dunque ragionevole considerare separatamente il comportamento puramente elastico e il comportamento aggiuntivo viscoso; questo implica che lo sforzo totale σnecessario per
produrre una data deformazione εè la somma di un termine puramente elastico σ0 = E0 ε0 e di un
termine viscoelastico σ1:
σ= σ0 + σ1
(2)
Entrambi i termini dello sforzo corrispondono alla stessa deformazione (ε= ε0 = ε1). Però la deformazione ε1 corrispondente al termine viscoelastico viene di solito modellizzata come la somma di una
deformazione puramente elastica, εe
1 = σ1/E1, e di una puramente viscosa, εv
1 (entrambe soggette allo
stesso sforzo σ1 = σe
1 = σv
1):
ε1 = εe
1 + εv
1
(3)

Experiment
Q2-2
Italian (Italy)
Nel processo puramente viscoso, si assume una relazione lineare tra lo sforzo e la derivata della deformazione rispetto al tempo (analogamente a quanto vale nei fluidi viscosi):
σ1 = η1
dεv
1
dt,
dove η1 è il coefficiente di viscosità.
Questo modello fenomenologico è il cosiddetto modello lineare standard per i solidi, ed è illustrato nella
Figura 1: le molle rappresentano i componenti puramente elastici e la tazza il componente puramente
viscoso.
Figura 1. Modello lineare standard per la viscoelasticità lineare dei solidi.
Dalle equazioni precedenti si ottiene la relazione seguente:
dε1
dt= 1
E1
dσ1
dt+ σ1
η1
(4)
Pertanto, nel modello lineare standard per la viscoelasticità dei solidi, è possibile dimostrare che
σ= E0 ε+ τ1(E0 + E1)dε
$dt-τ1$
dσ
dt
(5)
dove τ1 = η1/E1. Questa equazione differenziale mostra che la relazione tra sforzo e deformazione non
è lineare, e che la deformazione e lo sforzo sono entrambi, in generale, funzioni del tempo. Per ottenere
ε(t) è necessario specificare la funzione σ(t) e viceversa.
Ci sono due casi speciali di interesse pratico, in cui o dε/dt= 0 o dσ/dt= 0, comunemente noti rispettivamente come condizione di rilassamento dello sforzo e condizione di allungamento lento. Nella condizione
di rilassamento dello sforzo si applica al materiale una deformazione improvvisa εche viene mantenuta

Experiment
Q2-3
Italian (Italy)
costante nel tempo, cosicché dε/dt= 0. In questo caso, la funzione σ(t) dipende quindi solamente dai
parametri viscoelastici del materiale e la soluzione dell’equazione (5) è:
σ(t) = ε(E0 + $E1e-t/τ1$)
(6)
dove si assume che per t= 0 solo i componenti elastici contribuiscano allo sforzo e quindi σ(t= 0) =
ε(E0+E1). Questa soluzione mostra che lo sforzo viscoelastico decade esponenzialmente nel tempo, con
una costante di tempo τ1.
Processi multiviscoelastici
Il modello lineare standard può essere facilmente esteso al caso di molti processi viscoelastici, come
suggerisce la Figura 2
Figura 2. Modello generalizzato per processi multiviscoelastici.
Dunque, considerando Ncomponenti viscoelastici diversi,
σ= σ0 + $\sum$
k
σk,
k= 1, 2, ⋯, N
(7)
dove dεk
dt=
1
Ek
dσk
dt+ σk
ηke, come sopra, dε0
dt= dεk
dt= dε
dt.
L’equazione (5) si può dunque generalizzare in questo modo:
σ= E0ε+ ηt
dε
$dt-\sum$
k
τk
dσk
dt,
k= 1, 2, ⋯, N
(8)
dove ηt= $\sum kηk$, e τk= ηk/Ek.

Experiment
Q2-4
Italian (Italy)
In condizioni di deformazione costante, ciascuno sforzo viscoelastico dovrebbe ancora decadere esponenzialmente nel tempo, σk= $Ake-t/τke$ si avrebbe quindi la soluzione:
σ(t) = ε(E0 + $\sum$
k
$Eke-t/τk$) ,
k= 1, 2, ⋯, N
(9)
dove si è assunto che per t= 0 solo i componenti elastici contribuiscano allo sforzo totale e dunque
σ0 = ε(E0 + $\sum kEk$). La risposta viscoelastica che ne risulta è evidentemente non lineare.

Experiment
Q2-5
Italian (Italy)

Attrezzatura
Per l’esperimento viene fornita la seguente attrezzatura (Figura 3):
1. 1 piedistallo, con un sistema di sostegno per posizionare un puntatore laser e un altro supporto
superiore per tenere verticalmente il filo stirato con una deformazione costante sopra la bilancia;
2. 1 massetta, consistente in un cilindro cavo e una vite per fissare il filo;
3. 1 filo lungo di poliuretano termoplastico (TPU) attaccato alla massetta e a un’altra vite usata per
appendere il filo al supporto superiore;
4. 1 filo TPU corto fissato a una vite singola;
5. 1 puntatore laser col relativo supporto;
6. 1 bilancia digitale;
7. 2 specchi piani;
8. 1 cronometro;
9. 1 righello;
10. 1 metro a nastro metallico;
11. 1 foglio di carta A4 da usare come schermo;
12. 1 fermaglio a molla per tenere il laser in posizione e per accenderlo;

Experiment
Q2-6
Italian (Italy)

Figura 3. Attrezzatura per il problema sperimentale.

Experiment
Q2-7
Italian (Italy)
Parte A: Misure di rilassamento dello sforzo (1.9 punti)
Attenzione: il filo non deve essere stirato prima dell’inizio dell’esperimento! Se per caso il filo
viene inavvertitamente stirato, chiedine un altro, ma tieni presente che questo richiederà un
po’ di tempo, e di conseguenza avrai meno tempo per il tuo esperimento.
Leggi attentamente le indicazioni date nella ”Parte D: Analisi dei dati” prima di iniziare le
misure, allo scopo di pianificare il modo in cui condurrai l’esperimento.
A.1
Misura la lunghezza del filo tra le teste delle viti quando esso non è teso. Per ottenere la lunghezza totale del filo l0, compresa la lunghezza tra le viti, aggiungi
5 mm per ciascuna vite. Scrivi nel foglio risposte il valore che hai misurato per
l0 e la sua incertezza.
0.3pt
A.2
Misura il peso totale della massetta, P0, in unità grammi-forza (gf). Ricorda che
1 grammo-forza è la forza corrispondente al peso di una massa di 1 grammo
(1 gf = 9.80 $\times 10-3$ N). Scrivi nel foglio risposte il valore misurato, e una stima
della sua incertezza.
0.3pt
Per osservare sperimentalmente le varie componenti del rilassamento è necessario misurare lo sforzo
per un tempo sufficientemente lungo. In questo caso, è sufficiente campionare l’evoluzione dello sforzo
per circa 45 minuti.
Ora devi effettuare due azioni simultanee: 1 e 2. Leggi attentamente le istruzioni prima di
iniziare.
Importante: se per qualunque motivo l’esperimento viene interrotto non può essere ripreso.
Bisogna ripartire con un altro filo. In questo caso, chiedine uno.
Effettua simultaneamente queste due azioni:
1. Tenendo la massettina sul piatto della bilancia, tendi il filo sistemando la vite fissata all’estremità
sul supporto superiore situato nel piedistallo (Figura 4).
2. Contemporaneamente fai partire i

<!--fig:start-->
**p.2** — Modello lineare standard del solido
![[_attachments/exam-experiment-Q2-italian/exam-experiment-Q2-italian_p2_f1.png]]
<!--fig:end-->

<!--fig:start-->
**p.3** — Modello generalizzato processi multiviscoelastici
![[_attachments/exam-experiment-Q2-italian/exam-experiment-Q2-italian_p3_f2.png]]
<!--fig:end-->

<!--fig:start-->
**p.6** — Attrezzatura per il problema sperimentale
![[_attachments/exam-experiment-Q2-italian/exam-experiment-Q2-italian_p6_f3.png]]
<!--fig:end-->

<!--fig:start-->
**p.8** — Appendi il filo al supporto e inizia misure
![[_attachments/exam-experiment-Q2-italian/exam-experiment-Q2-italian_p8_f4.png]]
<!--fig:end-->

<!--fig:start-->
**p.9** — Accendi il laser usando il fermaglio a molla
![[_attachments/exam-experiment-Q2-italian/exam-experiment-Q2-italian_p9_f5.png]]
<!--fig:end-->

<!--fig:start-->
**p.10** — Montaggio del filo TPU sulla vite di fissaggio
![[_attachments/exam-experiment-Q2-italian/exam-experiment-Q2-italian_p10_f6.png]]
<!--fig:end-->

**Topic:** [[Elasticity & Materials]], [[Fluid Mechanics]], [[Thermodynamics]]
**Metodi:** [[Hooke's Law (metodo)|Hooke's Law]], [[Differential Equations (metodo)|Differential Equations]], [[Experimental Data Analysis (metodo)|Experimental Data Analysis]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Graph Linearization (competenza)|Graph Linearization]]
**Objects:** [[Rope-String (object)|Rope/String]], [[Spring (object)|Spring]], [[Mirror (object)|Mirror]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1dPAVaRN1NXptPeJXDT1klqOPXB5qmNdl/view)


<div class="qlang-split" data-lang="en"></div>

Experiment Q2-1 Italian (Italy) Viscoelasticity of a Polymer Thread (10 points) Attention: The thread must not be stretched before the experiment begins! Turn on the balance immediately (the warm-up time is about 10 minutes). Do not change the balance settings. Introduction When a solid material is subjected to an external force, it deforms. For forces of small magnitude, the deformation is proportional to the force (Hooke's law) and is reversible; therefore, if the force is removed, the material returns to its original shape. For a solid, it is advisable to describe the phenomenon using the concepts of stress and strain. Stress σ is defined as the ratio of the force F to the surface area S over which it acts, while strain ε is the relative change in length: σ= F S and ε= $l-l0$ l0 , (1) where l0 are respectively the final and initial lengths. Within the elastic range, stress is simply proportional to strain: σ= Eε (Hooke's law), and the proportionality factor, E, is called Young's modulus. The elastic behavior described by Hooke's law is an approximation valid only for sufficiently small deformations. For larger deformations, the changes gradually become irreversible, and the material enters the plastic region, in which molecular motions begin to be no longer constrained, similarly to what happens in a viscous fluid. In other words, whether in tension or in compression, beyond the elastic limit the material becomes asymptotically fluid. Viscoelastic Materials Some materials combine aspects of an elastic solid with characteristics similar to those of viscous fluids and are therefore called viscoelastic. In viscoelastic materials, it is therefore reasonable to consider separately the purely elastic behavior and the additional viscous behavior; this implies that the total stress σ required to produce a given strain ε is the sum of a purely elastic term σ0 = E0 ε0 and a viscoelastic term σ1: σ= σ0 + σ1 (2) Both stress terms correspond to the same strain (ε= ε0 = ε1). However, the strain ε1 corresponding to the viscoelastic term is usually modeled as the sum of a purely elastic strain, εe 1 = σ1/E1, and a purely viscous strain, εv 1 (both subject to the same stress σ1 = σe 1 = σv 1): ε1 = εe 1 + εv 1 (3)

Experiment Q2-2 Italian (Italy) In the purely viscous process, a linear relationship is assumed between stress and the time derivative of strain (analogously to what holds for viscous fluids): σ1 = η1 dεv 1 dt, where η1 is the viscosity coefficient. This phenomenological model is the so-called standard linear model for solids, and it is illustrated in Figure 1: the springs represent the purely elastic components, and the dashpot represents the purely viscous component. Figure 1. Standard linear model for the linear viscoelasticity of solids. From the preceding equations, the following relationship is obtained: dε1 dt= 1 E1 dσ1 dt+ σ1 η1 (4) Therefore, in the standard linear model for the viscoelasticity of solids, it can be shown that σ= E0 ε+ τ1(E0 + E1)dε $dt-τ1$ dσ dt (5) where τ1 = η1/E1. This differential equation shows that the relationship between stress and strain is not linear, and that, in general, both strain and stress are functions of time. To obtain ε(t), the function σ(t) must be specified, and vice versa. There are two special cases of practical interest in which either dε/dt= 0 or dσ/dt= 0, commonly known respectively as the stress relaxation condition and the slow extension condition. In the stress relaxation condition, a sudden strain ε is applied to the material and is maintained

Experiment Q2-3 Italian (Italy) constant in time, so that dε/dt = 0. In this case, the function σ(t) therefore depends only on the viscoelastic parameters of the material, and the solution of equation (5) is: σ(t) = ε(E0 + $E1e-t/τ1$) (6), where it is assumed that at t = 0 only the elastic components contribute to the stress and therefore σ(t = 0) = ε(E0+E1). This solution shows that the viscoelastic stress decays exponentially with time, with a time constant τ1. Multiviscoelastic processes The standard linear model can be easily extended to the case of many viscoelastic processes, as suggested by Figure 2. Figure 2. Generalized model for multiviscoelastic processes. Thus, considering N different viscoelastic components, σ = σ0 + $\sum$ k σk, k = 1, 2, ⋯, N (7), where dεk/dt = 1/Ek dσk/dt + σk/ηke, as above, and dε0/dt = dεk/dt = dε/dt. Equation (5) can therefore be generalized in this way: σ = E0ε + ηt dε $dt-\sum$ k τk dσk/dt, k = 1, 2, ⋯, N (8), where ηt = $\sum kηk$, and τk = ηk/Ek.

Experiment Q2-4 Italian (Italy) Under conditions of constant deformation, each viscoelastic stress should still decay exponentially with time; σk= $Ake-t/τke$, so one would have the solution: σ(t) = ε(E0 + $\sum$ k $Eke-t/τk$), k= 1, 2, ⋯, N (9), where it has been assumed that at t= 0 only the elastic components contribute to the total stress and hence σ0 = ε(E0 + $\sum kEk$). The resulting viscoelastic response is evidently nonlinear.

Experiment Q2-5 Italian (Italy)

Equipment: The following equipment is provided for the experiment (Figure 3): 1. 1 pedestal, with a support system for positioning a laser pointer and another upper support for holding the taut string vertically with a constant deformation above the scale; 2. 1 weight, consisting of a hollow cylinder and a screw for securing the string; 3. 1 long thermoplastic polyurethane (TPU) string attached to the weight and to another screw used to hang the string from the upper support; 4. 1 short TPU string secured to a single screw; 5. 1 laser pointer with its associated support; 6. 1 digital scale; 7. 2 plane mirrors; 8. 1 stopwatch; 9. 1 ruler; 10. 1 metal tape measure; 11. 1 A4 sheet of paper to be used as a screen; 12. 1 spring clip for holding the laser in position and for turning it on;

Experiment Q2-6 Italian (Italy)

Figure 3. Equipment for the experimental problem.

Experiment Q2-7 Italian (Italy) Part A: Stress Relaxation Measurements (1.9 points) Attention: the string must not be stretched before the experiment begins! If, by any chance, the string is accidentally stretched, ask for another one, but keep in mind that this will take some time and, consequently, you will have less time for your experiment. Carefully read the instructions given in "Part D: Data Analysis" before starting the measurements, in order to plan how you will carry out the experiment.
A.1
Measure the length of the wire between the screw heads when the wire is not under tension. To obtain the total length of the wire l0, including the length between the screws, add 5 mm for each screw. On the answer sheet, write the value you measured for l0 and its uncertainty. 0.3pt
A.2
Measure the total weight of the small mass, P0, in gram-force (gf) units. Remember that 1 gram-force is the force corresponding to the weight of a mass of 1 gram (1 gf = 9.80 $\times 10-3$ N). Write the measured value and an estimate of its uncertainty on the answer sheet. 0.3pt To experimentally observe the various components of relaxation, it is necessary to measure the stress for a sufficiently long time. In this case, it is sufficient to sample the evolution of the stress for about 45 minutes. Now you must carry out two actions simultaneously: 1 and 2. Read the instructions carefully before starting. Important: if, for any reason, the experiment is interrupted, it cannot be resumed. You must start over with another thread. In that case, ask for one. Carry out these two actions simultaneously: 1. While holding the small mass on the scale pan, tension the thread by adjusting the screw fixed at the end onto the upper support located in the base (Figure 4). 2. At the same time, start the

<!--fig:start-->
**p.2** — Standard linear model of the solid
![[_attachments/exam-experiment-Q2-italian/exam-experiment-Q2-italian_p2_f1.png]]
<!--fig:end-->

<!--fig:start-->
**p.3** — Generalized model for multiviscoelastic processes
![[_attachments/exam-experiment-Q2-italian/exam-experiment-Q2-italian_p3_f2.png]]
<!--fig:end-->

<!--fig:start-->
**p.6** — Equipment for the experimental problem
![[_attachments/exam-experiment-Q2-italian/exam-experiment-Q2-italian_p6_f3.png]]
<!--fig:end-->

<!--fig:start-->
**p.8** — Attach the thread to the support and start measurements
![[_attachments/exam-experiment-Q2-italian/exam-experiment-Q2-italian_p8_f4.png]]
<!--fig:end-->

<!--fig:start-->
**p.9** — Turn on the laser using the spring clip
![[_attachments/exam-experiment-Q2-italian/exam-experiment-Q2-italian_p9_f5.png]]
<!--fig:end-->

<!--fig:start-->
**p.10** — Mounting the TPU thread on the fixing screw
![[_attachments/exam-experiment-Q2-italian/exam-experiment-Q2-italian_p10_f6.png]]
<!--fig:end-->

**Topic:** [[Elasticity & Materials]], [[Fluid Mechanics]], [[Thermodynamics]]
**Metodi:** [[Hooke's Law (metodo)|Hooke's Law]], [[Differential Equations (metodo)|Differential Equations]], [[Experimental Data Analysis (metodo)|Experimental Data Analysis]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Graph Linearization (competenza)|Graph Linearization]]
**Objects:** [[Rope-String (object)|Rope/String]], [[Spring (object)|Spring]], [[Mirror (object)|Mirror]]
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1dPAVaRN1NXptPeJXDT1klqOPXB5qmNdl/view)
