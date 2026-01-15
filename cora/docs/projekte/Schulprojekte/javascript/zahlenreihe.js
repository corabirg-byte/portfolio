function zahlenreihe() {

	var dauer, i;

	i 		= 0;
	dauer 	= parseInt(document.getElementById('eingabe_zahlenreihe').value);
	

do{
	
	document.getElementById('ausgabe_zahlenreihe').innerHTML+=i + '<br/>';
	i++;

} while (i<dauer);

if(isNaN(dauer)){
	alert("Zahlenwert eingeben");
}
}

function loeschen2() {
document.getElementById('ausgabe_zahlenreihe') .innerHTML='';

	
}