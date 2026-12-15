---
title: IZhO 2011
tipo: prova
tags:
  - kg/prova
  - anno/2011
  - paese/Kazakhstan
  - comp/IZhO
  - cluster/Gravitazione e Astrofisica
description: 'IZhO 2011: 1 quesito (Kazakhstan).'
---
<div class="atom-reader" data-prova="problems-en"></div>




<span class="atom-split" id="q01" data-atom="q01" data-title="IZhO 2011 — Quesito 1" data-tags="kg/prova,paese/Kazakhstan,comp/IZhO,cluster/Gravitazione e Astrofisica,topic/astrophysics"></span>

<div class="qlang-switch" data-default="en"></div>



**A. Star triangles**

VII International Zhautykov Olympiad
January, 2011
Problem A. Star triangles
Input file:
triangles.in
Output file:
triangles.out
Time limit:
2 seconds
Memory limit:
256 megabytes
Detailed Feedback:
full
Zhomart likes watching the stars and construct a variety of geometric shapes from them. The sky is
represented in the form of the Cartesian coordinate system, and the stars are represented by points on
it. At this moment Zhomart interested in the question: how many different right triangles whose legs are
parallel to the axes, you can create with the help of stars in the sky.
Input
In the first line of the input line you are given N –– the number of stars on the sky (3 $\leq N \leq300000$).
Each of the next N lines contains integer X and Y (|X, Y | $\leq109$) –– coordinates of the appropriate star.
Output
Print one number – the answer to the question.
Examples
triangles.in
triangles.out
3
0 0
1 0
0 1
1
4
0 0
1 0
0 1
1 1
4
For this problem you will have full feedback.
30% of tests contain N $\leq100$.
Page 1 of 8

VII International Zhautykov Olympiad
January, 2011
Problem B. Hyper-minimum
Input file:
hyper.in
Output file:
hyper.out
Time limit:
2 seconds
Memory limit:
256 megabytes
Detailed Feedback:
none
There is a 4-dimensional array X, each index of which is in interval from 1 to N. Your task is to construct
new 4-dimensional array Y , elements of which can be calculated using the next formula: Y [i1, i2, i3, i4] =
min(X[j1, j2, j3, j4]), where 1 $\leq ik \leq N -M$ + 1, ik $\leq jk \leq ik$ + M $-1$, and M is given.
Input
First line of the input file contains N and M (1 $\leq M \leq N$). Next lines of the input file contain elements
of array X. The number of elements will be not more than 1500000 and elements will be integers not
exceeding 109 by absolute value. They are given in such order, that the array can be read using following
pseudocode:
for i = 1 to N:
for j = 1 to N:
for k = 1 to N:
for l = 1 to N:
read X[i, j, k, l]
Output
Output array Y in the same format as the X was given.
Examples
hyper.in
hyper.out
1 1
1
1
3 2
3 1 4 -4 0 4 0 0 -3 0 -2 -5 5 3 5 -4
4 -3 -5 -4 -4 5 -1 0 -3 -2 -1 2 -5 -5
-1 1 1 -4 3 5 3 -3 -3 3 0 1 4 -1 -2 3
-2 5 4 -1 -5 3 -4 0 -3 -1 3 -1 4 4 -1
-5 -3 4 -4 5 1 5 -4 3 2 2 -2 -2 4 2
-4 -3 1 3 1
-5 -5 -4 -3 -5 -5 -4 -5 -5 -5 -5 -5
-4 -5 -4 -5
Page 2 of 8

