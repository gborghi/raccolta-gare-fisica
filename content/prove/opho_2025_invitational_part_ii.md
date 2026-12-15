---
title: OPhO 2025 — Invitational Part II
tipo: prova
tags:
  - kg/prova
  - paese/international
  - comp/OPhO
description: >-
  OPhO 2025 — Invitational Part II: 2 quesiti (International, Internazionale).
  Argomenti principali: Newtonian Mechanics, Fluid Mechanics, Special
  Relativity.
---
<div class="atom-reader" data-prova="opho_2025_invitational_part_ii"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="OPhO 2025 — Invitational Part II — Quesito 1" data-tags="kg/prova,paese/International,comp/OPhO,topic/newtonian-mechanics,argomento/meccanica,difficolta/4,multidisciplina/multi,object/ball,topic/fluid-mechanics"></span>

<div class="qlang-switch" data-default="en"></div>



**Experimental Question [15 marks] — Ball Knowledge [15 marks]**

Lionel finds himself on an unknown planet, with only a very precarious camera of fixed frame rate and a spherical football with him. He feels that the air is weird and that gravity is too, so he decides to put his skills to use and starts kicking his ball and recording the trajectory it makes with his camera. The football has a radius of $r = 11$ centimeters and a mass of $m = 430$ grams. Let the drag coefficient be $C_d = 0.47$. Despite his high skill, Lionel is still human; therefore, there will be some uncertainty in the speed, angle and angular speed he imparts on the ball.

The following equations determine the forces experienced by a ball traveling in the air:

$$\vec{F}_{\text{drag}} = -\frac{1}{2}\rho C_d A v^2 \,\hat{v}$$

$$\vec{F}_{\text{Magnus}} = K r\, \vec{\omega} \times \vec{v}$$

where $\rho$ is the air density, $A$ is the cross sectional area of the ball, $\vec{v}$ is the ball's velocity, $\vec{\omega}$ is the ball's angular velocity, and $K$ is the Magnus force coefficient. The angular deceleration felt by the ball is given by

$$\dot{\omega} = -B\omega v.$$

**Explanation of the simulation program.** The executable files are found in this Google Drive folder. Please select the folder that corresponds to the operating system of your computer. For Linux and Windows, simply download the executable file ("magnus.bin" or "magnus.exe", respectively) inside. For MacOS, download the file "magnus.zip", then double-click it to create the file "magnus sim.dist". Right-click on "magnus sim.dist" and select "Show Package Contents" to reveal the folder's contents; inside, locate the executable file "magnus". Do not delete any of the other files in the package!

Double-click the executable to run. You may have to temporarily disable your local malware-blocking software. On MacOS, if your computer blocks the opening of the executable, navigate to System Settings and go to Privacy & Security. Below Security, there should be a notification that "magnus" is trying to be opened; click "Allow anyways" or "Open anyways".

Please note that the executable may take a few moments to load. It will prompt you for the following quantities:

- Initial speed $v_0$ in m/s, restricted to the range $[5\text{ m/s}, 40\text{ m/s}]$; the uncertainty in $v_0$ is of order $0.5$ m/s.
- Initial angle of launch $\theta_0$ in degrees, restricted to positive $\theta_0$ only; the uncertainty in $\theta_0$ is of order $0.5^\circ$.
- Initial angular velocity $\omega_0$ in rad/s, restricted to the range $[-400\text{ rad/s}, 400\text{ rad/s}]$; the uncertainty in $\omega_0$ is of order $1$ rad/s. Only angular velocities perpendicular to the trajectory are allowed in the simulation. The initial angular velocity $\omega$ is positive when the ball is given underspin and is negative when the ball is given topspin.
- The desired name of the output text file, such as "output.txt".

The executable will then provide you with the location that the output file has been saved at. If you have trouble finding the output file, paste the location of the file's folder into the URL bar of your file explorer (in Mac Finder, use Cmd+Shift+G).

