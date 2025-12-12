import React from 'react'

function QueueDisplay({ queue, onUpdate, onRemove }) {
  return (
    <div className='bg-amber-200 w-150 mt-4 rounded-2xl p-4'>
        <h2 className='font-bold text-2xl mb-4'>Queue Components</h2>
        {
          queue.length === 0 ? (
            <p>No customers in queue</p>
          ) : 
          (
              <div>
                {queue.map((customer) => (
                  <div key={customer.id} className='flex w-full mb-4 bg-amber-100 shadow-md p-4 rounded-2xl items-center justify-between'>
                    <div>
                      <h1 className='font-bold'>{customer.customer}</h1>
                      <p className='font-bold'>{customer.service}</p>
                      <p className={` font-bold ${customer.status === 'waiting' && 'text-red-300' || customer.status === 'serving' && 'text-green-300' || customer.status === 'complete' && 'text-blue-300'}`}>{customer.status}</p>
                    </div>
                    <div className='flex gap-3'>
                      {
                        customer.status === 'waiting' && (
                          <button className='px-4 py-2 shadow-md rounded-2xl font-bold bg-green-400 text-white' onClick={() => onUpdate(customer.id, 'serving')}>Serving</button>
                        )
                      }
                      {
                        customer.status === 'serving' && (
                          <button className='px-4 py-2 shadow-md rounded-2xl font-bold bg-blue-400 text-white' onClick={() => onUpdate(customer.id, 'complete')}>Serve</button>
                        )
                      }
                    <button className='py-2 px-4 shadow-md bg-red-500 rounded-2xl font-bold text-white' onClick={() => onRemove(customer.id)}>Remove</button>
                    </div>
                  </div>
                ))}
              </div>
          )
        }
    </div>
  )
}

export default QueueDisplay