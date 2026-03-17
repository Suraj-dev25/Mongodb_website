import React, { useState } from "react";
import './pages.css';
import face from "../asset/facebook.png";
import insta from "../asset/instagram.png";
import linkd from "../asset/linkedin.png";
import twitter from "../asset/twitter.png";

const Contact = () => {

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
      <section className="breadcrubs">
      <div className="bread_info">
               <h1>Contact</h1>
      </div>
    </section>

      <section className="Contact">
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
};

export default Contact;
