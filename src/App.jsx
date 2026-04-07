import React, { useState } from 'react'
import NavBar from './components/NavBar'
import HomePage from './components/HomePage'

const App = () => {
  const [category, setCategory] = useState('general')
  return (
    <div>
      <NavBar setCategory={setCategory} />
      <HomePage category={category} />
    </div>
  )
}

export default App