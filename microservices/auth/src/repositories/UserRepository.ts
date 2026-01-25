import admin from 'firebase-admin';
import { fb } from '../firebase';
import { CreateUser } from '../types/user';

class UserRepository {
  public static _instance?: UserRepository;

  //  implements repos.IUserRepository {
  protected constructor(private collection: admin.firestore.CollectionReference) {}

  /**
   * @returns id of the document which is string
   */
  insertOne(data: CreateUser): Promise<string> {
    return new Promise<string>((resolve) => {
      fb.auth.createUser(data).then((userRecord) => resolve(userRecord.uid));
    });
  }

  public static getInstance() {
    if (!UserRepository._instance) UserRepository._instance = new UserRepository(fb.DB.collection('users'));
    return UserRepository._instance;
  }
}

export const userRepo = UserRepository.getInstance();
