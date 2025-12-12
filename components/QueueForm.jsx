import { useState } from 'react'

function QueueForm({onAdd}) {

    const [customer, setCustomer] = useState('');
    const [service, setService] = useState('');

    const submitHandler = (e) => {
        e.preventDefault();
        if(!customer.trim() || !service.trim()) return;
        console.log(customer);
        
        onAdd({customer, service});
        setCustomer('');
        setService('');
    }

  return (
    <div className='bg-green-100 mt-4 p-4 rounded-2xl shadow-2xl h-64'>
        <form  onSubmit={submitHandler} className='flex flex-col'>
            <h2 className='font-bold text-2xl'>Add to Queue</h2>
            <div className='flex flex-col gap-2 my-4'>
                <input
                    type="text" 
                    className='bg-gray-300 rounded-2xl py-2 px-4'
                    placeholder='Customer Name'
                    value={customer}
                    onChange={(e) => setCustomer(e.target.value)}
                />
            </div>
            <div className='flex flex-col gap-2 my-4'>
                <select 
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className='bg-gray-300 rounded-2xl py-2 px-4'
                >
                    <option value="">Select</option>
                    <option value="Consultation">Consultation</option>
                    <option value="Payment">Payment</option>
                    <option value="Support">Support</option>
                </select>
            </div>
            <button type="submit" className=' py-2 bg-blue-400 rounded-2xl font-bold hover:bg-blue-700 hover:text-white '>Add</button>
        </form>
    </div>
  )
}

export default QueueForm