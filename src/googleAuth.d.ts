
import { User } from "firebase/auth";

export function googleLogin(): Promise<User>;
export function logout(): Promise<void>;
