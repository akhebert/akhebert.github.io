export type Language = "en" | "ja"

export const languages: { code: Language; label: string[] }[] = [
  { code: "en", label: ["English", "英語/English"] },
  { code: "ja", label: ["Japanese/日本語", "日本語"] },
]

type Project = {
  title: string
  hostedLink: string
  github: string
  description: string
  detailedDescription: string
  highlights: string[]
  tags: string[]
  year: string
}

type Experience = {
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
    description: string
  }
  projects: {
    heading: string
    items: Project[]
  }
  experience: {
    heading: string
    items: Experience[]
  }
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
      name: "Kouta Hébert",
      title: "Developer",
      description:
        "Bachelor of Computing, Honours Computer Science | University of Guelph, 2026",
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
            "Trained upcoming AI models to handle code generation & debugging tasks in various languages and frameworks, as well as accomplishing these tasks in both English & Japanese."
            + "<br />Analyzed AI generated code together with conversation context to ensure accuracy, relevance, and utility. Worked on enhancing API call accuracy to promote relevant data retrieval & improved decision making.",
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
          hostedLink: "",
          github: "https://github.com/akhebert/AnimalArchive",
          description:
            "A mobile application that allows users to take images of animals and store them in a personal archive. Images are analyzed using a custom AI model, which identifies the animal and generates trivia information."
            + "Complete with a social component allowing for in-app sharing and chats, the app is designed around gamification to encourage users to explore and learn about the wildlife around them.",
          detailedDescription:
            "Semester project developed with a team of 7 members for my 4th year Mobile Development couse. As a bunch of CS students who don't go out nearly enough, we were inspired to create an engaging, broadly appealing way to get users excited about exploring the world." 
            + "<br />AnimalArchive combines the variety found in nature with the human desire to collect, alongside a simple but complete social component allowing friends to chat with each other & show off their collections."
            + "Users can take photos directly from the app, which is then processed & analyzed by our custom-trained AI model to identify any animals present."
            + "The animal is then given a description, some trivia information, and scored on rarity, with higher rarity animal \"cards\" getting special effects.",
            highlights: [
            "Utilized Firebase's OAuth to allow 3rd-party account sign-ins, and to streamline managing user accounts & data",
            "",
            "Implemented a full social function, ",
          ],
          tags: ["Dart", "Flutter", "Firebase"],
          year: "2025",
        },
        {
          title: "Metropolitan Housing & Labour Analysis",
          hostedLink: "",
          github: "https://github.com/akhebert/metropolitan",
          description:
            "A full-stack analytical webapp built for examining housing and labor market trends in major metropolitan areas across Canada.",
          detailedDescription:
            "",
            highlights: [
            "Interactive dashboards for housing and labor trends",
            "Multi-region comparisons across major Canadian metros",
            "Full-stack data pipeline and analytics workflows",
          ],
          tags: ["TypeScript", "Vite", "TailwindCSS", "Java", "Python", "MariaDB", "Docker"],
          year: "2025",
        },
        {
          title: "ReviseIt",
          hostedLink: "",
          github: "https://github.com/akhebert/reviseit",
          description:
            "A Google Chrome extension, developed during a 48-hour hackathon, that allows users to bookmark articles & blogs online and later revisit them with the scroll position intact."
            + "The extension also allows users to generate a short-form quiz based on the content of the bookmarked article, which can be used to test their knowledge and retention of the material.",
          detailedDescription:
            "",
            highlights: [
            "Bookmarks preserve scroll position for later review",
            "Generates short-form quizzes from saved article content",
            "Built during a compact 48-hour hackathon sprint",
          ],
          tags: ["TypeScript", "Next.js", "PostCSS", "Java", "MariaDB", "Docker"],
          year: "2025",
        },
        {
          title: "Billiards Game",
          hostedLink: "",
          github: "https://github.com/akhebert/billiards",
          description:
            "A simple billiards game. <br />The backend is written entirely in C, with swig used to generate a Python wrapper.",
          detailedDescription:
            "",
            highlights: [
            "C-powered physics and game backend",
            "Python wrapper generated with swig for scripting integration",
            "Browser-based gameplay with a lightweight interface",
          ],
          tags: ["C", "Python", "HTML", "JavaScript"],
          year: "2023",
        },
      ],
    },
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
      name: "エベア 航汰",
      title: "Developer",
      description:
        "2026年 ゲルフ大学情報学部コンピュータサイエンス学科卒業",
    },
    experience: {
      heading: "経歴",
      items: [
        {
          role: "System Engineer",
          company: "Bilingual Gate, Inc",
          period: "Apr 2026 - Present",
          location: "Tokyo, Japan",
          description: "",
        },
        {
          role: "AI Model Trainer",
          company: "DataAnnotation",
          period: "2024 - Present",
          location: "Remote",
          description:
            "コード生成やデバッグといったタスクを、複数言語とフレームワークで扱えるようにするための新しいAIモデルをトレーニングしました。これらのタスクは英語と日本語の両方で実行できるようにしました。<br />生成されたコードを会話の文脈と照らし合わせて、正確性、関連性、実用性を確認しました。関連データの取得と意思決定の改善のため、API呼び出しの精度向上にも取り組みました。",
        },
        {
          role: "Maintenance/Driver",
          company: "Camp Katonim",
          period: "Jul 2023 - Aug 2023",
          location: "Keswick, Ontaio, CA",
          description:
            "リーダーシップチームの一員としてキャンプディレクターに直接報告し、ロジスティクス業務の計画と実行を担当しました。",
        },
        {
          role: "Course Developer",
          company: "Exceed Robotics",
          period: "Feb 2019 — Jun 2019",
          location: "Toronto, Ontario, CA",
          description:
            "7〜15歳の子ども向けにゲーム開発を教えることを目的とした入門Pythonコースを作成しました。<br />PyGamesライブラリを用いて10本以上のゲーム／チュートリアルを作成し、PowerPointで魅力的なレッスンを作成しました。",
        },
      ],
    },
    projects: {
      heading: "プロジェクト",
      items: [
        {
          title: "Animal Archive",
          hostedLink: "",
          github: "https://github.com/akhebert/animal-archive",
          description:
            "ユーザーが動物の写真を撮影し、カスタムAIモデルで識別して個人アーカイブに保存できるモバイルアプリ。アプリ内で共有やチャットができるソーシャル機能を備え、ゲーミフィケーションによりユーザーが周囲の野生動物を探索し学ぶことを促します。",
          detailedDescription:
            "",
            highlights: [
            "写真から動物を識別するAI機能",
            "個人用の生物観察アーカイブを管理",
            "共有とチャットを通じた発見のコミュニティ化",
          ],
          tags: ["Dart", "Flutter", "Firebase"],
          year: "2025",
        },
        {
          title: "Metropolitan Housing & Labour Analysis",
          hostedLink: "",
          github: "https://github.com/akhebert/metropolitan-housing-labour-analysis",
          description:
            "カナダの主要都市圏における住宅と労働市場の動向を分析するために作られたフルスタックの分析ウェブアプリ。",
          detailedDescription:
            "",
            highlights: [
            "住宅と労働市場の可視化ダッシュボード",
            "大都市圏をまたぐ比較分析",
            "データ処理から分析までのフルスタック構成",
          ],
          tags: ["TypeScript", "Vite", "TailwindCSS", "Java", "Python", "MariaDB", "Docker"],
          year: "2025",
        },
        {
          title: "ReviseIt",
          hostedLink: "",
          github: "https://github.com/akhebert/reviseit",
          description:
            "48時間のハッカソンで開発されたGoogle Chrome拡張。記事やブログをブックマークして後でスクロール位置を保持したまま再訪できる機能を提供します。ブックマークした記事の内容から短いクイズを生成し、知識や記憶の定着を確認できる機能も備えています。",
          detailedDescription:
            "",
            highlights: [
            "ブックマーク後のスクロール位置の維持",
            "保存した記事から短いクイズを生成",
            "ハッカソンでの迅速なプロトタイプ開発",
          ],
          tags: ["TypeScript", "Next.js", "PostCSS", "Java", "MariaDB", "Docker"],
          year: "2025",
        },
        {
          title: "Billiards Game",
          hostedLink: "",
          github: "https://github.com/akhebert/billiards-game",
          description:
            "シンプルなビリヤードゲーム。バックエンドは完全にCで実装され、swigでPythonラッパーを生成しました。",
          detailedDescription:
            "",
            highlights: [
            "C言語で書かれた物理演算バックエンド",
            "swigによるPythonラッパー生成",
            "軽量でシンプルなブラウザゲーム体験",
          ],
          tags: ["C", "Python", "HTML", "JavaScript"],
          year: "2023",
        },
      ],
    }
  },
}
