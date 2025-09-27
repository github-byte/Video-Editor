import React, { useState, createContext } from 'react'
import './App.css'
import Container from './containers/index.js'

interface ContextTypeInterface {
  file: File | undefined,
  setFile: (item: File | undefined) => void | undefined
}
export const AppContext = createContext({} as ContextTypeInterface);
const App = () => {
  const [file, setFile] = useState<File>()
  const contextValue: ContextTypeInterface = {
    file,
    setFile
  }
  return (
    <AppContext.Provider value={contextValue}>
      <div>
        <Container/>
        {/* <input type="file" onChange={(e) => setFile(e.target.value)}/>
        <video width="400" controls>
          <source src={file} type="video/mp4"/>
          Your browser does not support HTML video.
      </video> */}
      </div>
    </AppContext.Provider>
  )
}

export default App
