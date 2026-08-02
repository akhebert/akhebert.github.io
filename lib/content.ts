export type Language = "en" | "ja"

export const languages: { code: Language; label: string }[] = [
  { code: "en", label: "English" },
  { code: "ja", label: "Japanese" },
]

type Project = {
  title: string
  description: string
  tags: string[]
  year: string
}

type ExperienceItem = {
  role: string
  company: string
  period: string
  location: string
  description: string
}

type Content = {
  nav: {
    about: string
    projects: string
    experience: string
    resume: string
  }
  languageLabel: string
  about: {
    name: string
    title: string
    tagline: string
  }
  projects: {
    heading: string
    items: Project[]
  }
  experience: {
    heading: string
    items: ExperienceItem[]
  }
  resume: {
    heading: string
    intro: string
    download: string
    education: string
    educationDetail: string
    skills: string
  }
  footer: string
}

export const content: Record<Language, Content> = {
  en: {
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      resume: "Resume",
    },
    languageLabel: "Language",
    about: {
      name: "Kouta Hebert",
      title: "Software Developer",
      tagline:
        "BComp Honours CS, University of Guelph, 2026",
    },
    experience: {
      heading: "Experience",
      items: [
        {
          role: "System Engineer",
          company: "Bilingual Gate, Inc",
          period: "Apr 2026 - Present",
          location: "Tokyo, Japan",
          description:
            "",
        },
        {
          role: "AI Model Trainer",
          company: "DataAnnotation",
          period: "2024 - Present",
          location: "Remote",
          description:
            "Trained upcoming AI models to handle code generation & debugging tasks in various languages and frameworks, as well as accomplishing these tasks in both English & Japanese. <br />Analyzed AI generated code together with conversation context to ensure accuracy, relevance, and utility. Worked on enhancing API call accuracy to promote relevant data retrieval & improved decision making.",
        },
        {
          role: "Maintenance/Driver",
          company: "Camp Katonim",
          period: "Jul 2023 - Aug 2023",
          location: "Keswick, Ontaio, CA",
          description:
            "Reported directly to the Camp Director as a member of the leadership team; planned & executed logistics operations.",
        },
        {
          role: "Course Developer",
          company: "Exceed Robotics",
          period: "Feb 2019 — Jun 2019",
          location: "Toronto, Ontario, CA",
          description:
            "Developed an introductory Python course aimed at teaching game development to children aged 7-15. <br />Created 10+ games/tutorials using the PyGames library, and drafted engaging lessons using PowerPoint.",
        },
      ],
    },
    projects: {
      heading: "Projects",
      items: [
        {
          title: "Animal Archive",
          description:
            "",
          tags: ["Dart", "Flutter", "Firebase"],
          year: "2025",
        },
        {
          title: "Metropolitan Housing & Labour Analysis",
          description:
            "",
          tags: ["TypeScript", "Vite", "TailwindCSS", "Java", "Python", "MariaDB", "Docker"],
          year: "2025",
        },
        {
          title: "ReviseIt",
          description:
            "",
          tags: ["TypeScript", "Next.js", "PostCSS", "Java", "MariaDB", "Docker"],
          year: "2025",
        },
        {
          title: "Billiards Game",
          description:
            "",
          tags: ["C", "Python", "HTML", "JavaScript"],
          year: "2023",
        },
      ],
    },
    resume: {
      heading: "Resume",
      intro:
        "A concise overview of my background. Download the full PDF for the complete picture.",
      download: "Download PDF",
      education: "Education",
      educationDetail: "B.A. in Interaction Design — Tokyo Institute of Design, 2018",
      skills: "Skills",
    },
    footer: "Designed & built by Aoi Tanaka.",
  },
  ja: {
    nav: {
      about: "概要",
      projects: "プロジェクト",
      experience: "経歴",
      resume: "履歴書",
    },
    languageLabel: "言語",
    about: {
      name: "田中 葵",
      title: "プロダクトデザイナー兼開発者",
      tagline:
        "丁寧なデザインと信頼できるエンジニアリングが出会う、穏やかでアクセシブルなデジタル体験をつくっています。",
    },
    experience: {
      heading: "経歴",
      items: [
        {
          role: "シニアプロダクトデザイナー",
          company: "ソラ・ラボ",
          period: "2022 — 現在",
          location: "",
          description:
            "コアプラットフォームのデザインを主導し、エンジニアリングと密接に連携してアクセシブルで高性能な機能を提供。",
        },
        {
          role: "フロントエンドエンジニア",
          company: "スタジオ雲",
          period: "2020 — 2022",
          location: "",
          description:
            "アジアとヨーロッパの初期段階のスタートアップ向けにデザインシステムとマーケティングサイトを構築。",
        },
        {
          role: "デザイナー",
          company: "フリーランス",
          period: "2018 — 2020",
          location: "",
          description:
            "創業者と協力して、ブランド、インターフェース、時にはアルバムジャケットまでデザイン。",
        },
      ],
    },
    projects: {
      heading: "プロジェクト",
      items: [
        {
          title: "花火デザインシステム",
          description:
            "デザインとコードを6つのプロダクトチームで統一した、トークン駆動のコンポーネントライブラリ。",
          tags: ["React", "TypeScript", "Figma"],
          year: "2024",
        },
        {
          title: "紫アナリティクス",
          description:
            "膨大なイベントデータを、明確で実行可能なストーリーへと変えるリアルタイムダッシュボード。",
          tags: ["Next.js", "D3", "Postgres"],
          year: "2023",
        },
        {
          title: "声 ボイスノート",
          description:
            "速度、プライバシー、静かなタイポグラフィにこだわったミニマルな音声日記アプリ。",
          tags: ["Swift", "デザイン", "オーディオ"],
          year: "2022",
        },
      ],
    },
    resume: {
      heading: "履歴書",
      intro:
        "経歴の概要です。全体像はPDFをダウンロードしてご覧ください。",
      download: "PDFをダウンロード",
      education: "学歴",
      educationDetail: "インタラクションデザイン学士 — 東京デザイン工科大学、2018年",
      skills: "スキル",
    },
    footer: "田中 葵 によるデザインと開発。",
  },
}
