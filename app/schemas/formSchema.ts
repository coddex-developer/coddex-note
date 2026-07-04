import { z } from "zod";

export const FormSchema = z.object({
  id: z.number(),
  title: z.string().min(1, "O Titulo precisa conter ao menos 1 palavra ou texto!"),
  content: z.string()
})