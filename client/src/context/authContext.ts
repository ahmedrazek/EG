import { createContext } from "react";

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface AuthContextType {}

export const AuthContext = createContext<AuthContextType>({});
