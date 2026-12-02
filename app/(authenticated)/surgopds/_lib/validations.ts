import { today } from '@/lib/constants';
import * as z from 'zod';

export const searchSurgopdParamsSchema = z.object({
  page: z.coerce.number().default(1),
  per_page: z.coerce.number().default(10),
  sort: z.string().optional(),
  gmRegId: z.string().optional(),
  from: z.string().optional(),
  to: z.string().optional(),
  operator: z.enum(['and', 'or']).optional(),
  townships: z.string().optional(),
  clinics: z.string().optional(),
  project: z.string().optional(),
  donor: z.string().optional(),
});

export const getSurgopdSchema = searchSurgopdParamsSchema;

export type GetSurgopdSchema = z.infer<typeof getSurgopdSchema>;

export const createSurgopdSchema = z
  .object({
    gmRegId: z
      .string()
      .max(9, 'REG ID must be exactly 9 characters')
      .regex(
        /^[A-Z][A-Z0-9]{8}$/,
        'REG ID must start with an uppercase letter followed by 8 characters'
      ),
    gmAge: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    gmProvidedDate: z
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
    gmType: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    gmDonor: z.string().max(10).optional(),
    gmOrg: z.string().max(10).optional(),
    gmProject: z.string().max(10),
    gmTsp: z.string().max(20).optional(),
    gmPlace: z.coerce.number().min(1, 'Provided Place is required'),
    gmVillage: z.string().min(1, 'Village is required'), //.optional(),

    gmOtherVillage: z.string().max(100).optional(),
    gmProviderName: z.string().max(30).optional(),
    gmLate: z.coerce.number().optional(),
    gmProviderPosition: z.coerce
      .number()
      .min(1, 'Provided Position is required'),
    // gmUsrLogin: z.string().max(30).optional(),
    gmWt: z.coerce.number(),
    gmHt: z.coerce.number(),
    gmBp: z.string().max(15).default('000/000'),
    gmPr: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    gmRr: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    gmTemp: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    gmP: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    gmA: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    gmHe: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    gmGmType: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    gmPreg: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    gmLab: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional()
      .default(0),
    gmOtherDx: z.string().max(1000).optional(),
    gmDx1: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    gmDx2: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    gmDx3: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    gmComplaint: z.string().max(1000).optional(),
    gmProcedure: z.string().max(1000).optional(),
    gmTx: z.string().max(1000).optional(),
    gmOutcome: z.coerce.number().min(1, 'Patient Outcome is required'),
    gmRefTo: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    gmRefToOther: z.string().max(255).optional(),
    gmRefReason: z.string().max(255).optional(),
    gmDeathReason: z.string().max(255).optional(),
    gmAgeUnit: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    // gmSs: z.string().max(1000).optional(),
    // gmPe: z.string().max(1000).optional(),
    gmTempUnit: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    // gmHepb: z.preprocess((val) => {if (val === '' || val === null || val === undefined) return null;return Number(val);}, z.number().nullable()).optional(),
    gmClnId: z.string().min(1, 'Clinic is required.'), //.optional(),
    // gmInsert: z.date().optional(),
    // gmUpdate: z.date().optional(),
    // gmStatus: z.preprocess((val) => {if (val === '' || val === null || val === undefined) return null;return Number(val);}, z.number().nullable()).optional().default(0),
    // gmSync: z.preprocess((val) => {if (val === '' || val === null || val === undefined) return null;return Number(val);}, z.number().nullable()).optional().default(0),
    gmRemark: z.string().max(255).optional(),
    gmMuac: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    // gmDxStatus: z.preprocess((val) => {if (val === '' || val === null || val === undefined) return null;return Number(val);}, z.number().nullable()).optional().default(0),
    // gmMigrant: z.preprocess((val) => {if (val === '' || val === null || val === undefined) return null;return Number(val);}, z.number().nullable()).optional(),
    gmIdp: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    gmDSee: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    gmDHear: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    gmDWalk: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    gmDRembr: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    gmDWash: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    gmDCommu: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    // gmLacMother: z.preprocess((val) => {if (val === '' || val === null || val === undefined) return null;return Number(val);}, z.number().nullable()).optional(),
    gmDisability: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    gmDiarrhoea: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    gmPneumonia: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),

    //for lab table validation
    labId: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional()
      .optional(),
    labRdt: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional()
      .optional(),
    labMicroscopic: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional()
      .optional(),
    labHb: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional()
      .optional(),
    labBg: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional()
      .optional(),
    labRh: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional()
      .optional(),
    labUcg: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional()
      .optional(),
    labUSugar: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional()
      .optional(),
    labUProtein: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional()
      .optional(),
    labGono: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional()
      .optional(),
    labTricho: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional()
      .optional(),
    labCandida: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional()
      .optional(),
    labRpr: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional()
      .optional(),
    labTpha: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional()
      .optional(),
    labVdrl: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional()
      .optional(),
    labHiv: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional()
      .optional(),
    labHbv: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional()
      .optional(),
    labHcv: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional()
      .optional(),
    labSsource: z.string().max(20).optional(), // source from anc, pnc ,gm ...
    labOther: z.string().max(1000).optional(),
    labRbs: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional()
      .default(0.0),
  })
  .refine(
    (data) => {
      // If gmTemp is not null, then gmTempUnit must be provided (not empty)
      return (
        data.gmTemp === 0 ||
        (data.gmTempUnit !== undefined && data.gmTempUnit !== 0)
      );
    },
    {
      message: 'Temp Unit is required when Temp is not null',
      path: ['gmTempUnit'], // This sets the error path to gmTempUnit
    }
  );

export type CreateSurgopdSchema = z.infer<typeof createSurgopdSchema>;
