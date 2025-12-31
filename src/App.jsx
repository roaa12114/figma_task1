import { useState } from 'react'
import PagesDropdown from "./components/PagesDropdown";

function App() {
  const [count, setCount] = useState(0)

  return (
     <div className="app">
      <PagesDropdown />
    </div>
  )
}

export default App
