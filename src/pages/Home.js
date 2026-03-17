import React, {useState} from "react";
import { motion} from "motion/react";
import "./pages.css";
import bgimg from "../asset/bg-img.png";
import bhimg from "../asset/image-wm.png";
import portone from "../asset/portfolio-one.jpg";
import porttwo from "../asset/portfolio-two.jpg";
import portthree from "../asset/portfolio-three.jpg";
import portfour from "../asset/portfolio-four.jpg";
import face from "../asset/facebook.png";
import insta from "../asset/instagram.png";
import linkd from "../asset/linkedin.png";
import twitter from "../asset/twitter.png";

function Home() {

  const [contactForm, setContactForm] = useState({
          name: "",
          email: "",
          phone: "",
          message: "",
        
        })
  
    const handleForm = (event) =>{
      setContactForm({...contactForm, [event.target.name]: event.target.value});
    };    
  
    const handleSubmit = async (event) => {
      event.preventDefault();
  
      console.log("Contact Form", contactForm);
      
  
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(contactForm)
      });
  
      const data = await response.json();  
      alert(data.message);
  
      setContactForm({name: "", email: "", phone: "", message: ""})
  
    };


  return (
    <div>
      <section className="home_section">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-6 col-12">
              <div className="home_part">
                <span className="home_span">Hi, I am</span>
                <h1 className="home_h1">Suraj Deulkar</h1>
                <p className="home_p">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus
                  quae omnis fugit ipsum debitis doloremque molestias dicta cum
                  aspernatur non. Adipisci corporis quo eos aspernatur illo
                  facere.
                </p>
                <p className="home_p">
                  Molestias sapiente, natus quo itaque ad ut, pariatur
                  dignissimos magnam eius esse porro? Rerum pariatur odit
                  voluptatem voluptatum excepturi, obcaecati nulla ipsum
                  accusantium!
                </p>
              </div>

              <button className="btn btn-primary" type="button">
                Contact Me
              </button>
            </div>
            <div className="col-lg-6 col-md-6 col-12">
              <div className="home_img">
                <img src={bgimg} alt="suraj deulkar" className="bg_img" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="home_about">
        <h2 className="home_h2">About</h2>
        <p className="h_para">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur,
          minima! Lorem ipsum dolor sit amet. <br /> Lorem ipsum dolor sit amet
          consectetur adipisicing elit. Dicta, eaque.{" "}
        </p>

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




     <section className="home_contact">
          <h2 className="home_h2">Contact</h2>
        <p className="h_para">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur,
          minima! Lorem ipsum dolor sit amet. <br /> Lorem ipsum dolor sit amet
          consectetur adipisicing elit. Dicta, eaque.{" "}
        </p>


        <div className="container">
          
        
          <div className="row">
            <div className="col-lg-6 col-md-6 col-12">
              <div className="Address_info">
              <span className="add_span">Contact Me</span>
                <h3 className="add_h3">Nemo enim ipsam voluptatem quia voluptas aspernatur</h3>
                <p className="add_para">Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam.</p>
                <h2 className="Add_head">Location: India</h2>
                <h2 className="Add_head">Phone No: +91 86259 39967</h2>
                <h2 className="Add_head">Email Id: surajdeulkar3@gmail.com</h2>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 col-12">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label>
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    value={contactForm.name}
                    onChange={handleForm}
                    id="exampleInputEmail1"
                    aria-describedby="emailHelp"
                    placeholder="Enter Name*"
                    required
                  ></input>
                </div>
                <div className="mb-3">
                  <label>
                    Email Id
                  </label>
                  <input
                    type="text"
                    name="email"
                    className="form-control"
                    value={contactForm.email}
                    onChange={handleForm}
                    id="exampleInputEmail1"
                    aria-describedby="emailHelp"
                    placeholder="Enter Email*"
                    required
                  ></input>
                </div>
                <div className="mb-3">
                  <label>
                    Phone No
                  </label>
                  <input
                    type="number"
                    name="phone"
                    className="form-control"
                    value={contactForm.phone}
                    onChange={handleForm}
                    id="exampleInputEmail1"
                    aria-describedby="emailHelp"
                    placeholder="Enter Phone no*"
                    required
                  ></input>
                </div>
                <div className="mb-3">
                  <label>
                    Message
                  </label>
                  <textarea
                   type="text"
                    name="message"
                    className="form-control"
                    onChange={handleForm}
                    value={contactForm.message}
                    id="exampleFormControlTextarea1"
                    rows="3"
                    placeholder="Message"
                  ></textarea>
                </div>

                <button type="submit">send</button>
              </form>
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
  );
}

export default Home;
