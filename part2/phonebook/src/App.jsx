import { useState, useEffect } from 'react'
import axios from 'axios'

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
        <div key = {person.id}>{person.name} {person.number}</div>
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
    axios
      .get('http://localhost:3001/persons')
      .then(response =>{
        console.log('promise fulfilled')
        setPersons(response.data)
      })  
    
  },[])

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
    
    axios
    .post('http://localhost:3001/persons', nameObject)
    .then(response => {
      setPersons(persons.concat(response.data))
      setNewName('')
      setNewNumber('')
    })
    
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