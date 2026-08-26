import Section from "./Section"
import { games } from "../games"

const VideoGames = () => {
    const freeGames = games.filter((item) => item.price === 0);
    const newGames = games.toSorted((a, b) => b.releaseYear - a.releaseYear);
    const popularGames = games.toSorted((a, b) => b.downloads - a.downloads);
    const bestRanked = games.toSorted((a, b) => b.rating - a.rating);
    const switchGames = games.filter((item) => item.platforms.find((p) => p.toLowerCase() === "switch"));
    const multiplayerGames = games.filter((item) => item.tags.find((p) => p.toLowerCase() === "multiplayer"));

    return (
        <>
            <Section title="Juegos gratis" games={freeGames} />
            <Section title="Juegos mas nuevos" games={newGames} />
            <Section title="Mas populares" games={popularGames} />
            <Section title="Mejores puntuados" games={bestRanked} />
            <Section title="Para switch" games={switchGames} />
            <Section title="Multijugador" games={multiplayerGames} />
        </>
    )
}
export default VideoGames