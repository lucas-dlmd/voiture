const API_URL = "car.php";

const LISTE_CAR = document.getElementById('listCar');
const FORM_VOITURE = document.getElementById('formVoiture');
const BOUTTON_AJOUTER_VOITURE = document.getElementById('addButton');
const BOUTTON_ANNULER_FORM = document.getElementById('annuler');

BOUTTON_AJOUTER_VOITURE.addEventListener('click', () => {
    FORM_VOITURE.reset();
    FORM_VOITURE.hidden = false;
    LISTE_CAR.hidden = true;
});

BOUTTON_ANNULER_FORM.addEventListener('click', () => {
    FORM_VOITURE.hidden = true;
    LISTE_CAR.hidden = false;
})

const donnees = JSON.parse(localStorage.getItem('signalements')) || [];
donnees.forEach(afficherVoiture);

FORM_VOITURE.addEventListener('submit', async (event) => {
    event.preventDefault();

    const voiture = {
        id: Date.now(''),
        color: document.getElementById('couleur').value,
	    price: document.getElementById('prix').value,
        name: document.getElementById('modele').value,
        make: document.getElementById('marque').value
    }

    donnees.push(voiture);
    localStorage.setItem('stock', JSON.stringify(donnees))
    afficherVoiture(voiture);

    FORM_VOITURE.hidden = true;
    LISTE_CAR.hidden = false;
})

function afficherVoiture(voiture){
    let div = document.createElement('div');
    let img = document.createElement('img');
    let detail = document.createElement('p');

    detail.textContent = `${voiture.id} - ${voiture.make} ${voiture.name}, ${voiture.color}, ${voiture.price} CHF`;
    img.src = `${voiture.picture}`;
    img.width = 200;

    div.append(img, detail)
    LISTE_CAR.prepend(div);
}

async function chargerVoiture(){
    const reponse = await fetch(API_URL);
    const voiture = await reponse.json();

    voiture.forEach(afficherVoiture);
}

chargerVoiture();