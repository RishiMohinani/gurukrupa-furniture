import { useState } from 'react'
import { B, Header, Footer } from './App.jsx'
import { SERVICE_PAGES } from './services.js'

// Shared frame for simple text pages: header, breadcrumb, h1, content, footer with the enquiry form.
function TextPage({ crumb, title, children }) {
  const [type, setType] = useState('')
  return (
    <>
      <Header pickType={setType} base="/" />
      <main id="main" className="sec page-top">
        <div className="wrap text-page">
          {crumb && (
            <nav aria-label="Breadcrumb" className="crumbs">
              <a href="/">Home</a> <span aria-hidden="true">/</span> <span aria-current="page">{crumb}</span>
            </nav>
          )}
          <h1>{title}</h1>
          {children}
        </div>
      </main>
      <Footer type={type} setType={setType} base="/" />
    </>
  )
}

// Keep this true to what the site and server actually do (client/src/main.jsx, server/index.js).
export const PRIVACY_UPDATED = '3 December 2026'
export function PrivacyPolicy() {
  return (
    <TextPage crumb="Privacy policy" title="Privacy policy">
      <p>Last updated: {PRIVACY_UPDATED}</p>
      <p>This policy explains what information {B.name} collects through this website, why, and what you can ask us to do with it.</p>

      <h2>What we collect</h2>
      <p>When you send an enquiry through the form on this website, we collect the details you type in: your name, phone number, email address, enquiry type, location, message and any reference photo link.</p>
      <p>We do not ask for payment details, and you do not need an account to use this website.</p>

      <h2>How we use it</h2>
      <p>We use your enquiry only to reply to you, discuss your requirements, prepare a quote and carry out your order. We do not sell your details or share them with other businesses for their marketing.</p>

      <h2>Where it is stored</h2>
      <p>Enquiries are saved in our database so we can follow up, and a copy is emailed to us. We use these service providers to run the website, and they process data on our behalf:</p>
      <ul className="ticks">
        <li>Vercel, which hosts this website</li>
        <li>Render, which runs the server that receives the enquiry form</li>
        <li>MongoDB Atlas, which stores enquiries</li>
        <li>Resend, which emails each enquiry to us</li>
      </ul>
      <p>To protect the form from spam, our server briefly uses your IP address to limit how many enquiries can be sent in a short time. It is not saved with your enquiry.</p>

      <h2>Analytics and cookies</h2>
      <p>This website does not use advertising cookies. We may use Google Analytics to understand how visitors use the website, such as which pages are viewed and whether an enquiry was sent. Google Analytics uses cookies and processes data as described in <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google’s privacy policy</a>. You can block these cookies in your browser settings.</p>

      <h2>How long we keep it</h2>
      <p>We keep enquiries for as long as we need them to deal with your request and any order that follows, and for any period required by law. You can ask us to delete your enquiry at any time.</p>

      <h2>Your choices</h2>
      <p>You can ask us to see, correct or delete the information you sent us, or stop contacting you. To do this, contact us using the details below.</p>

      <h2>Contact us</h2>
      <p>
        {B.name}<br />
        {B.address}<br />
        Phone / WhatsApp: <a href={`tel:+${B.phone}`}>+91 97245 16312</a><br />
        Email: <a href={`mailto:${B.email}`}>{B.email}</a>
      </p>

      <h2>Changes to this policy</h2>
      <p>If we change how we handle your information, we will update this page and the date at the top.</p>
    </TextPage>
  )
}

export function NotFound() {
  return (
    <TextPage title="Sorry, we could not find that page">
      <p>The page may have moved, or the link may be mistyped. These pages may help:</p>
      <ul className="more-links">
        <li><a href="/">Home: {B.name}</a></li>
        {SERVICE_PAGES.map((s) => <li key={s.slug}><a href={`/${s.slug}`}>{s.name} in {B.city}</a></li>)}
        <li><a href="/#gallery">Design ideas and videos</a></li>
        <li><a href="#contact">Request a quote</a></li>
      </ul>
    </TextPage>
  )
}
