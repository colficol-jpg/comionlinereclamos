import { useEffect, useState } from 'react'

export default function CreditSimulator({ onChange }) {
  const [monto, setMonto] = useState(1000000)
  const [tasa, setTasa] = useState(2)
  const [plazo, setPlazo] = useState(12)
  const [result, setResult] = useState({})

  useEffect(()=> {
    const P = parseFloat(monto) || 0
    const i = (parseFloat(tasa)||0)/100
    const n = parseInt(plazo) || 0
    let cuota = 0, total = 0, intereses = 0
    if (P>0 && n>0) {
      // cuota formula with monthly rate i
      const monthly = i
      const factor = Math.pow(1+monthly,n)
      cuota = P * (monthly*factor)/(factor-1)
      total = cuota * n
      intereses = total - P
    }
    const out = {
      cuota: Number.isFinite(cuota)?cuota:0,
      total: Number.isFinite(total)?total:0,
      intereses: Number.isFinite(intereses)?intereses:0,
      monto: P, tasa: parseFloat(tasa), plazo: n
    }
    setResult(out)
    if (onChange) onChange(out)
  },[monto,tasa,plazo])

  return (
    <div className="mt-4">
      <h3 className="font-semibold text-gray-700">Calculadora de crédito</h3>
      <div className="mt-2 space-y-2">
        <div>
          <label className="text-sm">Monto</label>
          <input className="w-full p-2 border rounded" value={monto} onChange={e=>setMonto(e.target.value)} />
        </div>
        <div>
          <label className="text-sm">Tasa mensual (%)</label>
          <input className="w-full p-2 border rounded" value={tasa} onChange={e=>setTasa(e.target.value)} />
        </div>
        <div>
          <label className="text-sm">Plazo (meses)</label>
          <input className="w-full p-2 border rounded" value={plazo} onChange={e=>setPlazo(e.target.value)} />
        </div>

        <div className="mt-3 p-3 bg-gray-50 border rounded">
          <div className="flex justify-between"><span>Cuota mensual:</span><b>${result.cuota?.toFixed(2)}</b></div>
          <div className="flex justify-between"><span>Total a pagar:</span><b>${result.total?.toFixed(2)}</b></div>
          <div className="flex justify-between"><span>Intereses totales:</span><b>${result.intereses?.toFixed(2)}</b></div>
        </div>
      </div>
    </div>
  )
}
