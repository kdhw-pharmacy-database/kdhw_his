//refrence

import { Prisma, Role } from '@prisma/client';

//Common types for application
export interface SearchParams {
  [key: string]: string | string[] | undefined;
}

export interface Option {
  label: string;
  value: string;
  icon?: React.ComponentType<{ className?: string }>;
  withCount?: boolean;
}

export interface DataTableFilterField<TData> {
  label: string;
  value: keyof TData;
  placeholder?: string;
  options?: Option[];
}

export interface DataTableFilterOption<TData> {
  id: string;
  label: string;
  value: keyof TData;
  options: Option[];
  filterValues?: string[];
  filterOperator?: string;
  isMulti?: boolean;
}
/**
 * Interface to configure middleware for authenticated routes
 */
declare type AuthMiddleware = 'auth' | 'guest';
/**
 * Configuration options for the useAuth hook
 * @property {AuthMiddleware} middleware - Middleware to use for authenticated routes
 * @property {string} [redirectIfAuthenticated] - Route to redirect to if the user is authenticated
 */
export interface IUseAuth {
  middleware: AuthMiddleware;
  redirectIfAuthenticated?: string;
}

/**
 * Interface for making API requests.
 * @property {React.Dispatch<React.SetStateAction<never[]>>} setErrors - Function to set errors.
 * @property {React.Dispatch<React.SetStateAction<any | null>>} setStatus - Function to set status.
 * @property {any} [key: string] - Additional properties.
 */
export interface IApiRequest {
  /**
   * Function to set errors.
   */
  setErrors: React.Dispatch<React.SetStateAction<never[]>>;
  /**
   * Function to set status.
   */
  setStatus: React.Dispatch<React.SetStateAction<any | null>>;
  [key: string]: any;
}

