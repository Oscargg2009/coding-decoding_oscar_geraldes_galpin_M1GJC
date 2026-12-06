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
		
		  function Ask() {
        let answer = prompt("Do you prefer Messi or Ronaldo ? (messi / ronaldo)");
        if (answer === null) return;
        answer = answer.trim().toLowerCase();

        if (answer === "messi" || answer === "ronaldo") {
            document.cookie = "player=" + answer + "; max-age=2592000; path=/";
        } else {
            alert("Please type messi or ronaldo");
        }
    }
		
function GetCookie(nom) {
            nom = nom + "=";
            var liste = document.cookie.split(';');
            for (var i = 0; i < liste.length; i++) {
                var c = liste[i];
                while (c.charAt(0) == ' ') c = c.substring(1, c.length);
                if (c.indexOf(nom) == 0) return c.substring(nom.length, c.length);
            }
            return null;
        }
		
function ShowPlayer() {
    let player = GetCookie("player");
    if (player === "messi") {
        document.getElementById("image").src = "messi.webp";
    } else if (player === "ronaldo") {
        document.getElementById("image").src = "ronaldo.webp";
    } else {
        alert("No cookie found, answer the question on page 1 first");
    }
}