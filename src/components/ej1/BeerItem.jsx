const BeerItem = ({ beer }) => {
    let dollar = 1500;
  return (
    <div>
        <h2>{beer.beerName}</h2>
        <p>${beer.price * dollar}</p>
    </div>
  )
}
export default BeerItem