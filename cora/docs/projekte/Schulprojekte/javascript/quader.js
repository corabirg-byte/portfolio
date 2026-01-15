function quaderberechnen() {

	var auswahl, laenge, breite, hoehe;

	auswahl 	= document.getElementById('auswahl2').value;
	laenge 		= parseInt(document.getElementById('laengecm').value);
	breite		= parseInt(document.getElementById('breitecm').value);
	hoehe 		= parseInt(document.getElementById('hoehecm').value);



	switch (auswahl)
	{
		case "oberflaeche": document.getElementById('ausgabe_quader').value='Die Oberfläche des Quader beträgt: '+ (2*breite*laenge+2*breite*hoehe+2*laenge*hoehe) + ' Kubikzentimeter';
	break;


		case "volumen": document.getElementById('ausgabe_quader').value='Das Volumen des Quader beträgt: '+(breite*hoehe*laenge)+ ' Kubikzentimeter';       
	break; 


	default: alert('jghj');

	}

	
}