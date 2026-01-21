// import { z } from "zod";

// const EnvSchema = z.object({
//   API_URL: z.string(),
// });

// const envVars = Object.entries(import.meta.env).reduce<
//   Record<string, string>
// >((acc, [key, value]) => {
//   if (key.startsWith("VITE_APP_")) {
//     acc[key.replace("VITE_APP_", "")] = value as string;
//   }
//   return acc;
// }, {});

// const parsed = EnvSchema.safeParse(envVars);

// if (!parsed.success) {
//   throw new Error("Invalid environment variables");
// }

// export const env = parsed.data;
