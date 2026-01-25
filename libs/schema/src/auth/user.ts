import z from 'zod';

const userMetadata = z.object({
  creationTime: z.string(),
  lastSignInTime: z.string(),
  lastRefreshTime: z.string().optional(),
});

const userInfo = z.object({
  uid: z.string(),
  displayName: z.string(),
  email: z.email(),
  photoURL: z.url(),
  providerId: z.string(),
  phoneNumber: z.string().optional(),
});

const multiFactorInfo = z.object({
  uid: z.string(),
  displayName: z.string().optional(),
  factorId: z.string(),
  enrollmentTime: z.string().optional(),
});
const PhoneMultiFactorInfo = multiFactorInfo.extend({
  phoneNumber: z.string(),
});
const TotpMultiFactorInfo = multiFactorInfo.extend({
  totpInfo: z.object({}),
});
const multiFactorSettings = z.object({
  enrolledFactors: z.array(z.union([PhoneMultiFactorInfo, TotpMultiFactorInfo])),
});

export const userRecord = z.object({
  uid: z.string(),
  email: z.email().optional(),
  emailVerified: z.boolean(),
  displayName: z.string().optional(),
  photoURL: z.url().optional(),
  phoneNumber: z.string().optional(),
  disabled: z.boolean(),
  metadata: userMetadata,
  providerData: z.array(userInfo),
  passwordHash: z.string().optional(),
  passwordSalt: z.string().optional(),
  customClaims: z.record(z.string(), z.any()).optional(),
  tenantId: z.string().nullable().optional(),
  tokensValidAfterTime: z.string().optional(),
  multiFactor: multiFactorSettings.optional(),
});
