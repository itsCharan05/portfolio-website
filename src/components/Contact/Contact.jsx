import React from "react";
import "./Contact.scss";
import { phonenumber, email } from "../../constants/contactConstants";

export default function Contact() {
    return (
        <section className="contact" id="contact">
            <div className="contact_bg" aria-hidden="true"></div>

            <div className="contact-header">
                <p className="contact-sub-heading">06. Contact</p>
                <h2>GET IN TOUCH</h2>
                <p className="contact-description">
                    I'm always open to discussing product ideas, creative strategies, or potential collaborations. Actively looking for summer internships. 
                </p>
            </div>

            <div className="contact_container">
                <div className="contact_left">
                    <h2 className="contact_title">
                        Let's build <br />
                        something <br />
                        <span className="contact_titleAccent">impactful.</span>
                    </h2>

                    <p className="contact_desc">
                        Actively seeking summer internship opportunities. Feel free to reach out if you have a project in mind or just want to say hi! I'm always open discussing product ideas, creative strategies, or potential collaborations. 
                    </p>

                    <div className="contact_info">
                        <a href={`mailto:${email}`} className="contact_email">
                            {email}
                        </a>
                        <div className="contact_phone">{phonenumber}</div>
                    </div>
                </div>

                <div className="contact_card">
                    <form action="https://formspree.io/f/mojynrnj" className="contact_form" method="POST" onKeyDownCapture={(e) => {
                        const isField = e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement || e.target.isContentEditable;

                        if(!isField && e.key === " ") e.stopPropagation();
                    }}
                    >
                        <input type="hidden" name="_subject" value="Portfolio Contact" />
                        <input type="text" name="_gotcha" style={{display:"none"}} tabIndex="-1" autoComplete="off" />

                        <label htmlFor="" className="field">
                            <span className="field_label">NAME</span>
                            <input className="field_label" name="name" required autoComplete="name" />
                        </label>

                        <label htmlFor="" className="field">
                            <span className="field_label">EMAIL</span>
                            <input className="field_input" type="email" name="email" placeholder="you@example.com" required autoComplete="email" />
                        </label>

                        <label htmlFor="" className="field">
                            <span className="field_label">MESSAGE</span>
                            <textarea className="field_textarea" name="message" placeholder="Reaching out about a job or internship? Share role details + timeline..." rows={5} required  />
                        </label>

                        <button className="contact_btn" type="submit">
                            SEND MESSAGE
                        </button>
                    </form>
                </div>
            </div>

            <div className="contact_footer">
                <div className="contact_footerInner">
                    <div className="contact_copyright">
                        &copy; {new Date().getFullYear()} APPROX Coding. All rights reserved.
                    </div>

                    <div className="contact_links">
                        <a href="https://www.linkedin.com/in/charanpreet-singh-347082328/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                        >
                            LinkedIn
                        </a>
                        <a href="https://github.com/itsCharan05"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                        >
                            GitHub
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}