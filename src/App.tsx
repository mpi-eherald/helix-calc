import { useState } from "react";

function App() {
  const [ pFactor2, setPFactor2 ] = useState<number>(0)

  function calculatePitchFactor(formData: FormData) {
    const p1 = Number(formData.get('pitch') as string)
    const pFactor1 = Number(formData.get('pitchFactor') as string)
    const pM: number = Number(formData.get('measuredPitch') as string)

    const p2: number = p1 * pFactor1
    const adjP2: number = (p1 * p2) / pM
    const adjPF: number = adjP2 / p1

    setPFactor2(adjPF)
  }

  return (
    <>
      <div>
        <h1>Magnum Piering</h1>
        <h2>Helix Flight Pitch Calculator</h2>
      </div>
      <br />
      <form action={calculatePitchFactor} className="w-fit border rounded-lg p-2 ml-2 flex flex-col">
        <label className="flex flex-row justify-between items-center">
          Desired Pitch
          <input type="text" name="pitch" className="w-fit border rounded-md ml-2 p-1" />
        </label>
        <br />
        <label className="flex flex-row justify-between items-center">
          Current Pitch Factor
          <input type="text" name="pitchFactor" className="w-fit border rounded-md ml-2 p-1" />
        </label>
        <br />
        <label className="flex flex-row justify-between items-center">
          Measured Pitch
          <input type="text" name="measuredPitch" className="w-fit border rounded-md ml-2 p-1" />
        </label>
        <br />
        <button type="submit">Calculate</button>
      </form>
      { pFactor2 == 0 ? <div></div> : <div>{pFactor2}</div> }
    </>
  )
}

export default App
