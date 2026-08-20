import { Button, Card } from "react-bootstrap"

const BeerItem = ({ beer }) => {
    let dollar = 1500;
  return (
    <Card className="my-2">
      <Card.Body className="d-flex flex-column">
        <Card.Title>{beer.beerName}</Card.Title>
        <Card.Text>
          {beer.beerStyle}
        </Card.Text>
        <Card.Subtitle>${beer.price * dollar}</Card.Subtitle>
        <Button className="ms-auto" variant="success">Ver</Button>
      </Card.Body>
    </Card>
  )
}
export default BeerItem