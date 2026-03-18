import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks'
import { registrationsAPI } from '../services/api'
import toast from 'react-hot-toast'

const GmRegistration = () => {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState('bkash')
  const [transactionId, setTransactionId] = useState('')

  const MEMBERSHIP_FEE = 100 // BDT

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!transactionId.trim()) {
      toast.error('Please enter transaction ID')
      return
    }

    try {
      setLoading(true)
      // Register as GM
      await registrationsAPI.registerAsGM({
        payment_method: paymentMethod,
        transaction_id: transactionId
      })
      toast.success('General Member registration successful! Awaiting admin approval.')
      navigate('/dashboard')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to register as member')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full min-h-screen bg-gray-50 py-16">
      <div className="container-custom max-w-2xl">
        <div className="card p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">General Membership</h1>
            <p className="text-gray-600">Become an official member of CIUPC</p>
          </div>

          {/* Benefits */}
          <div className="bg-secondary bg-opacity-10 border-l-4 border-secondary p-6 rounded mb-8">
            <h2 className="font-bold mb-4">Membership Benefits:</h2>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <span className="text-secondary">✓</span> Access to all club events
              </li>
              <li className="flex items-center gap-2">
                <span className="text-secondary">✓</span> Certificate of participation
              </li>
              <li className="flex items-center gap-2">
                <span className="text-secondary">✓</span> Member directory access
              </li>
              <li className="flex items-center gap-2">
                <span className="text-secondary">✓</span> Priority in contests
              </li>
              <li className="flex items-center gap-2">
                <span className="text-secondary">✓</span> Networking opportunities
              </li>
            </ul>
          </div>

          {/* Fee Card */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="card bg-primary text-white p-6 text-center">
              <p className="text-gray-200 mb-2">Membership Fee</p>
              <h3 className="text-4xl font-bold">৳{MEMBERSHIP_FEE}</h3>
              <p className="text-gray-300 text-sm mt-2">One-time payment</p>
            </div>

            <div className="card p-6">
              <p className="text-gray-600 text-sm mb-2">Registered As:</p>
              <p className="text-lg font-semibold">{user?.name || 'N/A'}</p>
              <p className="text-gray-600 text-sm mt-4 mb-2">Email:</p>
              <p className="font-medium">{user?.email || 'N/A'}</p>
            </div>
          </div>

          {/* Payment Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block font-semibold mb-4">Payment Method</label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {['bkash', 'nagad', 'rocket'].map((method) => (
                  <label
                    key={method}
                    className="flex items-center p-4 border-2 rounded-lg cursor-pointer transition"
                    style={{
                      borderColor: paymentMethod === method ? '#06b6d4' : '#e5e7eb',
                      backgroundColor: paymentMethod === method ? '#06b6d4' : 'transparent'
                    }}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method}
                      checked={paymentMethod === method}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-4 h-4"
                    />
                    <span
                      className={`ml-3 font-semibold uppercase ${
                        paymentMethod === method ? 'text-white' : 'text-gray-700'
                      }`}
                    >
                      {method}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="input-label">Transaction ID</label>
              <input
                type="text"
                value={transactionId}
                onChange={(e) => setTransactionId(e.target.value)}
                required
                className="input-field"
                placeholder="Enter your transaction ID from Bkash/Nagad/Rocket"
              />
              <p className="text-gray-500 text-sm mt-2">
                Send ৳{MEMBERSHIP_FEE} to the club's {paymentMethod} number and enter the transaction ID above
              </p>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 p-4 rounded">
              <p className="text-yellow-800 text-sm">
                <strong>Note:</strong> Your membership will be activated after admin verification
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3 font-semibold text-lg"
            >
              {loading ? 'Processing...' : `Complete Payment & Register`}
            </button>
          </form>

          {/* Instructions */}
          <div className="mt-8 p-6 bg-gray-50 rounded">
            <h3 className="font-bold mb-4">How to Register:</h3>
            <ol className="space-y-2 text-sm text-gray-700">
              <li>1. Send ৳{MEMBERSHIP_FEE} to the club's Bkash/Nagad/Rocket number</li>
              <li>2. Copy the transaction ID from your payment confirmation</li>
              <li>3. Select your payment method and paste the transaction ID</li>
              <li>4. Click "Complete Payment & Register"</li>
              <li>5. Wait for admin approval (within 24 hours)</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GmRegistration
