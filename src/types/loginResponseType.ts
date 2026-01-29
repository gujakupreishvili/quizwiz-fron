import type { UserType } from "./userType";

export type LoginResponseType = {
  message: string;
  status: string;
  token: string;
  user: UserType;
};
