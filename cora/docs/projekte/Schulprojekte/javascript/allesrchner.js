function allesrechner(){

	var anfangskapital, kapital, zins, sparziel, jahre;

	anfangskapital 	= parseFloat(document.getElementById('anfangskaptial').value);
	zins 			=  parseFloat(document.getElementById('zins').value);
	kapital 		= anfangskapital
	sparziel		= parseFloat(document.getElementById('sparziel').value);
	jahre			= 1;


	do{
		  kapital += kapital * zins / 100;
		document.getElementById('ausgabe_allesrechner').innerHTML+=kapital.toFixed(2) + '<br/>';
			jahre++;
	} while(sparziel>kapital);

	document.getElementById('ausgabe_jahre').value = jahre;

}

function loeschen4(){
	document.getElementById('ausgabe_allesrechner').innerHTML=' ';
	document.getElementById('ausgabe_jahre').value = ' ';

}