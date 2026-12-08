import { useState } from 'react'

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', number: '040-123456', id: 1 },
    { name: 'Ada Lovelace', number: '39-44-5323523', id: 2 },
    { name: 'Dan Abramov', number: '12-43-234345', id: 3 },
    { name: 'Mary Poppendieck', number: '39-23-6423122', id: 4 }
  ])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [showName, setShowName] = useState('')

  const personsToShow = persons.filter(person =>
   person.name.toLowerCase().includes(showName.toLowerCase())
  )
  const addPerson = (event) => {
    event.preventDefault()  

    console.log('button clicked', event.target);

    const personExist = persons.some(person => 
      person.name.toLowerCase() === newName.trim().toLowerCase()
    )

    if(personExist){
      alert(`${newName} is already added to phonebook`)
      return
    }
    const nameObject = {
      name : newName,
      number : newNumber
    }  
    

    setPersons(persons.concat(nameObject))
    setNewName('')
    setNewNumber('')
  }


  const handleNameChange = (event) =>{
    console.log(event.target.value)
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) =>{
    console.log(event.target.value);
    setNewNumber(event.target.value)
  }

  const handleNameFilter = (event) =>{
    console.log(event.target.value);
    setShowName(event.target.value)
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <div>
        filter shown with <input value = {showName} onChange = {handleNameFilter} />
      </div>
      <form onSubmit={addPerson}>
        <div>
          name: <input value = {newName} onChange = {handleNameChange} />
        </div>
        <div>
          number: <input value = {newNumber} onChange = {handleNumberChange} />
        </div>
        <button type="submit">add</button>
      </form>
      <h2>Numbers</h2>
      <div>
        {personsToShow.map(person => 
          <div key = {person.name}>{person.name} {person.number}</div>
        )}
      </div>
    </div>
  )
}

export default App