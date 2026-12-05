import { Label, ButtonLink } from "@/components/ui/Editorial";
import { profileData } from "@/data/profile";
import { isContactConfigured } from "@/lib/server/contact-delivery";
import { ContactForm } from "./ContactForm";
import styles from "./contact.module.css";

export function Contact() {
  const email = "mailto:" + profileData.contactEmail;
  return (
    <section id="contact" className="site-container editorial-section" aria-labelledby="contact-title" data-watcher-clearance>
      <div className={styles.panel}>
        <div>
          <Label>Contact</Label>
          <h2 id="contact-title" className="editorial-display">Let&rsquo;s <em>talk.</em></h2>
          {profileData.status.available && <p>{profileData.status.text}</p>}
        </div>
        <div className={styles.details}>
          <a className={styles.email} href={email}>{profileData.contactEmail}</a>
          <div className="editorial-actions">
            <ButtonLink href={email}>Email directly</ButtonLink>
            {profileData.socials.filter(({ name }) => name !== "Email").map(({ name, url }) => (
              <a key={name} className="ui-link" href={url}>{name}</a>
            ))}
          </div>
        </div>
        <ContactForm configured={isContactConfigured()} />
      </div>
    </section>
  );
}
