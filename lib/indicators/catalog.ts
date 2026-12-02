export type IndicatorShare = {
  of: number;
  label: string;
};

export type IndicatorDef = {
  no: number;
  area: string;
  title: string;
  source: string;
  method: string;
  share?: IndicatorShare;
};

export const indicatorCatalog: IndicatorDef[] = [
  {
    no: 1,
    area: 'GM',
    title: 'Outpatient client visits',
    source: 'GM logbook',
    method:
      'Each GM visit is counted, including a repeat visit by the same client. IMCI visits stored on the GM logbook are included.',
  },
  {
    no: 2,
    area: 'GM',
    title: 'Diarrhoea cases',
    source: 'GM logbook',
    method:
      'One person once in this period when watery diarrhoea, dysentery, cholera, or the diarrhoea treatment field is recorded.',
  },
  {
    no: 3,
    area: 'GM',
    title: 'Upper respiratory infection',
    source: 'GM logbook',
    method:
      'One person once in this period for URTI, cough or cold, sore throat, or ear infection.',
  },
  {
    no: 4,
    area: 'GM',
    title: 'Lower respiratory infection',
    source: 'GM logbook',
    method:
      'One person once in this period for LRTI or pneumonia, including a pneumonia antibiotic answer.',
  },
  {
    no: 5,
    area: 'GM',
    title: 'Anaemia cases',
    source: 'GM logbook',
    method: 'One person once in this period with an anaemia diagnosis. “No anaemia” is excluded.',
  },
  {
    no: 6,
    area: 'GM',
    title: 'Vitamin A deficiency',
    source: 'GM logbook',
    method:
      'One person once in this period for vitamin A deficiency or xerophthalmia.',
  },
  {
    no: 7,
    area: 'GM',
    title: 'Intestinal worm infestation',
    source: 'GM logbook',
    method: 'One person once in this period with an intestinal worm diagnosis.',
  },
  {
    no: 8,
    area: 'GM',
    title: 'Beriberi cases',
    source: 'GM logbook',
    method: 'One person once in this period with a beri beri diagnosis.',
  },
  {
    no: 9,
    area: 'GM',
    title: 'Diabetes mellitus',
    source: 'GM logbook',
    method:
      'One person once in this period for diabetes, ketoacidosis, or hyperosmolar state.',
  },
  {
    no: 10,
    area: 'GM',
    title: 'Hypertension',
    source: 'GM logbook',
    method: 'One person once in this period with a hypertension diagnosis.',
  },
  {
    no: 11,
    area: 'GM',
    title: 'Hepatitis',
    source: 'GM logbook',
    method: 'One person once in this period with a hepatitis diagnosis.',
  },
  {
    no: 12,
    area: 'GM',
    title: 'Urinary tract infection',
    source: 'GM logbook',
    method: 'One person once in this period with a UTI diagnosis.',
  },
  {
    no: 13,
    area: 'GM',
    title: 'Road traffic injuries',
    source: 'GM logbook',
    method: 'One person once in this period for a road traffic injury.',
  },
  {
    no: 14,
    area: 'GM',
    title: 'War or combat injuries',
    source: 'GM logbook',
    method: 'One person once in this period for a gunshot or landmine injury.',
  },
  {
    no: 15,
    area: 'GM',
    title: 'Animal bite cases',
    source: 'GM logbook',
    method: 'One person once in this period for a dog, snake, or other animal bite.',
  },
  {
    no: 16,
    area: 'FP',
    title: 'Women who received long-term family planning',
    source: 'FP logbook',
    method:
      'Each woman once in this period for a 3, 4, or 5 year implant, copper IUD, or Multiload IUD. Follow-up visits for the same method are not counted again. Counselling-only and removal-only visits are excluded.',
  },
  {
    no: 17,
    area: 'FP',
    title: 'Women who received short-term family planning',
    source: 'FP logbook',
    method:
      'Each woman once in this period for female condom, COC, POP, Depo, or emergency contraception. Follow-up visits are not counted again. Male-condom-only, counselling-only, and removal-only visits are excluded.',
  },
  {
    no: 18,
    area: 'ANC',
    title: 'Pregnant women with at least 1 skilled ANC',
    source: 'ANC logbook',
    method:
      'Each pregnant woman once if she had at least one ANC visit in this period from an EmOCW, MCHW, nurse, doctor, or midwife.',
  },
  {
    no: 19,
    area: 'ANC',
    title: 'Pregnant women with 4 or more skilled ANC visits',
    source: 'ANC logbook',
    method:
      'Women with at least 4 skilled ANC visits on record, and at least one of those visits in this period. The 4 visits do not have to fall on a set gestational schedule.',
    share: { of: 18, label: 'of women with at least 1 skilled ANC' },
  },
  {
    no: 20,
    area: 'ANC',
    title: 'Abortion cases',
    source: 'RH and GM logbooks',
    method:
      'Each abortion event once. A post-abortion care visit and a GM abortion diagnosis on the same day for the same woman count as one event.',
  },
  {
    no: 21,
    area: 'ANC',
    title: 'Antepartum haemorrhage',
    source: 'GM logbook',
    method: 'One woman once in this period with an antepartum haemorrhage diagnosis.',
  },
  {
    no: 22,
    area: 'Delivery',
    title: 'Deliveries',
    source: 'Delivery logbook',
    method:
      'One delivery for each woman, including live births and stillbirths. Twins stay as one delivery.',
  },
  {
    no: 23,
    area: 'Delivery',
    title: 'Live births',
    source: 'Delivery logbook',
    method:
      'Each live-born baby, including premature and IUGR. Twins and triplets are counted separately. Stillbirths are excluded.',
  },
  {
    no: 24,
    area: 'Delivery',
    title: 'Stillbirths',
    source: 'Delivery logbook',
    method: 'Each stillborn baby. In a multiple birth, each stillborn baby is counted.',
  },
  {
    no: 25,
    area: 'Delivery',
    title: 'Deliveries by a skilled provider',
    source: 'Delivery logbook',
    method:
      'Deliveries attended by an EmOCW, MCHW, nurse, doctor, or midwife, at home or in a facility.',
    share: { of: 22, label: 'of deliveries' },
  },
  {
    no: 26,
    area: 'Delivery',
    title: 'Home deliveries by a skilled provider',
    source: 'Delivery logbook',
    method:
      'Skilled deliveries recorded with place Home. The current delivery form does not offer Home, so older records with that place code are the ones counted.',
    share: { of: 22, label: 'of deliveries' },
  },
  {
    no: 27,
    area: 'Delivery',
    title: 'Facility deliveries by a skilled provider',
    source: 'Delivery logbook',
    method:
      'Skilled deliveries at a clinic, secondary care, or hospital. Outreach is not counted as a facility.',
    share: { of: 22, label: 'of deliveries' },
  },
  {
    no: 28,
    area: 'Delivery',
    title: 'Maternal deaths',
    source: 'MDSR reports',
    method:
      'Each MDSR report with a death date in this period. Deaths recorded only as an outcome on a service form are not included.',
  },
  {
    no: 29,
    area: 'Delivery',
    title: 'Neonatal deaths',
    source: 'Delivery and GM logbooks',
    method:
      'A live-born baby recorded as dead on the delivery form, or a GM death under 28 days of age. Stillbirths are excluded. The same child on both forms counts once.',
  },
  {
    no: 30,
    area: 'Delivery',
    title: 'Deaths from 28 days to under 5 years',
    source: 'GM and IPD logbooks',
    method:
      'A death outcome for a child aged 28 days to under 5 years. Neonatal deaths are excluded. The same child on GM and IPD counts once.',
  },
  {
    no: 31,
    area: 'NBC',
    title: 'Newborns breastfed within the first hour',
    source: 'Delivery logbook',
    method:
      'Each live-born baby marked Yes for breastfeeding. The delivery form records this as within 30 minutes, which is inside the one-hour definition.',
    share: { of: 23, label: 'of live births' },
  },
  {
    no: 32,
    area: 'NBC',
    title: 'Low birth weight newborns',
    source: 'Delivery logbook',
    method:
      'Each live-born baby with a recorded weight below 2.5 kg. Missing and placeholder weights are excluded.',
    share: { of: 23, label: 'of live births' },
  },
  {
    no: 33,
    area: 'PNC',
    title: 'Women with PNC within 2 days of delivery',
    source: 'PNC logbook',
    method:
      'Each woman once when a skilled provider saw her 0 to 2 days after the delivery date on the PNC form.',
    share: { of: 22, label: 'of deliveries in this period' },
  },
  {
    no: 34,
    area: 'PNC',
    title: 'Postpartum haemorrhage',
    source: 'PNC and GM logbooks',
    method:
      'One woman once when PPH is marked on PNC or diagnosed on GM.',
  },
  {
    no: 35,
    area: 'PNC',
    title: 'Newborns who received newborn care within 2 days',
    source: 'PNC logbook',
    method:
      'PNC visits marked Newborn care = Yes and dated 0 to 2 days after delivery. A second or third baby recorded on that visit is counted separately.',
  },
  {
    no: 36,
    area: 'IMCI',
    title: 'Treatment visits for children under five',
    source: 'GM logbook, IMCI',
    method:
      'Each IMCI visit by a child under 5 years. Repeat visits count separately.',
  },
  {
    no: 37,
    area: 'IMCI',
    title: 'Diarrhoea in children under five',
    source: 'GM logbook, IMCI',
    method:
      'One child once in this period for an IMCI diarrhoea diagnosis or diarrhoea treatment field.',
  },
  {
    no: 38,
    area: 'IMCI',
    title: 'Under-five diarrhoea treated with ORS and zinc',
    source: 'GM logbook, IMCI',
    method:
      'One child once when the IMCI visit records ORS+Zinc, or the diagnosis “Diarrhoea treated with ORS+Zinc”.',
    share: { of: 37, label: 'of under-five diarrhoea cases' },
  },
  {
    no: 39,
    area: 'IMCI',
    title: 'Pneumonia in children under five',
    source: 'GM logbook, IMCI',
    method:
      'One child once in this period for an IMCI pneumonia diagnosis or a pneumonia antibiotic answer.',
  },
  {
    no: 40,
    area: 'IMCI',
    title: 'Under-five pneumonia treated with an antibiotic',
    source: 'GM logbook, IMCI',
    method:
      'One child once when the IMCI pneumonia antibiotic field is Yes.',
    share: { of: 39, label: 'of under-five pneumonia cases' },
  },
];

export const indicatorAreas = [
  'GM',
  'FP',
  'ANC',
  'Delivery',
  'NBC',
  'PNC',
  'IMCI',
] as const;
