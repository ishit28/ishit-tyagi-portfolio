// ── Edit this file to update any content on the site. ────────────────────

export const profile = {
  name: 'Ishit Tyagi',
  role: 'Full-Stack Web Developer',
  subrole: 'DBMS & Systems Engineer',
  location: 'Indirapuram, Ghaziabad, UP, India',
  email: 'tyagiishit91@gmail.com',
  phone: '+91 7618137975',
  linkedin: 'https://www.linkedin.com/in/ishittyagi',
  // TODO: add your GitHub profile URL here
  github: 'https://github.com/',
  summary:
    'Analytically strong Computer Science graduate with hands-on database and IT compliance experience at India Optel Limited (OLF). Combines core competencies in DBMS (Oracle, MySQL) and full-stack web development with a broad foundation in emerging digital technologies to deliver secure, efficient technical solutions.',
  status: 'Open to full-stack developer roles',
}

export const education = [
  {
    school: 'Chandigarh University',
    degree: 'Bachelor of Engineering, Computer Science',
    detail: 'DBMS, Operating Systems, Computer Networks, Software Engineering, Web Technologies',
    period: 'Aug 2021 — Jun 2024',
  },
  {
    school: 'Krishna Institute of Polytechnic',
    degree: 'Diploma, Computer Science Engineering',
    detail: 'Board of Technical Education, Uttar Pradesh',
    period: 'Aug 2018 — Jun 2021',
  },
]

// Proficiency is out of 5 — purely a visual indicator, tweak freely.
export const skills = [
  { field: 'JavaScript', category: 'Language', level: 4 },
  { field: 'React', category: 'Frontend', level: 4 },
  { field: 'HTML / CSS', category: 'Frontend', level: 5 },
  { field: 'Java', category: 'Language', level: 4 },
  { field: 'C++', category: 'Language', level: 3 },
  { field: 'C', category: 'Language', level: 3 },
  { field: 'Oracle DBMS', category: 'Database', level: 4 },
  { field: 'MySQL', category: 'Database', level: 4 },
  { field: 'Git', category: 'Tool', level: 4 },
  { field: 'Visual Studio', category: 'Tool', level: 4 },
  { field: 'MS Office', category: 'Tool', level: 4 },
]

export const experience = [
  {
    company: 'India Optel Limited (OLF), Dehradun (DPSU)',
    role: 'Opto Electronics Factory — IT & DBMS',
    period: 'Jun 2025 — Jun 2026',
    points: [
      'Designed and managed a relational training database, structuring schemas to track personnel metrics with data integrity and efficient retrieval.',
      'Assisted in endpoint management and infrastructure compliance aligned with the Chakravyuh Security system.',
      'Contributed to defense-grade workflows — documentation and fixture testing for a gun position sensor environmental testing stand.',
      'Drafted official bilingual internal notes, managed training nominations, and supported internal cybersecurity awareness initiatives.',
    ],
  },
]

export const projects = [
  {
    id: '01',
    title: 'School Management System',
    period: 'Aug 2024 — Sep 2024',
    description:
      'A relational database system built on Oracle DBMS to manage students, teachers, classes, attendance, and fees — with full CRUD operations and referential integrity.',
    stack: ['Oracle DBMS', 'SQL', 'PL/SQL'],
    // TODO: add a live demo / GitHub link when available
    link: '',
    repo: '',
  },
  {
    id: '02',
    title: 'BlueStar Clone Project',
    period: 'Aug 2024 — Sep 2024',
    description:
      'A front-end clone build focused on replicating a polished commercial UI — responsive layouts, component structure, and interactive elements.',
    // TODO: confirm the exact stack used for this project
    stack: ['HTML', 'CSS', 'JavaScript', 'React'],
    link: '',
    repo: '',
  },
]

export const certifications = [
  {
    title: 'Full-Stack Web Development Bootcamp',
    issuer: 'CodeHelp',
    period: 'Mar 2023 — Aug 2023',
    detail: 'Rigorous 4.5-month intensive training program covering comprehensive web development.',
  },
  {
    title: 'FutureSkills — TalentNext',
    issuer: 'Wipro / NASSCOM',
    period: 'Nov 2023 — Mar 2024',
    detail:
      'NASSCOM FutureSkills foundational programs in Artificial Intelligence, Cloud Computing, Cisco Cybersecurity, IoT, and RPA.',
  },
]
