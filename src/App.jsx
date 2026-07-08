import React from 'react'
import { useState } from 'react'


export default function App() {

  const [city, setCity] = useState('');
  const[weather, setWeather] = useState(null);
  const [error, setError] = useState('');
   const [temp, setTemp] = useState('');   
  const [desc, setDesc] = useState(''); 
  const fetchWeather = () => {
    
    const url = `http://api.weatherstack.com/current?access_key=03626cfc22b4b5e7993182a842804ebe&query=${city}`
    console.log("Click Here")
    fetch(url)
    .then((response) => response.json())
    .then((data) => {
      if (data.success === false) { setError('City not found') }
      else{setTemp(data.current.temperature),
         setDesc(data.current.weather_descriptions[0]), 
         setError('') }
    })
    .catch((error) => {     
      setError("check city")
    })
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-sky-400 via-blue-500 to-indigo-600 px-4 font-sans">
      <div className="bg-white/20 backdrop-blur-lg rounded-3xl shadow-2xl p-8 w-full max-w-md border border-white/30 text-white">
        <p className="text-sm text-slate-500 text-center mt-1 mb-6">Live Weather , any city </p>
        <h1 className="text-4xl font-extrabold text-center tracking-tight drop-shadow-sm">Weather App</h1>
        <input type="text" placeholder='Enter Your City Name' value={city} onChange={(e) => setCity(e.target.value)} />
        <button onClick={fetchWeather}>Get Weather</button>
        <div className="mt-6 text-center">
          <p className="text-4xl font-bold text-slate-800">Temperature: {temp}°C</p>
          <p className="text-slate-500 mt-1">Description: {desc}</p>
          <p className="text-red-500 font-medium mt-2">{error}</p>
        </div>
      </div>
    </div>
  )
}