VII International Zhautykov Olympiad
January, 2011
Problem C. Energetic turtle
Input file:
turtle.in
Output file:
turtle.out
Time limit:
2 seconds
Memory limit:
256 megabytes
Detailed Feedback:
none
There is a grid with N + 1 rows and M + 1 columns. The turtle, which is on the cell (0, 0), wants to get
into the cell (N, M). The turtle can only go up or right. There are K traps on the grid. If the turtle
will get to one of these traps, it will turn up. The turtle has strength to stand up no more than T times.
Calculate, how many different ways the turtle can reach the cell (N, M). Since this number can be very
large, output the remainder of his division by Z.
Input
The first line contains 5 integers N, M, K, T and Z (1 $\leq N$, M $\leq300000$, 0 $\leq K$, T $\leq20$, 1 $\leq Z \leq$
1000000000). Each of the following K lines contains coordinates of a cell with a trap: X, Y (0 $\leq X \leq N$,
0 $\leq Y \leq M$). It’s guaranteed that all traps situated in different cells and there is no trap in cells (0, 0)
and (N, M).
Output
Print one number – the answer.
Examples
turtle.in
turtle.out
1 1 1 0 1000
0 1
1
2 2 0 0 10
6
40% of tests contain N, M $\leq1000$
Page 3 of 8

VII International Zhautykov Olympiad
January, 2011
Problem D. Weighting stones
Input file:
stones.in
Output file:
stones.out
Time limit:
1 second
Memory limit:
256 megabytes
Detailed Feedback:
none
Jack somehow found N stones and arranged them in increasing order of their weights. No two weights
are equal. The lightest stone is given the rank 1, the next lightest — 2, and so on, the heaviest stone gets
the rank N.
He has a balance scale and decided to put all the stones on it’s sides in some order. It’s known in which
order he is going to put those stones on the scale and on which side each stone gets.
You have to determine the state of scale after each stone is added. Jack doesn’t tell the exact weights of
those stones.
Input
The first line contains integer number N (1 $\leq N \leq100000$).
Each of the next N lines contains two integer numbers: R (1 $\leq R \leq N$) and S (1 $\leq S \leq2$). R is the
rank of the next stone which is put on side S. All R’s will be distinct.
Output
Output N lines — one for each added stone. If after adding the corresponding stone side 1 is heavier,
output “<”. If side 2 is heavier, output “>”. If it’s not clear in which state the scale will be, output “?”.
Examples
stones.in
stones.out
5
1 2
3 1
2 1
4 2
5 1
<
>
>
?
>
Page 4 of 8

VII International Zhautykov Olympiad
January, 2011
Problem E. Odd-even
Input file:
oddeven.in
Output file:
oddeven.out
Time limit:
2 seconds
Memory limit:
256 megabytes
Detailed Feedback:
full
You are given an increasing sequence of positive integers 1, 2, 4, 5, 7, 9, 10, 12, 14, 16, 17, ... It is formed by
taking one odd integer, then two even integers, then three odd integers and so on. Output N-th element
of this sequence.
Input
One positive integer N (1 $\leq N \leq10100$).
Output
Output one integer N-th element of the sequence.
Examples
oddeven.in
oddeven.out
1
1
4
5
50% of tests contain N $\leq1018$.
Page 5 of 8

VII International Zhautykov Olympiad
January, 2011
Problem F. Skyline
Input file:
skyline.in
Output file:
skyline.out
Time limit:
2 seconds
Memory limit:
256 megabytes
Detailed Feedback:
none
You want to have in your city a beatiful skyline. You have decided to build N skyscrapers in a straight
row. The i-th of them should have exactly h[i] floors.
You have got offers from different construction companies. One of them offers to build one floor in any of
the skyscrapers for 3 Million Euros. The other one offers to build one floor in each of two neighbouring
skyscrapers for 5 Millions in total. Note that it doesn’t matter whether these floors are on the same height
or not. The third one can build one floor in each of three consecutive skyscrapers for only 7 Millions.
You can build the floors in any order you want. Calculate the minimal possible total amount of money
needed to finish the construction.
Input
The first line contains integer number N (1 $\leq N \leq300$). The second line contains space separated N
integer numbers, h[1], h[2], ..., h[N], 1 $\leq h[i] \leq200$.
Output
Output one integer number: the amount of money, in Millions.
Examples
skyline.in
skyline.out
3
2 2 2
14
4
1 3 1 1
15
Page 6 of 8

