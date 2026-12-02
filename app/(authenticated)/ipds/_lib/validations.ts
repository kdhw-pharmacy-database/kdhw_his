import { today } from '@/lib/constants';
import * as z from 'zod';

export const searchIpdParamsSchema = z.object({
  page: z.coerce.number().int().default(1),
  per_page: z.coerce.number().int().default(10),
  sort: z.string().optional(),
  ipdRegId: z.string().optional(),
  from: z.string().optional(),
  to: z.string().optional(),
  operator: z.enum(['and', 'or']).optional(),
  townships: z.string().optional(),
  clinics: z.string().optional(),
  project: z.string().optional(),
  donor: z.string().optional(),
});

export const getIpdSchema = searchIpdParamsSchema;

export type GetIpdSchema = z.infer<typeof getIpdSchema>;

export const createIpdSchema = z.object({
  ipdRegId: z
    .string()
    .max(9, 'REG ID must be exactly 9 characters')
    .regex(
      /^[A-Z][A-Z0-9]{8}$/,
      'REG ID must start with an uppercase letter followed by 8 characters'
    ),
  ipdProvidedDate: z
    .union([
      z.string(),
      z.date().transform((date) => date.toISOString().split('T')[0]),
    ])
    .refine((date) => !isNaN(Date.parse(date)), {
      message: 'Invalid date format',
    })
    .refine(
      (date) => {
        today.setHours(0, 0, 0, 0);
        const inputDate = new Date(date);
        inputDate.setHours(0, 0, 0, 0);
        return inputDate <= today;
      },
      {
        message: 'Date cannot be in the future',
      }
    ),
  ipdAge: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  ipdBedNo: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  ipdDonor: z.string().max(10).optional(),
  ipdOrg: z.string().max(10).optional(),
  ipdProject: z.string().max(10),
  ipdTsp: z.string().max(100).optional(),
  ipdVillage: z.string().min(1, 'Village is required.'),

  ipdOtherVillage: z.string().max(100).optional(),
  ipdPlace: z.coerce.number().min(1, 'Provided Place is required'),
  ipdProviderPosition: z.coerce
    .number()
    .min(1, 'Provided Position is required'),
  // ipdType: z.coerce.number().int(),
  ipdProviderName: z.string().max(30).optional(),
  ipdAddress: z.string().max(100).optional(),
  // ipdUsrLogin: z.string().max(100).optional(),
  ipdComplaint: z.string().max(1000).optional(),
  ipdLab: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  ipdDx: z.string().max(1000).optional(),
  ipdDx1: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  ipdDx2: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  ipdDx3: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  ipdOtherDx: z.string().max(1000).optional(),
  ipdOutcomeDate: z.union([z.string(), z.date()]),
  ipdOutcome: z.coerce.number().min(1, 'Patient Outcome is required'),
  ipdRefTo: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  ipdRefToOther: z.string().max(1000).optional(),
  ipdDeathReason: z.string().max(1000).optional(),
  ipdRefReason: z.string().max(1000).optional(),
  ipdAgeUnit: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  ipdClnId: z.string().min(1, 'Clinic is required.'),
  // ipdInsert: z.date().optional(),
  // ipdUpdate: z.date().optional(),
  // ipdStatus: z.coerce.number().int().default(0),
  // ipdSync: z.coerce.number().int().default(0),
  ipdGmType: z.coerce.number().int().default(0), // for form
  //for lab table validation
  labId: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  labRdt: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  labMicroscopic: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  labHb: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  labBg: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  labRh: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  labUcg: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  labUSugar: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  labUProtein: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  labGono: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  labTricho: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  labCandida: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  labRpr: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  labTpha: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  labVdrl: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  labHiv: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  labHbv: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  labHcv: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional(),
  labSsource: z.string().max(20).optional(), // source from anc, pnc ,Ipd ...
  labOther: z.string().max(1000).optional(),
  labRbs: z
    .preprocess((val) => {
      if (val === '' || val === null || val === undefined) return null;
      return Number(val);
    }, z.number().nullable())
    .optional()
    .default(0.0),
  ipdLate: z.coerce.number().optional(),
});

export type CreateIpdSchema = z.infer<typeof createIpdSchema>;
