import { useState } from "react";
import { useNavigate } from "react-router";
import BgVideo from "../assets/bg_video.mp4";

const Hero = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const urlParams = new URLSearchParams(window.location.search);

    urlParams.set("searchTerm", searchTerm);

    const searchQuery = urlParams.toString();
    navigate(`/search?${searchQuery}`);
  };

  return (
    <div className="relative h-[75vh] lg:h-[90vh] text-[#fffcf2] px-4 md:px-12 overflow-hidden">
      {/* Backgroud overlay  */}
      <div className="bg-[#252422] w-full h-full absolute top-0 left-0 opacity-80 -z-10"></div>

      <div className="absolute left-0 insert-4 -z-20">
        <video
          className="object-cover object-center w-full h-full"
          autoPlay
          loop
          muted
        >
          <source src={BgVideo} type="video/mp4" />
        </video>
      </div>

      <div className="w-full h-full flex flex-col justify-center items-center -z-50">
        <h1 className="text-3xl md:text-4xl lg:text-6xl pb-8 lg-pb-12 text-center max-1-5xl -mt-20px">
          Share your <span className="text-[#eb5e28]">favourite</span> books and{" "}
          <span className="text-[#eb5e28]">discover</span> new ones from readers
          like you
        </h1>

        <form
          onSubmit={handleSubmit}
          className="relative w-full max-w-sm md:max-w-xl lg:max-w-3xl text-base lg:text-lg"
          method="post"
        >
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
            }}
            placeholder="e.g. Purple hibiscus"
            className="w-full px-3 py-1.5 md:py-2 text-[#252422] rounded-lg bg-[#fffcf2]"
          />
          <button
            type="submit"
            className="absolute right-0 top-0 bottom-0 bg-[#403d39] px-6 border border-white rounded-r-lg cursor-pointer"
          >
            Search
          </button>
        </form>
      </div>
    </div>
  );
};

export default Hero;
