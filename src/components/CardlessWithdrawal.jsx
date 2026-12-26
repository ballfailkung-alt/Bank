import { useState } from "react"

function CardlessWithdrawal() {
  const amounts = [100, 500, 1000, 2000, 5000, 10000]

  const [balance,setBalance]=useState(15000)
  const [amount,setAmount]=useState(0)
  const [message,setMessage] = useState('')
  const handleWithdraw = () => {
  if (amount <= 0) {
    return
  }

  if (amount > balance) {
    setMessage('เงินไม่พอ')
    return
  }
  setBalance(balance-amount)

  setMessage(`Withdrawal of ฿${amount.toLocaleString()} successful`)

  setAmount(0)

}
  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow p-6">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-emerald-800">
          Smart Bank
        </h1>

        <p className="text-slate-500">
          Cardless Withdrawal
        </p>
      </div>

      {/* Account Balance */}
      <div className="bg-emerald-900 text-white rounded-xl p-6 mb-6">

        <p className="text-emerald-200 text-sm">
          Available Balance
        </p>

        <p className="text-3xl font-bold my-2">
          ฿{balance.toLocaleString()}
        </p>

        <p className="text-emerald-200 text-sm">
          Savings Account •••• 1234
        </p>

      </div>

      {/* Amount Selection */}
      <h2 className="font-semibold mb-3">
        Select Withdrawal Amount
      </h2>

      <div className="grid grid-cols-2 gap-3" >
        {amounts.map(value => (
          <button onClick={() => setAmount(value)}
            key={value}
            className="border border-slate-300 rounded-lg
                       p-4 font-semibold hover:bg-slate-100"
          >
            ฿{value.toLocaleString()}
          </button>
        ))}

      </div>

      {/* Selected Amount */}
      <div className="flex justify-between border-t mt-6 pt-4">

        <span>Selected Amount</span>

        <span className="text-xl font-bold">
          ฿{amount.toLocaleString()}
        </span>

      </div>

      {/* Transaction Message */}
      <p className="text-center text-sm my-4">
        {message}
      </p>

      {/* Confirm Button */}
      <button onClick={handleWithdraw}
        className="w-full bg-emerald-700 text-white
                   rounded-lg py-3 font-semibold"
      >
        Confirm Withdrawal
      </button>

    </div>
  )
}

export default CardlessWithdrawal