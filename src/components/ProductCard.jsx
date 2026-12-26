import { useState } from 'react'
function ProductCard({ name, price, image }) {
  const [quantity, setQuantity] = useState(1)
  const total = quantity * price
const handleIncrease = () => {
  setQuantity(prev => prev + 1)
}

const handleDecrease = () => {
  if (quantity > 1) {
    setQuantity(prev => prev - 1)
  }
}

  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">

      <img
        src={image}
        alt={name}
        className="w-full h-48 object-cover"
      />

      <div className="p-5">

        <h2 className="text-xl font-bold">
          {name}
        </h2>

        <p className="text-slate-500 mt-1">
          ฿{price.toFixed(2)}
        </p>

        <div className="flex items-center justify-between my-5">

          <span>Quantity</span>

          <div className="flex items-center gap-4">

            <button
  onClick={handleDecrease}
  disabled={quantity <= 1}
  className="bg-slate-200 rounded-lg w-10 h-10
             disabled:opacity-40
             disabled:cursor-not-allowed"
>
  −
</button>

            <span className="font-bold">
              {quantity}
            </span>

            <button
  onClick={handleIncrease}
  className="bg-slate-200 rounded-lg w-10 h-10"
>
  +
</button>

          </div>
        </div>

        <div className="border-t pt-4 flex justify-between">

          <span className="font-semibold">Total</span>

          <span className="text-xl font-bold text-green-600">
            ฿{total.toFixed(2)}
          </span>

        </div>
      </div>
    </div>
  )
}

export default ProductCard