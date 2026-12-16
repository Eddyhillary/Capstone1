import "../assets/css/blog.css";

import iphone from "../assets/images/Champagne iPhone 16 Pro Duo.png";
import airpods from "../assets/images/Apple/Earbuds/Airpods Pro 2.jpg";
import powerbank from "../assets/images/powerbank-removebg-preview.png";

function Blog() {
  const blogPosts = [
    {
      image: iphone,
      title: "Top 5 Smartphones to Buy in 2026",
      date: "December 2026",
      link: "https://www.tomsguide.com/best-picks/best-phones",
    },
    {
      image: airpods,
      title: "How to Choose the Right Earbuds",
      date: "December 2026",
      link: "https://www.soundguys.com/best-wireless-earbuds-2-14313/",
    },
    {
      image: powerbank,
      title: "Mobile Accessories You Must Have",
      date: "December 2026",
      link: "https://www.sammobile.com/news/what-phone-accessories-do-i-really-need/",
    },
  ];

  return (
    <section className="section container" id="blog">
      <div className="section-heading">
        <div>
          <span className="late" data-aos="fade-down">
            Latest Blog
          </span>

          <h3 className="stay" data-aos="fade-up">
            Stay Updated
          </h3>
        </div>
      </div>

      <div className="blog-grid">
        {blogPosts.map((post, index) => (
          <a
            href={post.link}
            target="_blank"
            rel="noopener noreferrer"
            className="blog-card"
            key={index}
          >
            <div className="blog-image">
              <img src={post.image} alt={post.title} />
            </div>

            <div className="blog-info">
              <h3>{post.title}</h3>
              <p>{post.date}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Blog;
