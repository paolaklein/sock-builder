 import { NavLink, Route, Routes } from 'react-router'
  import BuilderPage from './pages/BuilderPage'
  import SizesPage from './pages/SizesPage'
  import CalculatorPage from './pages/CalculatorPage'

  function App() {
    return (
      <>
        <header>
          <h1>Sock builder</h1>
          <nav>
            <NavLink to="/">Builder</NavLink>
            <NavLink to="/sizes">Sizes</NavLink>
            <NavLink to="/calculator">Calculator</NavLink>
          </nav>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<BuilderPage />} />
            <Route path="/sizes" element={<SizesPage />} />
            <Route path="/calculator" element={<CalculatorPage />} />
          </Routes>
        </main>
      </>
    )
  }

  export default App