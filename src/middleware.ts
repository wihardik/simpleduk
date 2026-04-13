import axios from "axios";
import type { NextFunction, Request, Response } from "express";

export interface Iuser {
  name: string;
  email: string;
  password: string;
  role: string;
  playlist: string[];
}

interface AuthentiucateRequest extends Request {
  user: Iuser | null;
}

export const isAuth = async (
  req: AuthentiucateRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const token = req.headers.token as string;

    if (!token) {
      res.status(403).json({ message: "ad" });
    }

    const { data } = await axios.get(
      `${process.env.user_serv_url}/api/v1/user/me`,
      {
        headers: {
          token,
        },
      },
    );

    req.user = data;
    next();
  } catch (error) {
    res.status(403).json({ message: "ad" });
  }
};
