// Edit this file to update the whole site. Replace "#" links with your real repo / live URLs.
const GH = "https://github.com/NityaG33";
export const profile = {
  name: "Nitya Gupta",
  roles: ["builds RAG pipelines", "ships full-stack apps", "solves DSA problems", "leads student teams"],
  email: "nityagupta3333@gmail.com",
  phone: "+91 872-589-9359",
  linkedin: "https://linkedin.com/in/nityagupta33",
  github: GH,
  about: "I'm a Computer Engineering student at Thapar Institute who enjoys turning complex problems into useful products. I've built three major projects spanning RAG-powered learning tools, resume intelligence, and full-stack travel booking, working across Python, FastAPI, React, Node.js, and data-driven systems. Beyond engineering, I served as Marketing Head and Technical Coordinator at LEAD Society, securing 10+ sponsorships and mentoring 50+ students. I also bring a strong problem-solving foundation, with 500+ DSA problems solved.",
  stats: [["8.50", "CGPA"], ["500+", "DSA problems"], ["3", "major projects"], ["10+", "sponsorships"]],
};
export const projects = [
  { title: "PrepBuddy", period: "Jul 2026 – Present", gh: GH, live: "",
    blurb: "A RAG assistant that answers interview-prep questions from your own documents, with sources.",
    points: ["PyMuPDF extraction, semantic chunking, all-MiniLM-L6-v2 embeddings and FAISS similarity search.", "FastAPI backend combining top-K retrieval with Gemini for grounded, source-aware answers.", "Evaluation framework with 27 conceptual and multi-hop test cases, reaching 100% top-K retrieval accuracy."],
    stack: ["Python", "FastAPI", "React.js", "FAISS", "PyMuPDF", "Gemini"] },
  { title: "ResumeIQ", period: "May 2026 – Aug 2026", gh: GH, live: "https://resume-iq-jet.vercel.app/",
    blurb: "A resume intelligence platform that matches resumes to job descriptions and runs ATS analysis.",
    points: ["Hybrid scoring from semantic embeddings, TF-IDF, skill coverage and role alignment.", "Modular NLP pipeline covering 4 software roles and 100+ normalized skills, with gap detection and recommendations.", "JWT auth in HttpOnly cookies; validated on 20+ resumes across 4 job descriptions."],
    stack: ["Python", "React.js", "Scikit-learn", "FastAPI", "JWT"] },
  { title: "Expedify", period: "Jun 2025 – Dec 2025", gh: GH, live: "https://expedify.onrender.com/",
    blurb: "A full-stack travel booking platform with payments, reviews and role-based access.",
    points: ["Booking flow with dynamic pricing, availability checks and overlap prevention.", "Razorpay payments with secure verification, plus email notifications.", "Searchable listings, Cloudinary images, booking calendars and a My Trips dashboard."],
    stack: ["Node.js", "Express.js", "MongoDB", "Razorpay", "Cloudinary"] },
];
export const skills: [string, string[]][] = [
  ["Languages", ["C++", "C", "Python", "JavaScript", "SQL"]],
  ["Frontend", ["React.js", "HTML", "CSS", "Bootstrap"]],
  ["Backend", ["Node.js", "Express.js", "FastAPI", "REST APIs", "JWT"]],
  ["AI and data", ["RAG", "NLP", "Embeddings", "Vector search", "Scikit-learn", "Gemini"]],
  ["Data and cloud", ["MongoDB", "MySQL", "FAISS", "AWS"]],
  ["Testing", ["Postman", "Pytest", "Jest", "Playwright", "SonarQube"]],
  ["Tools", ["Git", "GitHub", "Cloudinary", "VS Code"]],
  ["Fundamentals", ["DSA", "OS", "Networks", "DBMS", "OOP", "System design"]],
];
export const timeline = [
  { when: "Sep 2024 – Apr 2026", title: "Marketing Head & Technical Coordinator, LEAD Society", sub: "Thapar Institute, Patiala",
    points: ["Led 30+ members across design, content, technical and video teams, running marketing and event delivery.", "Mentored 50+ students in a 3-day full-stack workshop.", "Secured 10+ sponsorships through outreach, cold calls and email campaigns."] },
  { when: "Aug 2023 – Jun 2027", title: "B.Tech, Computer Engineering", sub: "Thapar Institute of Engineering & Technology · CGPA 8.50", points: [] },
  { when: "Apr 2022 – Mar 2023", title: "CBSE Class XII, 91.8%", sub: "Pepsu International Public School, Patiala", points: [] },
];
export const achievements = ["Solved 500+ DSA problems on LeetCode, GeeksforGeeks and CodeChef using C++.", "Top 5 finalist at HackTU 5.0, organized by Thapar's Creative Computing Society."];
