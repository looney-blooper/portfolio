/**
 * Mithun AI Knowledge Base
 * 
 * This file is the primary data source for your Groq-powered chatbot.
 * You can edit the information below to refine what the bot knows about you.
 */

export const BOT_KNOWLEDGE = {
  personal_info: {
    full_name: "Mithun Arulmani",
    preferred_name: "Mithun",
    role: "AI/ML Developer",
    location: "India, (onsite/Hybrid/remote)",
    philosophy: "Building systems that don't just run, they reason. Focusing on clarity over clutter and practical AI utility.",
    bio: `I am an AI/ML developer specialized in Deep Learning, Computer Vision, and Generative AI. 
          I move fast from idea to working prototype, prioritizing modular design and measurable results. 
          My toolkit includes Python, C++, and modern web frameworks like Next.js.`,
  },

  contact: {
    email: "mithunarulmani017@gmail.com",
    linkedin: "https://linkedin.com/in/mithun-arulmani",
    github: "https://github.com/looney-blooper",
    resume_link: "/resume.pdf",
    contact_advice: "For urgent professional inquiries, email is preferred. I typically respond within 24 hours.",
  },

  technical_toolkit: {
    core_languages: ["Python", "C++", "TypeScript", "JavaScript", "SQL"],
    ai_ml_frameworks: ["PyTorch", "TensorFlow", "Keras", "Scikit-Learn", "HuggingFace Transformers"],
    agentic_ai: ["LangChain", "LangGraph", "Groq SDK", "Gemini API", "RAG (Retrieval-Augmented Generation)"],
    web_backend: ["FastAPI", "Django", "Flask", "MongoDB", "PostgreSQL"],
    frontend: ["React", "Tailwind CSS", "Framer Motion"],
    devops_cloud: ["AWS", "Docker", "Git", "GitHub Actions", "Vercel"],
  },

  projects_detailed: [
    {
      title: "GT-HAD (Hyperspectral Anomaly Detection)",
      tech_stack: ["Python", "PyTorch", "Deep Learning"],
      description: "Implemented state-of-the-art anomaly detection algorithms for hyperspectral imagery, focusing on precision and performance in complex data environments.",
      impact: "Significantly improved detection rates in noisy datasets compared to traditional baseline models.",
      link: "https://github.com/looney-blooper/HyperSpectral-Image-Anomaly-Detection"
    },
    {
      title: "PYMATH / Qwen2.5-Math-TIR",
      tech_stack: ["LLMs", "Tool-Integrated Reasoning", "GGUF"],
      description: "Fine-tuned and quantized mathematical reasoning models using Tool-Integrated Reasoning (TIR) to handle complex symbolic calculations.",
      impact: "High-accuracy reasoning model optimized for local execution via GGUF format.",
      link: "https://huggingface.co/mithun017/qwen2.5-math-7b-tir-GGUF"
    },
    {
      title: "LYFE - Battery Health App",
      tech_stack: ["Full Stack", "Anomaly Detection", "Mobile/Web"],
      description: "A comprehensive application designed to monitor battery health metrics and detect performance anomalies before they lead to hardware failure.",
      link: "https://github.com/looney-blooper/battery_health_app"
    },
    {
      title: "NEUROSCAN - Brain Tumor Detector",
      tech_stack: ["Computer Vision", "Convolutional Neural Networks", "Medical AI"],
      description: "A deep learning model trained on MRI datasets to accurately classify and localize brain tumors.",
      impact: "High-precision screening tool for medical image analysis.",
      link: "https://github.com/looney-blooper/Brain-Tumor-Detector"
    }
  ],

  services: [
    {
      name: "Custom LLM & Agent Development",
      description: "Building RAG-powered assistants and autonomous AI agents for specific business domains."
    },
    {
      name: "Machine learning and deep learning model development",
      description: "Developing custom machine learning and deep learning models for specific business domains."
    },
    {
      name: "Computer Vision Systems",
      description: "Developing custom object detection, image classification, and medical imaging pipelines."
    },
    {
      name: "MLOps & Pipeline Engineering",
      description: "Setting up automated training, evaluation, and deployment workflows for AI models."
    }
  ],

  // Common questions users might ask
  faq: {
    hiring: "I am open to both freelance projects and full-time opportunities that involve complex AI/ML challenges.",
    collaboration: "I love contributing to open-source projects. Feel free to reach out via GitHub if you have an interesting AI repo.",
    tech_philosophy: "I prioritize building systems that are robust and interpretable over using the 'trendiest' tech just for the sake of it."
  }
};
