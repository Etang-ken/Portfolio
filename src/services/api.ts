import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { z } from 'zod';
import * as s from './schemas';

const suffix = import.meta.env.PROD ? '.json' : '';
const baseUrl = `${import.meta.env.VITE_API_URL ?? '/api'}/v1`;

const read = <T extends z.ZodType>(path: string, schema: T) => ({
  query: () => `${path}${suffix}`,
  responseSchema: schema,
  catchSchemaFailure: () => ({ status: 'CUSTOM_ERROR' as const, error: 'Invalid data received from the server.' }),
});

const fail = (error: string) => ({ error: { status: 'CUSTOM_ERROR' as const, error } });

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl, timeout: 8000 }),
  endpoints: (b) => ({
    getProfile: b.query<s.Profile, void>(read('/profile', s.profileSchema)),
    getStats: b.query<s.Stat[], void>(read('/stats', z.array(s.statSchema))),
    getSocials: b.query<s.Social[], void>(read('/socials', z.array(s.socialSchema))),
    getServices: b.query<s.Service[], void>(read('/services', z.array(s.serviceSchema))),
    getExperience: b.query<s.Experience[], void>(read('/experience', z.array(s.experienceSchema))),
    getEducation: b.query<s.Education[], void>(read('/education', z.array(s.educationSchema))),
    getSkillGroups: b.query<s.SkillGroup[], void>(read('/skillGroups', z.array(s.skillGroupSchema))),
    getProjects: b.query<s.Project[], void>(read('/projects', z.array(s.projectSchema))),
    sendMessage: b.mutation<null, ContactPayload>({
      queryFn: async ({ name, email, message }) => {
        const { VITE_EMAILJS_SERVICE_ID: service, VITE_EMAILJS_TEMPLATE_ID: template, VITE_EMAILJS_PUBLIC_KEY: key } = import.meta.env;
        if (!service || !template || !key) return fail('The contact form is not available right now.');
        try {
          const { default: emailjs } = await import('@emailjs/browser');
          await emailjs.send(service, template, { from_name: name, email, message }, { publicKey: key });
          return { data: null };
        } catch {
          return fail('Your message could not be sent.');
        }
      },
    }),
  }),
});

export const {
  useGetProfileQuery, useGetStatsQuery, useGetSocialsQuery, useGetServicesQuery, useGetExperienceQuery,
  useGetEducationQuery, useGetSkillGroupsQuery, useGetProjectsQuery, useSendMessageMutation,
} = api;

export function errorMessage(error: unknown): string {
  if (error && typeof error === 'object') {
    const e = error as { status?: unknown; error?: unknown; message?: unknown };
    if (typeof e.message === 'string') return e.message;
    if (e.status === 'TIMEOUT_ERROR') return 'The request took too long.';
    if (e.status === 'FETCH_ERROR') return 'Could not reach the server.';
    if (e.status === 'CUSTOM_ERROR' && typeof e.error === 'string') return e.error;
  }
  return 'Something went wrong while loading this section.';
}
