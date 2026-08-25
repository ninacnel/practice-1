import { Container, Row, Col } from "react-bootstrap"
import VideoGameItem from "./VideoGameItem"

const Section = ({ title, games }) => {
    return (
        <>
            <h2>{title}</h2>
            <Container>
                <Row>
                    {games
                        .slice(0, 5)
                        .map((item) => (
                            <Col key={item.id} className="col-12 col-md-6 col-lg-2">
                                <VideoGameItem game={item} />
                            </Col>
                        ))}
                </Row>
            </Container>
        </>
    )
}
export default Section