import { createContext, useContext, useState } from 'react'

const MyListContext = createContext()

export function MyListProvider({ children }) {
  const [myList, setMyList] = useState(new Set())

  return (
    <MyListContext.Provider value={{ myList, setMyList }}>
      {children}
    </MyListContext.Provider>
  )
}

export function useMyList() {
  const context = useContext(MyListContext)
  if (!context) {
    throw new Error('useMyList must be used within a MyListProvider')
  }
  return context
}
