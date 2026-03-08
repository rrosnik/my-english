import z from 'zod';

export const signinFormSchema = z.object({
  email: z.email().nonempty(),
  password: z.string().nonempty(),
  rememberMe: z.boolean(),
});
