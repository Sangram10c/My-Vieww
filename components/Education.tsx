const education = [
  {
    degree: "Bachelor of Technology in Computer Science",
    institution: "G H Raisoni University",
    location: "Pune, India",
    period: "2022 – 2025",
  },
  {
    degree: "Diploma in Computer Engineering",
    institution: "Government Polytechnic Miraj",
    location: "Miraj, India",
    period: "2019 – 2022",
  },
];

export function Education() {
  return (
    <section id="education">
      <h3 className="kicker">Education</h3>
      {education.map((edu) => (
        <article key={edu.institution}>
          <p className="mono">
            {edu.period} · {edu.location}
          </p>
          <h4>{edu.degree}</h4>
          <p>{edu.institution}</p>
        </article>
      ))}
    </section>
  );
}