The output text file will contain the data points $(x, y)$ of the ball's trajectory that the camera captures, in chronological order. The executable will then ask you if you would like to run the simulation again.

If you wish, you may also use this Jupyter notebook to plot the trajectory. Make a copy of the notebook, and copy the output file's text into the indicated portion of the notebook's code.

Your task is to find the following quantities, with uncertainties, to the highest accuracy that you are able to. Provide all data, tables, graphs, and/or intermediate quantities you use.

- wind speed $v_w$ [2 pts]
- air density $\rho$ [2.6 pts]
- gravitational acceleration $g$ [2.6 pts]
- camera frame rate $r_c$ in Hz [0.8 pt]
- Magnus force coefficient $K$ [3 pts]
- inertial coefficient $B$ [4 pts]

**Fonte:** [Testo (PDF) — p.2](https://drive.google.com/file/d/1YFayR75SoYhFVdJsM4uGZ07CjneMTQvb/view)

**Topic:** [[Newtonian Mechanics]], [[Fluid Mechanics]]
**Metodi:** [[Kinematic Equations (metodo)|Kinematic Equations]], [[Differential Equations (metodo)|Differential Equations]], [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Error Propagation (metodo)|Error Propagation]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Error Propagation (competenza)|Error Propagation]]
**Objects:** [[Ball (object)|Ball]]


<div class="qlang-split" data-lang="it"></div>

**Domanda sperimentale [15 punti] — Conoscenza delle palline [15 punti]**

Lionel si ritrova su un pianeta sconosciuto, con sé solo una telecamera molto precaria a frequenza di fotogrammi fissa e un pallone da calcio sferico. Sente che l'aria è strana e che anche la gravità lo è, così decide di mettere a frutto le proprie capacità, comincia a calciare il pallone e a registrare con la telecamera la traiettoria che questo descrive. Il pallone da calcio ha un raggio di $r = 11$ centimetri e una massa di $m = 430$ grammi. Sia $C_d = 0.47$ il coefficiente di resistenza dell'aria. Nonostante la sua grande abilità, Lionel è pur sempre umano; pertanto, ci sarà una certa incertezza nella velocità, nell'angolo e nella velocità angolare che imprime al pallone.

Le seguenti equazioni determinano le forze subite da una palla che si muove nell'aria:

$$\vec{F}_{\text{drag}} = -\frac{1}{2}\rho C_d A v^2 \,\hat{v}$$

$$\vec{F}_{\text{Magnus}} = K r\, \vec{\omega} \times \vec{v}$$

dove $\rho$ è la densità dell'aria, $A$ è l'area della sezione trasversale della palla, $\vec{v}$ è la velocità della palla, $\vec{\omega}$ è la velocità angolare della palla e $K$ è il coefficiente della forza di Magnus. La decelerazione angolare percepita dalla palla è data da

$$\dot{\omega} = -B\omega v.$$

**Spiegazione del programma di simulazione.** I file eseguibili si trovano in questa cartella di Google Drive. Selezionare la cartella corrispondente al sistema operativo del proprio computer. Per Linux e Windows, basta scaricare il file eseguibile ("magnus.bin" o "magnus.exe", rispettivamente) all'interno della cartella. Per MacOS, scaricare il file "magnus.zip", quindi fare doppio clic su di esso per creare il file "magnus sim.dist". Fare clic con il tasto destro su "magnus sim.dist" e selezionare "Mostra contenuto pacchetto" per visualizzare il contenuto della cartella; all'interno, individuare il file eseguibile "magnus". Non eliminare nessuno degli altri file presenti nel pacchetto!

Fai doppio clic sull'eseguibile per avviarlo. Potrebbe essere necessario disabilitare temporaneamente il software locale di blocco del malware. Su MacOS, se il computer blocca l'apertura dell'eseguibile, accedi alle Impostazioni di Sistema e vai in Privacy e Sicurezza. Sotto Sicurezza, dovrebbe esserci una notifica che indica che "magnus" sta cercando di aprirsi; fai clic su "Consenti comunque" o "Apri comunque".

