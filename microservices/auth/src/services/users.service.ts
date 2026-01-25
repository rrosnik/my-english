import { userRepo } from '../repositories/UserRepository';
import { SignUpForm } from '../types/user';
import schema from '../schema';

export const signUp = async (signUpForm: SignUpForm): Promise<string> => {
  // check if signUpForm is valid
  const data = schema.users.signUpForm.parse(signUpForm);

  const uid = await userRepo.insertOne({
    disabled: false,
    email: data.email,
    password: data.password,
    emailVerified: false,
    displayName: data.firstName + ' ' + data.lastName,
  });

  // here we know that user has been created successfully
  // add profile as well

  return uid;
};
