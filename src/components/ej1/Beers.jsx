import BeerItem from "./BeerItem"

const Beers = ({ beers }) => {
  return (
    <>
    <h1>Todas las cervezas</h1>
    {beers.map((beer) => (
        <BeerItem key={beer.id} beer={beer}/>
    ))}
    </>
  )
}
export default Beers