Si prega di notare che l'eseguibile potrebbe impiegare qualche istante per caricarsi. Vi chiederà le seguenti grandezze:

- Velocità iniziale $v_0$ in m/s, limitata all'intervallo $[5\text{ m/s}, 40\text{ m/s}]$; l'incertezza di $v_0$ è dell'ordine di $0.5$ m/s.
- Angolo iniziale di lancio $\theta_0$ in gradi, limitato ai soli valori positivi $\theta_0$; l'incertezza in $\theta_0$ è dell'ordine di $0.5^\circ$.
- La velocità angolare iniziale $\omega_0$, in rad/s, è limitata all'intervallo $[-400\text{ rad/s}, 400\text{ rad/s}]$; l'incertezza di $\omega_0$ è dell'ordine di $1$ rad/s. Nella simulazione sono ammesse solo le velocità angolari perpendicolari alla traiettoria. La velocità angolare iniziale $\omega$ è positiva quando alla palla viene impresso un effetto sottorotazione e negativa quando alla palla viene impresso un effetto sopra-rotazione.
- Il nome desiderato del file di testo di output, ad esempio "output.txt".

Il file eseguibile ti fornirà poi l'ubicazione in cui è stato salvato il file di output. Se hai difficoltà a trovare il file di output, incolla l'ubicazione della cartella del file nella barra degli indirizzi del tuo esplora file (in Finder su Mac, usa Cmd+Shift+G).

Il file di testo di output conterrà i punti dati $(x, y)$ della traiettoria della palla ripresa dalla telecamera, in ordine cronologico. L'eseguibile ti chiederà poi se desideri eseguire di nuovo la simulazione.

Se lo desideri, puoi anche utilizzare questo notebook Jupyter per tracciare la traiettoria. Crea una copia del notebook e copia il testo del file di output nella parte indicata del codice del notebook.

Il tuo compito è determinare le seguenti grandezze, con le relative incertezze, con la massima precisione di cui sei capace. Fornisci tutti i dati, le tabelle, i grafici e/o le grandezze intermedie che utilizzi.

- velocità del vento $v_w$ [2 punti]
- densità dell'aria $\rho$ [2,6 punti]
- accelerazione di gravità $g$ [2.6 pts]
- frequenza dei fotogrammi della telecamera $r_c$ in Hz [0.8 pt]
- Coefficiente di forza di Magnus $K$ [3 punti]
- coefficiente inerziale $B$ [4 punti]

