import React, {useState} from 'react'

const LandingPage = () => {

   

  const [divStyle,setDivStyle] = useState({height:'100vh', backgroundColor: ''})
   // let divStyle = {height:'100vh',backgroundColor:''}

    const changeColor = (btnColor)=>{
      //alert(btnColor);
      //divStyle = {height: '100vh', backgroundColor: btnColor}
      setDivStyle({height:'100vh',backgroundColor: btnColor})
      //console.log(divStyle);
      
    }


  return (
    
    <div>
        
         <div style={divStyle} className='d-flex flex-column justify-content-center align-items-center'>
         <h1 className='text-white fw-bolder mb-4'>Background Color Change</h1>
       <div className="d-flex justify-content-center mt-4">
         <button onClick={()=>changeColor('red')} className='btn btn-danger mx-2'>Red</button>
        <button onClick={()=>changeColor('green')} className='btn btn-success mx-2'>Green</button>
        <button onClick={()=>changeColor('blue')} className='btn btn-primary mx-2 '>Blue</button>
         <button onClick={()=>changeColor('yellow')} className='btn btn-warning mx-2 text-white'>Yellow</button>
       </div>
    </div>
    </div>
    
  )
}

export default LandingPage