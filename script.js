/*
Il programma dovrà chiedere all'utente il numero di chilometri che vuole percorrere e l'età del passeggero.

Sulla base di queste informazioni dovrà calcolare il prezzo totale del viaggio, secondo queste regole:

il prezzo del biglietto è definito in base ai km (0.21 € al km),
va applicato uno sconto del 20% per i minorenni,
va applicato uno sconto del 40% per gli over 65.,
L'output del prezzo finale va messo fuori in forma umana (con massimo due decimali, per indicare centesimi sul prezzo). Questo richiederà un minimo di ricerca.,

TIP:
per controllare che la vostra logica sui prezzi funzioni correttamente, provate a verificare quanto segue:

100km, 10 anni => prezzo corretto:  €16.80,
100km, 70 anni => prezzo corretto: €12.60
*/

let numKm

let età

let prezzo

let sconto

numKm = prompt ("Quanti km devi percorrere?")

età = prompt ("Quanti anni hai?")

prezzo = numKm * 0.21

if (età < 18) {
    prezzo = prezzo - (prezzo * 0.2)
} else if (età > 65) {
    prezzo = prezzo - (prezzo * 0.4)
} 

alert ("Il costo del biglietto: " + prezzo.toFixed(2))


