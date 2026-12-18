import { Bell } from 'lucide-react'

function Header() {
  return (
    <header className="flex items-center justify-between bg-white px-6 py-4 shadow-sm">
      <h1 className="text-xl font-bold text-gray-800">
        Customer Feedback Intelligence
      </h1>
        <Bell className="h-6 w-6 text-gray-600" />
    </header>
  )
}
    

export default Header
