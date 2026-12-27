import React from 'react'
import { Outlet } from 'react-router-dom'

const MainView = () => {
  return (
    <div className='min-h-screen bg-bg'>
     <div>
      <main>
        <Outlet/>
      </main>
     </div>
    </div>
  )
}

export default MainView

