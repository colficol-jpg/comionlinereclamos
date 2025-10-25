import { useState, useEffect } from 'react'
import CreditSimulator from '../components/CreditSimulator'
import ClaimForm from '../components/ClaimForm'
import { useRouter } from 'next/router'

export default function Reclamo() {
  const router = useRouter()
  const { phone } = router.query

  return (
    <div className="min-h-screen bg-gradient-to-b from-comiGreen to-green-800 p-4 flex items-center justify-center">
      <div className="w-full max-w-md bg-white rounded-2xl p-6 shadow-lg">
        <h2 className="text-xl font-bold text-comiGreen">Registrar Reclamo</h2>
        <p className="text-sm text-gray-600">Teléfono: {phone || 'No proporcionado'}</p>
        <ClaimForm initialPhone={phone} />
      </div>
    </div>
  )
}
