import { useState } from 'react'

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas' }
  ]) 
  const [newName, setNewName] = useState('')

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
          <div key = {person.name}>{person.name}</div>
        )}
      </div>
    </div>
  )
}

export default App