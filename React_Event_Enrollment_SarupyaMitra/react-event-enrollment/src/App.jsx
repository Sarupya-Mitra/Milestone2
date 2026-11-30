import { useState,useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { Routes } from 'react-router-dom'
import DisplayAllEvents from './pages/DisplayAllEvents'
import DisplayParticularEvent from './pages/DisplayParticularEvent'
import { BrowserRouter,Link,Route } from 'react-router-dom'
import DisplayAllRegistrations from './pages/DisplayAllRegistrations'

function App(){
  const initialEvents = 
    [
      {id : "EV101", event_title : "Intro to Cloud Computing", category:"Technology",
        date: "10 Nov 2026", time:"10:00",seats:4
      },
      {id : "EV102", event_title : "Creative Writing Lab", category:"Arts",
        date: "12 Nov 2026", time:"14:00",seats:3
      },
      {id : "EV103", event_title : "Data Visualization Basics", category:"Technology",
        date: "14 Nov 2026", time:"11:00",seats:5
      },
      {id : "EV104", event_title : "Personal Finance Essentials", category:"Life Skills",
        date: "16 Nov 2026", time:"16:00",seats:4
      },
      {id : "EV105", event_title : "Public Speaking Practice", category:"Life Skills",
        date: "18 Nov 2026", time:"10:30",seats:3
      },
      {id : "EV106", event_title : "Digital Illustration Studio", category:"Arts",
        date: "20 Nov 2026", time:"13:00",seats:2
      }
    ]

  const [events,setEvents] = useState(()=>
  {const savedEvents = localStorage.getItem("events")
    return savedEvents? JSON.parse(savedEvents):initialEvents
  })
  // Whenever any event is updated then it is updated in localstorage
  useEffect(() => {
        localStorage.setItem("events", JSON.stringify(events))}, [events]);

  const [registrations,setRegistrations] = useState(()=>
  {const savedregistrations = localStorage.getItem("registrations")
    return savedregistrations? JSON.parse(savedregistrations):[]
  })
// Whenever registrations changes, it is updated in localStorage:
  useEffect(() => {
    localStorage.setItem(
        "registrations",
        JSON.stringify(registrations)
    )}, [registrations]);

  return(
    <BrowserRouter>
    <nav>
      <Link to="/">All Events</Link>
      {" | "}
      <Link to="/registrations">All Registrations</Link>
      <Link></Link>
    </nav>
    <Routes>
      <Route path="/" element={<DisplayAllEvents events={events}/>}/>
      <Route path="/events/:id" element={<DisplayParticularEvent events={events}
      setEvents={setEvents} registrations={registrations} setRegistrations={setRegistrations}/>}/>
      <Route path='/registrations' element={<DisplayAllRegistrations registrations={registrations}
      setRegistrations={setRegistrations} events={events} setEvents={setEvents}/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
