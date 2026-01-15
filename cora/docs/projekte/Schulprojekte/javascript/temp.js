function check() 
{
	if(	0<document.getElementById('eingabe_temp').value)
	{
		document.getElementById("ausgabe_temp").value=('Keine Gefahr');
	}

	else 
	{
		document.getElementById("ausgabe_temp").value=('Achtung! Eisglättegefahr');
	}
}

