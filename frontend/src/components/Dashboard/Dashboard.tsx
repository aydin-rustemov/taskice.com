"use client"
import { useAuth } from "@/provider/auth/AuthProvider"

const Dashboard = () => {
  const {user,logout} = useAuth()
  return (
    <div>
      {user?.fullName}
      <button onClick={logout}>Cix</button>
    </div>
  )
}

export default Dashboard