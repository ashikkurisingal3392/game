import React from 'react'
import { Button } from "flowbite-react";
import { Card } from "flowbite-react";
import { FaHandPaper } from "react-icons/fa";
import { FaHandRock } from "react-icons/fa";
import { FaHandScissors } from "react-icons/fa";
import { RiResetLeftLine } from "react-icons/ri";

import { Modal, ModalBody, ModalFooter, ModalHeader } from "flowbite-react";
import { useState } from "react";
import { FaArrowLeft } from "react-icons/fa6";

import { gsap } from "gsap";
import { useRef, useLayoutEffect } from "react";

import {useGSAP} from '@gsap/react'


function LandingPage() {
 //game
  const computerOptions = ["rock", "paper", "scissor"]
  const [computerChoice, setComputerChoice] = React.useState("")
  const [userChoice, setUserChoice] = React.useState('')
  const [result, setResult] = React.useState('')
  const [computerScore, setComputerScore] = React.useState(0)
  const [userScore, setUserScore] = React.useState(0)
//modal
  const [openModal, setOpenModal] = useState(false);
//  audio
  const lostAudio = new Audio('./sounds/lost.wav')
  const winAudio = new Audio('./sounds/win.mp3')
  const tieAudio = new Audio('./sounds/tie.wav')

 //gsap
  const scoreRef = useRef(null);
  const playerRef = useRef(null);
  const computerRef = useRef(null);

  const handleClick = (value) => {

    const user = value;
    const computerRandomChoice = computerOptions[Math.floor(Math.random() * 3)]

    setUserChoice(user)
    setComputerChoice(computerRandomChoice);

    //console.log(user);

   // console.log(computerRandomChoice);


    if (user === computerRandomChoice) {
      setResult("It's a tie! \u{1F91D}")
      tieAudio.play()

    }
    else if ((user === 'rock' && computerRandomChoice === 'scissor')
      || (user === 'paper' && computerRandomChoice === 'rock')
      || (user === 'scissor' && computerRandomChoice === 'paper')) {
      setResult("You won \u{1F973} ! \u{1F3C6}")
      setUserScore(userScore + 1)
      winAudio.play();
    }
    else {
      setResult("Computer Won! \u{1F62D}")
      setComputerScore(computerScore + 1)
      lostAudio.play();
    }


  }

  const resetScore =()=>{
    setComputerScore(0)
    setUserScore(0)
  }

//. GSAP 

  useGSAP(()=>{
    gsap.fromTo('#header', { x: 0 },{

      x:25,
      repeat:-1,
      yoyo:true,
      duration:4,
      ease:"back.out(1.0)"

    })
  },[])
  

  useGSAP(() => {
 
  gsap.fromTo(
    scoreRef.current,
    { scale: 0.2, opacity: 0 },
    { scale: 1, opacity: 1, duration: 1, ease: "back.out(1.0)" }
  );
}, [userScore, computerScore]);

useGSAP(() => {
  gsap.fromTo(
    playerRef.current,
    { x: -100, opacity: 0, rotate: -180 },
    { x: 0, opacity: 0.9, rotate: 0, duration: 0.9, ease: "power3.out" }
  );
}, [userChoice]);

useGSAP(() => {

  gsap.fromTo(
    computerRef.current,
    { x: 100, opacity: 0, rotate: 180 },
    { x: 0, opacity: 1, rotate: 0, duration: 0.9, ease: "power3.out" }
  );
}, [computerChoice]);

  return (
    <div>

      <section className='container max-w-full max-h-full relative' style={{ backgroundColor: '#fbf2c4' }}>
        <div className='flex justify-center items-center w-full mt-0 h-screen '>

          <Card href="#" className="max-w-lg shadow-2xl " style={{ width: "100rem", height: '50rem', backgroundColor: '#e5c185', borderColor: '#74a892', border: 2 }}>
            <div className='text-center text-5xl 
              font-bold mb-4  text-shadow-2xs'>
              <h1 id='header' style={{ color: '#c7522a' }}>Rock Paper Scissor</h1>
            </div>

            {/* score card section start */}
            <div ref={scoreRef}  className='flex  justify-evenly items-center h-full gap-3 p-3 mb-3 shadow-lg rounded-3xl' style={{ backgroundColor: '#74a892' }}>
              <h1  className='text-white text-xl flex justify-center items-center shadow-xl rounded-lg p-5' style={{ backgroundColor: '#74a892',color:'#c7522a' }}><span className='text-white'>Player Score:</span> {userScore}</h1>
              <h1  className='text-white text-xl shadow-xl rounded-lg p-5 ' style={{ backgroundColor: '#74a892',color:'#c7522a' }}><span className='text-white'> Computer Score:</span> {computerScore}</h1>
            </div>
            {/* score card section end */}
            {/* player /comp. choose section */}
            <div className='flex gap-6 justify-evenly  h-full items-center '>
              <div ref={playerRef} className='text-white text-2xl '>
                <p className='mb-3 text-center font-bold' style={{ color: '#008585' }}>Player</p>
                {
                  userChoice === "rock" ?
                    <FaHandRock style={{ color: 'white' }} className='text-8xl rounded-full ' />
                    : userChoice === 'paper' ? <FaHandPaper style={{ color: 'white' }} className='text-8xl rounded-full ' /> :
                      <FaHandScissors style={{ color: 'white' }} className='text-8xl rounded-full ' />
                }</div>
              <div ref={computerRef} className='text-white text-2xl'>
                <p className='mb-3 text-center font-bold' style={{ color: '#008585' }}>Computer</p>
                {
                  computerChoice === "rock" ?
                    <FaHandRock style={{ color: 'white' }} className='text-8xl rounded-full ' />
                    : computerChoice === 'paper' ? <FaHandPaper style={{ color: 'white' }} className='text-8xl rounded-full ' /> :
                      <FaHandScissors style={{ color: 'white' }} className='text-8xl rounded-full ' />
                }</div>

            </div>
            {/* result section */}
            <div className='flex gap-2 justify-center  h-full mt-6'>
              <h2 className='text-white text-4xl text-shadow-lg font-light' style={{

                color: result === 'Computer Won! \u{1F62D}' ? "red" : result === "It's a tie! \u{1F91D}" ? "yellow" : "green"
              }}>{

                  result
                }</h2>
            </div>
            {/* button design */}
            <div className='flex justify-center'>
               
              <div className='grid grid-cols-4 gap-8'>
                <div className='col-span-4 col-start-2 '>
                  <Button onClick={() => handleClick("rock")} className='rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-blue-400 text-white hover:bg-gradient-to-bl focus:ring-cyan-300 dark:focus:ring-cyan-800' style={{ width: 100, height: 100 }}><FaHandRock style={{ color: 'white' }} className='text-3xl rounded-full ' /></Button>
                </div>
                <div className='col-start-1 col-end-3 '>
                  <Button onClick={() => handleClick("scissor")} className='rounded-full bg-gradient-to-r from-red-700 via-red-500 to-yellow-200 text-gray-900 hover:bg-gradient-to-bl focus:ring-red-100 dark:focus:ring-red-400' style={{ width: 100, height: 100 }}><FaHandScissors className='text-3xl rounded-full text-white' /></Button>
                </div>
                <div className='col-span-2 col-end-7 '>
                  <Button onClick={() => handleClick("paper")} color="green" className='rounded-full bg-gradient-to-br from-green-900 via-green-400 to-blue-100 text-white hover:bg-gradient-to-bl focus:ring-green-200 dark:focus:ring-green-800' style={{ width: 100, height: 100 }}><FaHandPaper className='text-3xl rounded-full text-white' /></Button>
                </div>
 
              </div>

            </div>
             <div className=' flex items-end justify-end   '>
                  <Button onClick={resetScore} outline style={{borderColor:'red',color:'red'}}> <RiResetLeftLine className='text-red-500' /></Button>
                </div>

          </Card>
          {/* modal section */}
          <Button onClick={() => setOpenModal(true)} className='absolute bottom-5 right-5' style={{ backgroundColor: '#c7522a' }}>Rules</Button>
          <Modal dismissible show={openModal} onClose={() => setOpenModal(false)} size='lg'>
            <ModalHeader style={{ backgroundColor: '#e5c185' }} >RULES</ModalHeader>
            <ModalBody style={{ backgroundColor: '#fbf2c4' }}>
              <div className=" relative w-[400px] h-[350px] mx-auto">
                <div className='absolute top-40 left-0'>
                  <Button className='rounded-full bg-gradient-to-r from-gray-500 via-gray-500 to-gray-400 text-white hover:bg-gradient-to-bl dark:focus:ring-black-800 ' style={{ width: 100, height: 100 }}><FaHandRock style={{ color: 'white' }} className='text-3xl rounded-full  ' /></Button>
                </div>
                <div className='absolute top-40 right-0'>
                  <Button className='rounded-full bg-gradient-to-r  from-gray-500 via-gray-500 to-gray-400 text-white hover:bg-gradient-to-bl focus:ring-cyan-300 dark:focus:ring-cyan-800' style={{ width: 100, height: 100 }}><FaHandPaper style={{ color: 'white' }} className='text-3xl rounded-full ' /></Button>
                </div>
                <div className='absolute top-0 right-40'>
                  <Button className='rounded-full bg-gradient-to-r  from-gray-500 via-gray-500 to-gray-400 text-white hover:bg-gradient-to-bl focus:ring-cyan-300 dark:focus:ring-cyan-800' style={{ width: 100, height: 100 }}><FaHandScissors style={{ color: 'white' }} className='text-3xl rounded-full ' /></Button>
                </div>
                <div className=''>
                  <p className=' absolute top-25 left-17 text-sm text-gray-400 -rotate-45'>BEATS</p>
                  <FaArrowLeft className='absolute top-25 left-24 text-6xl text-gray-400 rotate-135' />
                </div>
                <div className='absolute '>
                  <p className=' absolute top-45 left-43 text-sm text-gray-400 '>BEATS</p>
                  <FaArrowLeft className='absolute top-50 left-40 text-6xl text-gray-400 ' />
                </div>
                <div className='absolute '>
                  <p className=' absolute top-23 left-68 text-sm text-gray-400 rotate-45 '>BEATS</p>
                  <FaArrowLeft className='absolute top-25 left-60 text-6xl text-gray-400 -rotate-135' />
                </div>

                <div className='absolute bottom-0 left-40'>
                  <div className='flex gap-2 items-center'>
                    <FaHandPaper> </FaHandPaper>
                    <span className='text-dark'> - Paper</span>
                  </div>

                </div>
                <div className='absolute bottom-0 right-0'>
                  <div className='flex gap-2 items-center'>
                    <FaHandRock> </FaHandRock>
                    <span className='text-dark'> - Rock</span>
                  </div>

                </div>
                <div className='absolute bottom-0 left-0'>
                  <div className='flex gap-2 items-center'>
                    <FaHandScissors> </FaHandScissors>
                    <span className='text-dark'> - Scissor</span>
                  </div>

                </div>





              </div>
            </ModalBody>
          </Modal>

        </div>




      </section>

    </div>
  )
}

export default LandingPage
