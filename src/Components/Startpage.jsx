function Startpage({setPage}) {
  // const [count, setCount] = useState(0)

  return (
    <>
    <div className='bg-white relative flex justify-center items-center min-h-screen'>

    <div className="absolute left-0 top-0 m-4">  
        < l-quantum size="70" speed="1.75" color="black"></l-quantum>
    </div>
    <div>
    <button onClick={() => setPage("info")}  className="text-black transition-transform duration-75 bg-gray-100 p-4 rounded-4xl shadow-2xl hover:cursor-pointer  hover:bg-gray-300 text-4xl ">Start Quiz</button>
    </div>

    </div>
      </>
  )
}

export default Startpage
