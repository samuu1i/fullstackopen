import { useState } from 'react'

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas' }
  ]) 
  const [newName, setNewName] = useState('')

  const addPerson = (event) => {
    console.log('button clicked', event.target);
    event.preventDefault()  
    const nameObject = {
      name : newName
    }  

    setPersons(persons.concat(nameObject))
    setNewName('')
  }

  const handleNameChange = (event) =>{
    console.log(event.target.value)
    setNewName(event.target.value)
  }
  return (
    <div>
      <h2>Phonebook</h2>
      <form onSubmit={addPerson}>
        <input 
          value = {newName}
          onChange = {handleNameChange}
        />
        <button type="submit">add</button>
      </form>
      <h2>Numbers</h2>
      <div>
        {persons.map(person => 
          <li key = {person.name}>{person.name}</li>
        )}
      </div>
    </div>
  )
}

export default App