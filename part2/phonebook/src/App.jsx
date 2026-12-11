import { useState, useEffect } from 'react'
import personService from './services/persons'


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

const Persons = ({persons, deletePerson}) =>{
  return(
    <div>
      {persons.map(person => 
        <div 
          key = {person.id}>{person.name} {person.number}
          <button onClick = { () => deletePerson(person.id)}> delete </button>
        </div>
      )}
    </div>
  )
}
const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [showName, setShowName] = useState('')


  useEffect (() => {
    console.log('effect')
    personService
      .getAll()
      .then(returnedPerson =>{
        console.log('promise fulfilled')
        setPersons(returnedPerson)
      })  
    
  },[])

  const personsToShow = persons.filter(person =>
   person.name.toLowerCase().includes(showName.toLowerCase())
  )
  const addPerson = (event) => {
    event.preventDefault()  

    const personToUpdate = persons.find(person =>
     person.name.toLowerCase() === newName.trim().toLowerCase()
    )
    const nameObject = {
      name : newName.trim(),
      number : newNumber
    }  

    if(personToUpdate){
      
      if(window.confirm(`${newName} is already added to phonebook, replace the old number with a new one?`)){
    
        personService
        .update(personToUpdate.id, nameObject)
        .then(returnedPerson => {
          setPersons(persons.map(person => person.id !== personToUpdate.id ? person : returnedPerson))
          setNewName('')
          setNewNumber('')
        })
      }
      return
    }

    personService
    .create(nameObject)
    .then(returnedPerson => {
      setPersons(persons.concat(returnedPerson))
      setNewName('')
      setNewNumber('')
    })
    
  }

  const deletePerson = (id)=> {
    const personDelete = persons.find(person => person.id === id)

    if (window.confirm(`Delete ${personDelete.name} ?`)) {
      personService
      .remove(id)
      .then(() => {
         setPersons(persons.filter(person => person.id !== id))
      })
      
    }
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
      <Persons persons = {personsToShow} deletePerson= {deletePerson}/>
    </div>
  )
}

export default App