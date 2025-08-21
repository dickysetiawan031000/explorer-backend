import { folderRepo } from "../repositories/folder.repository";
import { fileRepo } from "../repositories/file.repository";
import { buildTree } from "../utils/tree";
import type { FolderRow } from "../types/dtos";
import { Prisma } from "../generated/prisma";

export const folderService = {
    // returns nested tree for left panel (all folders + files)
    async getTree() {
        const [folders, files] = await Promise.all([folderRepo.findAll(), fileRepo.findAllFiles()]);
        return buildTree(folders as FolderRow[], files);
    },

    async getChildren(parentId: number) {
        const folders = await folderRepo.findChildren(parentId);
        const files = await fileRepo.findByFolder(parentId);
        return { folders, files };
    },

    async create(name: string, parentId: number | null) {
        // check uniqueness at repo level; Prisma unique constraint also enforced
        const exists = await folderRepo.findByNameAndParent(name, parentId);
        if (exists) throw new Error("Folder with same name exists in this parent");
        try {
            return await folderRepo.create(name, parentId);
        } catch (err: any) {
            if (err?.code === "P2002") throw new Error("Folder with same name exists (unique constraint)");
            throw err;
        }
    },

    async remove(id: number) {
        return folderRepo.delete(id);
    }
};