VII International Zhautykov Olympiad
January, 2011
Problem G. Collider
Input file:
collider.in
Output file:
collider.out
Time limit:
2 seconds
Memory limit:
256 megabytes
Detailed Feedback:
none
Physicians are investigating particles of three types: x, y and z. They load a numbered row of n particles
into collider. During the experiment an exposure on a concrete particle is having place, after which the
particle disappears from i-th position of the row and instantly appears on position j. After disappearance
of the particle numbers of particles to the right are decreased by 1 and after the appearance number of
particles to the right of that place are increased by 1. After a number of exposures scientists want to
know, which particle is on place k. Write program, which will help them.
Input
The first line of the input file contains two integer numeber: n — number of particles and m — total
number of exposures and queries (1 $\leq n \leq1000000$, 1 $\leq m \leq15000$).
In the second line there is a sequence of characters x, y and z of length n. Each of the next m lines
contains exposure or query description. Line, containing an exposure, starts with character a and space
and contains two integer number from interval [1; n]. First number is start position of the particle during
the exposure and the second one is finish position. Line, describing a query, starts with character q and
space and contains one number from interval [1; n] — position, which scientists are interested in.
Output
Output one line for each question from input file. Line number i must conta

**Topic:** [[Astrophysics]]
**Metodi:** [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Order-of-Magnitude Estimation (metodo)|Order-of-Magnitude Estimation]]
**Competenze:** [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** —
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1wv4V9nObsoX92IkFvE0M8R7fwTSXt98Z/view)


<div class="qlang-split" data-lang="it"></div>

**A. Triangoli stellari**

VII Olimpiade Internazionale Zhautykov, gennaio 2011, Problema A. Triangoli a stella. File di input: triangles.in. File di output: triangles.out. Tempo limite: 2 secondi. Limite di memoria: 256 megabyte. Feedback dettagliato: completo. Zhomart ama osservare le stelle e costruire con esse varie figure geometriche. Il cielo è rappresentato sotto forma di sistema di coordinate cartesiane, e le stelle sono rappresentate da punti su di esso. In questo momento, a Zhomart interessa la seguente questione: quante triangoli rettangoli diversi, i cui cateti sono paralleli agli assi, si possono creare con l'aiuto delle stelle nel cielo. Input: nella prima riga dell'input viene fornito N, il numero di stelle nel cielo (3 $\leq N \leq300000$). Ciascuna delle successive N righe contiene gli interi X e Y (|X, Y | $\leq109$), le coordinate della stella corrispondente. Output: stampare un numero, la risposta alla questione. Esempi: triangles.in triangles.out 3 0 0 1 0 0 1 1 4 0 0 1 0 0 1 1 1 4 Per questo problema riceverai un feedback completo. Il 30% dei test prevede N $\leq100$. Pagina 1 di 8

VII Olimpiade Internazionale Zhautykov, gennaio 2011, Problema B. Iper-minimo. File di input: hyper.in; file di output: hyper.out; limite di tempo: 2 secondi; limite di memoria: 256 megabyte; feedback dettagliato: nessuno. Esiste un array a 4 dimensioni X, il cui ogni indice appartiene all'intervallo da 1 a N. Il tuo compito è costruire un nuovo array a 4 dimensioni Y, i cui elementi possono essere calcolati usando la seguente formula: Y[i1, i2, i3, i4] = min(X[j1, j2, j3, j4]), dove 1 $\leq ik \leq N -M$ + 1, ik $\leq jk \leq ik$ + M $-1$, e M è dato. Input: la prima riga del file di input contiene N e M (1 $\leq M \leq N$). Le righe successive del file di input contengono gli elementi dell'array X. Il numero di elementi non sarà superiore a 1500000 e gli elementi saranno interi il cui valore assoluto non supererà 109. Gli elementi sono forniti in modo tale che l'array possa essere letto usando il seguente pseudocodice: for i = 1 to N: for j = 1 to N: for k = 1 to N: for l = 1 to N: read X[i, j, k, l]. Output: stampa l'array Y nello stesso formato in cui è stato fornito X. Esempi: hyper.in hyper.out 1 1 1 1 3 2 3 1 4 -4 0 4 0 0 -3 0 -2 -5 5 3 5 -4 4 -3 -5 -4 -4 5 -1 0 -3 -2 -1 2 -5 -5 -1 1 1 -4 3 5 3 -3 -3 3 0 1 4 -1 -2 3 -2 5 4 -1 -5 3 -4 0 -3 -1 3 -1 4 4 -1 -5 -3 4 -4 5 1 5 -4 3 2 2 -2 -2 4 2 -4 -3 1 3 1 -5 -5 -4 -3 -5 -5 -4 -5 -5 -5 -5 -5 -4 -5 -4 -5 Pagina 2 di 8

