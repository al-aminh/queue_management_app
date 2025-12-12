import { useState } from "react"
import QueueForm from "../components/QueueForm.jsx";
import QueueDisplay from "../components/QueueDisplay.jsx";

function App() {

  const [queue, setQueue] = useState([]);

  const addQueue = (customer) => {
    setQueue([...queue, {...customer, id: Date.now(), status: 'waiting'}]);
  }

  const updateQueue = (id, newStatus) => {
    // setQueue(queue.map((customer) => customer.id === id ? {...customer, status: newStatus} : customer))
    setQueue(queue.map((customer) => {
      if(customer.id === id) {
        return {...customer, status: newStatus};
      }
      return customer;
    }))
  }

  const removeFromQueue = (id) => {
    setQueue(queue.filter(customer => customer.id != id));
  }

  return (
    <div className="flex flex-col h-screen items-center justify-center pt-20">
      <header>
        <h1 className="text-4xl font-bold text-blue-400">Queue Management App</h1>
      </header>
      <main className="flex gap-3">
        <QueueForm onAdd={addQueue}/>
        <QueueDisplay queue={queue} onUpdate={updateQueue} onRemove={removeFromQueue} />
      </main>
    </div>
  )
}

export default App