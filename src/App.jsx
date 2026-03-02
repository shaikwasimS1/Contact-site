import React from 'react'
import Navigation from './components/Navigation/Navigation'
import "./App.css"
import ContactHeader from './components/contactHeader/ContactHeader'
import ContactForm from './components/contactForm/ContactForm'


const App = () => {
  return (
    <>
      <Navigation/>
      <ContactHeader/>
      <ContactForm/>
      
    </>
  )
}

export default App
