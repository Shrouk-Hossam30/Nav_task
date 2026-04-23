import heroImage from "../assets/Card.png";
import "./Hero.css";
const Hero = () => {
  return (
    <section className="container py-5">
      <div className="row align-items-center">
        {/* الجزء الخاص بالكلام */}
        <div className="col-md-6">
          <h1 className="fw-bold">
            The <span className="text-success">#1</span> Job Board for Hiring or
            Find your next job in
            <span className="text-success">Egypt </span>
          </h1>
          <p className="text-muted">
            Each month, more than 3 million job seekers turn to website in their
            search for work, making over 140,000 applications every single day
          </p>
        </div>

        <div className="col-md-6 position-relative">
          <img src={heroImage} className="img-fluid" alt="Hero" />
        </div>
      </div>
    </section>
  );
};
export default Hero;
