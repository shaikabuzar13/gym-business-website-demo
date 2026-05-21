import { createContext, useContext, useState } from 'react'

const CursorContext = createContext({
  cursorVariant: 'default',
  setCursorVariant: () => {},
})

export function CursorProvider({ children }) {
  const [cursorVariant, setCursorVariant] = useState('default')
  return (
    <CursorContext.Provider value={{ cursorVariant, setCursorVariant }}>
      {children}
    </CursorContext.Provider>
  )
}

export function useCursor() {
  const context = useContext(CursorContext)
  if (!context) {
    return { cursorVariant: 'default', setCursorVariant: () => {} }
  }
  return context
}

export default CursorContext