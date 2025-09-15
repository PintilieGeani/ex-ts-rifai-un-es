// In questo esercizio, utilizzerai async/await per creare la funzione getChefBirthday(id). Questa funzione accetta un id di una ricetta e deve:
// Recuperare la ricetta da https://dummyjson.com/recipes/{id}
// Estrarre la proprietà userId dalla ricetta
// Usare userId per ottenere le informazioni dello chef da https://dummyjson.com/users/{userId}
// Restituire la data di nascita dello chef

// Note del docente
// Scrivi la funzione getChefBirthday(id), che deve:
// Essere asincrona (async).
// Utilizzare await per chiamare le API.
// Restituire una Promise con la data di nascita dello chef.
// Gestire gli errori con try/catch


console.log("Ultimo Essercizio")

const apiUrl : string = "https://dummyjson.com/recipes"




async function getChefBirthday(id: number) : Promise< string > {
      try{
        const response = await fetch(`${apiUrl}/${id}`)
        const data = await response.json()
        console.log(data)
        const userId = data.userId
        console.log(userId)

        if(!response.ok){
          console.error(`Errore nel recupero dei dati della ricetta, status ${response.status}, ${response.statusText}`)
        }

        const chefResponse = await fetch(`https://dummyjson.com/users/${userId}`)
        const chefData = await chefResponse.json()
        console.log(chefData)

        if(!chefResponse.ok){
          console.error(`Errore nel recupero dei dati dello chef, status ${response.status}, ${response.statusText}`)
        }

        if(typeof chefData.birthDate === "string"){
          return chefData.birthDate
        }
      }
      catch(error){
        if(error instanceof Error){
          console.error("Errore del recupero dei dati:", error)
        }
      }
}


getChefBirthday(6).then((data) => {
  console.log("Compleanno dello chef:", data)
}).catch((err) => console.log(err))