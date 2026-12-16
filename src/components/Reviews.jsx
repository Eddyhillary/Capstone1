import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import "../assets/css/reviews.css";

// Review images
import David from "../assets/images/Reviews/David.png";
import Carter from "../assets/images/Reviews/Carter.jpg";
import Hillary from "../assets/images/Reviews/Hillary.webp";
import Vivian from "../assets/images/Reviews/Vivian.png";

function Reviews() {
  const reviews = [
    {
      name: "David Mark",
      image: David,
      message:
        "GLOBAL VENTURES made shopping for my gadgets easy. The product was exactly what I ordered.",
    },
    {
      name: "Sarah Carter",
      image: Carter,
      message:
        "I had a great shopping experience. The products are good and the service was excellent.",
    },
    {
      name: "Edwin Hillary",
      image: Hillary,
      message:
        "Excellent customer service and quality products. I will definitely shop with GLOBAL VENTURES again.",
    },
    {
      name: "Vivian Aneke",
      image: Vivian,
      message:
        "I love the shopping experience. Finding the gadgets I needed was simple.",
    },
  ];

  return (
    <section className="section container" id="reviews">
      <div className="section-heading">
        <div>
          <span className="rev" data-aos="fade-down">
            Customer Reviews
          </span>

          <h2 className="view" data-aos="fade-up">
            What Our Customers Say
          </h2>
        </div>
      </div>

      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={20}
        slidesPerView={2}
        navigation
        pagination={{ clickable: true }}
        breakpoints={{
          0: {
            slidesPerView: 1,
          },
          700: {
            slidesPerView: 2,
          },
        }}
        className="reviews-swiper"
      >
        {reviews.map((review, index) => (
          <SwiperSlide key={index}>
            <div className="testimonial-card">
              <div className="card-image">
                <img src={review.image} alt={review.name} />
              </div>

              <div className="card-text">
                <h3>{review.name}</h3>
                <h4>★★★★★</h4>
              </div>

              <p className="review-message">{review.message}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default Reviews;
