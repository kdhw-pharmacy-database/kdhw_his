import * as z from 'zod';

export const searchCfrmParamsSchema = z.object({
  page: z.coerce.number().default(1),
  per_page: z.coerce.number().default(10),
  sort: z.string().optional(),
  cfrmRegCode: z.string().optional(),
  from: z.string().optional(),
  to: z.string().optional(),
  operator: z.enum(['and', 'or']).optional(),
  townships: z.string().optional(),
  clinics: z.string().optional(),
  project: z.string().optional(),
  donor: z.string().optional(),
});

export const getCfrmsSchema = searchCfrmParamsSchema;

export type GetCfrmsSchema = z.infer<typeof getCfrmsSchema>;

export const createCfrmSchema = z.object({
  cfrmRegCode: z
    .string()
    .min(1, 'CFRMREGCODE is required')
    .max(6, 'CFRMREGCODE must be at most 6 characters')
    .optional(),
  cfrmFbPerson: z.coerce.number().int(),
  cfrmFbPersonOther: z.string().max(500).optional(),
  cfrmFbDate: z
    .union([
      z.string(),
      z.date().transform((date) => date.toISOString().split('T')[0]),
    ])
    .refine((date) => !isNaN(Date.parse(date)), {
      message: 'Invalid date format',
    }),
  cfrmFbSex: z.coerce.number().int(),
  cfrmFbAge: z.coerce.number().int(),
  // cfrmFbAgeUnit: z.coerce.number().int(),
  cfrmFbVillage: z.string().max(20).optional(),
  cfrmFbTsp: z.string().max(20).optional(),
  cfrmFbDiv: z.string().max(20).optional(),
  cfrmFbSatify1: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  cfrmFbSatify2: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  cfrmFbSatify3: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  cfrmFbSatifyDetail: z.string().max(1000).optional(),
  cfrmFbDsee: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  cfrmFbDhear: z.coerce.number().int(),
  cfrmFbDwalk: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  cfrmFbDcommu: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  cfrmFbDrembr: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  cfrmFbDwash: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  cfrmFbPersonCat1: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  cfrmFbPersonCat2: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  cfrmFbPersonCat2Other: z.string().max(500).optional(),
  cfrmFbPersonCat2Name: z.string().max(100).optional(),
  cfrmFbPersonCat2Contact: z.string().max(100).optional(),
  cfrmFbOpenerName: z.string().max(100).optional(),
  cfrmFbOpenerPosition: z.string().max(100).optional(),
  cfrmFbOpenerTsp: z.string().max(100).optional(),
  cfrmFbOpenerDiv: z.string().max(100).optional(),
  cfrmFbProject: z.string().max(20).optional(),
  cfrmFbOpenerDate: z
    .union([
      z.string(),
      z.date().transform((date) => date.toISOString().split('T')[0]),
    ])
    .refine((date) => !isNaN(Date.parse(date)), {
      message: 'Invalid date format',
    }),
  cfrmFbReslAct: z.string().max(500).optional(),
  cfrmFbReslPerson: z.coerce.number().int(),
  cfrmFbRespMeth: z.coerce.number().int(),
  cfrmFbRespMethO: z.string().max(1000).optional(),
  cfrmFbComplaint: z.coerce.number().int(),
  cfrmFbComplainOther: z.string().max(1000).optional(),
  cfrmFbRecPerson: z.string().max(100).optional(),
  // cfrmFbUsrLogin: z.string().max(20).optional(),
  // cfrmFbInsert: z.string().optional(), // Assuming timestamp stored as a string
  // cfrmFbUpdate: z.string().optional(), // Assuming timestamp stored as a string
  // cfrmFbStatus: z
  // .preprocess((val) => {
  //   if (val === '' || val === null || val === undefined) return null;
  //   return Number(val);
  // }, z.number().nullable())
  // .optional(),
  // cfrmFbSysnc: z
  // .preprocess((val) => {
  //   if (val === '' || val === null || val === undefined) return null;
  //   return Number(val);
  // }, z.number().nullable())
  // .optional(),
  cfrmFbType1: z.coerce.number().int(),
  cfrmFbType2: z.coerce.number().int(),
  cfrmFbType3: z.coerce.number().int(),
  cfrmFbType3Other: z.string().max(500).optional(),
  cfrmFbActDate: z.union([z.string(), z.date()]),
  cfrmFbReslDate: z
    .union([
      z.string(),
      z.date().transform((date) => date.toISOString().split('T')[0]),
    ])
    .refine((date) => !isNaN(Date.parse(date)), {
      message: 'Invalid date format',
    }),
  cfrmFbOrg: z.string().max(20).optional(),
  cfrmFbComplaintPending: z.string().max(1000).optional(),
  cfrmFbPorg: z.string().max(20).optional(),
});

export type CreateCfrmSchema = z.infer<typeof createCfrmSchema>;
