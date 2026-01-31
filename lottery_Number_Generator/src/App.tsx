import { useState, useEffect, useCallback } from 'react'
import './App.css'

function App() {
  const [combinations, setCombinations] = useState<Array<{numbers: number[], euroNumbers: number[]}>>([])
  const [combinationCount, setCombinationCount] = useState(1)
  const [isAutoGenerate, setIsAutoGenerate] = useState(false)
  const [generationCount, setGenerationCount] = useState(0)

  // Validation function to increase probability
  const validateNumbers = useCallback((nums: number[]): boolean => {
    // 1. Check for balanced even/odd distribution (not all even or all odd)
    const evenCount = nums.filter(n => n % 2 === 0).length
    if (evenCount === 0 || evenCount === 5) {
      return false // Avoid all even or all odd
    }
    
    // 2. Check for consecutive numbers (avoid more than 2 consecutive)
    let consecutiveCount = 0
    for (let i = 0; i < nums.length - 1; i++) {
      if (nums[i + 1] - nums[i] === 1) {
        consecutiveCount++
        if (consecutiveCount >= 2) {
          return false // Too many consecutive numbers
        }
      } else {
        consecutiveCount = 0
      }
    }
    
    // 3. Check for balanced high/low distribution
    const lowNumbers = nums.filter(n => n <= 25).length
    const highNumbers = nums.filter(n => n > 25).length
    if (lowNumbers === 0 || highNumbers === 0) {
      return false // Should have mix of high and low
    }
    
    // 4. Check number spread (avoid clustering)
    const ranges = [0, 0, 0, 0, 0] // 1-10, 11-20, 21-30, 31-40, 41-50
    nums.forEach(n => {
      const rangeIndex = Math.floor((n - 1) / 10)
      ranges[rangeIndex]++
    })
    
    // Avoid having more than 3 numbers in same decade
    if (ranges.some(count => count > 3)) {
      return false
    }
    
    // 5. Sum should be in optimal range (historically winning sums)
    // For 5 numbers from 1-50, optimal sum range is roughly 75-175
    const sum = nums.reduce((a, b) => a + b, 0)
    if (sum < 75 || sum > 175) {
      return false
    }
    
    return true
  }, [])

  // Function to generate random lottery numbers with improved probability logic
  const generateNumbers = useCallback(() => {
    const newCombinations: Array<{numbers: number[], euroNumbers: number[]}> = []
    
    // Generate the requested number of combinations
    for (let combo = 0; combo < combinationCount; combo++) {
      let mainNumbers: number[] = []
      let attempts = 0
      const maxAttempts = 100
      
      // Keep generating until we get a good set or hit max attempts
      while (attempts < maxAttempts) {
        mainNumbers = []
        
        // Generate 5 unique numbers between 1-50
        while (mainNumbers.length < 5) {
          const num = Math.floor(Math.random() * 50) + 1
          if (!mainNumbers.includes(num)) {
            mainNumbers.push(num)
          }
        }
        mainNumbers.sort((a, b) => a - b)
        
        // Apply statistical filters to increase winning probability
        const isValid = validateNumbers(mainNumbers)
        
        if (isValid) {
          break
        }
        attempts++
      }
      
      // If we couldn't find optimal set, use the last generated one
      mainNumbers.sort((a, b) => a - b)
      
      // Generate 2 euro numbers between 1-12 with spread
      const euroNums: number[] = []
      while (euroNums.length < 2) {
        const num = Math.floor(Math.random() * 12) + 1
        if (!euroNums.includes(num)) {
          euroNums.push(num)
        }
      }
      euroNums.sort((a, b) => a - b)
      
      newCombinations.push({
        numbers: mainNumbers,
        euroNumbers: euroNums
      })
    }
    
    setCombinations(newCombinations)
    setGenerationCount(prev => prev + 1)
  }, [validateNumbers, combinationCount])
  
  // Auto-generate on mount
  useEffect(() => {
    // Use setTimeout to avoid synchronous state update warning
    const timer = setTimeout(() => {
      generateNumbers()
    }, 0)
    
    return () => clearTimeout(timer)
  }, [generateNumbers])

  // Auto-generate interval
  useEffect(() => {
    let interval: number | undefined
    
    if (isAutoGenerate) {
      interval = setInterval(() => {
        generateNumbers()
      }, 2000) // Generate new numbers every 2 seconds
    }
    
    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isAutoGenerate, generateNumbers])

  return (
    <div className="lottery-container">
      <h1>🎰 Lottery Number Generator</h1>
      
      <div className="stats">
        <p>Showing {combinations.length} Combination{combinations.length !== 1 ? 's' : ''} | Generated {generationCount} time{generationCount !== 1 ? 's' : ''}</p>
      </div>

      <div className="combination-selector">
        <label htmlFor="combo-count">Number of Combinations:</label>
        <select 
          id="combo-count"
          value={combinationCount} 
          onChange={(e) => setCombinationCount(Number(e.target.value))}
          disabled={isAutoGenerate}
        >
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
            <option key={num} value={num}>{num}</option>
          ))}
        </select>
      </div>

      <div className="all-combinations">
        {combinations.map((combo, comboIndex) => (
          <div key={comboIndex} className="combination-card">
            <div className="combination-header">Combination #{comboIndex + 1}</div>
            <div className="numbers-display">
              <div className="main-numbers">
                {combo.numbers.map((num, index) => (
                  <div key={index} className="number-ball">
                    {num}
                  </div>
                ))}
              </div>
              <div className="powerball-container">
                <div className="powerball-numbers">
                  {combo.euroNumbers.map((num, index) => (
                    <div key={index} className="number-ball powerball">
                      {num}
                    </div>
                  ))}
                </div>
                <span className="powerball-label">Euro Numbers</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="controls">
        <button 
          className="generate-btn"
          onClick={generateNumbers}
          disabled={isAutoGenerate}
        >
          Generate New Numbers
        </button>
        
        <button 
          className={`auto-btn ${isAutoGenerate ? 'active' : ''}`}
          onClick={() => setIsAutoGenerate(!isAutoGenerate)}
        >
          {isAutoGenerate ? '⏸ Stop Auto-Generate' : '▶ Auto-Generate'}
        </button>
      </div>

      <div className="info">
        <p>Main Numbers: 1-50 | Euro Numbers: 1-12</p>
      </div>
    </div>
  )
}

export default App
