"use client";

import { useState } from "react";
import styles from "./page.module.css";

const documents = [
  { id: "implementation", title: "Справка о внедрении", file: "/assets/sql-platform/irkutsk-aviation-college-sql-platform-implementation-certificate.pdf" },
  { id: "review", title: "Отзыв на дипломный проект", file: "/assets/sql-platform/irkutsk-aviation-college-sql-platform-project-review.pdf" },
] as const;

export default function DocumentViewer() {
  const [activeId, setActiveId] = useState<(typeof documents)[number]["id"]>("implementation");
  const activeDocument = documents.find((document) => document.id === activeId) ?? documents[0];

  return (
    <div className={styles.documentViewer}>
      <div className={styles.documentToolbar}>
        <div className={styles.documentTabs} role="tablist" aria-label="Документы проекта">
          {documents.map((document) => <button key={document.id} type="button" role="tab" aria-selected={document.id === activeId} className={document.id === activeId ? styles.activeTab : undefined} onClick={() => setActiveId(document.id)}>{document.title}</button>)}
        </div>
        <a className={styles.fullscreenLink} href={activeDocument.file} target="_blank" rel="noopener noreferrer">На весь экран <span>↗</span></a>
      </div>
      <iframe key={activeDocument.id} className={styles.documentFrame} src={`${activeDocument.file}#view=FitH`} title={activeDocument.title} />
    </div>
  );
}
