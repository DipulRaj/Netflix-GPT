const VideoTitle = ({ title, overview }) => {
  return (
    <div className="px-12 w-5/12">
      <h1 className="text-4xl font-bold">{title}</h1>
      <p className="text-lg py-3 text-justify">{overview}</p>
      <div>
        <button className="px-6 py-1.5 bg-gray-500 text-lg text-white rounded-sm bg-opacity-60">
          ▶ Play
        </button>
        <button className="px-8 py-1.5 bg-gray-500 text-lg text-white rounded-sm bg-opacity-60 ml-3">
          More Info
        </button>
      </div>
    </div>
  );
};

export default VideoTitle;
