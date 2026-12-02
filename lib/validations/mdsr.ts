import * as z from 'zod';

export const mdsrFormSchema = z
  .object({
    // Report Information
    year: z.number().min(2020).max(2030),
    month: z.number().min(1).max(12),
    projectId: z.string().min(1, 'Project is required'),

    // Deceased Location
    state: z.string().min(1, 'State/Division is required'),
    township: z.string().min(1, 'Township is required'),
    townshipOther: z.string().optional(),
    village: z.string().min(1, 'Village is required'),
    villageOther: z.string().optional(),
    nearestClinic: z.string().min(1, 'Nearest clinic is required'),
    nearestClinicOther: z.string().optional(),
    distanceMiles: z.number().min(0, 'Distance must be positive'),
    distanceHours: z.number().min(0).max(72, 'Hours must be between 0-72'),
    distanceMinutes: z.number().min(0).max(59, 'Minutes must be between 0-59'),
    transportMethod: z.string().min(1, 'Transport method is required'),
    transportOther: z.string().optional(),

    // Deceased Information
    deceasedName: z.string().min(1, 'Deceased name is required'),
    ethnicity: z.string().min(1, 'Ethnicity is required'),
    age: z.number().min(0).max(99, 'Age must be between 0-99'),

    // Death Information
    deathPeriod: z.enum(['1', '2', '3'], {
      required_error: 'Death period is required',
    }),
    weeksBeforeBirth: z.number().optional().nullable(),
    monthsBeforeBirth: z.string().optional(),
    hoursAfterBirth: z.number().optional().nullable(),
    daysAfterBirth: z.string().optional(),

    // Pregnancy Information
    gravida: z.number().min(0).max(10),
    para: z.number().min(0).max(10),
    abortion: z.number().min(0).max(10),
    ancVisitTotal: z.number().min(0).max(10),
    ancVisitCount: z.string().min(1, 'ANC visit count is required'),

    // ANC Visit Details
    ancVisit1Provider: z.string().optional(),
    ancVisit1Place: z.string().optional(),
    ancVisit1PlaceOther: z.string().optional(),
    ancVisit2Provider: z.string().optional(),
    ancVisit2Place: z.string().optional(),
    ancVisit2PlaceOther: z.string().optional(),
    ancVisit3Provider: z.string().optional(),
    ancVisit3Place: z.string().optional(),
    ancVisit3PlaceOther: z.string().optional(),
    ancVisit4Provider: z.string().optional(),
    ancVisit4Place: z.string().optional(),
    ancVisit4PlaceOther: z.string().optional(),
    ancVisit5Provider: z.string().optional(),
    ancVisit5Place: z.string().optional(),
    ancVisit5PlaceOther: z.string().optional(),

    // Risk Symptoms
    riskSymptoms: z.array(z.string()),
    riskSymptomOther: z.string().optional(),

    // Delivery Information
    deliveryProvider: z.array(z.string()).optional(),
    deliveryPlace: z.array(z.string()).optional(),
    deliveryProviderOther: z.string().optional(),
    deliveryPlaceOther: z.string().optional(),

    // Postnatal Information
    postnatalProvider: z.array(z.string()).optional(),
    postnatalPlace: z.array(z.string()).optional(),
    postnatalProviderOther: z.string().optional(),
    postnatalPlaceOther: z.string().optional(),

    // Death Reasons
    directReasons: z.array(z.string()),
    indirectReasons: z.array(z.string()),
    directReasonOther: z.string().optional(),
    indirectReasonOther: z.string().optional(),

    // Death Location
    deathLocation: z.enum(['1', '2', '3', '4'], {
      required_error: 'Death location is required',
    }),
    deathTime: z.string().min(1, 'Death time is required'),
    deathDate: z.string().min(1, 'Death date is required'),
    deathSummary: z.string().optional(),
    facilityName: z.string().optional(),
    facilityTownship: z.string().optional(),
    facilityType: z.string().optional(),
    admissionTime: z.string().optional(),
    admissionDate: z.string().optional(),

    // Delays
    delay1: z.boolean().default(false),
    delay1Reason1: z.string().optional(),
    delay1Reason2: z.string().optional(),
    delay1Reason3: z.string().optional(),
    delay2: z.boolean().default(false),
    delay2Reason1: z.string().optional(),
    delay2Reason2: z.string().optional(),
    delay2Reason3: z.string().optional(),
    delay3: z.boolean().default(false),
    delay3Reason1: z.string().optional(),
    delay3Reason2: z.string().optional(),
    delay3Reason3: z.string().optional(),

    // Lessons and Solutions
    lessonsLearned: z.string().optional(),
    solutions: z.string().optional(),

    // Reporter Information
    investigationDate: z.string().min(1, 'Investigation date is required'),
    reportDate: z.string().min(1, 'Report date is required'),
    reporterName: z.string().min(1, 'Reporter name is required'),
    reporterPosition: z.string().min(1, 'Reporter position is required'),
    reporterState: z.string().min(1, 'Reporter state is required'),
    reporterTownship: z.string().min(1, 'Reporter township is required'),
    reporterVillage: z.string().min(1, 'Reporter village is required'),
    reporterClinic: z.string().min(1, 'Reporter clinic is required'),
    remark: z.string().optional(),
  })
  .refine(
    (data) => {
      // Validate death period specific fields
      if (data.deathPeriod === '1') {
        return data.weeksBeforeBirth || data.monthsBeforeBirth;
      }
      if (data.deathPeriod === '3') {
        return data.hoursAfterBirth || data.daysAfterBirth;
      }
      return true;
    },
    {
      message: 'Please provide time information for the death period',
      path: ['deathPeriod'],
    }
  )
  .refine(
    (data) => {
      // Validate ANC visit details based on count
      const visitCount = Number.parseInt(data.ancVisitCount);
      if (visitCount >= 1 && visitCount <= 5) {
        return data.ancVisit1Provider && data.ancVisit1Place;
      }
      return true;
    },
    {
      message: 'Please provide ANC visit 1 details',
      path: ['ancVisitCount'],
    }
  )
  .refine(
    (data) => {
      // Validate facility details if death location is 3 or 4
      if (data.deathLocation === '3' || data.deathLocation === '4') {
        return (
          data.facilityName &&
          data.facilityTownship &&
          data.facilityType &&
          data.admissionTime &&
          data.admissionDate
        );
      }
      return true;
    },
    {
      message: 'Please provide facility details',
      path: ['deathLocation'],
    }
  );

export type MDSRFormValues = z.infer<typeof mdsrFormSchema>;
