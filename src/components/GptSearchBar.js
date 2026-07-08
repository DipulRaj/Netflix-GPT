import { useRef } from "react";
import geminiAI from "../utils/gemini";

const GptSearchBar = () => {
  const searchText = useRef(null);

  const handleGPTSearchClick = async () => {
    const userGenre = searchText.current.value;

    const prompt = `You are a strict cinema-only filter. Analyze the user's input: "${userGenre}". 
                    If the input is related to movies, cinema, or film genres, return exactly 5 movie names matching that request, separated strictly by commas, with no introductory text, bullets, or explanations.
                    If the input is NOT related to movies or cinema (e.g., asking about coding, food, general questions, or non-movie topics), reply with exactly one word: "Invalid".`;

    try {
      const model = geminiAI.getGenerativeModel({
        model: "gemini-3.5-flash",
      });

      const geminiResult = await model.generateContent(prompt);
      console.log(geminiResult.response.text());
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
