import { z } from 'zod';

export const profileSchema = z.object({
  name: z.string(),
  role: z.string(),
  location: z.string(),
  timezone: z.string(),
  available: z.boolean(),
  email: z.string(),
  phone: z.string(),
  whatsapp: z.string(),
  tagline: z.string(),
  summary: z.array(z.string()),
  languages: z.array(z.string()),
  cvUrl: z.string(),
  photo: z.object({ src480: z.string(), src960: z.string(), alt: z.string() }),
});
export const statSchema = z.object({ id: z.string(), value: z.string(), label: z.string() });
export const socialSchema = z.object({ id: z.string(), label: z.string(), url: z.string() });
export const serviceSchema = z.object({ id: z.number(), title: z.string(), description: z.string() });
export const experienceSchema = z.object({
  id: z.number(),
  role: z.string(),
  company: z.string(),
  type: z.string(),
  start: z.string(),
  end: z.string(),
  highlights: z.array(z.string()),
  tags: z.array(z.string()),
});
export const educationSchema = z.object({ id: z.number(), degree: z.string(), school: z.string(), year: z.string() });
export const skillGroupSchema = z.object({ id: z.number(), title: z.string(), skills: z.array(z.string()) });
export const projectSchema = z.object({
  id: z.number(),
  title: z.string(),
  kind: z.enum(['professional', 'open-source']),
  category: z.string(),
  summary: z.string(),
  tags: z.array(z.string()),
  link: z.string().nullable(),
  note: z.string().nullable(),
});

export type Profile = z.infer<typeof profileSchema>;
export type Stat = z.infer<typeof statSchema>;
export type Social = z.infer<typeof socialSchema>;
export type Service = z.infer<typeof serviceSchema>;
export type Experience = z.infer<typeof experienceSchema>;
export type Education = z.infer<typeof educationSchema>;
export type SkillGroup = z.infer<typeof skillGroupSchema>;
export type Project = z.infer<typeof projectSchema>;
