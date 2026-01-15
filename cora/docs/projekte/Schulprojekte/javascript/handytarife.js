function vergleichentarife() {

	var tarif1sms, tarif1min, tarif2sms, tarif2min, tarif1kosten, tarif2kosten, sms, min;

	tarif1sms = 0.09;
	tarif1min = 0.30;
	tarif2sms = 0.25;
	tarif2min = 0.15;

	sms = parseFloat(document.getElementById('eingabe_sms').value);
	min = parseFloat(document.getElementById('eingabe_min').value);

	tarif1kosten = (sms*0.09) + (min*0.30);
	tarif2kosten = (sms*0.25) + (min*0.15);
	

	if (tarif1kosten > tarif2kosten) {

		document.getElementById('ausgabe_tarif') .innerHTML='Tarif 2 ist günstiger!<br/>';
	}

	else {
		document.getElementById('ausgabe_tarif') .innerHTML='Tarif 1 ist günstiger!<br/>';
	}


	document.getElementById('ausgabe_tarif2') .innerHTML='<br/>Tarif 1: '+ tarif1kosten + '<br/> Tarif 2: ' + tarif2kosten;
}


