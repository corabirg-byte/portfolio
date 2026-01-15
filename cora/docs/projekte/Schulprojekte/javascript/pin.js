
function login() 
{
	var pin;

	pin=1234;

	if(	pin=== parseInt(document.getElementById('eingabe_pin').value))
	{
		document.getElementById("ausgabe_pin").value=('Richtiger Pin');
	}

	else 
	{
		document.getElementById("ausgabe_pin").value=('Falscher Pin');
	}

}
