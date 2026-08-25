import { Card, Badge } from "react-bootstrap";

const VideoGameItem = ({ game }) => {
    return (
        <Card className="my-1">
            <div>
                <Card.Img src={game.image} />
                <Badge bg="dark" className="m-2 bg-opacity-50">
                    {game.rating}
                </Badge>
            </div>


            <Card.Body>
                <p className="text-secondary small mb-1">{game.genre}</p>
                <p>{game.releaseYear}</p>
                {game.platforms.map((p) => (
                    <p>{p}</p>
                ))}
                <Card.Title className="fs-6 fw-bold mb-2">
                    {game.title}
                </Card.Title>
                <Card.Subtitle className="fw-bold text-dark">
                    ${game.price}
                </Card.Subtitle>
            </Card.Body>
        </Card>
    );
};


export default VideoGameItem;
