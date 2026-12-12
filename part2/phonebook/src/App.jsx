import './index.css'

import { useState, useEffect } from 'react'
import personService from './services/persons'
import Filter from './components/Filter'
import Persons from './components/Persons'
import PersonForm from './components/PersonForm'
import Notification from './components/Notification'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [showName, setShowName] = useState('')
  const [notification, setNotification] = useState(null)

  useEffect (() => {
    console.log('effect')
    personService
      .getAll()
      .then(returnedPerson =>{
        console.log('promise fulfilled')
        setPersons(returnedPerson)
      })  
    
  },[])

  const showNotification = (message, type = 'success') =>{    
    setNotification({message, type})
    setTimeout(() =>{
      setNotification(null)
    }, 5000)
  }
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
          showNotification(`Changed ${personToUpdate.name}'s number from ${personToUpdate.number} to ${newNumber}`)
        })
        .catch(error => {
          setPersons(persons.filter(person => person.id !== personToUpdate.id))
          setNewName('')
          setNewNumber('')
          showNotification(`Information of ${personToUpdate.name} has already been removed from server`, 'error')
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
      showNotification(`added ${nameObject.name}`)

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
      .catch(error => {
        showNotification(`Information of ${personDelete.name} has already been removed from server`, 'error')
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
      <Notification notification = {notification} />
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