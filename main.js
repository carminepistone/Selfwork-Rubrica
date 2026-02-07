let nameInput = document.querySelector('#nameInput')
let numberInput = document.querySelector('#numberInput')
let btnShow = document.querySelector('#btnShow')
let btnAdd = document.querySelector('#btnAdd')
let btnRemove = document.querySelector('#btnRemove')
let btnEdit = document.querySelector('#btnEdit')
let containerContacts = document.querySelector('.containerContacts')

let check = false;

let rubrica = {
    listaContatti: [
        {name: 'Mario', number: 1234567890},
        {name: 'Walter', number: 2345678654},
    ],
    
    showContacts: function(){
        containerContacts.innerHTML = '';
        this.listaContatti.forEach(contatto => {
            let p = document.createElement('p')
            p.innerHTML = `${contatto.name}: ${contatto.number}`
            containerContacts.appendChild(p)
        })
    },
    
    addContacts: function(newName, newNumber){
        this.listaContatti.push({name: newName, number: newNumber})
    },
    
    removeContacts: function(nameToRemove){
        this.listaContatti = this.listaContatti.filter(contatto => contatto.name !== nameToRemove)
    },
    
    editContacts: function(nameToEdit, newNumber){
        let contatto = this.listaContatti.find(contatto => contatto.name === nameToEdit)
        if(contatto){
            contatto.number = newNumber
        }
    }
};

btnShow.addEventListener('click', () => {
    if(check == false){
        rubrica.showContacts()
        btnShow.innerHTML = 'Nascondi contatti'
        check = true
    }else{
        check = false
        containerContacts.innerHTML = ''
        btnShow.innerHTML = 'Mostra contatti'
    }
})

btnAdd.addEventListener('click', () => {
    if(nameInput.value != ''){
        rubrica.addContacts(nameInput.value, numberInput.value)
        nameInput.value = ''
        numberInput.value = ''
        if(check){
            rubrica.showContacts()
        }
    }
})

btnRemove.addEventListener('click', () => {
    if(nameInput.value != ''){
        rubrica.removeContacts(nameInput.value)
        nameInput.value = ''
        if(check){
            rubrica.showContacts()
        }
    }
})

btnEdit.addEventListener('click', () => {
    if(nameInput.value != ''){
        rubrica.editContacts(nameInput.value, numberInput.value)
        nameInput.value = ''
        numberInput.value = ''
        if(check){
            rubrica.showContacts()
        }
    }
})