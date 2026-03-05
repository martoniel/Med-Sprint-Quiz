
import { useState } from 'react'
import './App.css'
import Infobox from './Components/Infobox'
import Questions from './Components/Questions'
import Startpage from './Components/Startpage'


function App() {

const [page, setPage] = useState("start")
const [userName, setUserName] = useState ("")
const [questionLimit, setQuestionLimit] = useState(15);

  return (
    <>
    {page === "start" && <Startpage setPage={setPage}/>}
    {page === "info" && (<Infobox setPage={setPage} 
    userName={userName} setUserName= {setUserName} questionLimit = {questionLimit} setQuestionLimit = {setQuestionLimit}/>)}
    {page === "questions" && <Questions setPage={setPage} userName={userName} questionLimit = {questionLimit}/>}
    </>
  )}


export default App


