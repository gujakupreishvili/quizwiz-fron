import type { UserType } from "./userType";

export type LoginResponseType = {
  remember_me: boolean;
  message: string;
  status: string;
  token: string;
  user: UserType;
};
