import { today } from '@/lib/constants';
import {
  getDonorNameFromLocal,
  getLocalstoreValue,
  getProjectNameFromLocal,
  requireUnitIfNotNull,
} from '@/lib/utils';
import * as z from 'zod';

export const searchAncParamsSchema = z.object({
  page: z.coerce.number().default(1),
  per_page: z.coerce.number().default(10),
  sort: z.string().optional(),
  anRegId: z.string().optional(),
  from: z.string().optional(),
  to: z.string().optional(),
  operator: z.enum(['and', 'or']).optional(),
  townships: z.string().optional(),
  clinics: z.string().optional(),
  project: z.string().optional(),
  donor: z.string().optional(),
});

export const getAncsSchema = searchAncParamsSchema;

export type GetAncsSchema = z.infer<typeof getAncsSchema>;

export const createAncSchema = z
  .object({
    anRegId: z
      .string()
      .max(9, 'REG ID must be exactly 9 characters')
      .regex(
        /^[A-Z][A-Z0-9]{8}$/,
        'REG ID must start with an uppercase letter followed by 8 characters'
      ),
    anLate: z.coerce.number().optional(),
    anProvidedDate: z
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
    // anType:z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    anDonor: z.string().optional(),
    anOrg: z.string().max(10).optional(),
    anProject: z.string().optional(),

    anTsp: z.string().max(100).optional(),
    anPlace: z.coerce.number().min(1, 'Provided Place is required'), //.optional(),
    anVillage: z.string().min(1, 'Village is required'), //.optional(),
    anOtherVillage: z.string().max(100).optional(),
    anProviderName: z.string().max(30).optional(),
    anProviderPosition: z.coerce
      .number()
      .min(1, 'Provided Position is required'),

    // anUsrLogin: z.string().max(100).optional(),
    // anLmp: z.union([z.string(), z.date()]).optional(),
    // anEdd: z.union([z.string(), z.date()]).optional(),
    // anFirstMens:z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    // anMarriage:z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    // anYoungestChild:z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    anG: z
      .number()
      .or(z.string().nonempty({ message: 'Gravida is required' }))
      .pipe(z.coerce.number().min(0)),
    anP: z
      .number()
      .or(z.string().nonempty({ message: 'Parity is required' }))
      .pipe(z.coerce.number().min(0)), //.optional(),
    anA: z
      .number()
      .or(z.string().nonempty({ message: 'Abortion is required' }))
      .pipe(z.coerce.number().min(0)), //.optional(),
    anWt: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    anHt: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    anMuac: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    anBp: z.string().max(10, 'max length 10').optional().default('000/00'),
    // anPr:z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    // anRr:z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    anTemp: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    anGp: z
      .number()
      .or(z.string().nonempty({ message: 'Gestational is required' }))
      .pipe(z.coerce.number().min(0)),
    anEdema: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    // anNoFetus:z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    // anLie:z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    // anPresentation:z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    // anFundalHt:z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    // anFhs:z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    anOther: z.string().max(1000).optional(),
    anLab: z.coerce.number().int().default(0),
    anFa: z.coerce.number().int(),
    anFeSo4: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    anFc: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    anB1: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    anDeworm1: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    anTt1: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    anCdk: z.coerce.number().min(1, 'Clean Delivery Kit is required'),
    anNbk: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    // anDirectComplication:z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    // anIndirectComplication:z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    // anIndirectOther: z.string().max(1000).optional(),
    anIndirectDx: z.string().max(1000).optional(),
    anIndirectTx: z.string().max(1000).optional(),
    anHe1: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(), //set value for change
    anHe2: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(), //set value for change
    anHe3: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(), //set value for change
    anHe4: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(), //set value for change
    anHe5: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(), //set value for change
    anHe6: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(), //set value for change
    anHe7: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(), //set value for change
    anHe8: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(), //set value for change
    anOutcome: z.coerce.number().min(1, 'Patient Outcome is required'), //.optional(),
    anRefTo: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    anRefToOther: z.string().max(1000).optional(), // set value for change missing now
    anRefReason: z.string().max(1000).optional(),
    anDeathReason: z.string().max(1000).optional(),
    anVisit: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(), // set by code
    // anHe9:z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    // anHe10:z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    // anHe11:z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    // anHe12:z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    // anHe13:z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    anFirstPreg: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    anHygKit: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    anB1Unit: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    anAge: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    anAgeUnit: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    // anVtCount:z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    anTempUnit: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    // anVisitSkill:z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    // anVisitTimingSkill:z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    anDeworm2: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    anTt2: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    anClnId: z.string().min(1, 'Clinic is required.'), //.optional(),
    // anInsert: z.union([z.string(), z.date()]).optional(),
    // anUpdate: z.union([z.string(), z.date()]).optional(),
    // anStatus:z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional().default(0),
    // anSync:z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional().default(0),
    // id:z.coerce.number().int(),
    // anVisitTiming:z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    // anType2:z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    // anMigrant:z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    anIdp: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    anDsee: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    anDhear: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    anDwalk: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    anDrembr: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    anDwash: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    anDcommu: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    anDisability: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    anFaFeSo4: z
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
    labHb: z.coerce
      .number()
      .refine((val) => Number.isFinite(val), {
        message: 'Must be a valid number',
      })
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
  .refine(requireUnitIfNotNull('anTemp', 'anTempUnit').validate, {
    message: requireUnitIfNotNull('anTemp', 'anTempUnit').message,
    path: requireUnitIfNotNull('anTemp', 'anTempUnit').path,
  })
  .refine(requireUnitIfNotNull('anB1', 'anB1Unit').validate, {
    message: requireUnitIfNotNull('anB1', 'anB1Unit').message,
    path: requireUnitIfNotNull('anB1', 'anB1Unit').path,

  });

export type CreateAncSchema = z.infer<typeof createAncSchema>;
