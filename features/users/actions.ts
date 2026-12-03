"use server";

export async function signInAdmin(_email: string, _password: string): Promise<never> {
  void _email;
  void _password;
  throw new Error("Admin authentication is not implemented.");
}