VII Olimpiade Internazionale Zhautykov, gennaio 2011, Problema C. Tartaruga energetica. File di input: turtle.in. File di output: turtle.out. Tempo limite: 2 secondi. Limite di memoria: 256 megabyte. Feedback dettagliato: nessuno. C'è una griglia con N + 1 righe e M + 1 colonne. La tartaruga, che si trova nella cella (0, 0), vuole raggiungere la cella (N, M). La tartaruga può muoversi solo verso l'alto o verso destra. Sulla griglia ci sono K trappole. Se la tartaruga raggiunge una di queste trappole, si rialzerà. La tartaruga ha la forza di rialzarsi al massimo T volte. Calcola quante vie diverse la tartaruga può percorrere per raggiungere la cella (N, M). Poiché questo numero può essere molto grande, stampa il resto della sua divisione per Z. Input: la prima riga contiene 5 interi N, M, K, T e Z (1 $\leq N$, M $\leq300000$, 0 $\leq K$, T $\leq20$, 1 $\leq Z \leq$ 1000000000). Ciascuna delle successive K righe contiene le coordinate di una cella con una trappola: X, Y (0 $\leq X \leq N$, 0 $\leq Y \leq M$). È garantito che tutte le trappole si trovino in celle diverse e che non ci sia alcuna trappola nelle celle (0, 0) e (N, M). Output: stampa un numero, la risposta. Esempi: turtle.in turtle.out 1 1 1 0 1000 0 1 1 2 2 0 0 10 6 Il 40% dei test contiene N, M $\leq1000$ Pagina 3 di 8

VII Olimpiade Internazionale Zhautykov, gennaio 2011, Problema D. Pesatura delle pietre. File di input: stones.in. File di output: stones.out. Tempo limite: 1 secondo. Limite di memoria: 256 megabyte. Feedback dettagliato: nessuno. Jack, in qualche modo, ha trovato N pietre e le ha disposte in ordine crescente di peso. Nessun peso è uguale a un altro. La pietra più leggera riceve il rango 1, quella successiva per leggerezza il rango 2, e così via; la pietra più pesante riceve il rango N. Ha una bilancia a due piatti e ha deciso di disporre tutte le pietre sui piatti in un certo ordine. Si conosce l'ordine in cui intende mettere le pietre sulla bilancia e su quale lato ciascuna pietra verrà posta. Si deve determinare lo stato della bilancia dopo l'aggiunta di ciascuna pietra. Jack non rivela i pesi esatti di quelle pietre. Input: la prima riga contiene il numero intero N (1 $\leq N \leq100000$). Ciascuna delle successive N righe contiene due numeri interi: R (1 $\leq R \leq N$) e S (1 $\leq S \leq2$). R è il rango della pietra successiva che viene posta sul lato S. Tutti gli R saranno distinti. Output: si stampino N righe, una per ciascuna pietra aggiunta. Se, dopo l'aggiunta della pietra corrispondente, il lato 1 è più pesante, si stampi “<”. Se il lato 2 è più pesante, si stampi “>”. Se non è chiaro in quale stato si troverà la bilancia, si stampi “?”. Esempi: stones.in stones.out 5 1 2 3 1 2 1 4 2 5 1 < > > ? > Pagina 4 di 8

VII Olimpiade Internazionale Zhautykov, gennaio 2011, Problema E. Input pari-dispari File di input: oddeven.in File di output: oddeven.out Tempo limite: 2 secondi Limite di memoria: 256 megabyte Feedback dettagliato: completo Ti viene data una sequenza crescente di interi positivi: 1, 2, 4, 5, 7, 9, 10, 12, 14, 16, 17, ... Si forma prendendo un intero dispari, poi due interi pari, poi tre interi dispari e così via. Output l'N-esimo elemento di questa sequenza. Input Un intero positivo N (1 $\leq N \leq10100$). Output Output un intero: l'N-esimo elemento della sequenza. Esempi oddeven.in oddeven.out 1 1 4 5 Il 50% dei test contiene N $\leq1018$. Pagina 5 di 8

