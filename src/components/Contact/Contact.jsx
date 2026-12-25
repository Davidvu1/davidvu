import React from 'react'
import './Contact.css'

const emails = [
  { label: 'School', address: 'david.vu@mail.utoronto.ca' },
  { label: 'Personal', address: 'davidvu1021@gmail.com' },
]

const Contact = () => {
  return (
    <div className="contact">
      <div className="contact-inner">
        <h2>Contact Me</h2>
        <dl className="contact-list">
          {emails.map(({ label, address }) => (
            <div key={label}>
              <dt className="contact-label">{label}</dt>
              <dd>
                <a href={`mailto:${address}`} className="contact-email">{address}</a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}

export default Contact
