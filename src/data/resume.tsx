import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";
import { Python } from "@/components/ui/svgs/python";
import { Docker } from "@/components/ui/svgs/docker";
import { Kubernetes } from "@/components/ui/svgs/kubernetes";

// All of the site's content lives in this file. Edit it and push to update the site.
export const DATA = {
  name: "AmirHossein Ameli",
  fullName: "Seyyed AmirHossein Ameli Kalkhoran",
  initials: "AA",
  url: "https://amirhosseinameli.github.io",
  location: "Eindhoven, Netherlands",
  locationLink: "https://www.google.com/maps/place/Eindhoven",
  description:
    "Applied Scientist at TomTom. I build machine learning systems that run in production, from foundation models and computer vision to the pipelines that serve them.",
  summary:
    "I'm an applied scientist and machine learning engineer based in Eindhoven, Netherlands. At TomTom, I use foundation models and computer vision to automate HD map generation, reducing manual effort by up to 99.9%. Before that, I deployed computer vision models to production on Kubernetes, built active-learning pipelines, and did [research](/#research) on continual learning and privacy-aware image transmission. I hold an [MSc in Artificial Intelligence](/#education) from Sharif University of Technology.\n\nMy full name is Seyyed AmirHossein Ameli Kalkhoran, and I publish as S. A. Ameli Kalkhoran.",
  avatarUrl: "https://avatars.githubusercontent.com/u/23144038?v=4",
  skills: [
    { name: "Python", icon: Python },
    { name: "PyTorch", icon: undefined },
    { name: "TensorFlow", icon: undefined },
    { name: "Foundation Models", icon: undefined },
    { name: "LLMs", icon: undefined },
    { name: "Computer Vision", icon: undefined },
    { name: "NLP", icon: undefined },
    { name: "RAG", icon: undefined },
    { name: "Prompt Engineering", icon: undefined },
    { name: "Fine-tuning", icon: undefined },
    { name: "PySpark", icon: undefined },
    { name: "Databricks", icon: undefined },
    { name: "Docker", icon: Docker },
    { name: "Kubernetes", icon: Kubernetes },
    { name: "MLflow", icon: undefined },
    { name: "CI/CD", icon: undefined },
    { name: "Azure", icon: undefined },
    { name: "GCP", icon: undefined },
    { name: "SQL", icon: undefined },
  ],
  navbar: [{ href: "/", icon: HomeIcon, label: "Home" }],
  contact: {
    email: "amirahosseinameli@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/AmirHosseinAmeli",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/amirhosseinameli",
        icon: Icons.linkedin,
        navbar: true,
      },
      Email: {
        name: "Send Email",
        url: "mailto:amirahosseinameli@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "TomTom",
      href: "https://www.tomtom.com",
      badges: [],
      location: "Eindhoven, Netherlands",
      title: "Applied Scientist II",
      logoUrl: "",
      start: "Oct 2023",
      end: "Present",
      description:
        "Automated HD map generation with foundation models and computer vision, reducing manual effort by up to 99.9%. Built reliable end-to-end Databricks workflows with automated quality checks and SLO monitoring. Used prompt engineering to improve foundation-model performance on spatial tasks, and added human-in-the-loop learning with closed-loop feedback to keep improving model accuracy.",
    },
    {
      company: "Autofill Technologies",
      href: "",
      badges: [],
      location: "Eindhoven, Netherlands",
      title: "AI/ML Engineer",
      logoUrl: "",
      start: "May 2023",
      end: "Sep 2023",
      description:
        "Developed and improved models that inspect cars and detect anomalies from multi-sensor data. Took models from UAT to production on Google Kubernetes Engine with TorchServe and KServe, and built an active-learning pipeline that selects the most valuable data to annotate and retrains the models.",
    },
    {
      company: "NavInfo Europe",
      href: "",
      badges: [],
      location: "Remote",
      title: "Deep Learning Research Engineer (Intern)",
      logoUrl: "",
      start: "Dec 2022",
      end: "May 2023",
      description:
        "Researched neuro-symbolic continual learning, to make models more interpretable and able to keep learning in a changing environment.",
    },
    {
      company: "HARA",
      href: "",
      badges: [],
      location: "Tehran, Iran",
      title: "Machine Learning Engineer & Data Scientist",
      logoUrl: "",
      start: "Feb 2022",
      end: "Dec 2022",
      description:
        "Built models that evaluate how well Hiweb call-center agents resolve customer issues and satisfy customers. Mined large volumes of call-flow data into a contact-service flow pipeline with visualizations, and deployed models on an on-premises Kubernetes cluster.",
    },
  ],
  education: [
    {
      school: "Sharif University of Technology",
      href: "https://www.sharif.edu",
      degree: "MSc in Artificial Intelligence (GPA 19.42/20)",
      logoUrl: "",
      start: "2020",
      end: "2023",
    },
    {
      school: "Sharif University of Technology",
      href: "https://www.sharif.edu",
      degree: "BSc in Electrical Engineering",
      logoUrl: "",
      start: "2015",
      end: "2020",
    },
  ],
  research: [
    {
      title: "Research Assistant",
      org: "Imperial College London",
      location: "Remote",
      dates: "Jul 2020 - Mar 2023",
      description:
        "Deep models that encode images so they reach legitimate users securely, even with multiple eavesdroppers. Supervised by Prof. Deniz Gündüz and Prof. Babak Khalaj.",
    },
    {
      title: "Research Assistant",
      org: "Sharif University of Technology",
      location: "Tehran, Iran",
      dates: "Jan 2021 - Aug 2022",
      description:
        "Improving continual learning methods with unlabeled data. Supervised by Prof. Mahdieh Soleymani Baghshah.",
    },
  ],
  publications: [
    {
      title:
        "Deep Joint Source-Channel Coding for Privacy-Aware End-to-End Image Transmission",
      href: "https://arxiv.org/abs/2412.17110",
      dates: "IEEE Transactions on Machine Learning in Communications and Networking, 2025",
      active: true,
      description:
        "Joint first author with M. Letafati. Deep joint source-channel coding that delivers images to a legitimate receiver while hiding private attributes from colluding and non-colluding eavesdroppers.",
      technologies: ["Deep JSCC", "Privacy", "Adversarial learning"],
      links: [
        {
          type: "arXiv",
          href: "https://arxiv.org/abs/2412.17110",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Secure Deep-JSCC Against Multiple Eavesdroppers",
      href: "https://ieeexplore.ieee.org/document/10436928",
      dates: "IEEE GLOBECOM, 2023",
      active: true,
      description:
        "Joint first author. A learning-based scheme for secure image transmission over fading channels; the secure neural encoding cut the eavesdroppers' accuracy by 28%.",
      technologies: ["Deep JSCC", "Security", "Wireless"],
      links: [
        {
          type: "IEEE",
          href: "https://ieeexplore.ieee.org/document/10436928",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "arXiv",
          href: "https://arxiv.org/abs/2308.02892",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title:
        "A Distinct Unsupervised Reference Model From the Environment Helps Continual Learning",
      href: "https://arxiv.org/abs/2301.04506",
      dates: "arXiv preprint, 2023",
      active: true,
      description:
        "Introduces open-set semi-supervised continual learning, where a reference network trained on unlabeled data from the environment guides the continual learner.",
      technologies: ["Continual learning", "Semi-supervised learning"],
      links: [
        {
          type: "arXiv",
          href: "https://arxiv.org/abs/2301.04506",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
  ],
} as const;
