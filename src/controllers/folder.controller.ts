import type { Context } from "elysia";
import { folderService } from "../services/folder.service";

export const folderController = {
    // GET /api/v1/folders (tree)
    async tree(_ctx: Context) {
        const data = await folderService.getTree();
        return { success: true, data };
    },

    // GET /api/v1/folders/:id/children
    async children({ params, set }: Context) {
        const id = Number((params as any).id);
        if (Number.isNaN(id)) { set.status = 400; return { success: false, message: "Invalid id" }; }
        const data = await folderService.getChildren(id);
        return { success: true, data };
    },

    // POST /api/v1/folders
    async create({ body, set }: Context) {
        try {
            const { name, parentId } = (body ?? {}) as { name?: string; parentId?: number | null };
            if (!name) { set.status = 400; return { success: false, message: "name required" }; }
            const created = await folderService.create(name, parentId ?? null);
            return { success: true, data: created };
        } catch (e: any) {
            set.status = 400;
            return { success: false, message: e.message ?? "Failed" };
        }
    },

    // DELETE /api/v1/folders/:id
    async remove({ params, set }: Context) {
        try {
            const id = Number((params as any).id);
            if (Number.isNaN(id)) { set.status = 400; return { success: false, message: "Invalid id" }; }
            const data = await folderService.remove(id);
            return { success: true, data };
        } catch (e: any) {
            set.status = 400;
            return { success: false, message: e.message ?? "Failed" };
        }
    }
};
