import React from 'react'
import NpmUseState from './components/NpmUseState'
import NpmListStudent from './components/NpmListStudent'

export default function NpmApp() {
  return (
     <div className='container border'>
        <h1>React Hook - Demo Nguyễn Phi Mạnh</h1>
        <hr/>

        <NpmUseState />

        <NpmListStudent />
    </div>
  )
}
