import { useEffect, useState } from 'react'
import GradientASCII from './GradientASCII.jsx'
import Antigravity from './Antigravity.jsx'
import IntroLoader from './IntroLoader.jsx'
import { assetUrl } from './publicPath.js'

const navItems = [
  ['首页', 'home'],
  ['个人经历', 'about'],
  ['精选项目', 'projects'],
  ['我的技能', 'cases'],
]

const featuredProjects = [
  {
    index: '01',
    label: 'AIGC SHORT FILM',
    title: 'AI 影像创作与短视频包装',
    desc: '从素材生成、镜头节奏、调色到字幕与音频混音，完成 1-3 分钟短视频的全流程制作。',
    meta: ['AI 素材', '剪辑包装', '调色混音'],
    visual: 'visual-aigc',
    image: assetUrl('erlang-shen-cover.png'),
    shareUrl: 'https://pan.baidu.com/s/1DWNUbZ-sZyd25iTCt_L2og?pwd=lja1',
    extractionCode: 'lja1',
  },
  {
    index: '02',
    label: 'E-COMMERCE VIDEO',
    title: '电商短视频精剪',
    desc: '从视频排版、视频节奏、字幕、音效与背景音乐，完成 1-2 分钟电商短视频的全流程制作。',
    meta: ['视频排版', '节奏精剪', '字幕音效'],
    visual: 'visual-campus',
    image: assetUrl('product-video-02-cover.png'),
    shareUrl: 'https://pan.baidu.com/s/1WWy0sqrKVuVK7MReJWDbZA?pwd=lja1',
    extractionCode: 'lja1',
  },
]

const cases = [
  {
    tag: '01 / AIGC',
    en: 'GENERATE',
    title: 'AI视频生成',
    subtitle: '根据脚本拆解镜头，运用 AI 生成画面素材，并完成统一风格与动态衔接。',
    stat: 'AI WORKFLOW',
    visual: 'case-aigc',
    image: assetUrl('ai-video-01-cover.png'),
    shareUrl: 'https://pan.baidu.com/s/1-YH_V-egWG2qmXUJKYMOnw?pwd=lja1',
    extractionCode: 'lja1',
  },
  {
    tag: '02 / PRODUCT',
    en: 'SELLING',
    title: '电商好物带货',
    subtitle: '突出产品卖点与使用场景，用节奏、字幕和细节特写提升种草与转化效率。',
    stat: 'PRODUCT VIDEO',
    visual: 'case-design',
    image: assetUrl('product-video-01-cover.png'),
    shareUrl: 'https://pan.baidu.com/s/1sM-fAvDpNEb2EahnZSg3xg?pwd=lja1',
    extractionCode: 'lja1',
  },
  {
    tag: '03 / TALKING',
    en: 'NARRATIVE',
    title: '口播视频',
    subtitle: '梳理口播逻辑与信息层级，通过删减停顿、字幕强调和画面包装保持观看节奏。',
    stat: 'TALKING HEAD',
    visual: 'case-rhythm',
    image: assetUrl('talking-head-01-cover.jpg'),
    shareUrl: 'https://pan.baidu.com/s/1ITSDylNcz88UWYwFaqUobw?pwd=lja1',
    extractionCode: 'lja1',
  },
  {
    tag: '04 / FEED ADS',
    en: 'CONVERSION',
    title: '电商信息流',
    subtitle: '围绕前三秒吸引力、核心利益点与行动引导，制作结构清晰的转化型短视频。',
    stat: 'PERFORMANCE AD',
    visual: 'case-color',
    image: assetUrl('feed-ad-sea-salt-cracker-cover.png'),
    shareUrl: 'https://pan.baidu.com/s/1mJe6qwK4y59WCCwzeMncrA?pwd=lja1',
    extractionCode: 'lja1',
  },
]

const Arrow = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 19 19 5M8 5h11v11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const Logo = () => (
  <a className="brand" href="#home" aria-label="林继安作品集首页">
    <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
    <span className="brand-name">LIN JIAN<br /><b>VISUAL</b></span>
  </a>
)

