export const templates = [
  {
    id: "blank",
    label: "Blank Document",
    imageUrl: "/blank-document.svg",
    initialContent: ``
  },
  {
    id: "software-proposal",
    label: "Software Proposal",
    imageUrl: "/software-proposal.svg",
    initialContent: `
<h1>Software Proposal</h1>

<h2>Project Overview</h2>
<p>Provide a brief summary of the software project, its purpose, and the main problem it aims to solve.</p>

<h2>Objectives</h2>
<ul>
  <li>Clearly outline the main objectives.</li>
  <li>Define measurable goals and deliverables.</li>
</ul>

<h2>Scope of Work</h2>
<p>Describe the key features, modules, and functionality included in the project.</p>

<h2>Technical Approach</h2>
<p>Explain the technology stack, tools, and development methodology to be used.</p>

<h2>Timeline</h2>
<table>
  <thead>
    <tr><th>Phase</th><th>Description</th><th>Duration</th></tr>
  </thead>
  <tbody>
    <tr><td>Planning</td><td>Project setup and requirement gathering</td><td>2 weeks</td></tr>
    <tr><td>Development</td><td>Implementation of core features</td><td>6 weeks</td></tr>
    <tr><td>Testing &amp; Deployment</td><td>QA and production release</td><td>2 weeks</td></tr>
  </tbody>
</table>

<h2>Budget Estimate</h2>
<p>Summarize estimated costs and payment milestones.</p>

<h2>Contact</h2>
<p><strong>[Your Name]</strong><br>
<strong>[Your Company]</strong><br>
[Email / Phone]</p>
`.trim()
  },
  {
    id: "project-proposal",
    label: "Project Proposal",
    imageUrl: "/project-proposal.svg",
    initialContent: `
<h1>Project Proposal</h1>

<h2>Introduction</h2>
<p>Provide an overview of the project, its goals, and why it is being proposed.</p>

<h2>Problem Statement</h2>
<p>Describe the problem or opportunity the project aims to address.</p>

<h2>Proposed Solution</h2>
<p>Explain how the project will solve the problem or deliver value.</p>

<h2>Deliverables</h2>
<ul>
  <li>List of expected outcomes or tangible results.</li>
  <li>Acceptance criteria for each deliverable.</li>
</ul>

<h2>Project Timeline</h2>
<table>
  <thead>
    <tr><th>Phase</th><th>Description</th><th>Estimated Completion</th></tr>
  </thead>
  <tbody>
    <tr><td>Phase 1</td><td>Planning &amp; Research</td><td>[date]</td></tr>
    <tr><td>Phase 2</td><td>Implementation</td><td>[date]</td></tr>
    <tr><td>Phase 3</td><td>Testing &amp; Review</td><td>[date]</td></tr>
    <tr><td>Phase 4</td><td>Launch</td><td>[date]</td></tr>
  </tbody>
</table>

<h2>Budget</h2>
<p>Include an estimated cost breakdown.</p>

<h2>Conclusion</h2>
<p>Summarize key points and next steps for approval.</p>
`.trim()
  },
  {
    id: "business-letter",
    label: "Business Letter",
    imageUrl: "/business-letter.svg",
    initialContent: `
<address>
  <strong>[Your Name]</strong><br>
  [Your Company Name]<br>
  [Address]<br>
  [City, State ZIP]<br>
  <a href="mailto:[Email Address]">[Email Address]</a><br>
  <time datetime="[YYYY-MM-DD]">[Date]</time>
</address>

<address>
  <strong>[Recipient Name]</strong><br>
  [Recipient Title]<br>
  [Company Name]<br>
  [Address]
</address>

<p>Dear <strong>[Recipient Name]</strong>,</p>

<p>I am writing to <em>state the purpose of your letter</em> — introduce myself, make a request, express thanks, etc.</p>

<p>[Provide supporting details. Keep paragraphs concise and professional.]</p>

<p>Thank you for your time and consideration. I look forward to your response.</p>

<p>Sincerely,<br>
<strong>[Your Name]</strong><br>
[Your Title]</p>
`.trim()
  },
  {
    id: "resume",
    label: "Resume",
    imageUrl: "/resume.svg",
    initialContent: `
<header>
  <h1>[Your Name]</h1>
  <p>Email: <a href="mailto:your.email@example.com">your.email@example.com</a> | Phone: [Your Phone Number]</p>
  <p>LinkedIn: <a href="[linkedin-url]">[linkedin-url]</a> | Portfolio: <a href="[portfolio-url]">[portfolio-url]</a></p>
</header>

<section>
  <h2>Professional Summary</h2>
  <p>A concise 2–3 sentence summary highlighting your skills, experience, and career goals.</p>
</section>

<section>
  <h2>Skills</h2>
  <ul>
    <li>Skill 1</li>
    <li>Skill 2</li>
    <li>Skill 3</li>
  </ul>
</section>

<section>
  <h2>Work Experience</h2>
  <article>
    <h3>[Job Title] — [Company Name]</h3>
    <time datetime="[start-end]">[Month Year] – [Month Year]</time>
    <ul>
      <li>Key responsibility or achievement</li>
      <li>Another key result with metrics</li>
    </ul>
  </article>

  <article>
    <h3>[Job Title] — [Company Name]</h3>
    <time datetime="[start-end]">[Month Year] – [Month Year]</time>
    <ul>
      <li>Key responsibility or achievement</li>
    </ul>
  </article>
</section>

<section>
  <h2>Education</h2>
  <p><strong>[Degree / Certification]</strong> — [Institution Name] (<time datetime="[YYYY]">[Year]</time>)</p>
</section>

<section>
  <h2>Projects</h2>
  <article>
    <h3>[Project Name]</h3>
    <p>Short description of what you built, technologies used, and your contribution.</p>
  </article>
</section>

<section>
  <h2>References</h2>
  <p>Available upon request.</p>
</section>
`.trim()
  },
  {
    id: "cover-letter",
    label: "Cover Letter",
    imageUrl: "/cover-letter.svg",
    initialContent: `
<address>
  <strong>[Your Name]</strong><br>
  [Your Address]<br>
  [City, State ZIP]<br>
  <a href="mailto:[Email Address]">[Email Address]</a><br>
  <time datetime="[YYYY-MM-DD]">[Date]</time>
</address>

<p><strong>[Hiring Manager's Name]</strong><br>
[Company Name]<br>
[Company Address]</p>

<p>Dear <strong>[Hiring Manager's Name]</strong>,</p>

<p>I am excited to apply for the <strong>[Job Title]</strong> position at <strong>[Company Name]</strong>. With my background in <em>[your field/skills]</em>, I am confident I can contribute effectively to your team.</p>

<p>At <strong>[Previous Company]</strong>, I <em>[describe a key achievement or responsibility]</em>, which resulted in <em>[result or impact]</em>. I bring strong experience in <em>[skill/technology]</em> and a proven track record of <em>[result]</em>.</p>

<p>I am particularly drawn to <strong>[Company Name]</strong> because <em>[reason—values, culture, mission]</em>. I would welcome the chance to discuss how my background and skills align with your needs.</p>

<p>Thank you for considering my application. I look forward to the possibility of contributing to your team.</p>

<p>Sincerely,<br>
<strong>[Your Name]</strong></p>
`.trim()
  },
  {
    id: "letter",
    label: "Letter",
    imageUrl: "/letter.svg",
    initialContent: `
<address>
  <strong>[Your Name]</strong><br>
  [Address]<br>
  [City, State ZIP]<br>
  <time datetime="[YYYY-MM-DD]">[Date]</time>
</address>

<address>
  <strong>[Recipient Name]</strong><br>
  [Recipient Address]
</address>

<p>Dear <strong>[Recipient Name]</strong>,</p>

<p>[Start with a friendly or professional greeting, then state the main purpose of your letter.]</p>

<p>[Include supporting details or explanations in one or two concise paragraphs.]</p>

<p>Thank you for your attention, and I look forward to your reply.</p>

<p>Sincerely,<br>
<strong>[Your Name]</strong></p>
`.trim()
  }
];
