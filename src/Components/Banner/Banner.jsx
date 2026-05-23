import image1 from "../../assets/image.png";
import image2 from "../../assets/imagecopy.png";
import image3 from "../../assets/imagecopy2.png";
const Banner = () => {
  return (
    <>
      <div id="carouselExample" className="carousel slide">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src={image1} className="d-block w-100 h-50" alt="..." />
          </div>
          <div className="carousel-item">
            <img src={image2} className="d-block w-100 h-50" alt="..." />
          </div>
          <div className="carousel-item">
            <img src={image3} className="d-block w-100 h-50" alt="..." />
          </div>
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="prev"
        >
          <span
            className="carousel-control-prev-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="next"
        >
          <span
            className="carousel-control-next-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </>
  );
};

export default Banner;
