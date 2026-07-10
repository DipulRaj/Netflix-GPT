import { useRef } from "react";
import geminiAI from "../utils/gemini";
import { API_OPTIONS } from "../utils/constant";
import { useDispatch } from "react-redux";
import { addGeminiMovieResult } from "../utils/gptSlice";

const GptSearchBar = () => {
  const dispatch = useDispatch();
  const searchText = useRef(null);

  const searchMovieTMDB = async (movie) => {
    const data = await fetch(
      "https://api.themoviedb.org/3/search/movie?query=" +
        movie +
        "&include_adult=false&language=en-US&page=1",
      API_OPTIONS,
    );
    const json = await data.json();
    return json.results;
  };

  const handleGPTSearchClick = async () => {
    const userGenre = searchText.current.value;

    const prompt = `You are a strict cinema-only filter. Analyze the user's input: "${userGenre}". 
                  If the input is related to movies, cinema, or film genres, return exactly 5 movie names matching that request, separated strictly by commas, with no introductory text, bullets, or explanations.
                  If the input is NOT related to movies or cinema (e.g., asking about coding, food, general questions, or non-movie topics), reply with exactly one word: "Invalid".`;

    try {
      const model = geminiAI.getGenerativeModel({
        model: "gemini-3.1-flash-lite",
      });

      const geminiResult = await model?.generateContent(prompt);
      const responseText = geminiResult?.response?.text()?.trim();

      if (!responseText || responseText.toLowerCase() === "invalid") {
        return;
      }

      const geminiMovies = responseText.split(",").map((movie) => movie.trim());

      const promiseArray = geminiMovies.map((movie) => searchMovieTMDB(movie));

      const tmdbResult = await Promise.all(promiseArray);

      dispatch(
        addGeminiMovieResult({
          movieName: geminiMovies,
          movieResults: tmdbResult,
        }),
      );
    } catch (error) {
      console.error("Gemini Error:", error);
    }
  };

  return (
    <div className="flex justify-center items-center w-full max-w-2xl mx-auto p-4">
      <form
        className="flex w-full bg-black p-2 rounded-md shadow-lg"
        onSubmit={(e) => e.preventDefault()}
      >
        <input
          ref={searchText}
          className="flex-grow py-2 px-4 bg-zinc-800 text-white placeholder-gray-400 rounded-l-sm focus:outline-none focus:ring-2 focus:ring-red-700"
          type="text"
          placeholder="What would you like to watch today?"
        />
        <button
          className="py-2 px-6 bg-red-700 text-white font-semibold rounded-r-sm hover:bg-red-800 transition duration-200 ml-1"
          type="submit"
          onClick={handleGPTSearchClick}
        >
          Search
        </button>
      </form>
    </div>
  );
};

export default GptSearchBar;
