import type { Context } from "elysia";
import { fileService } from "../services/file.service";

export const fileController = {
    // GET /api/v1/folders/:id/files
    async listByFolder({ params, set }: Context) {
        const id = Number((params as any).id);
        if (Number.isNaN(id)) { set.status = 400; return { success: false, message: "Invalid id" }; }
        const data = await fileService.listByFolder(id);
        return { success: true, data };
    },

    // POST /api/v1/files
    async create({ body, set }: Context) {
        try {
            const { name, folderId } = (body ?? {}) as { name?: string; folderId?: number };
            if (!name || folderId == null) { set.status = 400; return { success: false, message: "name & folderId required" }; }
            const created = await fileService.create(name, folderId);
            return { success: true, data: created };
        } catch (e: any) {
            set.status = 400;
            return { success: false, message: e.message ?? "Failed" };
        }
    },

    // DELETE /api/v1/files/:id
    async remove({ params, set }: Context) {
        try {
            const id = Number((params as any).id);
            if (Number.isNaN(id)) { set.status = 400; return { success: false, message: "Invalid id" }; }
            const data = await fileService.remove(id);
            return { success: true, data };
        } catch (e: any) {
            set.status = 400;
            return { success: false, message: e.message ?? "Failed" };
        }
    }
};
