export type LoginProps = {
  username: string;
  password: string;
};

export type RegisterProps = {
  username: string;
  password: string;
  confirmPassword: string;
};
export type ForgotPasswordProps = {
  email: string;
};

export type ResponseLoginType = {
  token: string;
  success: boolean;
};
