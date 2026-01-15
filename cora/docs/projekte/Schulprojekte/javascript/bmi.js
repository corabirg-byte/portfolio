function bmi() {
	var bmi, m, l;
	m = parseFloat(document.getElementById('eingabe_kg').value);
	l = parseFloat(document.getElementById('eingabe_cm').value);
	l = l/100;
	bmi = (m / (l*l));

	if (bmi> 18.5 && bmi>25) {
			document.getElementById('ausgabe_bmi').value=bmi;
			document.getElementById('ausgabe_bedeutung').innerHTML='Normalgewicht';
	}

	else {

		if (bmi<18.5) {

			document.getElementById('ausgabe_bmi').value=bmi;
			document.getElementById('ausgabe_bedeutung').innerHTML='Untergewicht';
		}


		else {

			if (bmi>25) {

			document.getElementById('ausgabe_bmi').value=bmi;
			document.getElementById('ausgabe_bedeutung').innerHTML='Übergewicht';
			}
		}
	}
}