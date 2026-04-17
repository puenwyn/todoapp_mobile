import z from "zod";

export const TodoSchema = z.object({
    id: z.uuid(),
    title: z.string(),
    content: z.string().optional(),
    deadline: z.string().optional(),
    createdAt: z.string()
})
export type TodoResponse = z.infer<typeof TodoSchema>;