import { BG_URL } from "../utils/constant";
import GptMovieSuggestions from "./GptMovieSuggestions";
import GptSearchBar from "./GptSearchBar";

const GPTSearch = () => {
  return (
    <div
      className="flex flex-col bg-cover bg-center h-screen w-full"
      style={{ backgroundImage: `url(${BG_URL})` }}
    >
      <GptSearchBar />
      <GptMovieSuggestions />
    </div>
  );
};

export default GPTSearch;