export interface User {
  // id?: number | null;
  userId: number;
  userName?: string | undefined | null;
  userStatus?: number | undefined | null;
  userFullName?: string | null;
  email?: string;
  email_verified_at?: string;
  must_verify_email?: boolean; // this is custom attribute
  roleId?: number | null;
  role?: Role | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface Clinic {
  id: number;
  clnId: string | null;
  clnName: string | null;
  clnTsp: string | undefined | null;
  ehoTsp: string | undefined | null;
  clnPop: number | undefined | null;
}

export interface Donor {
  donorId: string; // String @id @db.VarChar(10)
  donorName: string | null; // String? @db.VarChar(100)
  donorShortName: string | null; // String? @db.VarChar(10)
  grantName: string | null; // String? @db.VarChar(45)
  startDate?: Date | null | undefined; // DateTime? @db.Date
  endDate?: Date | null | undefined; // DateTime? @db.Date
}

export interface Project {
  projectId: string; // String @id @map("PROJECT_ID") @db.VarChar(10)
  projectName: string; // String @map("PROJECT_NAME") @db.VarChar(100)
  donorId: string | null; // String? @map("DONOR_ID") @db.VarChar(10)
  projectStartDate?: Date | null | undefined; // DateTime? @map("PROJECT_STARTDATE") @db.Date
  projectEndDate?: Date | null | undefined; // DateTime? @map("PROJECT_ENDDATE") @db.Date
  projectDescription?: string | null; // String? @map("PROJECT_DESCRIPTION") @db.VarChar(255)
  projectStatus?: number | null; // Int? @map("PROJECT_STATUS") @db.Int
}

export interface Village {
  id: number; // Int @id @default(autoincrement())
  villageCode: string | null; // String? @unique @db.VarChar(20)
  villageName: string | null; // String? @db.VarChar(100)
  villageNameMM: string | null; // String? @db.VarChar(100)
  villageMalePop: number | null; // Int? @default(0)
  villageFemalePop: number | null; // Int? @default(0)
  villageLatitude: number | null; // Float? @default(0.0) @db.Double
  villageLongitude: number | null; // Float? @default(0.0) @db.Double
  villageHousehold: number | null; // Int? @default(0)
  tspId: string | null; // String? @db.VarChar(100)
  tspIdeho: string | null; // String? @db.VarChar(100)
  villageStatus: number | null; // Int? @default(0)
}

export interface VillageOrgProj {
  id: number; // Int @id @default(autoincrement()) @map("ID")
  villageCode?: string | null; // String? @map("VILLAGE_CODE") @db.VarChar(20)
  orgCode?: string | null; // String? @map("ORG_CODE") @db.VarChar(10)
  projCode?: string | null; // String? @map("PROJ_CODE") @db.VarChar(10)
  // tspCode?: string | null; // String? @map("TSP_CODE") @db.VarChar(20)
  clnCode?: string | null; // String? @map("CLN_CODE") @db.VarChar(20)
  // vopStatus?: number | null; // Int? @default(0) @map("VOP_STATUS")
  // vopInsert?: Date | null | undefined; // DateTime? @map("VOP_INSERT") @db.Timestamp(6)
  // vopUpdate?: Date | null | undefined; // DateTime? @map("VOP_UPDATE") @db.Timestamp(6)
  // vopRemark?: string | null; // String? @map("VOP_REMARK") @db.VarChar(255)
  // vopVlt?: number | null; // Int? @default(0) @map("VOP_VLT")
  // vopInfomx?: number | null; // Int? @default(0) @map("VOP_INFOMX")
  // vopMpop?: number | null; // Int? @map("VOP_MPOP")
  // vopFpop?: number | null; // Int? @map("VOP_FPOP")
  // vopHhold?: number | null; // Int? @map("VOP_HHOLD")
}

//Patient
export interface Patient {
  id: number;
  regId: string;
  regName: string;
  regDate: string | Date; // assuming DateTime is serialized as a string
  regOrg: string;
  regPlace?: number | null;
  regVillage?: string;
  regAge?: number | null;
  regAgeUnit?: number | null;
  regSex?: number | null;
  regType?: number | null;
  regEdu?: number | null;
  regJob?: string | undefined | null;
  regMarital?: number | undefined | null;
  regSpouse?: string | undefined | null;
  regMother?: string | undefined | null;
  regFather?: string | undefined | null;
  regAddress?: string | undefined | null;
  regPh?: string | undefined | null;
  regEthnic?: string | undefined | null;
  regRefFrom?: string | undefined | null;
  regRemark?: string | undefined | null;
  regUsrLogin?: string | undefined | null;
  regInsert: string | Date | null; // assuming Timestamp is serialized as a string
  regUpdate?: string | Date | null; // assuming Timestamp is serialized as a string
  regStatus?: number | undefined | null;
  regSync?: number | undefined | null;
  regMigrant?: number | undefined | null;
  regIdp?: number | undefined | null;
  regDsee?: number | undefined | null;
  regDhear?: number | undefined | null;
  regDwalk?: number | undefined | null;
  regDrembr?: number | undefined | null;
  regDwash?: number | undefined | null;
  regDcommu?: number | undefined | null;
  regEthnicO?: string | undefined | null;
  regDisability?: number | undefined | null;
}

export interface Anc {
  id: number;
  anRegId: string | undefined | null; // assuming ANREGID is a string
  anProvidedDate: string | Date | null; // assuming date fields can be serialized as strings or Date objects
  anType?: number | null; // assuming these fields are optional
  anDonor?: string | undefined | null;
  anOrg?: string | undefined | null;
  anProject?: string | undefined | null;
  anTsp?: string | undefined | null;
  anPlace?: number | undefined | null;
  anVillage?: string | undefined | null;
  anProviderName?: string | undefined | null;
  anProviderPosition?: number | undefined | null;
  anUsrLogin?: string | undefined | null;
  anLmp?: string | Date | undefined | null;
  anEdd?: string | Date | undefined | null;
  anFirstMens?: number | undefined | null;
  anMarriage?: number | undefined | null;
  anYoungestChild?: number | undefined | null;
  anG?: number | undefined | null;
  anP?: number | undefined | null;
  anA?: number | undefined | null;
  anWt?: number | undefined | null;
  anHt?: number | undefined | null;
  anMuac?: number | undefined | null;
  anBp?: string | undefined | null;
  anPr?: number | undefined | null;
  anRr?: number | undefined | null;
  anTemp?: number | undefined | null;
  anGp?: number | undefined | null;
  anEdema?: number | undefined | null;
  anNoFetus?: number | undefined | null;
  anLie?: number | undefined | null;
  anPresentation?: number | undefined | null;
  anFundalHt?: number | undefined | null;
  anFhs?: number | undefined | null;
  anOther?: string | undefined | null;
  anLab?: number | undefined | null;
  anFa?: number | undefined | null;
  anFeSo4?: number | undefined | null;
  anFc?: number | undefined | null;
  anB1?: number | undefined | null;
  anDeworm1?: number | undefined | null;
  anTt1?: number | undefined | null;
  anCdk?: number | undefined | null;
  anNbk?: number | undefined | null;
  anDirectComplication?: number | undefined | null;
  anIndirectComplication?: number | undefined | null;
  anIndirectOther?: string | undefined | null;
  anIndirectDx?: string | undefined | null;
  anIndirectTx?: string | undefined | null;
  anHe1?: number | undefined | null;
  anHe2?: number | undefined | null;
  anHe3?: number | undefined | null;
  anHe4?: number | undefined | null;
  anHe5?: number | undefined | null;
  anHe6?: number | undefined | null;
  anHe7?: number | undefined | null;
  anHe8?: number | undefined | null;
  anOutcome?: number | undefined | null;
  anRefTo?: number | undefined | null;
  anRefToOther?: string | undefined | null;
  anRefReason?: string | undefined | null;
  anDeathReason?: string | undefined | null;
  anVisit?: number | undefined | null;
  anHe9?: number | undefined | null;
  anHe10?: number | undefined | null;
  anHe11?: number | undefined | null;
  anHe12?: number | undefined | null;
  anHe13?: number | undefined | null;
  anFirstPreg?: number | undefined | null;
  anHygKit?: number | undefined | null;
  anB1Unit?: number | undefined | null;
  anAge?: number | undefined | null;
  anAgeUnit?: number | undefined | null;
  anVtCount?: number | undefined | null;
  anTempUnit?: number | undefined | null;
  anVisitSkill?: number | undefined | null;
  anVisitTimingSkill?: number | undefined | null;
  anDeworm2?: number | undefined | null;
  anTt2?: number | undefined | null;
  anClnId?: string | undefined | null;
  anInsert?: string | Date | undefined | null;
  anUpdate?: string | Date | undefined | null;
  anStatus?: number | undefined | null;
  anSync?: number | undefined | null;
  anVisitTiming?: number | undefined | null;
  anType2?: number | undefined | null;
  anMigrant?: number | undefined | null;
  anIdp?: number | undefined | null;
  anDsee?: number | undefined | null;
  anDhear?: number | undefined | null;
  anDwalk?: number | undefined | null;
  anDrembr?: number | undefined | null;
  anDwash?: number | undefined | null;
  anDcommu?: number | undefined | null;
  anDisability?: number | undefined | null;
  anFaFeSo4?: number | undefined | null;
}

// for data table
export interface Option {
  label: string;
  value: string;
  icon?: React.ComponentType<{ className?: string }>;
  withCount?: boolean;
}

export interface DataTableFilterField<TData> {
  label: string;
  value: keyof TData;
  placeholder?: string;
  options?: Option[];
}

export interface DataTableFilterOption<TData> {
  id: string;
  label: string;
  value: keyof TData;
  options: Option[];
  filterValues?: string[];
  filterOperator?: string;
  isMulti?: boolean;
}

export interface Delivery {
  id: number;
  deliRegId: string;
  deliProvidedDate: Date;
  deliDonor?: string | null;
  deliOrg?: string | null;
  deliProject?: string | null;
  deliTsp?: string | null;
  deliVillage?: string | null;
  deliProviderName?: string | null;
  deliProviderPosition?: number | null;
  deliUsrLogin?: string | null;
  deliDefectOther?: string | null;
  deliMComplication?: string | null;
  deliMProcedure?: string | null;
  deliMTx?: string | null;
  deliMRefReason?: string | null;
  deliMDeathReason?: string | null;
  deliBRefReason?: string | null;
  deliBDeathReason?: string | null;
  deliAge?: number | null;
  deliType?: number | null;
  deliPlace?: number | null;
  deliDeliType?: number | null;
  deliGp?: number | null;
  deliG?: number | null;
  deliP?: number | null;
  deliA?: number | null;
  deliEpi?: number | null;
  deliDefect?: number | null;
  deliPN6?: number | null;
  deliLab?: number | null | undefined;
  deliMOutcome?: number | null;
  deliMRefTo?: number | null;
  deliBOutcome?: number | null;
  deliBDeliOutcome?: number | null;
  deliBSex1?: number | null;
  deliBApgar1?: number | null;
  deliResTowel?: number | null;
  deliResMask?: number | null;
  deliResSuction?: number | null;
  deliResCompression?: number | null;
  deliResStimulation?: number | null;
  deliBCCut1?: number | null;
  deliBBF1?: number | null;
  deliBRefTo?: number | null;
  deliBWT1?: number | null;
  deliAnSelfRep?: number | null;
  deliPOFDelivery?: number | null;
  deliTemp?: number | undefined | null;
  deliPR?: number | null;
  deliBP?: string | null;
  deliBSex2?: number | null;
  deliBWT2?: number | null;
  deliBBF2?: number | null;
  deliBBF3?: number | null;
  deliAgeUnit?: number | null;
  deliTempUnit?: number | null;
  deliClnId?: string | null;
  deliBApgar2?: number | null;
  deliBApgar3?: number | null;
  deliBSex3?: number | null;
  deliBWT3?: number | null;
  deliBCCut2?: number | null;
  deliBCCut3?: number | null;
  deliAdmissionDate?: Date | null;
  deliInsert?: Date | null;
  deliUpdate?: Date | null;
  deliStatus?: number | null;
  deliSync?: number | null;
  deliRemark?: string | null;
  deliTime?: Date | null;
  deliMigrant?: number | null;
  deliIDP?: number | null;
  deliDSee?: number | null;
  deliDHear?: number | null;
  deliDWalk?: number | null;
  deliDRembr?: number | null;
  deliDWash?: number | null;
  deliDCommu?: number | null;
  deliDisability?: number | null;
}

export interface Pnc {
  id: number;
  pnRegId: string;
  pnProvidedDate?: Date | null;
  pnAge: number | null;
  pnType: number | null;
  pnDonor?: string | null;
  pnOrg?: string | null;
  pnProject?: string | null;
  pnTsp?: string | null;
  pnPlace: number | null;
  pnVillage?: string | null;
  pnProviderName?: string | null;
  pnAnSelfRep: number | null;
  pnProviderPosition: number | null;
  pnUsrLogin?: string | null;
  pnWt?: number | null;
  pnHt?: number | null;
  pnBp?: string | null;
  pnPr: number | null;
  pnRr: number | null;
  pnTemp?: number | undefined | null;
  pnP: number | null;
  pnA: number | null;
  pnAnaemia: number | null;
  pnNipple: number | null;
  pnUtrContraction: number | null;
  pnVagBleeding: number | null;
  pnWoundCond: number | null;
  pnLab?: number;
  pnSepsis: number | null;
  pnPph: number | null;
  pnRpoc: number | null;
  pnEclampsia: number | null;
  pnBtAbscess: number | null;
  pnInf: number | null;
  pnMalaria: number | null;
  pnTransfusion: number | null;
  pnMva: number | null;
  pnRemovalPlacenta: number | null;
  pnOxytocin: number | null;
  pnAntibioticInj: number | null;
  pnMiso: number | null;
  pnAnticonvulsant: number | null;
  pnMalariaTx: number | null;
  pnB1: number | null;
  pnVitA: number | null;
  pnFeSo4: number | null;
  pnFp: number | null;
  pnOutcome: number | null;
  pnRefTo: number | null;
  pnRefToOther?: string | null;
  pnRefReason?: string | null;
  pnDeathReason?: string | null;
  pnInsert?: Date | null;
  pnHe: number | null;
  pnDeli?: Date | null;
  pn3Days: number | null;
  pnB1Unit: number | null;
  pnAntibioticPo: number | null;
  pnTeo: number | null;
  pnTx: number | null;
  pnDxOther?: string | null;
  pnTxOther?: string | null;
  pnAgeUnit: number | null;
  pnDx: number | null;
  pnTempUnit: number | null;
  pnVitAUnit: number | null;
  pnClnId?: string | null;
  pnUpdate?: Date | null;
  pnStatus?: number;
  pnSync?: number;
  pnRemark?: string | null;
  pnNbc?: number | null;
  pnMigrant: number | null;
  pnIdp: number | null;
  pnDSee: number | null;
  pnDHear: number | null;
  pnDWalk: number | null;
  pnDRembr: number | null;
  pnDWash: number | null;
  pnDCommu: number | null;
  pnDisability: number | null;
  pnBSex1: number | null;
  pnBSex2: number | null;
  pnBSex3: number | null;
}
export interface Fp {
  id: number;
  fpRegId: string;
  fpProvidedDate?: Date | null;
  fpType: number | null;
  fpDonor?: string | null;
  fpOrg?: string | null;
  fpProject?: string | null;
  fpTsp?: string | null;
  fpPlace: number | null;
  fpVillage?: string | null;
  fpProviderName?: string | null;
  fpProviderPosition: number | null;
  fpWt?: number | null;
  fpHt?: number | null;
  fpBp: string | null;
  fpPr: number | null;
  fpRr: number | null;
  fpTemp?: number | null;
  fpFirstMens: number | null;
  fpMarriage: number | null;
  fpYoungestChild: number | null;
  fpYoungestChildUnit: number | null;
  fpP: number | null;
  fpA: number | null;
  fpReason?: string | null;
  fpMensCycle: number | null;
  fpMensPain: number | null;
  fpVagBleeding: number | null;
  fpPreference?: string | null;
  fpLmp?: Date | null;
  fpHisa: number | null;
  fpSexualContact: number | null;
  fpCurrentMethod?: string | null;
  fpCurrentMethodDur?: string | null;
  fpCondomM: number | null;
  fpCondomF: number | null;
  fpDepo: number | null;
  fpCoc: number | null;
  fpPop: number | null;
  fpEc: number | null;
  fpImp3: number | null;
  fpImp4: number | null;
  fpImp5: number | null;
  fpIudCu: number | null;
  fpIudMulti: number | null;
  fpNa: number | null;
  fpFuDate?: Date | null;
  fpRefImp: number | null;
  fpRefIud: number | null;
  fpRefTl: number | null;
  fpRefVt: number | null;
  fpCslFp: number | null;
  fpCslFer: number | null;
  fpCondomMbk: number | null;
  fpCondomFbk: number | null;
  fpEcBk: number | null;
  fpOutcome: number | null;
  fpRefTo: number | null;
  fpDeathReason?: string | null;
  fpUsrLogin?: string | null;
  fpLab?: number | null;
  fpInsert?: Date | null;
  fpOffMethod?: string | null;
  fpRemark?: string | null;
  fpAge: number | null;
  fpAgeUnit: number | null;
  fpTempUnit: number | null;
  fpClnId?: string | null;
  fpDepoSc: number | null;
  fpUpdate?: Date | null;
  fpStatus: number | null;
  fpSync: number | null;
  fpRemoval: number | null;
  fpRefReason?: string | null;
  fpRefToOther?: string | null;
  fpImsc: number | null;
  fpMigrant: number | null;
  fpIdp: number | null;
  fpDSee: number | null;
  fpDHear: number | null;
  fpDWalk: number | null;
  fpDRembr: number | null;
  fpDWash: number | null;
  fpDCommu: number | null;
  fpPreg: number | null;
  fpLacMother: number | null;
  fpDisability: number | null;
}

export interface Rh {
  id: number;
  rhRegId: string;
  rhProvidedDate?: Date | null;
  rhType: number | null;
  rhDonor?: string | null;
  rhOrg?: string | null;
  rhProject?: string | null;
  rhTsp?: string | null;
  rhPlace: number | null;
  rhVillage?: string | null;
  rhProviderName?: string | null;
  rhProviderPosition: number | null;
  rhWt?: number | null;
  rhHt?: number | null;
  rhBp: string;
  rhPr: number | null;
  rhRr: number | null;
  rhTemp?: number | null;
  rhPreg: number | null;
  rhLab?: number;
  rhPac: number | null;
  rhGvb: number | null;
  rhDxOther?: string | null;
  rhProcedure?: string | null;
  rhTx?: string | null;
  rhOutcome: number | null;
  rhDeathReason?: string | null;
  rhRefTo: number | null;
  rhInsert?: Date | null;
  rhP: number | null;
  rhA: number | null;
  rhHe: number | null;
  rhAge: number | null;
  rhAgeUnit: number | null;
  rhTempUnit: number | null;
  rhClnId?: string | null;
  rhRefReason?: string | null;
  rhUsrLogin?: string | null;
  rhUpdate?: Date | null;
  rhStatus?: number;
  rhSync?: number;
  rhRemark?: string | null;
  rhChiefComplain?: string | null;
  rhRefToOther?: string | null;
  rhMigrant: number | null;
  rhIdp: number | null;
  rhDSee: number | null;
  rhDHear: number | null;
  rhDWalk: number | null;
  rhDRembr: number | null;
  rhDWash: number | null;
  rhDCommu: number | null;
  rhLacMother: number | null;
  rhDisability: number | null;
  rhViar: number | null;
}

export interface Gm {
  id: number;
  gmRegId: string;
  gmAge: number | null;
  gmProvidedDate?: Date | null;
  gmType: number | null;
  gmDonor?: string | null;
  gmOrg?: string | null;
  gmProject?: string | null;
  gmTsp?: string | null;
  gmPlace: number | null;
  gmVillage?: string | null;
  gmProviderName?: string | null;
  gmProviderPosition: number | null;
  gmUsrLogin?: string | null;
  gmWt?: number | null;
  gmHt?: number | null;
  gmBp: string | null;
  gmPr: number | null;
  gmRr: number | null;
  gmTemp?: number | undefined | null;
  gmP: number | null;
  gmA: number | null;
  gmHe: number | null;
  gmGmType: number | null;
  gmPreg: number | null;
  gmLab?: number;
  gmOtherDx?: string | null;
  gmDx1: number | null;
  gmDx2: number | null;
  gmDx3: number | null;
  gmComplaint?: string | null;
  gmProcedure?: string | null;
  gmTx?: string | null;
  gmOutcome: number | null;
  gmRefTo: number | null;
  gmRefToOther?: string | null;
  gmRefReason?: string | null;
  gmDeathReason?: string | null;
  gmAgeUnit: number | null;
  gmSs?: string | null;
  gmPe?: string | null;
  gmTempUnit: number | null;
  gmHepb: number | null;
  gmClnId?: string | null;
  gmInsert?: Date | null;
  gmUpdate?: Date | null;
  gmStatus?: number | null;
  gmSync?: number | null;
  gmRemark?: string | null;
  gmMuac?: number | null;
  gmZScore?: number | null;
  gmDxStatus?: number;
  gmMigrant: number | null;
  gmIdp: number | null;
  gmDSee: number | null;
  gmDHear: number | null;
  gmDWalk: number | null;
  gmDRembr: number | null;
  gmDWash: number | null;
  gmDCommu: number | null;
  gmLacMother: number | null;
  gmDisability: number | null;
  gmDiarrhoea: number | null;
  gmPneumonia: number | null;
}

export interface Cfrm {
  id: number;
  cfrmRegCode?: string | null;
  cfrmFbPerson: number | null;
  cfrmFbPersonOther?: string | null;
  cfrmFbDate?: Date | null;
  cfrmFbSex: number | null;
  cfrmFbAge: number | null;
  cfrmFbAgeUnit: number | null;
  cfrmFbVillage?: string | null;
  cfrmFbTsp?: string | null;
  cfrmFbDiv?: string | null;
  cfrmFbSatify1?: number | null;
  cfrmFbSatify2?: number | null;
  cfrmFbSatify3?: number | null;
  cfrmFbSatifyDetail?: string | null;
  cfrmFbDsee?: number | null;
  cfrmFbDhear: number | null;
  cfrmFbDwalk?: number | null;
  cfrmFbDcommu?: number | null;
  cfrmFbDrembr?: number | null;
  cfrmFbDwash?: number | null;
  cfrmFbPersonCat1?: number | null;
  cfrmFbPersonCat2?: number | null;
  cfrmFbPersonCat2Other?: string | null;
  cfrmFbPersonCat2Name?: string | null;
  cfrmFbPersonCat2Contact?: string | null;
  cfrmFbOpenerName?: string | null;
  cfrmFbOpenerPosition?: string | null;
  cfrmFbOpenerTsp?: string | null;
  cfrmFbOpenerDiv?: string | null;
  cfrmFbProject?: string | null;
  cfrmFbOpenerDate?: Date | null;
  cfrmFbReslAct?: string | null;
  cfrmFbReslPerson: number | null;
  cfrmFbRespMeth: number | null;
  cfrmFbRespMethO?: string | null;
  cfrmFbComplaint: number | null;
  cfrmFbComplainOther?: string | null;
  cfrmFbRecPerson?: string | null;
  cfrmFbUsrLogin?: string | null;
  cfrmFbInsert?: Date | null;
  cfrmFbUpdate?: Date | null;
  cfrmFbStatus?: number | null;
  cfrmFbSysnc?: number | null;
  cfrmFbType1: number | null;
  cfrmFbType2: number | null;
  cfrmFbType3: number | null;
  cfrmFbType3Other?: string | null;
  cfrmFbActDate?: Date | null;
  cfrmFbReslDate?: Date | null;
  cfrmFbOrg?: string | null;
  cfrmFbComplaintPending?: string | null;
  cfrmFbPorg?: string | null;
}
export interface Medopd {
  id: number;
  gmRegId: string;
  gmAge: number | null;
  gmProvidedDate?: Date | null;
  gmType: number | null;
  gmDonor?: string | null;
  gmOrg?: string | null;
  gmProject?: string | null;
  gmTsp?: string | null;
  gmPlace?: number | null;
  gmVillage?: string | null;
  gmProviderName?: string | null;
  gmProviderPosition?: number | null;
  gmUsrLogin?: string | null;
  gmWt?: number | null;
  gmHt?: number | null;
  gmBp?: string | null;
  gmPr?: number | null;
  gmRr?: number | null;
  gmTemp?: number | undefined | null;
  gmP?: number | null;
  gmA?: number | null;
  gmHe?: number | null;
  gmGmType?: number | null;
  gmPreg?: number | null;
  gmLab?: number | null;
  gmOtherDx?: string | null;
  gmDx1?: number | null;
  gmDx2?: number | null;
  gmDx3?: number | null;
  gmComplaint?: string | null;
  gmProcedure?: string | null;
  gmTx?: string | null;
  gmOutcome?: number | null;
  gmRefTo?: number | null;
  gmRefToOther?: string | null;
  gmRefReason?: string | null;
  gmDeathReason?: string | null;
  gmAgeUnit?: number | null;
  gmSs?: string | null;
  gmPe?: string | null;
  gmTempUnit?: number | null;
  gmHepB?: number | null;
  gmClnId?: string | null;
  gmInsert?: Date | null;
  gmUpdate?: Date | null;
  gmStatus?: number | null;
  gmSync?: number | null;
  gmRemark?: string | null;
  gmMuac?: number | null;
  gmDxStatus?: number | null;
  gmMigrant?: number | null;
  gmIdp?: number | null;
  gmDSee?: number | null;
  gmDHear?: number | null;
  gmDWalk?: number | null;
  gmDRembr?: number | null;
  gmDWash?: number | null;
  gmDCommu?: number | null;
  gmLacMother?: number | null;
  gmDisability?: number | null;
  gmDiarrhoea?: number | null;
  gmPneumonia?: number | null;
}

export interface Surgopd {
  id: number;
  gmRegId: string;
  gmAge: number | null;
  gmProvidedDate?: Date | null;
  gmType: number | null;
  gmDonor?: string | null;
  gmOrg?: string | null;
  gmProject?: string | null;
  gmTsp?: string | null;
  gmPlace?: number | null;
  gmVillage?: string | null;
  gmProviderName?: string | null;
  gmProviderPosition?: number | null;
  gmUsrLogin?: string | null;
  gmWt?: number | null;
  gmHt?: number | null;
  gmBp?: string | null;
  gmPr?: number | null;
  gmRr?: number | null;
  gmTemp?: number | undefined | null;
  gmP?: number | null;
  gmA?: number | null;
  gmHe?: number | null;
  gmGmType?: number | null;
  gmPreg?: number | null;
  gmLab?: number | null;
  gmOtherDx?: string | null;
  gmDx1?: number | null;
  gmDx2?: number | null;
  gmDx3?: number | null;
  gmComplaint?: string | null;
  gmProcedure?: string | null;
  gmTx?: string | null;
  gmOutcome?: number | null;
  gmRefTo?: number | null;
  gmRefToOther?: string | null;
  gmRefReason?: string | null;
  gmDeathReason?: string | null;
  gmAgeUnit?: number | null;
  gmSs?: string | null;
  gmPe?: string | null;
  gmTempUnit?: number | null;
  gmHepB?: number | null;
  gmClnId?: string | null;
  gmInsert?: Date | null;
  gmUpdate?: Date | null;
  gmStatus?: number | null;
  gmSync?: number | null;
  gmRemark?: string | null;
  gmMuac?: number | null;
  gmDxStatus?: number | null;
  gmMigrant?: number | null;
  gmIdp?: number | null;
  gmDSee?: number | null;
  gmDHear?: number | null;
  gmDWalk?: number | null;
  gmDRembr?: number | null;
  gmDWash?: number | null;
  gmDCommu?: number | null;
  gmLacMother?: number | null;
  gmDisability?: number | null;
  gmDiarrhoea?: number | null;
  gmPneumonia?: number | null;
}

export interface Ipd {
  id: number;
  ipdRegId: string;
  ipdProvidedDate?: Date | null;
  ipdAge?: number | null;
  ipdBedNo?: number | null;
  ipdDonor?: string | null;
  ipdOrg?: string | null;
  ipdProject?: string | null;
  ipdTsp?: string | null;
  ipdVillage?: string | null;
  ipdPlace: number | null;
  ipdProviderPosition?: number | null;
  ipdType?: number | null;
  ipdProviderName?: string | null;
  ipdAddress?: string | null;
  ipdUsrLogin?: string | null;
  ipdComplaint?: string | null;
  ipdLab: number | null;
  ipdDx?: string | null;
  ipdDx1?: number | null;
  ipdDx2?: number | null;
  ipdDx3?: number | null;
  ipdOtherDx?: string | null;
  ipdOutcomeDate?: Date | null;
  ipdOutcome: number | null;
  ipdRefTo: number | null;
  ipdRefToOther?: string | null;
  ipdDeathReason?: string | null;
  ipdRefReason?: string | null;
  ipdAgeUnit?: number | null;
  ipdClnId?: string | null;
  ipdInsert?: Date | null;
  ipdUpdate?: Date | null;
  ipdStatus: number | null;
  ipdSync: number | null;
}

export interface multiSelectType {
  /** The text to display for the option. */
  label: string;
  /** The unique value associated with the option. */
  value: string;
  /** Optional icon component to display alongside the option. */
  icon?: React.ComponentType<{ className?: string }>;
}
// Define the type for the API response
export interface ApiResponse {
  data: any[];
  pageCount: number | null;
}
