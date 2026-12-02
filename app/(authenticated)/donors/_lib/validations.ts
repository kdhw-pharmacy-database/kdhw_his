import * as z from 'zod';

export const searchDonorParamsSchema = z.object({
  page: z.coerce.number().default(1),
  per_page: z.coerce.number().default(10),
  sort: z.string().optional(),
  donorName: z.string().optional(),
  from: z.string().optional(),
  to: z.string().optional(),
  operator: z.enum(['and', 'or']).optional(),
  townships: z.string().optional(),
  donors: z.string().optional(),
  project: z.string().optional(),
  donor: z.string().optional(),
});

export const getDonorsSchema = searchDonorParamsSchema;

export type GetDonorsSchema = z.infer<typeof getDonorsSchema>;

export const createDonorSchema = z.object({
  donorId: z.string().max(10),
  donorName: z
    .string()
    .min(4, { message: 'Donor name must be at least 4 characters long' })
    .max(100, { message: 'Donor name must be 100 characters or less' }),
  donorShortName: z
    .string()
    .max(10, { message: 'Donor short name must be 10 characters or less' })
    .optional(),
  grantName: z
    .string()
    .max(45, { message: 'Grant name must be 45 characters or less' })
    .optional(),
  // startDate: z
  //   .union([
  //     z.string(),
  //     z.date().transform((date) => date.toISOString().split('T')[0]),
  //   ])
  //   .refine((date) => !isNaN(Date.parse(date)), {
  //     message: 'Invalid date format',
  //   })
  //   .optional(),
  // endDate: z
  //   .union([
  //     z.string(),
  //     z.date().transform((date) => date.toISOString().split('T')[0]),
  //   ])
  //   .refine((date) => !isNaN(Date.parse(date)), {
  //     message: 'Invalid date format',
  //   })
  //   .optional(),
});

export type CreateDonorSchema = z.infer<typeof createDonorSchema>;
