function zahlensumme() {

	var dauer, i, summe;

	i 		= 0;
	dauer 	= parseInt(document.getElementById('eingabe_zahlensumme').value);
	summe = 0;
	

do{
	
	document.getElementById('ausgabe_zahlensumme').innerHTML+='Zahl: '+i + ' Summe: '+ summe + '<br/>';
	i++;
	summe+=i;

} while (i<dauer);
}

function loeschen3() {
document.getElementById('ausgabe_zahlensumme') .innerHTML=''

	
}