import { use, useCallback, useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Joke from './Joke'

function App() {

  let [number,setNumber] = useState(0)
  let [time,setTime] = useState(20)
  let [resetkey,setResetKey] = useState(0)
  let [score,setScore] = useState(0)
  let [display,setDisplay] = useState("block")
  let [userDisplay,setUserDisplay] = useState("none")
  let [color,setColor] = useState("green")
  let [gameResult,setGameResult] = useState("Game over")
  let [winColor,setWinColor] = useState("white")
  let [line,setLine] = useState("")
  let [linedisplay,setLineDisplay] = useState("none")

  const joke = Joke()


const newGame = () => {
    setResetKey((k) => k + 1)
    startGame()
    setUserDisplay("none")
    setDisplay("block")
    setColor("green")
    setWinColor("white")
    setScore(0)
    setLineDisplay("none")
    setGameResult("Game over")
}

const setLineFun = () => {
  setLineDisplay("flex")
  const randomLine = joke[Math.floor(Math.random() * joke.length)]
  setLine(randomLine)
}


useEffect(() => {
console.log(line)
  const speech = new SpeechSynthesisUtterance(line);
  window.speechSynthesis.speak(speech);
},[line])
const winFun = () => {
    if(score == 9){
        setLineFun()
        setDisplay("none")
        setUserDisplay("flex")
        setGameResult("Congratulation,You win!")
        setWinColor("green")
        setTime(0)
    }
}
  const startGame = () => {
    
    let num = Math.floor(Math.random() * 40) + 1
    setNumber(num)
    setUserDisplay("none")
    setDisplay("block")
    winFun()

  }

const generateRandomArray = () => {
    let arr = [];
    for (let i = 1; i <= 88; i++) {
      arr.push(Math.floor(Math.random() * 40) + 1);
    }
    
    return arr;
  };


  const audioPlayFun = () => {
    const audio = new Audio("click-buttons-ui-menu-sounds-effects-button-7-203601.mp3")
    audio.play()
  }
  // console.log(joke)
  // console.log(Joke)
  const [numbers, setNumbers] = useState(generateRandomArray());
  
  let use = 0
  const refreshNumbers = (e) => {
    audioPlayFun()
    setColor("green")
    setTime(10)
    startGame()
    use = e.target.value
    
    if(number == use){
      setScore(score += 1)
    }
    else{
      setDisplay("none")
      setUserDisplay("flex")
      setTime(0)
      setNumber(0)
    }
    setNumbers(generateRandomArray());
  };

  useEffect(() => {
    setTime(10)
    const interval = setInterval(() => {
        
        setTime(prev =>{
          
          if(prev <= 0){
            setDisplay("none")
            clearInterval(interval)
            setTime(0)
            setNumber(0)
            setUserDisplay("flex")

          }

          else{
            
            if(prev <= 4){setColor("red")}
            return prev - 1
          }
      });
      
    }, 1000);
    startGame()

    return () => clearInterval(interval);
},[resetkey]);
  return (
    <>
      <div className='h-screen w-full flex justify-center items-center bg-gray-900'>
        <div className=' h-11/12 w-3xl shadow-lg shadow-blue-800 bg-gray-900 rounded-sm border-1 border-blue-500'>
          <div className='h-1/10 w-full border-b-2 border-gray-200 flex justify-between items-center px-10 font-bold text-xl'>
            <div className='text-white font-bold'>
              <p className='text-'>Number : <span>{number}</span></p>
            </div>
            <div>
              <p style={{color:color}}>Time : <span>{time}</span></p>
            </div>
            <div>
              <p className='text-blue-500'>Score : <span>{score}</span></p>
            </div>
          </div> 
          <div className='h-9/10 flex flex-wrap justify-between items-center p-5 gap-4'>
            <div className='w-full flex flex-col items-center justify-center gap-5 text-gray-100' style={{display:userDisplay}}>
              <p className='text-2xl'style={{color:winColor}}>{gameResult}</p>
              <p className='text-4xl  font-bold'>Score : {score}</p>
              
              <button className='px-4 py-1 bg-blue-500 rounded-sm text-white cursor-pointer mb-10'
              onClick={newGame}>Play again</button>
              <p className='font-bold' style={{display:linedisplay}}>"{line}"</p>
            </div>
            
            {numbers.map((num, i) => (
              <button
                key={i}
                className='h-12 w-12 bg-black rounded-md shadow font-medium cursor-pointer text-gray-200'
                onClick={refreshNumbers}
                value={num}
                disabled={false}
                style={{display:display}}
              >
                {num}
              </button>
            ))}
          </div>
         
          
        </div>
      </div>
    </>
  )
}

export default App
