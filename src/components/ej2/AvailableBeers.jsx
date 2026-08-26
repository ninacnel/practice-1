const AvailableBeers = ({ beers }) => {
    return (
        <>
            <h1>Cervezas disponibles</h1>
            {beers
                .filter((beer) => beer.isAvailable)
                .map((beer) => (
                    <h2 key={beer.id}>{beer.beerName}</h2>
                ))}
        </>
    )
}
export default AvailableBeers