import { useState } from 'react'
import './App.css'
import { Typography } from '@mui/material'
import Header from './Components/Header'
import Placecard from './Components/Placecard'

function App() {

  const places = [
    {
      image: "https://a0.muscache.com/im/pictures/hosting/Hosting-1467762678770267236/original/58b14253-d07f-4d4e-9dd8-0b17daeb0d2e.jpeg?im_w=720",
      place: "Udaipur, Rajasthan",
      description: "Luxurious 3BHK Private Pool Retreat"
    },
    {
      image: "https://a0.muscache.com/im/pictures/hosting/Hosting-1467762678770267236/original/58b14253-d07f-4d4e-9dd8-0b17daeb0d2e.jpeg?im_w=720",
      place: "Udaipur, Rajasthan",
      description: "Luxurious 3BHK Private Pool Retreat"
    },
    {
      image: "https://a0.muscache.com/im/pictures/hosting/Hosting-1467762678770267236/original/58b14253-d07f-4d4e-9dd8-0b17daeb0d2e.jpeg?im_w=720",
      place: "Udaipur, Rajasthan",
      description: "Luxurious 3BHK Private Pool Retreat"
    },
  ]

  return (
    <>
      <Header />

      <div style={{ margin: '30px' }}>
        <Typography variant='h3' align='center'>
          Welcome to AirBnb Website
        </Typography>
      </div>

      <Typography variant='h4' align='center'>
        Our Amazing Place
      </Typography>
      <div style={{ 
        display: 'flex',
        gap: '16px', 
        flexWrap: 'wrap', 
        justifyContent: 'center',
        marginTop:'20px',
        paddingBottom:'100px'}}>
        {places.map((item, index) => (
          <Placecard
            key={index}
            image={item.image}
            place={item.place}
            description={item.description}
          />
        ))}
      </div>

      <footer>
        <Typography align='center'>
          Made by Aryan Panchawala .......
        </Typography>
      </footer>
    </>
  )
}

export default App