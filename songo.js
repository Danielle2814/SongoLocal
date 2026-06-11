/*=========================================
    SONGO LOCAL
=========================================*/

// 0 à 6 = Sud
// 7 à 13 = Nord

let plateau = Array(14).fill(5);

let joueurActuel = "sud";

let scoreSud = 0;
let scoreNord = 0;

const nord = document.getElementById("nord");
const sud = document.getElementById("sud");
const message = document.getElementById("message");

// création des scores
const scoreDiv = document.createElement("div");

scoreDiv.innerHTML = `
<h3>Scores</h3>
<p>Sud : <span id="scoreSud">0</span></p>
<p>Nord : <span id="scoreNord">0</span></p>
`;

document.getElementById("plateau")
.appendChild(scoreDiv);

// bouton nouvelle partie
const nouvelleBtn = document.createElement("button");
nouvelleBtn.id = "nouvellePartieBtn";
nouvelleBtn.textContent = "Nouvelle partie";
nouvelleBtn.addEventListener("click", nouvellePartie);
document.getElementById("plateau").appendChild(nouvelleBtn);
/*=========================================
    PREMIERE CASE ADVERSE
=========================================*/

function premiereCaseAdverse(){

    if(joueurActuel === "sud"){
        return 7;
    }

    return 6;
}

/*=========================================
    CREATION PLATEAU
=========================================*/

function creerPlateau(){

    nord.innerHTML = "";
    sud.innerHTML = "";

    for(let i=13;i>=7;i--){

        const btn = document.createElement("button");

        btn.classList.add("case");

        btn.dataset.index = i;

        btn.textContent = plateau[i];

        btn.addEventListener("click", jouer);

        nord.appendChild(btn);
    }

    for(let i=0;i<=6;i++){

        const btn = document.createElement("button");

        btn.classList.add("case");

        btn.dataset.index = i;

        btn.textContent = plateau[i];

        btn.addEventListener("click", jouer);

        sud.appendChild(btn);
    }

    document.getElementById("scoreSud")
    .textContent = scoreSud;

    document.getElementById("scoreNord")
    .textContent = scoreNord;

    message.textContent =
    "Tour du joueur : "
    + joueurActuel.toUpperCase();
}

/*=========================================
    CASE VALIDE
=========================================*/

function caseValide(index){

    if(joueurActuel === "sud"){

        return index >= 0 &&
               index <= 6;
    }

    return index >= 7 &&
           index <= 13;
}

/*=========================================
    SEMAILLE
=========================================*/

function distribuer(index){

    let graines = plateau[index];

    plateau[index] = 0;

    let position = index;

    while(graines > 0){

        position++;

        if(position > 13){
            position = 0;
        }

        if(position === index){

            position++;

            if(position > 13){
                position = 0;
            }
        }

        plateau[position]++;

        graines--;
    }

    capturer(position);
}

/*=========================================
    APPLIQUER CAPTURE
=========================================*/

function appliquerCapture(captures){

    if(captures.length === 0){
        return;
    }

    let totalCapture = 0;

    for(let c of captures){

        totalCapture += plateau[c];
    }

    let reste = 0;

    if(joueurActuel === "sud"){

        for(let i=7;i<14;i++){

            if(!captures.includes(i)){
                reste += plateau[i];
            }
        }
    }
    else{

        for(let i=0;i<7;i++){

            if(!captures.includes(i)){
                reste += plateau[i];
            }
        }
    }

    // interdit d'affamer
    if(reste === 0){
        return;
    }

    for(let c of captures){

        plateau[c] = 0;
    }

    if(joueurActuel === "sud"){
        scoreSud += totalCapture;
    }
    else{
        scoreNord += totalCapture;
    }
}

/*=========================================
    CAPTURE
=========================================*/

function capturer(derniereCase){

    if(
        joueurActuel === "sud" &&
        derniereCase < 7
    ){
        return;
    }

    if(
        joueurActuel === "nord" &&
        derniereCase > 6
    ){
        return;
    }

    if(
        derniereCase ===
        premiereCaseAdverse()
    ){
        return;
    }

    let captures = [];

    let position = derniereCase;

    while(true){

        let graines =
        plateau[position];

        if(
            graines === 2 ||
            graines === 3 ||
            graines === 4
        ){

            captures.push(position);

            if(joueurActuel === "sud"){

                position--;

                if(position < 7){
                    break;
                }
            }
            else{

                position++;

                if(position > 6){
                    break;
                }
            }
        }
        else{
            break;
        }
    }

    appliquerCapture(captures);
}

/*=========================================
    CHANGER JOUEUR
=========================================*/

function changerJoueur(){

    if(joueurActuel === "sud"){
        joueurActuel = "nord";
    }
    else{
        joueurActuel = "sud";
    }
}

/*=========================================
    VICTOIRE
=========================================*/

function verifierVictoire(){

    if(scoreSud >= 40){

        alert(
        "Victoire du joueur SUD !");
        return true;
    }

    if(scoreNord >= 40){

        alert(
        "Victoire du joueur NORD !");
        return true;
    }

    return false;
}

/*=========================================
    NOUVELLE PARTIE
=========================================*/

function nouvellePartie(){

    plateau = Array(14).fill(5);

    joueurActuel = "sud";

    scoreSud = 0;

    scoreNord = 0;

    creerPlateau();
}

/*=========================================
    JOUER
=========================================*/

function jouer(event){

    const index =
    parseInt(
        event.target.dataset.index
    );

    if(!caseValide(index)){

        alert(
        "Choisissez une case de votre camp"
        );

        return;
    }

    if(plateau[index] === 0){

        alert(
        "Case vide"
        );

        return;
    }

    distribuer(index);

    if(verifierVictoire()){

        creerPlateau();

        return;
    }

    changerJoueur();

    creerPlateau();
}

/*=========================================
    DEMARRAGE
=========================================*/

creerPlateau();