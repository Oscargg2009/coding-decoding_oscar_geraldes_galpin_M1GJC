function DisplayAnimal() {

    var cats = document.getElementById("div1");
    var dogs = document.getElementById("div2");

    var selectedAnimal = document.querySelector(
        'input[name="animal"]:checked'
    );

    cats.style.display = "none";
    dogs.style.display = "none";

    if (selectedAnimal) {

        if (selectedAnimal.value == "cats") {
            cats.style.display = "block";
        }

        else if (selectedAnimal.value == "dogs") {
            dogs.style.display = "block";
        }
    }

    else {
        alert("Please select an animal!");
    }
}
