"use client";

import { useMemo, useState } from "react";
import { useLanguage } from "./languageProvider";
import type { SectionKey } from "../i18n/translations";
import styles from "./experienceTabs.module.css";

const sectionOrder: SectionKey[] = ["oi", "developper", "language"];

export default function ExperienceTabs() {
  const { resource } = useLanguage();
  const [activeSection, setActiveSection] = useState<SectionKey>("oi");

  const sections = resource.home.sections;
  const currentSection = sections[activeSection];

  const totalItems = useMemo(
    () =>
      sectionOrder.reduce(
        (sum, sectionKey) => sum + sections[sectionKey].timeline.length,
        0
      ),
    [sections]
  );

  return (
    <main className={styles.pageWrap}>
      <section className={styles.panel}>
        <header className={styles.heroHeader}>
          <h1 className={styles.pageTitle}>
            {resource.home.title}
          </h1>
          <p className={styles.pageDescription}>
            {resource.home.description}
          </p>
          <p className={styles.totalItems}>
            {totalItems} {resource.home.totalItemsLabel}
          </p>
        </header>

        <div
          role="tablist"
          aria-label={resource.home.tablistAriaLabel}
          className={styles.tabList}
        >
          {sectionOrder.map((sectionKey) => {
            const section = sections[sectionKey];
            const isActive = activeSection === sectionKey;

            return (
              <button
                key={sectionKey}
                type="button"
                role="tab"
                id={`tab-${sectionKey}`}
                aria-controls={`panel-${sectionKey}`}
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveSection(sectionKey)}
                className={`${styles.tabButton} ${
                  isActive ? styles.tabButtonActive : ""
                }`}
              >
                <span>{section.label}</span>
                <span className={styles.tabCount}>
                  {section.timeline.length}
                </span>
              </button>
            );
          })}
        </div>

        <article
          id={`panel-${activeSection}`}
          aria-labelledby={`tab-${activeSection}`}
          role="tabpanel"
          className={styles.panelBody}
        >
          <h2 className={styles.sectionTitle}>
            {currentSection.title}
          </h2>

          <ol className={styles.timelineList}>
            {currentSection.timeline.map((item, idx) => (
              <li
                key={`${activeSection}-${idx}`}
                className={styles.timelineItem}
              >
                <span className={styles.itemIndex}>
                  {idx + 1}
                </span>
                <p className={styles.itemText}>{item}</p>
              </li>
            ))}
          </ol>
        </article>
      </section>
    </main>
  );
}
