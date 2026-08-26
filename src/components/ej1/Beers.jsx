import { Container, Row, Col } from "react-bootstrap"
import BeerItem from "./BeerItem"

const Beers = ({ beers }) => {
  return (
    <>
      <h1 className="text-warning-emphasis">Todas las cervezas</h1>
      <Container>
        <Row>
          {beers.map((beer) => (
            <Col className="col-12 col-md-6 col-lg-4">
              <BeerItem key={beer.id} beer={beer} />
            </Col>
          ))}
        </Row>
      </Container>
    </>
  )
}
export default Beers