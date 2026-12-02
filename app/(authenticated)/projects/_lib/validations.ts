import * as z from 'zod';

export const searchProjectParamsSchema = z.object({
  page: z.coerce.number().default(1),
  per_page: z.coerce.number().default(10),
  sort: z.string().optional(),
  projectName: z.string().optional(),
  from: z.string().optional(),
  to: z.string().optional(),
  operator: z.enum(['and', 'or']).optional(),
});

export const getProjectsSchema = searchProjectParamsSchema;

export type GetProjectsSchema = z.infer<typeof getProjectsSchema>;

export const createProjectSchema = z.object({
  projectId: z.string().max(10),
  projectName: z
    .string()
    .min(4, { message: 'Project name must be at least 4 characters long' })
    .max(100, { message: 'Project name must be 100 characters or less' }),
  donorId: z
    .string()
    .max(10, { message: 'Donor ID must be 10 characters or less' })
    .optional(),
  projectStartDate: z.date().optional(),
  projectEndDate: z.date().optional(),
  projectDescription: z
    .string()
    .max(255, { message: 'Project description must be 255 characters or less' })
    .optional(),
  projectStatus: z.number().int().optional(),
});

export type CreateProjectSchema = z.infer<typeof createProjectSchema>;