function CoverVisual({ type, big = false }) {
  return (
    <div className={`cover-visual ${type} ${big ? 'cover-visual-big' : ''}`} aria-hidden="true">
      <div className="frame-corners" />
      <span className="visual-code">REC · 00:{big ? '24:08' : '08:16'}</span>
      <span className="visual-focus" />
      <div className="visual-orbit"><i /><i /></div>
      <div className="visual-bars"><i /><i /><i /><i /><i /></div>
      <span className="visual-caption">MOTION / STORY / CUT</span>
    </div>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-shell">
        <Logo />
        <nav className="desktop-nav" aria-label="主要导航">
          {navItems.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <a className="contact-pill desktop-contact" href="#contact">联系我们 <Arrow size={15} /></a>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-label="打开导航" aria-expanded={open}>
          <span /><span />
        </button>
      </div>
      <div className={`mobile-panel ${open ? 'is-open' : ''}`}>
        {navItems.map(([label, id], index) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}><span>0{index + 1}</span>{label}</a>
        ))}
        <a href="#contact" onClick={() => setOpen(false)}>联系我们 <Arrow /></a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-media" aria-hidden="true">
        <video autoPlay muted loop playsInline preload="metadata">
          <source src="https://videos.pexels.com/video-files/3130284/3130284-hd_1920_1080_30fps.mp4" type="video/mp4" />
        </video>
        <div className="hero-motion-fallback"><i /><i /><i /></div>
        <div className="hero-shade" />
        <div className="hero-gridlines" />
      </div>

      <div className="hero-inner layout-shell">
        <div className="hero-topline">
          <span className="availability"><i /> AVAILABLE FOR INTERNSHIP</span>
          <span>LIN JIAN · 2026</span>
        </div>
        <div className="hero-copy">
          <div className="hero-stage">
            <span className="stage-label stage-label-left">VIDEO / EDIT / STORY</span>
            <span className="stage-label stage-label-right">VISUAL<br />CREATOR</span>
            <h1 className="hero-title" aria-label="Visual Editor">
              <span className="hero-script">Visual</span>
              <span className="hero-display">EDITOR</span>
              <span className="hero-asterisk">✳</span>
            </h1>
            <div className="stage-progress" aria-hidden="true"><b /><i /><i /><i /><i /><i /></div>
          </div>
          <div className="hero-bottom grid-12">
            <p><strong>把每一帧，剪成有情绪的故事。</strong><br />视频拍剪实习生 / AIGC 影像创作者</p>
            <a className="showreel-link" href="#projects">
              <span className="play-dot">▶</span>
              <span><small>SCROLL TO EXPLORE</small>查看精选作品</span>
            </a>
          </div>
        </div>
      </div>
      <span className="hero-index">01 / 05</span>
    </section>
  )
}

