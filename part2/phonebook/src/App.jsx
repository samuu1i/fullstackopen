import { useState } from 'react'

const Filter = ({value, onChange}) =>(
  <div>
    filter shown with <input value = {value} onChange = {onChange} />
  </div>
)

const PersonForm = ({onSubmit, newName, handleNameChange,newNumber, handleNumberChange }) =>{
  return(
        <form onSubmit={onSubmit}>
        <div>
          name: <input value = {newName} onChange = {handleNameChange} />
        </div>
        <div>
          number: <input value = {newNumber} onChange = {handleNumberChange} />
        </div>
        <button type="submit">add</button>
      </form>
  )
}

const Persons = ({persons}) =>{
  return(
    <div>
      {persons.map(person => 
        <div key = {person.name}>{person.name} {person.number}</div>
      )}
    </div>
  )
}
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
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) =>{
    setNewNumber(event.target.value)
  }

  const handleNameFilter = (event) =>{
    setShowName(event.target.value)
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <Filter value = {showName} onChange={handleNameFilter} />
      <h2>add a new</h2>
      <PersonForm 
        onSubmit = {addPerson} 
        newName={newName} 
        handleNameChange={handleNameChange} 
        newNumber={newNumber} 
        handleNumberChange={handleNumberChange} 
      />
      <h2>Numbers</h2>
      <Persons persons = {personsToShow} />
    </div>
  )
}

export default App