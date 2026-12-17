"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowDownToLine, ArrowUpRight, AudioLines, Camera, Clapperboard, Code2, Mail, MapPin, Scissors, Sparkles } from "lucide-react";
import { CREATOR_CAPABILITIES, CREATOR_FILTERS, CREATOR_PROCESS, CREATOR_PROFILE, CREATOR_PROJECTS } from "@/utils/constants/creator";
import { CreatorCaseStudy } from "@/src/creator/CreatorCaseStudy";
import styles from "@/src/creator/creator.module.css";

const CreatorView: ICreatorViewComponent<ICreatorViewProps> = (props) => {
  void props;
  const [state, setState] = useState<ICreatorViewState>({ activeFilter: "Tất cả" });
  const projects = CREATOR_PROJECTS.filter((project) => state.activeFilter === "Tất cả" || project.category === state.activeFilter);

  const handleModeChange = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    window.setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }, 80);
  };

  return (
    <div className={styles.studio} lang="vi" id="creator-top">
      <header className={styles.header}>
        <Link href="/creator" className={styles.brand} aria-label="Nguyễn Bảo Trung — Content Creator"><span className={styles.brandMark}>bt<span>®</span></span><span>BẢO TRUNG<span>CONTENT & VISUAL STORIES</span></span></Link>
        <nav className={styles.nav} aria-label="Điều hướng portfolio"><a href="#creator-work">Dự án</a><a href="#creator-about">Về mình</a><a href="#creator-contact">Liên hệ <ArrowUpRight size={15} /></a></nav>
        <div className={styles.modeSwitch} aria-label="Chọn portfolio"><Link href="/" onClick={handleModeChange}><Code2 size={14} />Developer</Link><Link href="/creator" onClick={handleModeChange} aria-current="page"><Clapperboard size={14} />Creator</Link></div>
      </header>

      <motion.section className={`${styles.hero} ${styles.reveal}`} aria-labelledby="creator-heading" initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}>
        <motion.div className={styles.heroCopy} variants={{ hidden: { opacity: 0, x: -24 }, visible: { opacity: 1, x: 0, transition: { duration: 0.65 } } }}>
          <span className={styles.eyebrow}><span className={styles.dot} /> CONTENT CREATOR · VIDEO EDITOR</span>
          <h1 id="creator-heading">Biến điều<br />bình thường thành<br /><span>chuyện đáng xem.</span></h1>
          <p>Mình là <strong>Bảo Trung</strong> — viết nội dung, cầm máy và dựng video. Từ một brief còn nhiều khoảng trống đến một câu chuyện có hook, có nhịp và có lý do để người xem ở lại.</p>
          <div className={styles.heroActions}><a href="#creator-work" className={styles.primary}>Xem mình đã làm gì <ArrowUpRight size={19} /></a><a href={CREATOR_PROFILE.cv} download className={styles.textLink}>Tải CV <ArrowDownToLine size={17} /></a></div>
          <div className={styles.heroLocation}><MapPin size={14} /> {CREATOR_PROFILE.location}<span>Ý tưởng từ đời thực. Nội dung có cá tính.</span></div>
        </motion.div>
        <motion.div className={styles.heroVisual} aria-label="Minh họa quy trình sáng tạo video, sử dụng ảnh Đà Nẵng làm bối cảnh" variants={{ hidden: { opacity: 0, scale: 0.94 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.8 } } }}>
          <div className={styles.visualGrid} />
          <div className={styles.noteTop}><Sparkles size={16} /> Một ý tưởng. Nhiều cách kể.</div>
          <div className={styles.scriptNote}><span>SCRIPT NOTE / 001</span><strong>3 giây đầu,<br />kể gì cho cuốn?</strong><div /><p>Hook → Câu chuyện → Hành động</p><span className={styles.handArrow}>↘</span></div>
          <div className={`${styles.phone} ${styles.floatSlow}`}>
            <Image src="/caurong.png" alt="Cầu Rồng và thành phố Đà Nẵng lúc hoàng hôn" fill priority sizes="(max-width: 600px) 220px, 260px" />
            <div className={styles.phoneOverlay} />
            <div className={styles.recording}><span /> ĐÀ NẴNG, QUA GÓC NHÌN MÌNH <Camera size={14} /></div>
            <div className={styles.viewfinder} />
            <div className={styles.phoneCaption}><span>LOCAL STORIES / 9:16</span><strong>Chuyện hay<br />ở ngay đây.</strong><p>Bắt đầu từ một góc nhìn khác.</p></div>
            <div className={styles.phoneFooter}><AudioLines size={17} /><span>original voice · Bảo Trung</span><span>↗</span></div>
          </div>
          <div className={styles.editBadge}><Scissors size={19} /><span>Từ ý tưởng<br /><strong>đến khung hình.</strong></span></div>
          <div className={`${styles.timeline} ${styles.floatGentle}`}><div><span><Clapperboard size={13} /> THE CREATIVE CUT</span><span>00:00 / 00:03</span></div><div className={styles.tracks}><span>HOOK</span><span>STORY</span><span>CTA</span></div><div className={styles.waveform} /><span className={styles.playhead} /></div>
          <span className={styles.visualCaption}>STORYBOARD MINH HỌA · KHÔNG PHẢI VIDEO DỰ ÁN</span>
        </motion.div>
      </motion.section>

      <div className={`${styles.disciplineStrip} ${styles.reveal}`}><span>Nghĩ như người kể chuyện.</span><span>Viết có mục đích.</span><span>Dựng có nhịp.</span><span>Làm cùng AI. <Sparkles size={17} /></span></div>

      <motion.section className={`${styles.section} ${styles.reveal}`} id="creator-work" aria-labelledby="work-heading" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.55 }}>
        <div className={styles.sectionHeading}><div><span className={styles.eyebrow}>MY CONTENT METHOD / CÁCH MÌNH LÀM CONTENT</span><h2 id="work-heading">Một nội dung tốt<br />đi qua ba chặng.</h2></div><p>Từ lúc nhận brief đến khi nội dung được xuất bản, mình luôn đi qua một quy trình rõ ràng để ý tưởng dễ hiểu, dễ triển khai và có thể cải thiện.</p></div>
        <div className={styles.workToolbar}><div className={styles.filters} role="group" aria-label="Lọc dự án">{CREATOR_FILTERS.map((filter) => <button key={filter} type="button" aria-pressed={state.activeFilter === filter} onClick={() => setState((previousState) => ({ ...previousState, activeFilter: filter }))}>{filter}</button>)}</div><span aria-live="polite">{projects.length} dự án</span></div>
        <motion.div layout className={styles.projectGrid}>
          <AnimatePresence mode="popLayout">
            {projects.map((project, index) => (
              <motion.div key={project.id} layout initial={{ opacity: 0, y: 18, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.97 }} transition={{ duration: 0.35, delay: index * 0.08 }}>
                <CreatorCaseStudy project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        <p className={styles.workNote}>Ba case study mô tả cách mình tư duy và triển khai content; phần hình ảnh được thiết kế minh họa cho portfolio.</p>
      </motion.section>

      <section className={`${styles.section} ${styles.about} ${styles.reveal}`} id="creator-about" aria-labelledby="about-heading">
        <div className={styles.aboutIntro}><span className={styles.eyebrow}>THE PERSON BEHIND THE CONTENT</span><h2 id="about-heading">Hiểu người xem.<br />Kể bằng chất riêng.</h2><p>Mình thích bắt đầu từ một câu hỏi thật: người xem đang tò mò điều gì, đang gặp vấn đề gì và đâu là cách nói khiến họ muốn nghe tiếp.</p><p>Nền tảng 3 năm lập trình giúp mình dùng AI và công cụ tự động hóa linh hoạt hơn trong công việc sáng tạo.</p><div className={styles.education}><span>HỌC VẤN</span><strong>Cử nhân Công nghệ thông tin</strong><span>Đại học FPT · 2020–2024</span></div><a href={CREATOR_PROFILE.cv} download className={styles.textLink}>Xem đầy đủ kinh nghiệm trong CV <ArrowDownToLine size={17} /></a></div>
        <div className={styles.capabilities}>{CREATOR_CAPABILITIES.map((item, index) => <article key={item.title}><span className={styles.capabilityIcon}>{index === 0 ? <Sparkles /> : index === 1 ? <Clapperboard /> : index === 2 ? <Camera /> : <Code2 />}</span><div><h3>{item.title}</h3><p>{item.text}</p><span className={styles.toolLabel}>{item.tools}</span></div></article>)}</div>
      </section>

      <section className={`${styles.section} ${styles.reveal}`} aria-labelledby="process-heading"><div className={styles.sectionHeading}><div><span className={styles.eyebrow}>TỪ BRIEF ĐẾN BÀI ĐĂNG</span><h2 id="process-heading">Một quy trình, trọn câu chuyện.</h2></div><ArrowDown className={styles.processArrow} size={34} /></div><div className={styles.process}>{CREATOR_PROCESS.map((step, index) => <article key={step.title} style={{ animationDelay: `${index * 100}ms` }}><span>0{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p></article>)}</div></section>

      <section className={`${styles.contact} ${styles.reveal}`} id="creator-contact" aria-labelledby="contact-heading"><div><span className={styles.eyebrow}>LET’S MAKE SOMETHING WORTH WATCHING</span><h2 id="contact-heading">Bạn có brief.<br />Mình có ý tưởng.</h2><p>Kết nối với mình về cơ hội Content Creator,<br />Social Content hoặc quay dựng video ngắn.</p><a className={styles.contactButton} href={`mailto:${CREATOR_PROFILE.email}`}>Cùng kể chuyện nhé <ArrowUpRight size={21} /></a></div><div className={styles.contactDetails}><span>LIÊN HỆ TRỰC TIẾP</span><a href={`mailto:${CREATOR_PROFILE.email}`}><Mail size={18} />{CREATOR_PROFILE.email}</a><a href={`tel:${CREATOR_PROFILE.phone}`}>{CREATOR_PROFILE.phoneLabel} <ArrowUpRight size={18} /></a><span><MapPin size={15} />{CREATOR_PROFILE.location}</span><a href={CREATOR_PROFILE.cv} download>Tải CV của mình <ArrowDownToLine size={17} /></a></div></section>
      <footer className={styles.footer}><span>© {new Date().getFullYear()} {CREATOR_PROFILE.name} · Made with ideas & a little code.</span><a href="#creator-top">Về đầu trang ↑</a><Link href="/">Khám phá Developer mode <Code2 size={15} /></Link></footer>
    </div>
  );
};

export { CreatorView };
