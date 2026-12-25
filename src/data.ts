// EDIT ME: all your personal content lives here.
export const contact = { email: '', github: '', linkedin: '', social: '' } // e.g. github: 'https://github.com/you'

export const projects = [1, 2, 3].map(n => ({
  title: `Project slot ${n}`,
  text: ['A home lab or Linux setup you have built.', 'A networking exercise or diagram you have worked on.', 'A script or small tool you have written.'][n - 1],
  tags: [['Linux', 'Virtualization'], ['Networking'], ['Programming']][n - 1],
  image: '', // e.g. 'images/project1.jpg'
  github: '',
}))

export const expertise = [
  ['Information Technology', 'How computers, hardware and services fit together, and how to troubleshoot them.', 'Hardware, operating systems, support'],
  ['Cybersecurity', 'How systems are attacked and how they are defended.', 'Security basics, threats, hardening'],
  ['Linux & Operating Systems', 'Getting comfortable in the shell and understanding what happens underneath.', 'Command line, permissions, processes'],
  ['Networking', 'How data travels, and where it can be exposed.', 'TCP/IP, DNS, routing, firewalls'],
  ['Programming', 'Writing code to automate tasks and understand software.', 'Scripting, logic, tooling'],
  ['Ethical Hacking', 'Finding weaknesses only with permission, then helping fix them.', 'Legal labs, methodology, reporting'],
]

export const journey = [
  ['IT fundamentals', 'Hardware, operating systems and troubleshooting.'],
  ['Networking', 'Protocols, addressing and traffic analysis.'],
  ['Linux', 'Shell, permissions, services and scripting.'],
  ['Programming', 'Automating work and reading other people’s code.'],
  ['Security foundations', 'Common vulnerabilities and defensive thinking.'],
  ['Ethical hacking labs', 'Practicing only on systems built for it or with written permission.'],
  ['Red Team and penetration testing', 'The goal I am working toward.'],
]
