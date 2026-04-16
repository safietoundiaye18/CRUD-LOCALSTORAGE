console.log("Hello, world!")

// RECUPRATION DES ID

let buttonAjouter = document.getElementById("btnajouter")

let fond = document.getElementById("fondpopup")

let form = document.getElementById("form")

let popup = document.getElementById("popupform")

let close = document.getElementById("closebtn")

let modalform = document.getElementById("formulaire")

let imageinput = document.getElementById("image")

let prenom = document.getElementById("prenom")

let nom = document.getElementById("nom")

let age = document.getElementById("age")

let moyenne = document.getElementById("moyenne")

let btnenvoyer = document.getElementById("infoEntrees")

let tbody = document.getElementById("tbody")
let precedant = document.getElementById("btnPrecedant")

let suivant = document.getElementById("btnSuivant")

let recherche = document.getElementById("cherche")

let btnrecherche = document.getElementById("btn")

// LES VARIABLES GLOBALES

let idModifier = null

let pageActuelle = 1

let parPage = 5

let totalPages = 0




// RECUPERATION DES DONNEES DANS LE LOCALSTORAGE
const tab = JSON.parse(localStorage.getItem("tab")) || []

// console.log(tab.length)


// FONCTION D4AFFICHAGE DU TABLEAU
function affichertableau(tableau = tab) {
 // AFFICHE UN MESSAGE SI LE TABLEAU EST VIDE
    if (tab.length === 0) {
        tbody.innerHTML = `<tr><td class="text-center border border-slate-500 p-4" 
        colspan="6">Aucune donnée disponible dans le tableau</td></tr>`
        return
    }
    tbody.innerHTML = ""
    let fin = pageActuelle * parPage
    let tableauPage = tableau.slice().reverse().slice(0, fin)

    // GENERATION DES LIGNES DU TABLEAU
    tableauPage.map(function (personne) {
        tbody.innerHTML += `
            <tr>
            <td class="border border-slate-500 p-2">${personne.id}</td>
            <td class="border border-slate-500 p-2">${personne.prenom}</td>
            <td class="border border-slate-500 p-2">${personne.nom}</td>
            <td class="border border-slate-500 p-2">${personne.age}</td>
            <td class="border border-slate-500 p-2">${personne.moyenne}</td>
            <td class="border border-slate-500 p-2">
            <button class="text-blue-400 mx-1 cursor-pointer" data-id="${personne.id}"><i class="fa-solid fa-pen fa-sm" style="color: rgb(28, 222, 70);"></i></button>
            <button class="text-green-400 mx-1 cursor-pointer" data-id="${personne.id}"><i class="fa-solid fa-eye fa-sm" style="color: rgb(255, 145, 0);"></i></button>
            <button class="text-red-400 mx-1 cursor-pointer" data-id="${personne.id}"><i class="fa-solid fa-trash-can fa-sm" style="color: rgb(253, 42, 0);"></i></button>
            </td>
            </tr>`
    })

    // // BOUTTON PAGINATION
    totalPages = Math.ceil(tableau.length / parPage)
    let pagination = document.getElementById("pagination")
    pagination.innerHTML = ""
    pagination.innerHTML += `<button id="btnPrecedant" class="border-r border-slate-500  text-slate-200 rounded px-2 cursor-pointer">Précedant</button>`
    Array.from({ length: totalPages }).map(function (_, i) {
        pagination.innerHTML += `<button class="btnPage border-r border-slate-500  text-slate-200 rounded px-2">${i + 1}</button>`
    })
    pagination.innerHTML += `<button id="btnSuivant" class="border-r border-slate-500  text-slate-200 rounded px-2 cursor-pointer">Suivant</button>`



    // CALCUL DES PERSONNES
    let plusAge = tab.reduce(function (max, personne) {
        return Number(personne.age) > Number(max.age) ? personne : max
    }, tab[0])

    let meilleurMoyenne = tab.reduce(function (max, personne) {
        return Number(personne.moyenne) > Number(max.moyenne) ? personne : max
    }, tab[0])

    let faibleMoyenne = tab.reduce(function (min, personne) {
        return Number(personne.moyenne) < Number(min.moyenne) ? personne : min
    }, tab[0])

    document.getElementById("plusAge").innerHTML = `${plusAge.prenom} ${plusAge.nom} - ${plusAge.age} ans`
    document.getElementById("meilleurMoyenne").innerHTML = `${meilleurMoyenne.prenom} ${meilleurMoyenne.nom} - ${meilleurMoyenne.moyenne}`
    document.getElementById("faibleMoyenne").innerHTML = `${faibleMoyenne.prenom} ${faibleMoyenne.nom} - ${faibleMoyenne.moyenne}`

}


//OUVERTURE FERMETURE BOUTTON AJOUTER ET MODIFIER 
buttonAjouter.addEventListener("click", function () {
    fond.classList.remove("hidden", "opacity-0")
    popup.classList.remove("hidden", "opacity-0")
})

close.addEventListener("click", function () {
    fond.classList.add("hidden", "opacity-0")
    popup.classList.add("hidden", "opacity-0")
})

