
import './App.css'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CustomerTickets from "./components/CustomerTickets";
import TaskStatus from "./components/TaskStatus";
import ResolvedTasks from "./components/ResolvedTasks";
import { useEffect, useState } from 'react'

const fetchTickets = async () =>{
  const res = await fetch("/tickets.json")
  return await res.json()
}

function App() {
  
const [tickets, setTickets] = useState([])
  const [inProgress, setInProgress] = useState([])
  const [resolved, setResolved] = useState([])

  useEffect(() => {
    fetchTickets().then((data) => setTickets(data))
  }, [])

  
  const handleAddInProgress = (ticket) => {
    if (!inProgress.find(t => t.id === ticket.id)) {
      setInProgress([...inProgress, ticket])
      alert(`${ticket.title} added to In-Progress!`)
    }
  }


  const handleComplete = (ticket) => {
    setInProgress(inProgress.filter(t => t.id !== ticket.id))   
    setResolved([...resolved, ticket])                          
    setTickets(tickets.filter(t => t.id !== ticket.id))       
    alert(`${ticket.title} marked as Resolved!`)
  }

  return (

    <>
      <div className='bg-gray-200'>
        <Navbar></Navbar>
        <Hero tickets={tickets} inProgress={inProgress} resolved={resolved} ></Hero>

         <div className="container mx-auto px-5 my-6 grid grid-cols-1 md:grid-cols-3 gap-6">
   
    
          <div className="md:col-span-2">
            <CustomerTickets ticketData={tickets} onCardClick={handleAddInProgress} />
          </div>

      <div className="md:col-span-1 space-y-6">
        <TaskStatus inProgress={inProgress} onComplete={handleComplete} />
        <ResolvedTasks resolved={resolved} />
      </div>
 

      
    </div>
        <Footer></Footer>
      </div>
    
     
      
    </>
  )
}

export default App
