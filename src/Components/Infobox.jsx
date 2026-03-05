import { useState } from "react"

function Infobox({setPage, userName, setUserName, questionLimit, setQuestionLimit}) {


const handleStart = () => {
    if (!userName.trim()) {
        alert ("Please enter your Nickname before starting the quiz");
        return;
    }

    setPage("questions");
}

    return (
        <>
        <div className=" bg-white min-h-screen relative flex justify-center items-center" >

            <div className="absolute left-0 top-0 m-4">  
        < l-quantum size="70" speed="1.75" color="black"></l-quantum>
    </div>
           
<div className="bg-gray-500 w-80 relative min-h-70 rounded-md shadow-gray-700 shadow-2xl ">
                <ion-icon name="person-outline" className="size-15  relative mt-10 mb-1 left-30 "></ion-icon>
    <div className="">
            <h1 className="text-2xl relative text-white font-semibold ml-25 mb-5 ">Quiz Login</h1>
            <form>
                <input type="text" value={userName} onChange={(e) => setUserName(e.target.value)} className=" focus:outline-none relative w-60 border-white border-b-2 ml-5 m-2 bg-transparent hover:border-white"/>
                <label className="absolute top-36 mb-3 left-5 text-white">Nickname</label>
                <input className="relative  focus:outline-none mt-5 w-60 border-white border-b-2 ml-5 m-2 bg-transparent" type="text" />
                <label className="absolute left-5 text-white">Gender M/F</label>
               
            </form>
    </div>
            <div className="flex mt-2 h-8 pl-1  drop-shadow-black shadow-2xl bg-white items-center  mb-2">
                <label className=" ml-5 " for="question_count">No of Questions</label>
                    <select value={questionLimit} onChange={(e) => setQuestionLimit(Number(e.target.value))} className="box-border cursor-pointer hover:font-bold ml-3 border-0 bg-white rounded-md" id="question_count">
                         <option value="15">15 Questions</option>
                         <option value="30">30 Questions</option>
                         <option value="45">45 Questions</option>
                         <option value="60">60 Questions</option>
                     </select>
            </div>

                 <div className="mt-5 pt-1  pb-1 bg-white mb-4 ">
                <div className="-ml-5 ">
                    <section className="flex ml-10 gap-5 mb-2 ">
                    <ion-icon name="timer-outline" className="size-6"></ion-icon>
                    <p className="">20s per Question</p>        
                </section>
                <section className="flex ml-10 gap-5 ">
                    <ion-icon name="ban-outline" className="size-6" ></ion-icon> 
                     <p >No backtracking</p>
                </section>
                </div>
                     
                </div>

                <div className="flex gap-20 justify-center  mb-3 ">
                    <button onClick={() => setPage("start")} className="bg-transparent rounded-md text-white font-bold shadow-gray-200 shadow pl-3 pr-3 hover:cursor-pointer hover:bg-red-600 ">Exit</button>
                    <button onClick={handleStart} className="bg-transparent rounded-md text-white font-bold shadow-gray-200 shadow pl-3 pr-3 hover:cursor-pointer hover:bg-green-600 ">Start</button>

                </div>
            </div>
        </div>
        </>
    )
}

export default Infobox