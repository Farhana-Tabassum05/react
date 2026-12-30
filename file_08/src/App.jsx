import React, { useActionState, useEffect, useEffectEvent, useState } from 'react'
import axios from 'axios'

const App = () => {

  const [userData, setUserData] = useState([])
  const [page, setPage] = useState(1)

  const getData = async()=>{
    const response = await axios.get(`https://picsum.photos/v2/list?page=${page}&limit=10`)
    setUserData(response.data)
  }

  useEffect(function(){
    getData()
  }, [page])  

  const prev = ()=>{
    if(page > 1){
      setUserData([])
      setPage(page-1)
    }
  }
  const next = ()=>{
    setUserData([])
    setPage(page+1)
  }



  let printUserData = <h3 className='text-gray-400 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'> loading...</h3>
  if(userData.length > 0){
    printUserData = ''
    printUserData = userData.map((ele, idx)=>{
      return <div className='bg-amber-50 mx-5  w-47 h-44 pb-1 '>
        <a href={ele.url} target="_blank">
          <div key={idx} className='h-[87%] p-1'>
            <img className='h-full object-cover w-full ' src = {ele.download_url} alt='photo' />
          </div>
          <h2 className=' w-full text-center font-semibold text-[13px] text-black'>{ele.author}</h2>
        </a>
      </div>
    })
  }

  return (
    <div className='bg-black py-1 flex flex-col h-screen text-white ' >
      <h1 className='p-0.4 my-3 text-center font-bold text-4xl' >Gallery Application through API</h1>
      <div className=' p-5 h-[82%] overflow-auto scrollbar-thumb-slate-600 scroll-smooth scrollbar-thin flex flex-wrap'>
        {printUserData}
      </div>
      <div className='py-2 absolute bottom-2 left-1/2 transform -translate-x-1/2 mt-3 h-7 flex justify-center items-center gap-6'>
        <button style={{opacity: page > 1 ? 1 : 0.5}} className=' prev bg-green-700 cursor-pointer text-white text-sm py-1 px-3 rounded' onClick={prev}>Prev</button>
        <h6>{page}</h6>
        <button className='bg-green-700 text-white text-sm py-1 cursor-pointer px-3 rounded' onClick={next}>Next</button>
      </div>
    </div>
  )
}

export default App
