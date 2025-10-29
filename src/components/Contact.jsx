import "./Contact.css";
import { useRef } from "react";
import { Element } from "react-scroll";
import emailjs from '@emailjs/browser';

const Contact = () => {

  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_y6a3ifh', 'template_vwjv8gx', form.current, {
        publicKey: 'tFZodrfGWBhhAeMwP',
      })
      .then(
        () => {
          console.log('SUCCESS!');
          e.target.reset();
        },
        (error) => {
          console.log('FAILED...', error.text);
        },
      );
  };

  return (
    <Element className="contact">

      <div className="contact-header">
        <h2 className="contact-heading">
          GET IN TOUCH
        </h2>
      </div>

      <form className="form" ref={form} onSubmit={sendEmail}>
        <div className="form-upper">
          <div className="form-upper-input">
            <label for="user_name">Name</label>
            <input id="user_name" className="input name" type="text" required />
          </div>
          <div className="form-upper-input">
            <label>Email</label>
            <input className="input email" type="email" name="user_email" required />
          </div>
        </div>
        <label>Message</label>
        <textarea className="input message" name="message" required />
        <input className="submit-btn" type="submit" value="Send message" />
      </form>
    </Element>
  )
}

export default Contact;