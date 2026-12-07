import { ArrowUpRight, FileText, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { profileData } from "@/data/profile";
import { isContactConfigured } from "@/lib/server/contact-delivery";
import { ContactForm } from "./ContactForm";
import { CopyEmail } from "./CopyEmail";
import styles from "./contact.module.css";

export function Contact() {
  const email = profileData.contactEmail;
  const mailto = "mailto:" + email;
  const profiles = profileData.socials.filter(({ name }) => name === "GitHub" || name === "LinkedIn");

  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-title" data-watcher-clearance>
      <div className={"site-container " + styles.inner}>
        <div className={styles.opening}>
          <p className={styles.kicker}>Connections</p>
          <h2 id="contact-title">Let&rsquo;s build <em>something together.</em></h2>
          <ul className={styles.context}>
            <li><MapPin size={15} aria-hidden="true" />{profileData.location}</li>
            {profileData.status.available && <li><i aria-hidden="true" />{profileData.status.text}</li>}
          </ul>
        </div>
        <div className={styles.details}>
          <a className={styles.email} href={mailto}>{email}</a>
          <div className={styles.actions}>
            <a className="ui-button ui-button-primary" href={mailto}><Mail size={16} aria-hidden="true" />Email directly</a>
            <CopyEmail email={email} />
          </div>
          <ul className={styles.profiles} aria-label="Profiles and résumé">
            {profiles.map(({ name, url }) => {
              const Icon = name === "GitHub" ? Github : Linkedin;
              return <li key={name}><a href={url}><Icon size={16} aria-hidden="true" />{name}<ArrowUpRight size={13} aria-hidden="true" /></a></li>;
            })}
            <li><a href={profileData.resumeUrl}><FileText size={16} aria-hidden="true" />Résumé</a></li>
          </ul>
        </div>
        <ContactForm configured={isContactConfigured()} />
      </div>
    </section>
  );
}
