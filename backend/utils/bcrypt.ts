import bcrypt from "bcryptjs";

export const bcryptPassword = async (password: string) => {
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);
  return hash;
};

export const comparePassword = async (
  password: string,
  bcryptPassword: string
) => {
  const result = await bcrypt.compare(password, bcryptPassword);
  
  return result;
};
