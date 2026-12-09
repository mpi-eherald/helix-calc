import { useState } from "react";

function App() {
  const [ p1, setP1 ] = useState<string>("")
  const [ pFactor1, setPFactor1 ] = useState<string>("")
  const [ pM, setPM ] = useState<string>("")
  const [ pFactor2, setPFactor2 ] = useState<string>("")

  function calculatePitchFactor() {
    const pitch1 = parseFloat(p1)
    const pF1 = parseFloat(pFactor1)
    const pMeasured = parseFloat(pM)
    
    const p2: number = pitch1 * pF1
    const adjP2: number = (pitch1 * p2) / pMeasured
    const adjPF: number = adjP2 / pitch1
    const finalPF: number = Math.round(adjPF * 100) / 100
    console.log(finalPF)

    setPFactor2(String(finalPF))
  }

  return (
    <>
      <div>
        <h1 className="text-lg ml-2">Magnum Piering</h1>
        <h2 className="text-md ml-2">Helix Pitch Factor Calculator</h2>
      </div>
      <br />
      <form action={calculatePitchFactor} className="w-fit border rounded-lg p-2 ml-2 flex flex-col">
        <label className="flex flex-row justify-between items-center">
          Desired Pitch
          <input type="text" name="p1" value={p1} onChange={(e) => setP1(e.target.value)} className="w-fit border rounded-md ml-2 p-1" />
        </label>
        <br />
        <label className="flex flex-row justify-between items-center">
          Current Pitch Factor
          <input type="text" name="pFactor1" value={pFactor1} onChange={(e) => setPFactor1(e.target.value)} className="w-fit border rounded-md ml-2 p-1" />
        </label>
        <br />
        <label className="flex flex-row justify-between items-center">
          Measured Pitch
          <input type="text" name="pM" value={pM} onChange={(e) => setPM(e.target.value)} className="w-fit border rounded-md ml-2 p-1" />
        </label>
        <br />
        <button type="submit" className="w-fit border rounded-md ml-2 p-1 bg-blue-100">Calculate</button>
      </form>
      { pFactor2 == "" ? <div></div> : <div className="w-fit border rounded-md ml-2 mt-2 p-1 bg-green-200">Updated Pitch Factor: {Number(pFactor2 as string)}</div> }
    </>
  )
}

export default App
