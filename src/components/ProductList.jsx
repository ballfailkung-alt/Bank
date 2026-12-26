import { useState } from "react"

function Counter() {
  let [count,setCount] = useState(0)

  const handleIncrease = () => {
    setCount(count+1)
    console.log(count)
  }

  const Increase =(number) => setCount(count + number)
   const Decrease =(number) => setCount(count - number)
  return (
    <div>
      <h1>{count}</h1>

    <button onClick={() => Increase(10)} className="bg-blue-500 text-white px-4 py-2">
        Increase+10
      </button>

      <button onClick={() => Increase(5)} className="bg-blue-500 text-white px-4 py-2">
        Increase+5
      </button>

      <button onClick={() => Increase(1)} className="bg-blue-500 text-white px-4 py-2">
        Increase+1
      </button>

      <button onClick={() => Decrease(10)} className="bg-red-500 text-white px-4 py-2">
        Decrease-10
      </button>

      <button onClick={() => Decrease(5)} className="bg-red-500 text-white px-4 py-2">
        Decrease-5
      </button>

       <button onClick={() => Decrease(1)} className="bg-red-500 text-white px-4 py-2">
        Decrease-1
      </button>

    </div>
  )
}

export default Counter