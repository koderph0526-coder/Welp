import cards from '/allCards.json'; 
const requestUrl = 'data.json';

const pickingCard = document.querySelector(".chooseCard");
const printCard = document.querySelector(".card");
let printCardA = data[Ancestry];

pickingCard.addEventListener("click", async () => {
    const response = await fetch(allCards.json)
    // Code help from copilot in google, have attempted to clean it up and rearrange it as needed...
        .then(response => {
            if (!response.ok) {
            throw new Error('Kunne ikke laste inn JSON-data');
            }
        return response.json();
        })
    })
    .then(data => {
        data.cards.forEach(card => {
            const cardElement = document.createElement('section');
            //cardElement.classList.add('game-card');  //css class som jeg kan benyyte til styling, bør da fjerne inline style i json
            cardElement.innerHTML = {
                // fix slik at textContent erstatter innerHTML?
                // <div class="card-header">
                ${card.name}
                ${card.role(Ancestry)}
                // </div>
                // <div class="card-body">
                //<p>
                ${card.description || 'Ingen beskrivelse tilgjengelig.'}
                //</p>
                //</div>;
            }
            
            printCard.appendChild(cardElement);
        
        })});
  .catch(error => {
    console.error('Det oppstod en feil under henting av kort:', error);
});

pickingCard(data.name + + data.description);
    


    // try
    // const data = await response.json();
    // data.cards  = role("Ancestry");
    // return {
    //         let printCardA = 
    //         <h4>$ {name}</h4>,
    //         <p>$ {description}</p>


    // Nope, koble av hele filen, og bruk heller toggle ( script src="main.js type=module defer) til å legge opp hvert kort for seg selv i hver sin fil i egen mappe