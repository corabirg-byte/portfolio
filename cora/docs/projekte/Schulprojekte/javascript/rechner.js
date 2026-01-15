function zahlenrechner() {

	var auswahl, zahl1, zahl2;
	auswahl = document.getElementById('zeichen').value;
	zahl1 = parseInt(document.getElementById('eingabe_zahl1').value);
	zahl2 = parseInt(document.getElementById('eingabe_zahl2').value);


	switch (auswahl)
	{
		case "+": document.getElementById('ausgabe_erg').value=(zahl1+zahl2);
	break;


	case "-": document.getElementById('ausgabe_erg').value=(zahl1-zahl2);
	break;

	case "/": document.getElementById('ausgabe_erg').value=(zahl1/zahl2);
	break;

	case "*": document.getElementById('ausgabe_erg').value=(zahl1*zahl2);
	break;


default: alert('jghj');

	}

	
}