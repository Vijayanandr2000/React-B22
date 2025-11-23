import "./style.css";

const MovieCard = ({ posterUrl, movieTitle, movieReleaseDate }) => {
  return (
    <div className="container">
      <img src={posterUrl} alt="Movie Name" />
      <h3>{movieTitle}</h3>
      <p>{movieReleaseDate}</p>
      {/* <icon></icon> */}
    </div>
  );
};

export default MovieCard;
