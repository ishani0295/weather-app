import { useState } from 'react'

//import './App.css'

function App() {
  const [city, setCity] = useState("")
  const [temp, setTemp] = useState()

  const API_KEY = "5548b7959234c62d49bcd78f4aa41cc4"
  const fetchweather = () =>{
    fetch(`http://weatherstack.com/current?access_key=${API_KEY}&query=${city}`)
    .then(res => res.json())
    .then(data =>{
      setTemp(data.current.temperature)
    })
  }

return(
  <div>
    <h2>Simple weather app</h2>
    <input type='text' value={city} onChange={e => setCity(e.target.value)} />  
    <button onClick={fetchweather}>get temp</button>
    <h3>{temp}</h3>
  </div>
)

}

export default App