function SectionHeading({ number, eyebrow, title, description }) {
  return (
    <div className="section-heading grid-12 reveal">
      <span className="section-number">{number}</span>
      <div className="section-title-wrap">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function About() {
  return (
    <section className="section section-about" id="about">
      <div className="about-ascii" aria-hidden="true">
        <GradientASCII
          colors={['#b558ef', '#b85ed3', '#f56cf6', '#f371fe']}
          shape="horizon"
          characters=" =+xX0S8#@"
          cellSize={18}
          density={0.8}
          glyphOpacity={0.78}
          gradientOpacity={0.64}
          glow={0.1}
          depthOfField={0.06}
          flicker={0.16}
          softness={0.58}
          scale={0.6}
          flow={0.5}
          speed={0.52}
          grain={0.04}
          variation={2}
          mouseInteraction
          scrambleRadius={0.09}
          clickEffect="wave"
          dpr={1.5}
        />
      </div>
      <div className="layout-shell">
        <SectionHeading
          number="01"
          eyebrow="ABOUT & EXPERIENCE"
          title={<>不只会剪，<br />也懂内容为什么有效。</>}
          description="从校园内容到 AIGC 短视频，我习惯先理解信息，再决定镜头、节奏与情绪。"
        />

        <div className="about-grid grid-12">
          <figure className="portrait-card reveal">
            <img src={assetUrl('portrait.png')} alt="林继安个人头像" />
            <figcaption><span>LIN JIAN</span><span>20 Y/O</span></figcaption>
          </figure>

          <div className="bio reveal">
            <p className="lead">你好，我是林继安，一名正在寻找机会的<span>视频拍剪实习生</span>。</p>
            <p>网感强、节奏感好，长期关注抖音、小红书等平台的热门内容与剪辑风格。能快速拆解爆款结构，并把它落实到选题、脚本与成片中。</p>
            <p>熟悉剪映、Premiere Pro、Photoshop 与 AI 工具，能独立完成 1-3 分钟短视频从素材到成片的全流程输出。</p>
            <a className="text-link" href={assetUrl('lin-jian-resume.pdf')} target="_blank" rel="noreferrer">查看完整简历 <Arrow /></a>
          </div>

          <aside className="profile-panel reveal">
            <div><small>EDUCATION</small><strong>浙江旅游职业学院</strong><span>电子商务 · 2024—2027</span></div>
            <div><small>EXPERIENCE</small><strong>杭州澜涌智能</strong><span>AIGC 视频制作 / 剪辑实习</span></div>
            <div><small>CONTACT</small><strong>1660274753@qq.com</strong><span>195 1974 9446</span></div>
          </aside>
        </div>

        <div className="stats-grid grid-12 reveal">
          <div><strong>1000<span>+</span></strong><p>招新内容<br />触达新生</p></div>
          <div><strong>200<span>+</span></strong><p>校级电竞<br />赛事执行</p></div>
          <div><strong>1—3<span>min</span></strong><p>独立短视频<br />全流程输出</p></div>
          <div><strong>04<span>+</span></strong><p>核心工具<br />剪映 · PR · PS · AI</p></div>
        </div>

        <div className="timeline reveal">
          <div className="timeline-head"><span>SELECTED EXPERIENCE</span><span>2024—NOW</span></div>
          <article>
            <time>2026.07—2026.11</time>
            <div><h3>杭州澜涌智能</h3><p>AIGC 视频制作 / 剪辑实习生</p></div>
            <p>镜头剪辑 · AI 素材生成 · 调色 · 字幕包装 · 音频混音</p>
          </article>
          <article>
            <time>2024.09—2026.05</time>
            <div><h3>浙江旅游职业学院</h3><p>社团副社长</p></div>
            <p>招新快剪 · 内容策划 · 活动拍摄 · 赛事统筹</p>
          </article>
        </div>
      </div>
    </section>
  )
}

function FeaturedProjects() {
  const [activeProject, setActiveProject] = useState(null)

  const openProject = (project) => {
    if (project.shareUrl) {
      navigator.clipboard?.writeText(`链接：${project.shareUrl}\n提取码：${project.extractionCode}`).catch(() => {})
      window.open(project.shareUrl, '_blank', 'noopener,noreferrer')
      return
    }
    if (project.openPlayer) setActiveProject(project)
  }

  useEffect(() => {
    if (!activeProject) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event) => event.key === 'Escape' && setActiveProject(null)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeProject])

  return (
    <section className="section section-projects" id="projects">
      <div className="layout-shell">
        <SectionHeading
          number="02"
          eyebrow="SELECTED PROJECTS"
          title={<>精选项目，<br />让画面自己说话。</>}
        />
        <div className="featured-grid">
          {featuredProjects.map((project) => (
            <article className="featured-card reveal" key={project.title}>
              <div
                className={`featured-image ${project.video ? 'has-video' : ''} ${project.image ? 'has-image' : ''} ${project.openPlayer || project.shareUrl ? 'is-clickable' : ''}`}
                onClick={project.openPlayer || project.shareUrl ? () => openProject(project) : undefined}
                onKeyDown={project.openPlayer || project.shareUrl ? (event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    openProject(project)
                  }
                } : undefined}
                role={project.openPlayer || project.shareUrl ? 'button' : undefined}
                tabIndex={project.openPlayer || project.shareUrl ? 0 : undefined}
                aria-label={project.shareUrl ? `打开百度网盘观看${project.title}，提取码${project.extractionCode}` : project.openPlayer ? `有声播放${project.title}` : undefined}
              >
                {project.image ? (
                  <>
                    <img className="featured-video" src={project.image} alt={`${project.title}封面`} />
                    <span className="featured-video-status">点击观看 · 提取码 {project.extractionCode.toUpperCase()}</span>
                  </>
                ) : project.video ? (
                  <>
                    <video
                      className="featured-video"
                      src={project.video}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-label={`${project.title}作品视频`}
                    />
                    <span className="featured-video-status">{project.openPlayer ? 'CLICK · SOUND ON' : 'REC · PLAYING'}</span>
                  </>
                ) : <CoverVisual type={project.visual} big />}
              </div>
              <div className="featured-content">
                <div className="project-meta"><span>{project.index}</span><span>{project.label}</span></div>
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <div className="chip-row">{project.meta.map(item => <span key={item}>{item}</span>)}</div>
                <a href="#contact" className="round-link" aria-label={`查看${project.title}`}><Arrow size={24} /></a>
              </div>
            </article>
          ))}
        </div>
        {activeProject && (
          <div className="video-modal" role="dialog" aria-modal="true" aria-label={`${activeProject.title}完整视频`} onClick={() => setActiveProject(null)}>
            <div className="video-modal-panel" onClick={(event) => event.stopPropagation()}>
              <div className="video-modal-head">
                <div><small>NOW PLAYING</small><strong>{activeProject.title}</strong></div>
                <button type="button" onClick={() => setActiveProject(null)} aria-label="关闭视频">关闭 ×</button>
              </div>
              <video
                className="video-modal-player"
                src={activeProject.video}
                controls
                autoPlay
                playsInline
                preload="metadata"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

function Cases() {
  return (
    <section className="section section-cases" id="cases">
      <div className="cases-ascii" aria-hidden="true">
        <GradientASCII
          colors={['#b558ef', '#b85ed3', '#f56cf6', '#f371fe']}
          shape="horizon"
          characters=" =+xX0S8#@"
          cellSize={18}
          density={0.8}
          glyphOpacity={0.78}
          gradientOpacity={0.64}
          glow={0.1}
          depthOfField={0.06}
          flicker={0.16}
          softness={0.58}
          scale={0.6}
          flow={0.5}
          speed={0.52}
          grain={0.04}
          variation={4}
          mouseInteraction
          scrambleRadius={0.09}
          clickEffect="wave"
          dpr={1.5}
        />
      </div>
      <div className="layout-shell">
        <SectionHeading
          number="03"
          eyebrow="WHAT I DO"
          title={<>四种技能，<br />完成一条好内容。</>}
          description="从视频排版，再到视频粗剪，再到加入卡点音效和视频音乐，最后完成视频精剪，形成可稳定交付的电商短视频。"
        />
        <div className="case-grid">
          {cases.map((item) => (
            <article className="case-card reveal" key={item.title}>
              <div className="case-card-top"><span>{item.tag}</span><span>{item.en}</span></div>
              <div className="case-title-row"><h3>{item.title}</h3><i /></div>
              <p>{item.subtitle}</p>
              {item.image && item.shareUrl ? (
                <a
                  className="case-video-wrap case-share-link"
                  href={item.shareUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`打开百度网盘观看${item.title}，提取码${item.extractionCode}`}
                  onClick={() => navigator.clipboard?.writeText(`链接：${item.shareUrl}\n提取码：${item.extractionCode}`).catch(() => {})}
                >
                  <img className="case-video" src={item.image} alt={`${item.title}作品封面`} />
                  <span className="case-video-hint">点击观看 · 提取码 {item.extractionCode.toUpperCase()}</span>
                </a>
              ) : item.video ? (
                <div className={`case-video-wrap ${item.videoFit === 'contain' ? 'is-contain' : ''}`}>
                  <video
                    className="case-video"
                    src={item.video}
                    controls
                    playsInline
                    preload="metadata"
                    aria-label={`${item.title}作品视频，点击播放并开启声音`}
                  />
                  <span className="case-video-hint">点击播放 · 支持声音</span>
                </div>
              ) : <CoverVisual type={item.visual} />}
              <div className="case-bottom">
                <a href="#contact">查看作品 <Arrow size={16} /></a>
                <span>{item.stat}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <footer className="contact-section" id="contact">
      <div className="contact-halo" aria-hidden="true" />
      <div className="layout-shell contact-inner">
        <div className="contact-kicker"><span>04</span><p>LET'S CREATE SOMETHING<br />WORTH REPLAYING.</p></div>
        <div className="contact-title reveal">
          <p>有一个想法？</p>
          <a href="mailto:1660274753@qq.com">一起把它剪出来。<Arrow size={38} /></a>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <Logo />
            <p>用节奏组织信息，<br />用画面留下情绪。</p>
          </div>
          <div className="footer-column">
            <h4>个人信息</h4>
            <dl><div><dt>身份</dt><dd>视频拍剪实习生</dd></div><div><dt>方向</dt><dd>视频拍剪 / AIGC</dd></div><div><dt>状态</dt><dd><i /> 求职中</dd></div></dl>
          </div>
          <div className="footer-column">
            <h4>联系我</h4>
            <dl>
              <div><dt>QQ 邮箱</dt><dd><a href="mailto:1660274753@qq.com">1660274753@qq.com</a></dd></div>
              <div><dt>微信</dt><dd>请通过手机号添加</dd></div>
              <div><dt>合作咨询</dt><dd><a href="tel:+8619519749446">195 1974 9446</a></dd></div>
            </dl>
          </div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} LIN JIAN VISUAL</span><span>VIDEO · EDIT · STORY</span><a href="#home">BACK TO TOP ↑</a></div>
      </div>
    </footer>
  )
}

function App() {
  const [introVisible, setIntroVisible] = useState(true)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')),
      { threshold: 0.12 },
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      {introVisible && <IntroLoader onComplete={() => setIntroVisible(false)} />}
      <div className="site-antigravity" aria-hidden="true">
        <Antigravity
          colors={['#6e3f8d', '#a273cc', '#d8b8eb', '#f4e9fb']}
          colorMode="conic"
          count={1200}
          magnetRadius={8.5}
          ringRadius={6.5}
          particleSize={0.78}
          particleVariance={0.8}
          waveAmplitude={0.72}
          waveCount={4}
          waveSpeed={0.28}
          rotationSpeed={0.035}
          pulseSpeed={2.2}
          ambient={0.18}
          lerpSpeed={0.045}
          opacity={0.82}
          autoAnimate
          interactive
          clickBurst={false}
          maxDevicePixelRatio={1.5}
        />
      </div>
      <Header />
      <main>
        <Hero />
        <About />
        <FeaturedProjects />
        <Cases />
      </main>
      <Contact />
    </>
  )
}

export default App
