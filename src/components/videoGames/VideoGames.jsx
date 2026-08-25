import { Container, Row, Col } from "react-bootstrap"
import { games } from "../games"
import VideoGameItem from "./VideoGameItem"

const VideoGames = () => {
    return (
        <>
            <h2>Todos los juegos</h2>
            <Container>
                <Row>
                    {games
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
export default VideoGames