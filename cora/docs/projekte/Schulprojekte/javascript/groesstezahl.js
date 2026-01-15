function vergleichen() {
	var a, b, c;
	a = parseFloat(document.getElementById('eingabe_a').value)
	b = parseFloat(document.getElementById('eingabe_b').value)
	c = parseFloat(document.getElementById('eingabe_c').value)


	if (a > b) {

		if (a > c) {

			document.getElementById("ausgabe_zahl").value=(a);
		}

		else {

			document.getElementById("ausgabe_zahl").value=(c);
		}
	}

	else{

		if (b > c) {

			document.getElementById("ausgabe_zahl").value=(b);
		}

		else {

			if (c > a) {

				document.getElementById("ausgabe_zahl").value=(a);
			}
		}
	}
	// body...
}