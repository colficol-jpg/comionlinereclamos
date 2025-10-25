import { useState } from 'react'
import { useRouter } from 'next/router'

export default function Home() {
  const [phone, setPhone] = useState('')
  const router = useRouter()
  function handleContinue(e) {
    e.preventDefault()
    // basic validation
    const cleaned = phone.replace(/\D/g,'')
    if (cleaned.length < 7) return alert('Ingresa un número válido')
    // pass phone as query param
    router.push(`/reclamo?phone=${encodeURIComponent(cleaned)}`)
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-comiGreen p-4">
      <div className="w-full max-w-md bg-white rounded-2xl p-6 shadow-lg">
        <h1 className="text-2xl font-bold text-comiGreen mb-2">ComiOnline</h1>
        <p className="text-sm text-gray-600 mb-4">Simulador y Reclamos Acreditados</p>
        <form onSubmit={handleContinue}>
          <label className="block text-sm font-medium text-gray-700">Número de teléfono</label>
          <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Ej: 3101234567" className="mt-2 w-full p-3 border rounded-lg" />
          <button className="mt-4 w-full p-3 rounded-lg bg-comiOrange text-white font-semibold">Continuar</button>
        </form>
      </div>
    </div>
  )
}
