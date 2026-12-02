import { today } from '@/lib/constants';
import { requireUnitIfNotNull } from '@/lib/utils';
import * as z from 'zod';

export const searchFpParamsSchema = z.object({
  page: z.coerce.number().default(1),
  per_page: z.coerce.number().default(10),
  sort: z.string().optional(),
  fpRegId: z.string().optional(),
  from: z.string().optional(),
  to: z.string().optional(),
  operator: z.enum(['and', 'or']).optional(),
  townships: z.string().optional(),
  clinics: z.string().optional(),
  project: z.string().optional(),
  donor: z.string().optional(),
});

export const getFpsSchema = searchFpParamsSchema;

export type GetFpSchema = z.infer<typeof getFpsSchema>;

export const createFpSchema = z
  .object({
    fpRegId: z
      .string()
      .max(9, 'REG ID must be exactly 9 characters')
      .regex(
        /^[A-Z][A-Z0-9]{8}$/,
        'REG ID must start with an uppercase letter followed by 8 characters'
      ),
    fpProvidedDate: z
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
    fpType: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpDonor: z.string().max(10).optional(),
    fpOrg: z.string().max(10).optional(),
    fpProject: z.string().max(10),
    fpTsp: z.string().max(20).optional(),
    fpPlace: z.coerce.number().min(1, 'Provided Place is required'), //.optional(),
    fpVillage: z.string().min(1, 'Clinic is required'), //.optional(),

    fpOtherVillage: z.string().max(100).optional(),
    fpProviderName: z.string().max(30).optional(),
    fpLate: z.coerce.number().optional(),
    fpProviderPosition: z.coerce
      .number()
      .min(1, 'Provided Position is required'),
    fpWt: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpHt: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpBp: z.string().max(10).optional().default('000/000'),
    fpPr: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpRr: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpTemp: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    // fpFirstMens: z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    // fpMarriage: z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    // fpYoungestChild: z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    // fpYoungestChildUnit: z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    fpP: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpA: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpReason: z.string().max(255).optional(),
    // fpMensCycle: z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    // fpMensPain: z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    // fpVagBleeding: z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    // fpPreference: z.string().max(15).optional(),
    // fpLmp: z.date().optional(),
    fpHisa: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    // fpSexualContact: z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    // fpCurrentMethod: z.string().max(255).optional(),
    // fpCurrentMethodDur: z.string().max(255).optional(),
    fpCondomM: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpCondomF: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpDepo: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpCoc: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpPop: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpEc: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpImp3: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpImp4: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpImp5: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpIudCu: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpIudMulti: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpNa: z.coerce.number().min(1, 'New Acceptor is required'),
    // fpFuDate: z.date().optional(),
    fpRefImp: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpRefIud: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpRefTl: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpRefVt: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpCslFp: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpCslFer: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpCondomMbk: z
      .preprocess((val) => {
        if (val === '' || val === null) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpCondomFbk: z
      .preprocess((val) => {
        if (val === '' || val === null) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpEcBk: z
      .preprocess((val) => {
        if (val === '' || val === null) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpOutcome: z.coerce.number().min(1, 'Patient Outcome is required'), //.optional(),
    fpRefTo: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpDeathReason: z.string().max(255).optional(),
    fpUsrLogin: z.string().max(30).optional(),
    fpLab: z.coerce.number().int().default(0),
    // fpInsert: z.date().optional(),
    fpOffMethod: z.string().max(1000).optional(),
    fpRemark: z.string().max(1000).optional(),
    fpAge: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpAgeUnit: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpTempUnit: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpClnId: z.string().min(1, 'Clinic is required'), //.optional(),
    fpDepoSc: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    // fpUpdate: z.date().optional(),
    // fpStatus: z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional().default(0),
    // fpSync: z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional().default(0),
    fpRemoval: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpRefReason: z.string().max(1000).optional(),
    fpRefToOther: z.string().max(1000).optional(),
    // fpImsc: z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    // fpMigrant: z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    fpIdp: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpDSee: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpDHear: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpDWalk: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpDRembr: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpDWash: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    fpDCommu: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    // fpPreg: z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    // fpLacMother: z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    fpDisability: z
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
    labSsource: z.string().max(20).optional(), // source from anc, pnc ,gm ...
    labOther: z.string().max(1000).optional(),
    labRbs: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional()
      .default(0.0),
    // labOrg: z.string().max(10).optional(), // String with a max length of 10
    // labInsert: z.date().optional(), // Date for `LABINSERT`
    // labUpdate: z.date().optional(), // Date for `LABUPDATE`
    // labStatus: z.number().int().optional().default(0), // Integer with default value
    // labSync: z.number().int().optional().default(0), // Integer with default value
    // labTest: z.number().int().optional().default(0) // Integer with default value
  })
  .refine(requireUnitIfNotNull('fpTemp', 'fpTempUnit').validate, {
    message: requireUnitIfNotNull('fpTemp', 'fpTempUnit').message,
    path: requireUnitIfNotNull('fpTemp', 'fpTempUnit').path,
  });

export type CreateFpSchema = z.infer<typeof createFpSchema>;
