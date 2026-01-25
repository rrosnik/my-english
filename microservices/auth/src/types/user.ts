import z from 'zod';
import schema from '../schema';

export type SignUpForm = z.infer<typeof schema.users.signUpForm>;
export type SignInForm = z.infer<typeof schema.users.signInForm>;
export type CreateUser = z.infer<typeof schema.users.createUser>;
