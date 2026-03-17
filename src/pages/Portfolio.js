import React from 'react'
import './pages.css';
import portone from "../asset/portfolio-one.jpg";
import porttwo from "../asset/portfolio-two.jpg";
import portthree from "../asset/portfolio-three.jpg";
import portfour from "../asset/portfolio-four.jpg";
import face from "../asset/facebook.png";
import insta from "../asset/instagram.png";
import linkd from "../asset/linkedin.png";
import twitter from "../asset/twitter.png";

const Skills = () => {
  return (
    <div>
         <section className="breadcrubs">
      <div className="bread_info">
               <h1>Portfolio</h1>
      </div>
    </section>


    <section className="home_portfolio">
       
        <div className="container">
             <div className="row">
                   <div className="col-lg-6 col-md-6 col-12">
                        <div className="card">
                              <img src={portone} alt="portfolio-one" />
                        </div>
                   </div>
                     <div className="col-lg-6 col-md-6 col-12">
                        <div className="card">
                              <img src={porttwo} alt="portfolio-two" />
                        </div>
                   </div>
                   <div className="col-lg-6 col-md-6 col-12">
                        <div className="card">
                              <img src={portthree} alt="portfolio-three" />
                        </div>
                   </div>
                   <div className="col-lg-6 col-md-6 col-12">
                        <div className="card">
                              <img src={portfour} alt="portfolio-four" />
                        </div>
                   </div>
             </div>
        </div>
      </section>


         <footer className="footer_class">
              <p className="footer_para">Copyright Reserved 2026 | Suraj </p>
              <div className="social">
                  <img src={face} alt="" className="social-one"/>
                  <img src={insta} alt="" className="social-one"/>
                  <img src={linkd} alt="" className="social-one"/>
                  <img src={twitter} alt="" className="social-one"/>
              </div>
        </footer>


    </div>
  )
}

export default Skills