VII Olimpiade Internazionale Zhautykov, gennaio 2011, Problema F. Skyline. File di input: skyline.in. File di output: skyline.out. Tempo limite: 2 secondi. Limite di memoria: 256 megabyte. Feedback dettagliato: nessuno. Vuoi avere nella tua città uno skyline bello. Hai deciso di costruire N grattacieli in una fila rettilinea. Il i-esimo di essi dovrebbe avere esattamente h[i] piani. Hai ricevuto offerte da diverse imprese di costruzioni. Una di esse offre di costruire un piano in uno qualsiasi dei grattacieli per 3 milioni di euro. Un'altra offre di costruire un piano in ciascuno di due grattacieli adiacenti per un totale di 5 milioni. Si noti che non importa se questi piani siano alla stessa altezza o no. La terza può costruire un piano in ciascuno dei tre grattacieli consecutivi per soli 7 milioni. Puoi costruire i piani nell'ordine che preferisci. Calcola l'importo totale minimo possibile di denaro necessario per completare la costruzione. Input: La prima riga contiene il numero intero N (1 $\leq N \leq300$). La seconda riga contiene N numeri interi separati da spazi, h[1], h[2], ..., h[N], 1 $\leq h[i] \leq200$. Output: Stampa un numero intero: l'importo in milioni. Esempi: skyline.in skyline.out 3 2 2 2 14 4 1 3 1 1 15 Pagina 6 di 8

VII Olimpiade Internazionale Zhautykov, gennaio 2011, Problema G. File di input: collider.in File di output: collider.out Tempo limite: 2 secondi Limite di memoria: 256 megabyte Feedback dettagliato: nessuno I medici stanno studiando particelle di tre tipi: x, y e z. Caricano in un collisore una riga numerata di n particelle. Durante l'esperimento, una particella specifica viene sottoposta a un'esposizione; dopo di ciò, la particella scompare dalla posizione i-esima della riga e appare istantaneamente nella posizione j. Dopo la scomparsa della particella, i numeri delle particelle a destra vengono diminuiti di 1; dopo la comparsa, il numero delle particelle a destra di quel punto viene aumentato di 1. Dopo una serie di esposizioni, gli scienziati vogliono sapere quale particella si trova nella posizione k. Scrivi un programma che li aiuti. Input La prima riga del file di input contiene due numeri interi: n — numero di particelle e m — numero totale di esposizioni e interrogazioni (1 $\leq n \leq1000000$, 1 $\leq m \leq15000$). Nella seconda riga c'è una sequenza di caratteri x, y e z di lunghezza n. Ciascuna delle successive m righe contiene la descrizione di un'esposizione o di un'interrogazione. Una riga che contiene un'esposizione inizia con il carattere a seguito di uno spazio e contiene due numeri interi compresi nell'intervallo [1; n]. Il primo numero è la posizione iniziale della particella durante l'esposizione, il secondo è la posizione finale. Una riga che descrive un'interrogazione inizia con il carattere q seguito da uno spazio e contiene un numero compreso nell'intervallo [1; n] — la posizione che interessa agli scienziati. Output Per ciascuna interrogazione presente nel file di input, produce una riga di output. La riga numero i deve cont

**Topic:** [[Astrophysics]]
**Metodi:** [[Newton's Law of Gravitation (metodo)|Newton's Law of Gravitation]], [[Order-of-Magnitude Estimation (metodo)|Order-of-Magnitude Estimation]]
**Competenze:** [[Estimation & Approximation (competenza)|Estimation & Approximation]]
**Objects:** —
**Fonte:** [Testo (PDF) — p.1](https://drive.google.com/file/d/1wv4V9nObsoX92IkFvE0M8R7fwTSXt98Z/view)
