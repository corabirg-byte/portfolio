function note() 
{

	var note;
	note = parseInt(document.getElementById('eingabe_note').value);


	switch(note) 
	{

	case 1: document.getElementById('ausgabe_note').value=('Die Zahl 1 enntspricht der Note: sehr gut');
	break;

	case 2: document.getElementById('ausgabe_note').value=('Die Zahl 1 enntspricht der Note: gut');
	break;

	case"3": document.getElementById('ausgabe_note').value=('Die Zahl 3 enntspricht der Note: befriedigend');
	break;

	case"4": document.getElementById('ausgabe_note').value=('Die Zahl 4 enntspricht der Note: ausreichend');
	break;

	case"5": document.getElementById('ausgabe_note').value=('Die Zahl 5 enntspricht der Note: mangelhaft');
	break;

	case"6": document.getElementById('ausgabe_note').value=('Die Zahl 6 enntspricht der Note: ungenügend');
	break;

	default: document.getElementById('ausgabe_note').value=('bitte eine Zahl zwischen 1 und 6 eingeben');



	}
	// body...
}