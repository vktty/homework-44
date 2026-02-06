import './App.scss'
import { Card } from './components/Card'
import { AppContext } from './context/AppContext'

function App() {
  return (
    <>
      <AppContext>
        <Card />
      </AppContext>
    </>
  )
}

export default App
