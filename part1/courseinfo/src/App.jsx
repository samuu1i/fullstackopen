
import { useState } from 'react'


const Button = (props) =>(
  <button onClick={props.handleClick}>  
  {props.text}
  </button>
)

const Statistics = (props) => {
   const all = props.bad + props.neutral + props.good
  const average = (props.neutral - props.bad)/all
  const positive = props.good/all * 100

  if(all == 0){
    return(
      <div>no feedback given</div>
    )
  }
  return (
    <div>
      <p>good {props.good}</p>
      <p>neutral {props.neutral}</p>
      <p>bad {props.bad}</p>
      <p>all {all}</p>
      <p>average {average}</p>
      <p>positive {positive}%</p>
    </div>
  )
}

const App = () => {
  // guarda los clics de cada botón en su propio estado
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const total = bad + neutral + good
  const average = (good - bad)/total
  const positive = good/total * 100
  const handleGoodClick = () =>{
    setGood(good + 1);
  }

  const handleNeutralClick = () =>{
    setNeutral(neutral + 1);
  }

  const handleBadClick = () =>{
    setBad(bad + 1);
  }

  return (
    <div>
      <h1>give feedback</h1>
      <Button handleClick = {handleGoodClick} text = 'good'/>
      <Button handleClick = {handleNeutralClick} text = 'neutral'/>
      <Button handleClick = {handleBadClick} text = 'bad'/>
      <h1>statistics</h1>
      <Statistics good = {good} neutral = {neutral} bad = {bad}/>
    </div>
  )
}

export default App