import React, { useCallback, useEffect, useRef, useState } from 'react'

const App = () => {
  //now i will be creating a passgenerator function: 

  const [password, setpassword] = useState("")
  const [numbers, setnumbers] = useState(false)
  const [symbols, setsymbols] = useState(false)
  // const [characters, setcharacters] = useState(false)
  const [length, setlength] = useState(6)

  const passref=useRef(null);
 
 //Generating random password function: 
 
  const passgenerator= useCallback(()=>{
    let pass=""
    let char = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  let digits="1234567890"
  let symbol="!@#$%^&*)({:}/"
  if(numbers){
    pass+=digits[Math.floor(Math.random()*10)]
    char+=digits
  }
  if(symbols){
    pass+=symbol[Math.floor(Math.random()*10)]
    char+=symbol
  }
  for(let i=pass.length;i<length;i++){
     const idx=Math.floor(Math.random()*char.length) //important
     pass+=char.charAt(idx);
  }
  setpassword(pass);

  
  },[length,numbers,symbols,setpassword])


  const copypassword=useCallback(()=>{
    passref.current?.select();
    window.navigator.clipboard.writeText(password)
  },[password])

  useEffect(() => {
  passgenerator();
 },[passgenerator])
     

  return (
   
  <div className='flex flex-wrap justify-center p-5'>
    
    <div className='p-2 bg-olive-500 rounded-2xl w-1/2 flex flex-wrap  justify-center text-white font-bold'>
    <div className='flex flex-row w-full h-10 justify-center'>
      <input className='border-2 rounded-2xl w-1/2 h-10 text-black text-center' type="text" placeholder='Passowrd' readOnly
      value={password}
      ref={passref}
      />
    <button onClick={copypassword} className='h-8 mt-1 ml-2 px-2 border-2 rounded-xl bg-yellow-500 text-white active:scale-95 cursor-pointer'>Copy</button>
    
    </div>
    <div className='flex justify-around min-h-20 flex-wrap'>
    <input className='h-10' type="range" 
    min={6}
    max={100}
    value={length}
    onChange={(e)=>{
      setlength(e.target.value)
    }}
    />
    <label className='h-10 p-2'>length: {length}</label>
    <input className='h-11' type="checkbox" 
    defaultChecked={numbers}
    onChange={()=>{
      setnumbers((prev)=> !prev)
    }}
    />
    <label className='h-10 p-2'>Numbers</label>
    <input className='h-11' type="checkbox" 
    defaultChecked={symbols}
    onChange={()=>{
      setsymbols((prev)=> !prev)
    }}
    
    />
    <label className='h-10 p-2'>Symbols</label>
   
    </div>
    
    </div>
  
  </div>
  
    
  )
}

export default App