**Fonte:** [Testo (PDF) — p.2](https://drive.google.com/file/d/1YFayR75SoYhFVdJsM4uGZ07CjneMTQvb/view)

**Topic:** [[Newtonian Mechanics]], [[Fluid Mechanics]]
**Metodi:** [[Kinematic Equations (metodo)|Kinematic Equations]], [[Differential Equations (metodo)|Differential Equations]], [[Experimental Data Analysis (metodo)|Experimental Data Analysis]], [[Error Propagation (metodo)|Error Propagation]]
**Competenze:** [[Experimental Data Analysis (competenza)|Experimental Data Analysis]], [[Mathematical Modeling (competenza)|Mathematical Modeling]], [[Error Propagation (competenza)|Error Propagation]]
**Objects:** [[Ball (object)|Ball]]



<span class="atom-split" id="q02" data-atom="q02" data-title="OPhO 2025 — Invitational Part II — Quesito 2" data-tags="kg/prova,paese/International,comp/OPhO,topic/newtonian-mechanics,argomento/meccanica,difficolta/4,multidisciplina/multi,object/wedge,object/block,object/photon,object/gas,object/spinning-top,topic/special-relativity"></span>

<div class="qlang-switch" data-default="en"></div>



**Theory Question 4 [5 marks] — Paradoxes [5 marks, 0.5 marks each]**

Physics is sometimes highly counterintuitive. Below, you will be provided with a number of scenarios which seem to imply some contradiction in the laws of physics. Please submit, in your solution, your resolution to these apparent paradoxes.

**Energy and a Wedge**

Consider a fixed wedge facing right of height $h$. Neglect friction, air resistance, and rotational effects. A block is placed on the top of the wedge and slides down it. At the bottom of the wedge, there is a bevel which enables the block to preserve its speed as it reaches the ground and moves horizontally to the right. The final velocity of the block is $v$.

Now consider the situation in a different frame, one which is moving to the right with velocity $v$ relative to the lab frame. Initially, the block is moving to the left with velocity $v$ and has a positive gravitational potential energy. In the final state, the block is stationary and it has zero gravitational potential energy (relative to the ground). Where has the energy gone?

**Sheets and magnets**

Consider a finite sheet of conducting metal moving in the $x$-direction and with its normal pointing in the $z$-direction, parallel to a uniform magnetic field. An EMF will form in the $y$-direction on the sheet. Now consider the frame moving along with the sheet; everything is static and no EMFs are formed. Why?

**Mistakes in the elevator**

The classical example of the equivalence principle in the textbook states that in the Earth's gravitational field of strength $g$ and in an elevator in free space accelerating upwards at $g$, a photon travelling horizontally across a distance $l$ will both drop a vertical distance of $\dfrac{gl^2}{2c^2}$. In fact, this is incorrect; the photon will drop three times as much of a distance on Earth. Why? How can this be reconciled with the equivalence principle?

**Divisive Gas**

Consider a diatomic gas consisting of molecules of two identical atoms, each of mass $m$, at a temperature $T$. Suppose an amount of energy just higher than the binding energy of the gas were injected into the system so that the bond gently breaks apart without imparting any additional kinetic energy to the atoms. Before the bond breakage each molecule was travelling at an rms speed of $\sqrt{\dfrac{3kT}{2m}}$. After the bond breakage the atoms travel at approximately the same speed so the rms speed is the same but the mass of the species has halved, so therefore the temperature has also halved. What is the flaw in this argument?

**Capacity Capacitor**

Consider a rectangular block of conductor in a strong uniform electric field perpendicular to one of the faces of the conductor. Let the thickness of the conductor be $d$; the two faces end up with surface charge densities $\epsilon_0 E d$ of opposing charges, where $E$ is the electric field strength. The attractive force from the opposite charges on the other side of the conductor cancels out with the force on the charges by the $E$-field and hence the block experiences no tensile stress. Alternatively, observe that electric field is absent inside the conductor and conduct a virtual work analysis; it seems, instead, that there is a tensile force on the block! What is the actual force on the block, and how can these approaches be reconciled?

**Sunspot**

It is well known that one can use a magnifying glass or other lens to focus sunlight onto a small point in order to heat it up. By focusing sufficient sunlight onto a sufficiently well insulated point it seems that we can heat the material above the temperature of the surface of the Sun; this would violate the second law of thermodynamics by transferring energy from a lower temperature region to a higher temperature region. Why can't we do this? (Hint: there is a common answer that you might think you know. In fact, it is not the complete story.)

**Spinny Spin**

Consider a top that is spinning and almost upright. We know that the top will precess around the vertical axis and, in the absence of friction, will not fall down. Now consider the rotating frame where the angular velocity is equal to that of the top. The top looks almost stationary in this frame but doesn't fall over. How can this be explained in the rotating frame?

**Spinny Spinny Spin**

Demonstrate quantitatively why the majority of structures in the universe take the form of disks.

**Circular Twin Paradox**

Suppose the universe had a closed geometry, i.e. it is the surface of a 3-sphere. Alice remains on Earth while Bob heads off in a spaceship in a random direction. After a sufficiently long time, Bob will show up approaching Earth from the other side assuming he travelled in a straight line. Bob did not accelerate during the entire trip and Alice and Bob experience the same curvature in spacetime as the universe is isotropic. Which twin is older when they meet up again? Explain.

**Occlusivity**

Consider two identical, always stationary, spheres A and B. Sphere A is much farther away than sphere B, and yet the angular size of sphere A is larger than the angular size of sphere B. Demonstrate quantitatively how this can be the case.

**Fonte:** [Testo (PDF) — p.4](https://drive.google.com/file/d/1YFayR75SoYhFVdJsM4uGZ07CjneMTQvb/view)

**Topic:** [[Newtonian Mechanics]], [[Special Relativity]]
**Metodi:** [[Conservation Laws (metodo)|Conservation Laws]], [[Symmetry Argument (metodo)|Symmetry Argument]], [[Conservation of Energy (metodo)|Conservation of Energy]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Wedge (object)|Wedge]], [[Block (object)|Block]], [[Photon (object)|Photon]], [[Gas (object)|Gas]], [[Spinning Top (object)|Spinning Top]]


<div class="qlang-split" data-lang="it"></div>

**Domanda teorica 4 [5 punti] — Paradossi [5 punti, 0,5 punti ciascuno]**

La fisica a volte è estremamente controintuitiva. Di seguito ti verranno presentati diversi scenari che sembrano implicare una certa contraddizione nelle leggi della fisica. Nella tua soluzione, ti preghiamo di illustrare come risolvi questi apparenti paradossi.

**Energia e una cuneo**

Si consideri una cuneo fisso rivolto verso destra, di altezza $h$. Si trascurino l'attrito, la resistenza dell'aria e gli effetti rotazionali. Un blocco viene collocato sulla sommità del cuneo e scivola lungo di esso. Alla base del cuneo è presente una superficie inclinata che consente al blocco di mantenere la propria velocità quando raggiunge il suolo e si muove orizzontalmente verso destra. La velocità finale del blocco è $v$.

Ora considera la situazione in un sistema di riferimento diverso, che si muove verso destra con velocità $v$ rispetto al sistema di riferimento del laboratorio. Inizialmente, il blocco si muove verso sinistra con velocità $v$ e possiede un'energia potenziale gravitazionale positiva. Nello stato finale, il blocco è fermo e ha energia potenziale gravitazionale nulla (rispetto al suolo). Dove è finita l'energia?

**Fogli e magneti**

Si consideri una lamina finita di metallo conduttore che si muove nella direzione $x$ e la cui normale è orientata nella direzione $z$, parallelamente a un campo magnetico uniforme. Sulla lamina si genererà una forza elettromotrice nella direzione $y$. Ora si consideri il sistema di riferimento che si muove insieme alla lamina; tutto è statico e non si generano forze elettromotrici. Perché?

**Errori nell'ascensore**

L'esempio classico del principio di equivalenza presente nel libro di testo afferma che, nel campo gravitazionale terrestre di intensità $g$ e in un ascensore nello spazio libero che accelera verso l'alto con accelerazione $g$, un fotone che si muove orizzontalmente percorrendo una distanza $l$ subirà entrambi una caduta verticale di distanza $\dfrac{gl^2}{2c^2}$. In realtà, ciò è errato: sulla Terra il fotone subirà una caduta pari a tre volte tale distanza. Perché? Come si può conciliare questo con il principio di equivalenza?

**Gas divisivo**

Si consideri un gas diatomico costituito da molecole formate da due atomi identici, ciascuno di massa $m$, a una temperatura $T$. Si supponga di iniettare nel sistema una quantità di energia appena superiore all'energia di legame del gas, in modo che il legame si spezzi dolcemente senza trasferire alcuna energia cinetica aggiuntiva agli atomi. Prima della rottura del legame, ciascuna molecola si muoveva con una velocità quadratica media di $\sqrt{\dfrac{3kT}{2m}}$. Dopo la rottura del legame, gli atomi si muovono a una velocità approssimativamente uguale, per cui la velocità quadratica media rimane la stessa, ma la massa della specie si è dimezzata; di conseguenza, anche la temperatura si è dimezzata. Qual è il difetto di questo ragionamento?

**Condensatore di capacità**

Si consideri un blocco rettangolare di conduttore inserito in un campo elettrico uniforme e intenso, perpendicolare a una delle facce del conduttore. Sia $d$ lo spessore del conduttore; le due facce assumono densità di carica superficiale $\epsilon_0 E d$ con cariche opposte, dove $E$ è l'intensità del campo elettrico. La forza attrattiva dovuta alle cariche opposte sull'altro lato del conduttore si annulla con la forza esercitata sulle cariche dal campo $E$; pertanto il blocco non subisce alcuna sollecitazione a trazione. In alternativa, si osservi che all'interno del conduttore il campo elettrico è assente e si conduca un'analisi del lavoro virtuale; sembra invece che sul blocco agisca una forza di trazione! Qual è la forza effettiva che agisce sul blocco, e come si possono conciliare questi approcci?

**Macchia solare**

È ben noto che si può usare una lente d'ingrandimento o un'altra lente per concentrare la luce solare su un punto piccolo al fine di riscaldarlo. Concentrando una quantità sufficiente di luce solare su un punto sufficientemente ben isolato, sembra che possiamo riscaldare il materiale al di sopra della temperatura della superficie del Sole; ciò violerebbe la seconda legge della termodinamica, trasferendo energia da una regione a temperatura inferiore a una regione a temperatura superiore. Perché non possiamo farlo? (Suggerimento: esiste una risposta comune che potresti pensare di conoscere. In realtà, non è tutta la storia.)

**Spinny Spin**

Si consideri una trottola che sta girando ed è quasi in posizione verticale. Sappiamo che la trottola precesserà attorno all'asse verticale e, in assenza di attrito, non cadrà. Ora si consideri il sistema di riferimento rotante in cui la velocità angolare è uguale a quella della trottola. In questo sistema di riferimento, la trottola appare quasi ferma, ma non cade. Come si può spiegare questo nel sistema di riferimento rotante?

**Spinny Spinny Spin**

Dimostra quantitativamente perché la maggior parte delle strutture nell'universo assume la forma di dischi.

**Paradosso dei gemelli circolare**

Supponiamo che l'universo avesse una geometria chiusa, cioè che fosse la superficie di una 3-sfera. Alice rimane sulla Terra mentre Bob parte a bordo di un'astronave in una direzione casuale. Dopo un tempo sufficientemente lungo, Bob apparirà avvicinandosi alla Terra dall'altro lato, supponendo che abbia viaggiato in linea retta. Bob non ha accelerato durante tutto il viaggio, e Alice e Bob sperimentano la stessa curvatura dello spaziotempo poiché l'universo è isotropo. Quale dei due gemelli è più vecchio quando si ritrovano? Spiega.

**Occlusività**

Si considerino due sfere identiche, sempre immobili, A e B. La sfera A è molto più lontana della sfera B, eppure la dimensione angolare della sfera A è maggiore di quella della sfera B. Dimostrare quantitativamente come ciò possa verificarsi.

**Fonte:** [Testo (PDF) — p.4](https://drive.google.com/file/d/1YFayR75SoYhFVdJsM4uGZ07CjneMTQvb/view)

**Topic:** [[Newtonian Mechanics]], [[Special Relativity]]
**Metodi:** [[Conservation Laws (metodo)|Conservation Laws]], [[Symmetry Argument (metodo)|Symmetry Argument]], [[Conservation of Energy (metodo)|Conservation of Energy]]
**Competenze:** [[Physical Reasoning (competenza)|Physical Reasoning]], [[Mathematical Modeling (competenza)|Mathematical Modeling]]
**Objects:** [[Wedge (object)|Wedge]], [[Block (object)|Block]], [[Photon (object)|Photon]], [[Gas (object)|Gas]], [[Spinning Top (object)|Spinning Top]]
