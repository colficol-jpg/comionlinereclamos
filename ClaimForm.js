import { useState } from 'react'
import CreditSimulator from './CreditSimulator'
import { useRouter } from 'next/router'

export default function ClaimForm({ initialPhone }) {
  const [nombre, setNombre] = useState('')
  const [cedula, setCedula] = useState('')
  const [telefono, setTelefono] = useState(initialPhone||'')
  const [simData, setSimData] = useState({})
  const router = useRouter()

  function handleRegister(e) {
    e.preventDefault()
    if (!nombre||!cedula) return alert('Completa nombre y cédula')
    const reclamo = {
      nombre, cedula, telefono,
      monto: simData.monto, tasa: simData.tasa, plazo: simData.plazo,
      cuota: simData.cuota, total: simData.total, intereses: simData.intereses,
      estado_pago: 'no-pago',
      createdAt: new Date().toISOString()
    }
    // save to localStorage
    const raw = localStorage.getItem('comi_reclamos') || '[]'
    const arr = JSON.parse(raw)
    arr.unshift(reclamo)
    localStorage.setItem('comi_reclamos', JSON.stringify(arr))
    // In future, POST to /api/reclamos
    alert('✅ Reclamo registrado localmente. Para pagar usa el botón Pagar (Bold).')
  }

  return (
    <form onSubmit={handleRegister} className="mt-4 space-y-3">
      <div>
        <label className="text-sm">Nombre completo</label>
        <input className="w-full p-2 border rounded" value={nombre} onChange={e=>setNombre(e.target.value)} />
      </div>
      <div>
        <label className="text-sm">Cédula</label>
        <input className="w-full p-2 border rounded" value={cedula} onChange={e=>setCedula(e.target.value)} />
      </div>
      <div>
        <label className="text-sm">Teléfono</label>
        <input className="w-full p-2 border rounded" value={telefono} onChange={e=>setTelefono(e.target.value)} />
      </div>

      <CreditSimulator onChange={setSimData} />

      <div className="flex space-x-2">
        <button type="submit" className="flex-1 p-3 bg-comiGreen text-white rounded-lg">Registrar Reclamo</button>
        <a className="flex-1 p-3 bg-comiOrange text-white rounded-lg text-center" href="#" onClick={(e)=>{e.preventDefault(); alert('Aquí se abriría el flujo de pago con Bold (placeholder).')}}>Pagar (Bold)</a>
      </div>
    </form>
  )
}
