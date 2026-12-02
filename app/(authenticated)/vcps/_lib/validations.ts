import * as z from 'zod';

export const searchVillageOrgProjParamsSchema = z.object({
  page: z.coerce.number().default(1),
  per_page: z.coerce.number().default(10),
  sort: z.string().optional(),
  villageCode: z.string().optional(),
  from: z.string().optional(),
  to: z.string().optional(),
  operator: z.enum(['and', 'or']).optional(),
  townships: z.string().optional(),
  villageOrgProjs: z.string().optional(),
  project: z.string().optional(),
  donor: z.string().optional(),
});

export const getVillageOrgProjsSchema = searchVillageOrgProjParamsSchema;

export type GetVillageOrgProjsSchema = z.infer<typeof getVillageOrgProjsSchema>;

export const createVillageOrgProjSchema = z.object({
  // id: z.number().int().positive(), // Required, autoincremented ID
  villageCode: z.string().max(20).nullable().optional(), // VARCHAR(20), nullable
  villageName: z.string().max(100).nullable().optional(), // VARCHAR(100), nullable
  // orgCode: z.string().max(10).nullable().optional(), // VARCHAR(10), nullable
  projCode: z.string().max(10).nullable().optional(), // VARCHAR(10), nullable
  // tspCode: z.string().max(20).nullable().optional(), // VARCHAR(20), nullable
  clnCode: z.string().max(20).nullable().optional(), // VARCHAR(20), nullable
  // vopStatus: z.number().int().default(0).nullable().optional(), // Int with default 0, nullable
  // vopInsert: z.date().nullable().optional(), // DateTime, nullable
  // vopUpdate: z.date().nullable().optional(), // DateTime, nullable
  // vopRemark: z.string().max(255).nullable().optional(), // VARCHAR(255), nullable
  // vopVlt: z.number().int().default(0).nullable().optional(), // Int with default 0, nullable
  // vopInfomx: z.number().int().default(0).nullable().optional(), // Int with default 0, nullable
  // vopMpop: z.number().int().nullable().optional(), // Int, nullable
  // vopFpop: z.number().int().nullable().optional(), // Int, nullable
  // vopHhold: z.number().int().nullable().optional(), // Int, nullable
});

export type CreateVillageOrgProjSchema = z.infer<
  typeof createVillageOrgProjSchema
>;
