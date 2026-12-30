
import React from "react";
import "./Contact.css";

export default function Contact() {
  return (
    <section className="contact-page">
      <div className="contact-container">

        <div className="contact-heading">
          <h1>Contact Us</h1>
          <p>
            Get in touch with BioLogist Scientific Private Limited
            for product enquiries, collaborations, technical
            assistance, or business support.
          </p>
        </div>

        <div className="contact-grid">

          {/* CONTACT INFORMATION */}
          <div className="contact-info">
            <h2>Get in Touch</h2>

            <div className="contact-detail">
              <strong>Company Name</strong>
              <p>BioLogist Scientific Private Limited</p>
            </div>

            <div className="contact-detail">
              <strong>Email Address</strong>
              <a href="mailto:biologist.scientific@yahoo.com">
                biologist.scientific@yahoo.com
              </a>
            </div>

            <div className="contact-detail">
              <strong>Phone Numbers</strong>
              <a href="tel:+919315499796">
                +91 9315499796
              </a>
              <a href="tel:+919971979690">
                +91 9971979690
              </a>
            </div>

            <div className="contact-detail">
              <strong>Our Address</strong>
              <p>
                BioLogist Scientific Private Limited,
                <br />
                201/235C, Shanti Complex,
                <br />
                New Manglapuri Village, Sultanpur,
                <br />
                New Delhi, Delhi 110030, India
              </p>
            </div>
          </div>

          {/* GOOGLE MAP */}
          <div className="contact-map">
            <iframe
              title="BioLogist Scientific Private Limited Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.2750326277996!2d77.16911649999999!3d28.50137185!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1e40568131b5%3A0x68e1c7d09bf76194!2sNew%20Manglapuri%2C%20Sultanpur%2C%20New%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1767180241335!5m2!1sen!2sin"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
