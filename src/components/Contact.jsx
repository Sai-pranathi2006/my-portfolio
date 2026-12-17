
export default function Contact() {
  return (
    <section id="contact">
      <h2>Contact Me</h2>
      <p>I'd love to hear from you!</p>

      <div className="card">
        <h3>Get in Touch</h3>

        <p>
          Email:{" "}
          <a href="mailto:nichhanametlasaipranathi@gmail.com">
            nichhanametlasaipranathi@gmail.com
          </a>
        </p>

        <p>
          GitHub:{" "}
          <a
            href="https://github.com/Sai-pranathi2006"
            target="_blank"
            rel="noreferrer"
          >
            Sai-pranathi2006
          </a>
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Thank you for contacting me!");
          }}
        >
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="5" required />
          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}
