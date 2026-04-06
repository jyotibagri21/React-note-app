import React, { Children } from 'react';

const CardSection = ({ children }) => {
  

  return (
    <div id='note' className=' relative flex justify-center items-center pt-20 cursor:pointer hover:scale-105'>

      <img
        src="https://static.vecteezy.com/system/resources/thumbnails/022/961/794/small/pin-board-3d-yellow-note-paper-for-notice-message-element-3d-free-png.png"
        alt="note"
        className=' w-full object-contain scale-x-130 scale-y-130 '
      />
      
      <div className="absolute text-black  top-41 w-48 h-40 ">
        <button onClick={()=>{children.deleteNote(children.id)}} className='absolute cursor-pointer active:scale-95 bottom-40 right-3 text-xl font-semibold h-6 w-6 text-center rounded-full bg-red-500 text-white '>X 
        </button>
        <p id='note' className=' uppercase font-bold h-7 w-full overflow-x-auto text-center'>
        {children.head}
        </p>
        <br />
        <p id='note'className="capitalize h-20 w-full px-2  overflow-y-auto [overflow-wrap:anywhere] ">
        {children.del}
        </p>
      
      </div>

    </div>
  );
};

export default CardSection;