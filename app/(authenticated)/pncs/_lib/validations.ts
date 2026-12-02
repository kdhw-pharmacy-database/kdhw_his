import { today } from '@/lib/constants';
import { requireUnitIfNotNull } from '@/lib/utils';
import * as z from 'zod';

export const searchPncParamsSchema = z.object({
  page: z.coerce.number().int().default(1),
  per_page: z.coerce.number().int().default(10),
  sort: z.string().optional(),
  pnRegId: z.string().optional(),
  from: z.string().optional(),
  to: z.string().optional(),
  operator: z.enum(['and', 'or']).optional(),
  townships: z.string().optional(),
  clinics: z.string().optional(),
  project: z.string().optional(),
  donor: z.string().optional(),
});

export const getPncsSchema = searchPncParamsSchema;

export type GetPncsSchema = z.infer<typeof getPncsSchema>;

export const createPncSchema = z
  .object({
    pnRegId: z
      .string()
      .max(9, 'REG ID must be exactly 9 characters')
      .regex(
        /^[A-Z][A-Z0-9]{8}$/,
        'REG ID must start with an uppercase letter followed by 8 characters'
      ),
    // pnProvidedDate: z
    //   .union([z.string().min(1, 'Provided date is required'), z.date()])
    //   .optional(),
    pnProvidedDate: z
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
    pnAge: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnType: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnDonor: z.string().max(10).optional(),
    pnOrg: z.string().max(10).optional(),
    pnProject: z.string().max(10),
    pnTsp: z.string().max(100).optional(),
    pnPlace: z.coerce.number().min(1, 'Provided Place is required'), //.optional(),
    pnVillage: z.string().min(1, 'Village is required'),

    pnOtherVillage: z.string().max(100).optional(),
    pnLate: z.coerce.number().optional(),
    pnProviderName: z.string().max(30).optional(),
    pnAnSelfRep: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    // .or(z.string().nonempty({ message: 'Self report is required' }))
    // .pipe(z.coerce.number().min(0)),
    pnProviderPosition: z.coerce
      .number()
      .min(1, 'Provided Position is required'),
    pnUsrLogin: z.string().max(100).optional(),
    // pnWt: z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    // pnHt: z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    pnBp: z.string().max(10).default('000/00'),
    pnPr: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnRr: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnTemp: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnP: z
      .number()
      .or(z.string().nonempty({ message: 'Parity is required' }))
      .pipe(z.coerce.number().min(0)), //.optional(),
    pnA: z
      .number()
      .or(z.string().nonempty({ message: 'Abortion is required' }))
      .pipe(z.coerce.number().min(0)),
    // pnAnaemia: z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    // pnNipple: z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    // pnUtrContraction: z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    // pnVagBleeding: z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    // pnWoundCond: z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    pnLab: z.coerce.number().int().default(0),
    pnSepsis: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnPph: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnRpoc: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnEclampsia: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnBtAbscess: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnInf: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnMalaria: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnTransfusion: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnMva: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnRemovalPlacenta: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnOxytocin: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnAntibioticInj: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnMiso: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnAnticonvulsant: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnMalariaTx: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnB1: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnVitA: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnFeSo4: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnFp: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnOutcome: z.coerce.number().min(1, 'Patient Outcome is required'), //.optional(),
    pnRefTo: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnRefToOther: z.string().max(255).optional(),
    pnRefReason: z.string().max(255).optional(),
    pnDeathReason: z.string().max(255).optional(),
    // pnInsert: z.date().optional(),
    pnHe: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnDDeli: z
      .union([
        z.string(),
        z.date().transform((date) => date.toISOString().split('T')[0]),
      ])
      .refine((date) => !isNaN(Date.parse(date)), {
        message: 'Invalid date format',
      }),
    // pn3Days: z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    pnB1Unit: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    // pnAntibioticPo: z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    // pnTeo: z
    // .preprocess((val) => {
    //   if (val === '' || val === null || val === undefined) return null;
    //   return Number(val);
    // }, z.number().nullable())
    // .optional(),
    pnTx: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnDxOther: z.string().max(1000).optional(),
    pnTxOther: z.string().max(1000).optional(),
    pnAgeUnit: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnDx: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnTempUnit: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnVitAUnit: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnClnId: z.string().min(1, 'Clinic is required'), //.optional(),
    // pnUpdate: z.date().optional(),
    // pnStatus: z.coerce.number().int().default(0),
    // pnSync: z.coerce.number().int().default(0),
    pnRemark: z.string().max(1000).optional(),
    pnNbc: z.coerce.number().min(1, 'New Born Care is required'), //.optional(),
    // // pnMigrant: z
    //   .preprocess((val) => {
    //     if (val === '' || val === null || val === undefined) return null;
    //     return Number(val);
    //   }, z.number().nullable())
    //   .optional(),
    pnIdp: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnDSee: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnDHear: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnDWalk: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnDRembr: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnDWash: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnDCommu: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnDisability: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnBSex1: z.preprocess((val) => {
      if (val === '' || val === null || val === undefined) return undefined;
      return Number(val);
    }, z.number({ required_error: 'Required', invalid_type_error: 'Required' })),
    pnBSex2: z
      .preprocess((val) => {
        if (val === '' || val === null || val === undefined) return null;
        return Number(val);
      }, z.number().nullable())
      .optional(),
    pnBSex3: z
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
  })
  .refine(requireUnitIfNotNull('pnTemp', 'pnTempUnit').validate, {
    message: requireUnitIfNotNull('pnTemp', 'pnTempUnit').message,
    path: requireUnitIfNotNull('pnTemp', 'pnTempUnit').path,
  })
  .refine(requireUnitIfNotNull('pnB1', 'pnB1Unit').validate, {
    message: requireUnitIfNotNull('pnB1', 'pnB1Unit').message,
    path: requireUnitIfNotNull('pnB1', 'pnB1Unit').path,
  });

export type CreatePncSchema = z.infer<typeof createPncSchema>;
