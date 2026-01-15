function todestag() {


	var eingabe, todestag, versuche;
	eingabe = parseInt(document.getElementById('eingabe_todestag').value);
	todestag = Math.floor(Math.random() * 101);
	versuche = 0;



do{

	versuche++;
	
	if (todestag===eingabe) {
		document.getElementById('ausgabe_todestag').value='Richtig!';
		return;
		}

		

		else if (eingabe>todestag){
			document.getElementById('ausgabe_todestag').value='Du hast weniger Zeit!';
	}
		else if (eingabe<todestag){
			document.getElementById('ausgabe_todestag').value='Du hast mehr Zeit!';
		
	}

	

}while(versuche<3);


document.getElementById('ausgabe_htmltodestag').innerHTML= todestag;
}

function zuruck(){
document.getElementById('ausgabe_zahlenreihe') .innerHTML='';
}