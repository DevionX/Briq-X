"use client";
import { IconArrow } from "@/components/Icons";
import styles from "./programs.module.css";

export default function ApplyForm() {
  return (
    <form className={styles.applyForm} onSubmit={(e) => e.preventDefault()}>
      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label htmlFor="p-name" className={styles.label}>Full Name</label>
          <input id="p-name" type="text" className={styles.input} placeholder="Your name"/>
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="p-email" className={styles.label}>Email Address</label>
          <input id="p-email" type="email" className={styles.input} placeholder="you@startup.com"/>
        </div>
      </div>
      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label htmlFor="p-startup" className={styles.label}>Startup Name</label>
          <input id="p-startup" type="text" className={styles.input} placeholder="What are you building?"/>
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="p-track" className={styles.label}>Track</label>
          <select id="p-track" className={styles.select} defaultValue="">
            <option value="" disabled>Select a track</option>
            <option value="seed">Seed Track</option>
            <option value="build">Build Track</option>
            <option value="scale">Scale Track</option>
            <option value="deeptech">Deep Tech Residency</option>
            <option value="gateway">India Gateway</option>
          </select>
        </div>
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="p-desc" className={styles.label}>Describe your product in one sentence</label>
        <textarea id="p-desc" className={styles.textarea} rows={3} placeholder="We help real estate developers..."/>
      </div>
      <button type="submit" className={`btn btn-primary ${styles.submitBtn}`} id="programs-submit">
        Submit Application <IconArrow size={14}/>
      </button>
    </form>
  );
}
