import React from 'react'
import CardSection from './CardSection'

const NoteCard = (props) => {

  return (
        <div  className='w-75'>
            
            <CardSection children={props}>
            </CardSection>
            
          </div>
  )
}

export default NoteCard