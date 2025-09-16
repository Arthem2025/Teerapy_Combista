
import { addDoc, collection } from "firebase/firestore"
import { createContext, useState } from "react"
import { db } from "../firebaseConfig"


export const GoalsContext = createContext()

export function GoalsProvider({ children }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  async function fetchGoals() {
  }
 
  async function createGoal(goalData) {
    console.log(goalData)
    await addDoc(collection(db, 'Accounts'), goalData)
  }

  async function deleteGoal() {
  }

  async function updateGoal() {
  }

  return (
    <GoalsContext.Provider
      value={{ username, password, fetchGoals, createGoal, deleteGoal, updateGoal }}
    >
      {children}
    </GoalsContext.Provider>
  )
}
