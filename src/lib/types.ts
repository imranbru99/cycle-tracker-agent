export type AppRole = "ADMIN" | "STAFF" | "USER";

export type SessionUser = {
  id: string;
  email: string;
  name: string;
  phone: string;
  address: string;
  notifyOnEstimate: boolean;
  role: AppRole;
  permissions: string[];
};

export type FormState = { error: string };

export type MeasuredGap = {
  earlierOn: Date;
  laterOn: Date;
  lengthDays: number;
};

export type WindowEstimate = {
  earlierOn: Date;
  laterOn: Date;
  lengthDays: number;
  exactMean: number;
  sampleSize: number;
  samples: number[];
};
