import { Fragment } from 'react'
import { ui, useLocale } from '../i18n'
import { profile } from '../data/profile'

function BioEnglish() {
  return (
    <>
      <p>
        I am a mechatronics engineer working on robotics, embodied AI, and computer vision.
        I&nbsp;recently completed my Master of Mechatronics Engineering (Research) at the{' '}
        <a href="https://www.auckland.ac.nz/" target="_blank" rel="noreferrer">
          University of Auckland
        </a>
        , where I studied emotion-aware human-robot collaboration on a UR5e — how a robot should
        adapt its speed and distance to the human working next to it.
      </p>
      <p>
        During my master&rsquo;s, I interned at{' '}
        <a href="https://at.govt.nz/" target="_blank" rel="noreferrer">
          Auckland Transport
        </a>{' '}
        validating YOLOv8 pipelines for intelligent transport systems, and at Cloudcell building a
        similarity-search platform over millions of ChEMBL compounds.
      </p>
      <p>
        After that, I joined biotech startup PAQ Laboratory and single-handedly built its AI-powered imaging system from scratch.
      </p>
      {/* Temporarily hidden: pre-New Zealand field service experience.
      <p>
        Before moving to New Zealand, I spent five years as a field service engineer at{' '}
        <a href="https://www.axcelis.com/" target="_blank" rel="noreferrer">
          Axcelis Technologies
        </a>{' '}
        and{' '}
        <a href="https://www.nikon.com/business/precision/" target="_blank" rel="noreferrer">
          Nikon Precision
        </a>
        , diagnosing semiconductor and FPD lithography equipment — log analysis, waveform and
        Fourier diagnostics, and filter calibration on machines that are not allowed to fail.
      </p>
      */}
    </>
  )
}

function BioChinese() {
  return (
    <>
      <p>
        我是何昌劲，一名机电工程师，主要关注机器人、具身智能与计算机视觉。我在
        <a href="https://www.auckland.ac.nz/" target="_blank" rel="noreferrer">
          奥克兰大学
        </a>
        获得机电工程研究型硕士学位。我的研究关注情绪感知的人机协作，探讨 UR5e 机械臂如何根据人的情绪调整运动速度和协作距离。
      </p>
      <p>
        读研期间，我在{' '}
        <a href="https://at.govt.nz/" target="_blank" rel="noreferrer">
          Auckland Transport
        </a>{' '}
        实习，验证用于智能交通的 YOLOv8 视觉管线，也在 Cloudcell
        参与搭建了覆盖数百万种 ChEMBL 化合物的药物相似性检索平台。
      </p>
      <p>
        之后，我加入了生物科技初创公司 PAQ Laboratory，从零开始独立开发了公司的 AI 成像系统。
      </p>
      {/* Temporarily hidden: pre-New Zealand field service experience.
      <p>
        来新西兰之前,我在{' '}
        <a href="https://www.axcelis.com/" target="_blank" rel="noreferrer">
          Axcelis
        </a>{' '}
        和
        <a href="https://www.nikon.com/business/precision/" target="_blank" rel="noreferrer">
          尼康精机
        </a>
        做了五年现场服务工程师,与半导体和面板光刻设备打交道:日志分析、波形与傅里叶诊断、
        滤波器标定。这段经历让我明白,真实环境里的系统远比实验室里的复杂。
      </p>
      */}
    </>
  )
}

export function Header() {
  const locale = useLocale()
  const chinese = locale === 'zh'

  return (
    <header className="masthead">
      <h1>
        {chinese ? profile.chineseName : profile.name}{' '}
        <span className="alternate-name" lang={chinese ? 'en' : 'zh-CN'}>
          「{chinese ? profile.name : profile.chineseName}」
        </span>
      </h1>

      <div className="header-grid">
        <div className="header-media">
          <img
            src={profile.avatarSrc}
            alt={profile.avatarAlt[locale]}
            width={560}
            height={746}
            fetchPriority="high"
          />
          <p className="profile-links">
            {profile.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                {link.label[locale]}
              </a>
            ))}
          </p>
        </div>

        <div className="bio">
          <div className="bio-copy">{chinese ? <BioChinese /> : <BioEnglish />}</div>
          <dl>
            {profile.details.map(({ label, text }) => (
              <Fragment key={label.en}>
                <dt>{label[locale]}</dt>
                <dd>{text[locale]}</dd>
              </Fragment>
            ))}
            <dt>{ui.email[locale]}</dt>
            <dd>{profile.email.replace('@', ' [AT] ')}</dd>
          </dl>
        </div>
      </div>
    </header>
  )
}
