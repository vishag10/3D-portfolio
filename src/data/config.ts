const config = {
  title: "Vishakchandran | Full-Stack Developer",
  description: {
    long: "Explore the portfolio of Vishak, a full-stack developer and creative technologist specializing in interactive web experiences and innovative projects. Discover my latest work, including Coding Ducks, The Booking Desk, Ghostchat, and more. Let's build something amazing together!",
    short:
      "Discover the portfolio of Vishak, a full-stack developer creating interactive web experiences and innovative projects.",
  },
  keywords: [
    "Vishak",
    "portfolio",
    "full-stack developer",
    "creative technologist",
    "web development",,
    "interactive websites",
    "Coding Ducks",
    "The Booking Desk",
    "Ghostchat",
    "web design",
    "React",
    "Next.js",
    "Framer Motion",
  ],
  author: "vishak",
  email: "vishagchandran10@gmail.com",
  site: "",

  // for github stars button
  githubUsername: "vishag10",
  githubRepo: "3D_portfolio",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    twitter: "https://x.com/chandranvishag?s=21",
    linkedin: "www.linkedin.com/in/vishakchandran",
    instagram: "https://www.instagram.com/vi._shag?igsh=MTQ0cWZqaDlza2NpcA%3D%3D&utm_source=qr",
    github: "https://github.com/vishag10",
  },
};
export { config };
