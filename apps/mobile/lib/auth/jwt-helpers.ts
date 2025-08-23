import jwt from 'jsonwebtoken';

export const verifyToken = (token: string, secret: string) => {
  return jwt.verify(token, secret);
};

export const signToken = (payload: object, secret: string) => {
  return jwt.sign(payload, secret);
};