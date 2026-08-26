import { Card, Badge } from "react-bootstrap";

const VideoGameItem = ({ game }) => {
  return (
    <Card className="h-100 border-0 shadow-sm rounded-3 overflow-hidden">
      <div className="position-relative">
        <Card.Img
          variant="top"
          src={game.image}
          alt={game.title}
          style={{ height: "180px", objectFit: "cover" }}
        />

        <div className="position-absolute top-0 start-0 end-0 p-2 d-flex justify-content-between align-items-center">
          <Badge bg="warning" text="dark" className="fw-semibold shadow-sm">
            ★ {game.rating}
          </Badge>
          <Badge bg="dark" className="bg-opacity-75 backdrop-blur fw-normal shadow-sm">
            {game.releaseYear}
          </Badge>
        </div>
      </div>

      <Card.Body className="d-flex flex-column p-3">
        <div className="text-uppercase text-muted fw-bold mb-1" style={{ fontSize: "0.75rem", letterSpacing: "0.5px" }}>
          {game.genre}
        </div>

        <Card.Title className="fs-6 fw-bold text-dark mb-2 text-truncate" title={game.title}>
          {game.title}
        </Card.Title>

        <div className="mb-3">
          {game.platforms.map((p) => (
            <Badge
              key={p}
              bg="light"
              text="secondary"
              className="border me-1 mb-1 fw-normal px-2 py-1"
            >
              {p}
            </Badge>
          ))}
        </div>

        <div className="mt-auto pt-2 border-top d-flex justify-content-between align-items-center">
          <span className="text-muted small">Price</span>
          <span className="fs-6 fw-bold">
            {game.price === 0 ? (
              <span className="text-success fw-bold">Gratis</span>
            ) : (
              `$${game.price}`
            )}
          </span>
        </div>
      </Card.Body>
    </Card>
  );
};

export default VideoGameItem;
