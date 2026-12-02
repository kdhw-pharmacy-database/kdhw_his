import * as z from 'zod';

export const searchVillageParamsSchema = z.object({
  page: z.coerce.number().default(1),
  per_page: z.coerce.number().default(10),
  sort: z.string().optional(),
  villageName: z.string().optional(),
  from: z.string().optional(),
  to: z.string().optional(),
  operator: z.enum(['and', 'or']).optional(),
  townships: z.string().optional(),
  villages: z.string().optional(),
  project: z.string().optional(),
  donor: z.string().optional(),
});

export const getVillagesSchema = searchVillageParamsSchema;

export type GetVillagesSchema = z.infer<typeof getVillagesSchema>;

export const createVillageSchema = z.object({
  id: z.number().int().optional(), // Auto-incremented ID, optional in Zod since it’s typically generated
  villageCode: z.string().max(20).optional(), // Unique string, max length from @db.VarChar(20)
  villageName: z
    .string()
    .max(100, { message: 'Village name must be 100 characters or less' })
    .optional(), // Optional string with max length from @db.VarChar(100)
  villageNameMM: z
    .string()
    .max(100, { message: 'Village name (MM) must be 100 characters or less' })
    .optional(), // Optional string with max length from @db.VarChar(100)
  villageMalePop: z.coerce.number().int().default(0).optional(), // Integer with default 0, coerced for flexibility
  villageFemalePop: z.coerce.number().int().default(0).optional(), // Integer with default 0, coerced
  villageLatitude: z.coerce.number().default(0.0).optional(), // Float with default 0.0, coerced
  villageLongitude: z.coerce.number().default(0.0).optional(), // Float with default 0.0, coerced
  villageHousehold: z.coerce.number().int().default(0).optional(), // Integer with default 0, coerced
  tspId: z.string().max(100).optional(), // Optional string with max length from @db.VarChar(100)
  tspIdeho: z.string().max(100).optional(), // Optional string with max length from @db.VarChar(100)
  villageStatus: z.coerce.number().int().default(0).optional(), // Integer with default 0, coerced
});

export type CreateVillageSchema = z.infer<typeof createVillageSchema>;
