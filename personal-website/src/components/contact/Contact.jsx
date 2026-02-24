import { useRef, useState } from "react";
import "./Contact.css";
import emailjs from "@emailjs/browser";

function Contact() {
  const form = useRef();
  const [status, setStatus] = useState(null);

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
      .sendForm("service_sr3owpu", "template_czj60tr", form.current, {
        publicKey: "qFeQBxKjp2qsBujyy",
      })
      .then(
        () => {
          setStatus(true);
          form.current.reset();
        },
        (error) => {
          setStatus(false);
        }
      );
  };
  return (
    <>
      <div className="contactDiv">
        <form className="contactForm" ref={form} onSubmit={sendEmail}>
          <input
            placeholder="Name"
            className="name"
            type="text"
            name="name"
            required
          />
          <input
            placeholder="Email"
            className="email"
            type="text"
            name="email"
            required
          />
          <input
            placeholder="Subject"
            className="subject"
            name="subject"
            type="text"
            required
          />
          <textarea
            placeholder="Message"
            className="message"
            name="message"
            cols="30"
            rows="10"
            required
          ></textarea>
          <button className="contactSendButton" type="submit">
            Send
          </button>
          {status === true && (
            <div className="popup success">
              Thank you. Your message has been sent.
            </div>
          )}

          {status === false && (
            <div className="popup error">Something went wrong.</div>
          )}
        </form>
      </div>
    </>
  );
}
export default Contact;
