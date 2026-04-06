import React from 'react'
import FormContent from './components/FormContent';

const App = () => {
  return (
    <div className='min-h-screen w-full bg-black text-white'>
      <h1 className='sticky-top text-xl font-bold text-center pt-5 '>Notes </h1>
      <FormContent />
    </div>
  )
}

export default App;