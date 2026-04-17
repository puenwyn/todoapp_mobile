import { axiosClient } from "./api/axiosClient";

export const todoService = {
    getAll: async (search?: string) => {
        const res = await axiosClient.get(`todo?title=${search ?? ""}`);
        return res.data;
    },

    create: async (data: any) => {
        const res = await axiosClient.post("todo", data);
        return res.data;
    },

    update: async (id: string, data: any) => {
        const res = await axiosClient.put(`todo/${id}`, data);
        return res.data;
    },

    delete: async (id: string) => {
        const res = await axiosClient.delete(`todo/${id}`);
        return res.data;
    },
};