import { Award, BookOpen, Briefcase, Cpu, FlaskConical, FolderGit2, House, Mail, User } from 'lucide-react'

/** Sidebar / mobile menu. `id` is the section id on the home page; the number is also shown in each section header. */
export const siteNav = [
  { id: 'top', n: '01', label: 'Home', Icon: House },
  { id: 'about', n: '02', label: 'About', Icon: User },
  { id: 'certifications', n: '03', label: 'Certifications', Icon: Award },
  { id: 'skills', n: '04', label: 'Skills', Icon: Cpu },
  { id: 'experience', n: '05', label: 'Experience', Icon: Briefcase },
  { id: 'projects', n: '06', label: 'Projects', Icon: FolderGit2 },
  { id: 'lab', n: '07', label: 'Home Lab', Icon: FlaskConical },
  { id: 'contact', n: '08', label: 'Contact', Icon: Mail },
] as const

export const resourcesNav = { href: '#/resources', n: '09', label: 'Cybersecurity Resources', Icon: BookOpen }

export const sectionNumber = (id: string) => siteNav.find((s) => s.id === id)?.n ?? ''
