import z from 'zod';
import { userRecord } from '@myglish/schema/auth/user';
import { password } from '@myglish/schema/auth/password';

export const signUpForm = userRecord
  .pick({
    email: true,
  })
  .required()
  .extend({
    firstName: z.string().min(1).max(50),
    lastName: z.string().min(1).max(50),
    password: password,
    confirmPassword: password,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
  });

export const signInForm = userRecord
  .pick({
    email: true,
  })
  .required()
  .extend({
    password: password,
  });

const userProvider = z.object({
  /**
   * The user identifier for the linked provider.
   */
  uid: z.string().optional(),
  /**
   * The display name for the linked provider.
   */
  displayName: z.string().optional(),
  /**
   * The email for the linked provider.
   */
  email: z.string().optional(),
  /**
   * The phone number for the linked provider.
   */
  phoneNumber: z.string().optional(),
  /**
   * The photo URL for the linked provider.
   */
  photoURL: z.string().optional(),
  /**
   * The linked provider ID (for example, "google.com" for the Google provider).
   */
  providerId: z.string().optional(),
});

const multiFactorCreateSettings = z.object({
  /** The created user's list of enrolled second factors. */
  enrolledFactors: z.array(
    z.object({
      displayName: z.string().optional(),
      /** The type identifier of the second factor. For SMS second factors, this is `phone`. */
      factorId: z.string(),
      phoneNumber: z.string(),
    })
  ),
});

export const createUser = userRecord
  .pick({
    email: true,
    disabled: true,
    emailVerified: true,
  })
  .extend({
    multiFactor: multiFactorCreateSettings.optional(),
    displayName: z.string().nullable().optional(),
    phoneNumber: z.string().nullable().optional(),
    photoURL: z.string().nullable().optional(),
    password: password.optional(),
    providerToLink: userProvider.optional(),
    providersToUnlink: z.array(z.string()).optional(),
  });
