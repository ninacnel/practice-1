
import './App.css'
import { beers } from './components/beers'
import Beers from './components/ej1/Beers'
import AvailableBeers from './components/ej2/AvailableBeers'
import BeersQuantity from './components/ej3/BeersQuantity'

function App() {

  return (
  <>
    <Beers beers={beers}/>
    <AvailableBeers beers={beers}/>
    <BeersQuantity beers={beers}/>
  </>
  )
}

export default App
