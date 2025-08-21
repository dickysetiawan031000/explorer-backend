import { fileRepo } from "../repositories/file.repository";

export const fileService = {
    async listByFolder(folderId: number) {
        return fileRepo.findByFolder(folderId);
    },

    async create(name: string, folderId: number) {
        const exists = await fileRepo.findByNameAndFolder(name, folderId);
        if (exists) throw new Error("File with same name exists in this folder");
        try {
            return await fileRepo.create(name, folderId);
        } catch (err: any) {
            if (err?.code === "P2002") throw new Error("File with same name exists (unique constraint)");
            throw err;
        }
    },

    async remove(id: number) {
        return fileRepo.delete(id);
    }
};
