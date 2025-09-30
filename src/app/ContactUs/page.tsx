import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Flipart - Contact Us",
  description: "Get in touch with Flipart for any inquiries.",
};

function ContactUs() {
  return (
    <div className="container mt-4">
      <h3>Contact Us</h3>
      <address>
        <p>
          <strong>Email:</strong>{" "}
          <a href="mailto:support@flipart.com">support@flipart.com</a>
        </p>
        <p>
          <strong>Phone:</strong>{" "}
          <a href="tel:+971123456789">+971 123 456 789</a>
        </p>
        <p>
          <strong>Address:</strong> 123 E-Shop Street, Dubai, UAE
        </p>
        <p>
          <strong>Business Hours:</strong> Sunday to Thursday – 9 AM to 6 PM
        </p>
      </address>
    </div>
  );
}

export default ContactUs;
