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

    if (isNaN(pMeasured) || isNaN(pitch1) || isNaN(pF1)) {
      setPFactor2(String(-1))
      return
    }
    
    const p2: number = pitch1 * pF1
    const adjP2: number = (pitch1 * p2) / pMeasured
    const adjPF: number = adjP2 / pitch1
    const finalPF: number = Math.round(adjPF * 100) / 100

    setPFactor2(String(finalPF))
  }

  return (
    <>
      <div className="w-fit border-4 rounded-xl p-2 ml-2 mt-2 flex flex-col bg-magnum-main border-magnum-alt shadow-sm shadow-magnum-shadow">
        <div >
          <h1 className="text-xl ml-2 text-white font-bold">Magnum Piering</h1>
          <h2 className="text-md ml-2 text-white font-light">Helix Pitch Factor Calculator</h2>
        </div>
        <br />
        <form action={calculatePitchFactor} className="w-fit p-2 ml-2 flex flex-col">
          <label className="flex flex-row justify-between items-center text-white">
            Desired Pitch
            <input
              type="text"
              name="p1"
              value={p1}
              inputMode="numeric"
              onChange={(e) => setP1(e.target.value)}
              className="w-fit border rounded-md ml-2 p-1" />
          </label>
          <br />
          <label className="flex flex-row justify-between items-center text-white">
            Current Pitch Factor
            <input
              type="text"
              name="pFactor1"
              value={pFactor1}
              inputMode="numeric"
              onChange={(e) => setPFactor1(e.target.value)}
              className="w-fit border rounded-md ml-2 p-1" />
          </label>
          <br />
          <label className="flex flex-row justify-between items-center text-white">
            Measured Pitch
            <input
              type="text"
              name="pM"
              value={pM}
              inputMode="numeric"
              onChange={(e) => setPM(e.target.value)}
              className="w-fit border rounded-md ml-2 p-1" />
          </label>
          <br />
          <button type="submit" className="w-fit border-2 rounded-md p-1 bg-magnum-main border-magnum-alt text-white shadow-md shadow-magnum-shadow transition-transform duration-150 ease-out active:scale-95 active:bg-magnum-alt hover:bg-magnum-alt">Calculate</button>
        </form>
      </div>
      { 
        pFactor2 == "-1" ? 
          <div className="
          w-fit border-4 rounded-xl ml-2 mt-2 p-2 
          bg-magnum-delete border-magnum-delete-alt 
          shadow-sm shadow-magnum-delete-shadow 
          text-white text-xl font-semibold 
          text-shadow-2xs text-shadow-magnum-delete-shadow"
          >
            Please complete entire form
          </div> 
        : pFactor2 == "" ?
          <div></div>
        : <div className="
          w-fit border-4 rounded-xl ml-2 mt-2 p-2 
          bg-magnum-confirm border-magnum-confirm-alt 
          shadow-sm shadow-magnum-confirm-shadow 
          text-white text-xl font-semibold 
          text-shadow-2xs text-shadow-magnum-confirm-shadow"
          >
            Updated Pitch Factor: {Number(pFactor2 as string)}
          </div> 
      }
    </>
  )
}

export default App
