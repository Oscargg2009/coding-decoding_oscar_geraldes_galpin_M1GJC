function createParagraph() {

    let name = prompt("One word to describe what you think about sport ?");

    if (name === null || name.trim() === "") return;

    CreateCookie("sportOpinion", name);
	
	console.log(document.cookie);

    let para = document.createElement("p");

    para.textContent = "If sport should be resumed in one word it would be : " + name;

    document.body.appendChild(para);
}

function createParagraph2() {

    let name = prompt("Who is your favorite athlete ?");

    if (name === null || name.trim() === "") return;

    CreateCookie("favoriteAthlete", name);
	
	console.log(document.cookie);

    let para = document.createElement("p");

    para.textContent = "My favorite athlete is " + name;

    document.body.appendChild(para);
}


function createParagraph3() {

    let name = prompt("What is your favorite sport team ?");

    if (name === null || name.trim() === "") return;

    CreateCookie("favoriteTeam", name);
	
	console.log(document.cookie);

    let para = document.createElement("p");

    para.textContent = "My favorite sport team is " + name;

    document.body.appendChild(para);
}

function CreateCookie(nom, valeur) {
    document.cookie = nom + "=" + encodeURIComponent(valeur)
        + "; max-age=2592000; path=/; SameSite=Lax";
}

function GetCookie(nom) {

    nom = nom + "=";

    var liste = document.cookie.split(';');

    for (var i = 0; i < liste.length; i++) {

        var c = liste[i];

        while (c.charAt(0) == ' ') {
            c = c.substring(1);
        }

        if (c.indexOf(nom) == 0) {
            return decodeURIComponent(c.substring(nom.length));
        }
    }

    return null;
}
  