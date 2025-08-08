import { useState } from 'react'


function App() {
  const [numero1, setNumero1] = useState(0)
  const [numero2, setNumero2] = useState(0)
  const [res, setRes] = useState(0)
  const [clcld, setClcld] = useState(false)


  function somar(e) {
    e.preventDefault()
    setRes(numero1 + numero2)

    if(clcld === false){
      setClcld(true)
    }
  }



  return (
    <main>
      <form action="">
        <input type="number" placeholder='numero1' onChange={(e) => setNumero1 (e.target.valueAsNumber) } />
        <input type="number" placeholder='numero2' onChange={(e) => setNumero2 (e.target.valueAsNumber) } />

        <button onClick={somar}>somar</button>
      </form>

    {clcld && <p>resultado: {res}</p>}
    </main>
  )
}


