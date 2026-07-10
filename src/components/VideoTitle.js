const VideoTitle = ({ title, overview }) => {
  return (
    <div className="w-screen aspect-video px-12 absolute text-white bg-gradient-to-r from-black">
      <div className="w-10/12 flex flex-col justify-center h-full md:w-4/12">
        <h1 className="text-xl mb-4 md:text-4xl font-bold md:mb-6">{title}</h1>
        <p className="hidden text-justify mb-6 text-lg py-3 md:block">{overview}</p>
        <div>
          <button className="px-2 py-1 text-sm bg-white rounded-sm text-black hover:bg-opacity-80 md:px-6 md:py-1.5 md:text-lg">
            ▶ Play
          </button>
          <button className="px-2 py-1 text-sm bg-gray-500 text-white rounded-sm bg-opacity-60 ml-3 md:px-6 md:py-1.5 md:text-lg">
            More Info
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoTitle;
