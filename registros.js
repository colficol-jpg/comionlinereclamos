import { useEffect, useState } from 'react'

export default function Registros() {
  const [items, setItems] = useState([])
  useEffect(()=> {
    const raw = localStorage.getItem('comi_reclamos') || '[]'
    setItems(JSON.parse(raw))
  },[])
  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Registros de Reclamos (local)</h1>
        {items.length===0 && <p>No hay reclamos aún.</p>}
        <ul className="space-y-4">
          {items.map((it,idx)=>(
            <li key={idx} className="p-4 border rounded-lg bg-white">
              <div className="flex justify-between">
                <div>
                  <div className="font-semibold">{it.nombre} — {it.cedula}</div>
                  <div className="text-sm text-gray-600">Tel: {it.telefono} | Monto: {it.monto}</div>
                </div>
                <div className="text-right">
                  <div className="font-medium">{it.estado_pago || 'Pendiente'}</div>
                  <div className="text-sm">{new Date(it.createdAt).toLocaleString()}</div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
