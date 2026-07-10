import { IMG_CDN_URL } from "../utils/constant"
const MovieCard = ({posterPath}) => {

  if(!posterPath) return null;

  return (
    <div className="w-28 pl-2 md:w-48 md:pl-4">
        <img className="h-full w-full" src={IMG_CDN_URL + posterPath} alt="Movie - card" />
    </div>
  );
}

export default MovieCard