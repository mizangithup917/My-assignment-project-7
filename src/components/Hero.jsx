import React from 'react';
import VectorImg from "../assets/vector1.png"
import VectorImg1 from "../assets/vector1-1.png"

const Hero = ({inProgress, resolved }) => {
  return (
    <div className='container mx-auto grid md:grid-cols-2 gap-5 my-[50px]'>
      
     
      <div className='rounded-md text-white h-[250px] bg-gradient-to-r from-[#632EE3] to-[#9F62F2] flex flex-col items-center justify-center relative'>
        <img className="absolute bottom-0  left-0" src={VectorImg} alt=""/>     
        <img className="absolute bottom-0 right-0" src={VectorImg1} alt=""/>     
        <p className="text-3xl">In-Progress</p>
        <h2 className="text-6xl font-bold">{inProgress.length}</h2>
      </div>

   
      <div className='rounded-md text-white h-[250px] bg-gradient-to-r from-[#54CF68] to-[#00827A] flex flex-col items-center justify-center relative'>
        <img className="absolute bottom-0 left-0" src={VectorImg} alt=""/>
        <img className="absolute bottom-0 right-0" src={VectorImg1} alt=""/>   
        <p className="text-3xl">Resolved</p>
        <h2 className="text-6xl font-bold">{resolved.length}</h2>
      </div>

    </div>
  );
};

export default Hero;