// AJOUT ET MODIFICATION
btnenvoyer.addEventListener("click", function (event) {
    event.preventDefault()

    let valeurPrenom = document.getElementById("prenom").value
    let valeurNom = document.getElementById("nom").value
    let valeurAge = document.getElementById("age").value
    let valeurMoyenne = document.getElementById("moyenne").value
    if (valeurMoyenne > 20) {
        alert("Une moyenne ne peut pas dépasser 20")
        return
    }

    if (valeurAge > 95 || valeurAge < 12) {
        return alert("veuillez entrer une age valide")
    }

    if (!isNaN(valeurPrenom)) {
        return alert("votre prenom est invalide")
    }
    if (valeurPrenom.length < 4) {
        alert("Le prénom est trop court")
        return
    }
    if (!/^[a-zA-Z]+$/.test(valeurPrenom)) {
    alert("Prénom invalide")
    return
}

    if (!isNaN(valeurNom)) {
        return alert("votre nom est invalide")
    }
    if (valeurNom.length < 2) {
        alert("Le nom est trop court")
        return
    }

    if (!/^[a-zA-Z]+$/.test(valeurNom)) {
    alert("Nom invalide")
    return
}

    // VERIFICATION DE REMPLIR TOUT LES CHAMPS
    if (valeurPrenom === "" || valeurNom === "" || valeurAge === "" || valeurMoyenne === "") {
        alert("Vous devez remplir tous les champs")
        return
    }

    // VIDE LES INPUT
    document.getElementById("prenom").value = ""
    document.getElementById("nom").value = ""
    document.getElementById("age").value = ""
    document.getElementById("moyenne").value = ""

    if (idModifier === null) {
        // AJOUTER
        const nextId = tab.length > 0 ? Math.max(...tab.map(p => p.id)) + 1 : 1
        const personnes = {
            id: nextId,
            prenom: valeurPrenom,
            nom: valeurNom,
            age: valeurAge,
            moyenne: valeurMoyenne,
        }
        tab.push(personnes)
        localStorage.setItem("tab", JSON.stringify(tab))
    } else {
        // MODIFIER
        let index = tab.findIndex(function (personne) {
            return personne.id === idModifier
        })
        tab[index].prenom = valeurPrenom
        tab[index].nom = valeurNom
        tab[index].age = valeurAge
        tab[index].moyenne = valeurMoyenne
        localStorage.setItem("tab", JSON.stringify(tab))
        idModifier = null
    }

    affichertableau()

    function envoyerfom(event) {

    }

    envoyerfom(event)

})

function reordonnerId() {
    tab.forEach((personne, index) => {
        personne.id = index + 1
    })

    localStorage.setItem("tab", JSON.stringify(tab))
}

// COLONE ACTION
tbody.addEventListener("click", function (event) {

    // SUPPRIMER
    if (event.target.closest(".fa-trash-can")) {
        let id = event.target.closest("button").dataset.id
        console.log(id)
        let nouveauTab = tab.filter(function (personne) {
            return personne.id != Number(id)
        })
        localStorage.setItem("tab", JSON.stringify(nouveauTab))
        tab.length = 0
        nouveauTab.map(function (personne) {
            tab.push(personne)
        })

        reordonnerId()

        affichertableau()
    }
    // VOIR DETAILS
    if (event.target.closest(".fa-eye")) {
        let id = event.target.closest("button").dataset.id
        console.log(tab)
        console.log(id)
        let personne = tab.find(function (personne) {
            return personne.id == Number(id)
        })

        document.getElementById("fonddetails").classList.remove("hidden")
        document.getElementById("popupdetails").classList.remove("hidden")
        document.getElementById("detailPrenom").innerHTML = personne.prenom
        document.getElementById("detailNom").innerHTML = personne.nom
        document.getElementById("detailAge").innerHTML = personne.age
        document.getElementById("detailMoyenne").innerHTML = personne.moyenne
    }

    // MODIFIER
    if (event.target.closest(".fa-pen")) {
        let id = event.target.closest("button").dataset.id
        let personne = tab.find(function (personne) {
            return personne.id == Number(id)
        })

        fond.classList.remove("hidden", "opacity-0")
        popup.classList.remove("hidden", "opacity-0")
        document.getElementById("prenom").value = personne.prenom
        document.getElementById("nom").value = personne.nom
        document.getElementById("age").value = personne.age
        document.getElementById("moyenne").value = personne.moyenne
        idModifier = Number(id)

        
    }
    affichertableau()
    
})

// FERMETURE MODAL DETAILS
document.getElementById("closebtndetails").addEventListener("click", function () {
    document.getElementById("fonddetails").classList.add("hidden")
    document.getElementById("popupdetails").classList.add("hidden")
})

// PAGINATION
document.getElementById("pagination").addEventListener("click", function (event) {
    if (event.target.classList.contains("btnPage")) {
        pageActuelle = Number(event.target.innerHTML)
        affichertableau()
    }
    if (event.target.id === "btnSuivant") {
        if (pageActuelle < totalPages) {
            pageActuelle++
            affichertableau()
        }
    }
    if (event.target.id === "btnPrecedant") {
        if (pageActuelle > 1) {
            pageActuelle--
            affichertableau()
        }
    }
})

// FILTRAGE DES NOMS
btnrecherche.addEventListener("click", function () {
    let valeurRecherche = recherche.value.toLowerCase()
    let tabFiltre = tab.filter(function (personne) {
        return personne.prenom.toLowerCase().startsWith(valeurRecherche) || personne.nom.toLowerCase().startsWith(valeurRecherche)
    })
    console.log(tabFiltre)

    affichertableau(tabFiltre)
})

recherche.addEventListener("keyup", function (event) {
    if (event.key === "Enter") {
        btnrecherche.click()
    }
})

recherche.addEventListener("input", function () {
    let valeurRecherche = recherche.value.toLowerCase()
    let tabFiltre = tab.filter(function (personne) {
        return personne.prenom.toLowerCase().startsWith(valeurRecherche) || personne.nom.toLowerCase().startsWith(valeurRecherche)
    })
    affichertableau(tabFiltre)
})


affichertableau()






