import * as z from 'zod';

export const searchClinicParamsSchema = z.object({
  page: z.coerce.number().default(1),
  per_page: z.coerce.number().default(10),
  sort: z.string().optional(),
  clnName: z.string().optional(),
  from: z.string().optional(),
  to: z.string().optional(),
  operator: z.enum(['and', 'or']).optional(),
  townships: z.string().optional(),
  clinics: z.string().optional(),
  project: z.string().optional(),
  donor: z.string().optional(),
});

export const getClinicsSchema = searchClinicParamsSchema;

export type GetClinicsSchema = z.infer<typeof getClinicsSchema>;

export const createClinicSchema = z.object({
  clnId: z.string().optional(),
  clnName: z
    .string()
    .min(4, { message: 'Full Name must be at least 4 characters long' }),
  clnTsp: z.string(),
  ehoTsp: z.string().optional(),
  clnPop: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
});

export type CreateClinicSchema = z.infer<typeof createClinicSchema>;
