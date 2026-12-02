import { today } from '@/lib/constants';
import * as z from 'zod';

export const searchPatientParamsSchema = z.object({
  page: z.coerce.number().default(1),
  per_page: z.coerce.number().default(10),
  sort: z.string().optional(),
  regId: z.string().optional(),
  from: z.string().optional(),
  to: z.string().optional(),
  operator: z.enum(['and', 'or']).optional(),
  townships: z.string().optional(),
  clinics: z.string().optional(),
  project: z.string().optional(),
  donor: z.string().optional(),
});

export const getPatientsSchema = searchPatientParamsSchema;

export type GetPatientsSchema = z.infer<typeof getPatientsSchema>;

export const createPatientSchema = z.object({
  id: z.number().int().optional(),
  regId: z
    .string()
    .max(9, 'REG ID must be exactly 9 characters')
    .regex(
      /^[A-Z][A-Z0-9]{8}$/,
      'REG ID must start with an uppercase letter followed by 8 uppercase letters or numbers'
    ),
  regName: z.string().min(3),
  regDate: z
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
  // regOrg: z.string().min(3),
  regPlace: z.number().int().min(1, {
    message: 'Place is require!',
  }),
  regVillage: z.string().min(1, {
    message: 'Village is require!',
  }),
  regAge: z.coerce.number().int(),
  regAgeUnit: z.number().int(),
  regSex: z.number().int(),
  regType: z.number().int(),
  // regEdu: z.number().int(),
  // regJob: z.string().max(30),
  regMarital: z.number().int(),
  // regSpouse: z.string().max(30),
  regMother: z.string().max(30),
  regFather: z.string().max(30),
  regAddress: z.string().max(100),
  // regPh: z.string().max(30),
  regEthnic: z.string().max(100),
  regRefFrom: z.string().max(1000),
  regRemark: z.string().max(255),
  // regUsrLogin: z.string().max(100),
  // regInsert: z
  //   .union([
  //     z.string(),
  //     z.date().transform((date) => date.toISOString().split('T')[0]),
  //   ])
  //   .refine((date) => !isNaN(Date.parse(date)), {
  //     message: 'Invalid date format',
  //   }),
  // regUpdate: z
  //   .union([
  //     z.string(),
  //     z.date().transform((date) => date.toISOString().split('T')[0]),
  //   ])
  //   .refine((date) => !isNaN(Date.parse(date)), {
  //     message: 'Invalid date format',
  //   }),
  // regStatus: z.number().int().default(0),
  // regSync: z.number().int().default(0),
  // regMigrant: z.number().int(),
  // regIdp: z.number().int(),
  // regDsee: z.number().int(),
  // regDhear: z.number().int(),
  // regDwalk: z.number().int(),
  // regDrembr: z.number().int(),
  // regDwash: z.number().int(),
  // regDcommu: z.number().int(),
  // regEthnicO: z.string().max(100),
  // regDisability: z.number().int(),
});

export type CreatePatientSchema = z.infer<typeof createPatientSchema>;
