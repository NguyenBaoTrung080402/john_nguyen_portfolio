"use client";

import { useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { motion } from "framer-motion";
import styles from "@/src/creator/creator.module.css";

const CreatorCaseStudy: ICreatorCaseStudyComponent<ICreatorCaseStudyProps> = (
  props,
) => {
  const { project } = props;
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <motion.article
      className={styles.project}
      whileHover={{ y: -7 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
    >
      <motion.button
        type="button"
        className={styles.projectButton}
        whileTap={{ scale: 0.98 }}
        onClick={() => dialogRef.current?.showModal()}
        aria-label={`Xem case study: ${project.title}`}
      >
        <div className={`${styles.projectCover} ${styles[project.id]}`}>
          <span className={styles.coverLabel}>{project.format}</span>
          <strong>
            {project.cover}
            {project.id === "can-goc-ton-dan" && (
              <small>m² · không gian để kể</small>
            )}
          </strong>
          <span className={styles.coverBottom}>
            {project.detail}
            <ArrowUpRight size={24} />
          </span>
        </div>
        <div className={styles.projectMeta}>
          <span>{project.category}</span>
          <span>
            Xem case study <ArrowUpRight size={15} />
          </span>
        </div>
        <h3>{project.title}</h3>
      </motion.button>
      <div className={styles.tags}>
        {project.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      <dialog
        ref={dialogRef}
        className={styles.dialog}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        aria-labelledby={`${project.id}-title`}
      >
        <div className={styles.dialogInner}>
          <div className={styles.dialogTop}>
            <span>PROJECT NOTES / {project.category}</span>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Đóng case study"
              autoFocus
            >
              <X size={23} />
            </button>
          </div>
          <h2 id={`${project.id}-title`}>{project.title}</h2>
          <p className={styles.dialogSubtitle}>{project.detail}</p>
          <div className={styles.tags}>
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <h3>Bài toán</h3>
          <p>{project.brief}</p>
          <h3>Cách triển khai</h3>
          <p>{project.approach}</p>
          <h3>Đầu ra</h3>
          <p>{project.deliverables}</p>
          <p className={styles.projectNote}>
            Tóm tắt dự án theo CV. Video gốc và số liệu hiệu quả chưa được đính
            kèm.
          </p>
        </div>
      </dialog>
    </motion.article>
  );
};

export { CreatorCaseStudy };
