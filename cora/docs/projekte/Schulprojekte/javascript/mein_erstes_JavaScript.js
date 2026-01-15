function hallo() {
	 var name;
name=document.getElementById('eingabe').value;
 
document.getElementById("ausgabe").value+=('Hallo '+name+'! ');
document.getElementById('ausgabe_html') .innerHTML+='Hallo '+name+'! '

}

function loeschen() {
	name=document.getElementById('eingabe').value;
document.getElementById("ausgabe").value=('');  
document.getElementById('ausgabe_html') .innerHTML=''

}