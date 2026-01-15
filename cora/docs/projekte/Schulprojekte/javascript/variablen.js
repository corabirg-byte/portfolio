function variablen_rechnen() {
	a=document.getElementById('eingabe_var1').value;
	b=document.getElementById('eingabe_var2').value;

	erg=a*b;

document.getElementById("ausgabe_var").value=erg;  

}


function loeschen() {
	name=document.getElementById('eingabe').value;
document.getElementById("ausgabe").value=('');  

}