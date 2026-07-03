import { z } from "zod";

export const FormSchema = z.object({
  title: z.string().min(1, "O Titulo precisa conter ao menos 1 palavra ou texto!"),
  content: z.string()
})