import { useState } from 'react'
import './App.css'

function App() {
  const [lottoNumbers, setLottoNumbers] = useState([])

  const generateLottoNumbers = () => {
    const numbers = new Set()
    while (numbers.size < 6) {
      numbers.add(Math.floor(Math.random() * 45) + 1)
    }
    const sortedNumbers = [...numbers].sort((a, b) => a - b)
    setLottoNumbers(sortedNumbers)
  }

  const getBallColorClass = (number) => {
    if (number <= 10) return 'yellow'
    else if (number <= 20) return 'blue'
    else if (number <= 30) return 'red'
    else if (number <= 40) return 'gray'
    else return 'green'
  }

  return (
    <div className="app-container">
      <h1>🎰 인생 역전 로또 추첨기 🎰</h1>
      <div className="numbers-container">
        {lottoNumbers.map((number) => (
          <div key={number} className={`ball ${getBallColorClass(number)}`}>
            {number}
          </div>
        ))}
      </div>
      <button className="draw-button" onClick={generateLottoNumbers}>
        번호 추첨
      </button>
    </div>
  )
}

export default App
