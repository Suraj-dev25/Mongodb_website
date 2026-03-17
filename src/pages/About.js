import React from 'react'
import './pages.css';
import bhimg from "../asset/image-wm.png";
import portone from "../asset/portfolio-one.jpg";
import porttwo from "../asset/portfolio-two.jpg";
import portthree from "../asset/portfolio-three.jpg";
import portfour from "../asset/portfolio-four.jpg";
import face from "../asset/facebook.png";
import insta from "../asset/instagram.png";
import linkd from "../asset/linkedin.png";
import twitter from "../asset/twitter.png";

const About = () => {
  return (
    <div>

    <section className="breadcrubs">
      <div className="bread_info">
               <h1>About</h1>
      </div>
    </section>
       
          <section className="home_about">
        
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-6 col-12">
              <div className="hb_img">
                <img src={bhimg} alt="" className="bh_img" />
              </div>
            </div>
            <div className="col-lg-6 col-md-6 col-12">
              <div className="hb_info">
                <span className="hb_span">About Me</span>
                <h3 className="h3_home">I'M UI Developer</h3>
                <p className="hb_para">
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit. Qui
                  ea ab inventore repellat nulla suscipit eligendi non quod
                  magnam excepturi nemo saepe, enim quasi soluta? Lorem ipsum
                  dolor sit amet consectetur adipisicing elit. Maiores iste
                  harum suscipit? Quae tenetur minima nihil enim deleniti
                  doloribus, dicta eveniet numquam suscipit labore natus!
                </p>
                   <p className="hb_para">
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit. Qui
                  ea ab inventore repellat nulla suscipit eligendi non quod
                  magnam excepturi nemo saepe, enim quasi soluta? Lorem ipsum
                  dolor sit amet consectetur adipisicing elit. Maiores iste
                  harum suscipit? Quae tenetur minima nihil enim deleniti
                  doloribus, dicta eveniet numquam suscipit labore natus!
                </p>
                <p className="hb_para">
                  Maiores iste
                  harum suscipit? Quae tenetur minima nihil enim deleniti
                  doloribus, dicta eveniet numquam suscipit labore natus!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>



      <section className="home_portfolio">
           <h2 className="home_h2">Portfolio</h2>
        <p className="h_para">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur,
          minima! Lorem ipsum dolor sit amet. <br /> Lorem ipsum dolor sit amet
          consectetur adipisicing elit. Dicta, eaque.{" "}
        </p>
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

export default About