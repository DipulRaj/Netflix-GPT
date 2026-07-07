const VideoTitle = ({ title, overview }) => {
  return (
    <div className="w-screen aspect-video px-12 absolute text-white bg-gradient-to-r from-black">
      <div className="w-4/12 flex flex-col justify-center h-full">
        <h1 className="text-4xl font-bold mb-6">{title}</h1>
        <p className="text-lg py-3 text-justify mb-6">{overview}</p>
        <div>
          <button className="px-6 py-1.5 bg-white text-lg rounded-sm text-black hover:bg-opacity-80">
            ▶ Play
          </button>
          <button className="px-8 py-1.5 bg-gray-500 text-lg text-white rounded-sm bg-opacity-60 ml-3">
            More Info
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoTitle;
