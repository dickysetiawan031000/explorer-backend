import { prisma } from "../utils/prisma";
import type { FileRow } from "../types/dtos";

export const fileRepo = {
    findByFolder: async (folderId: number): Promise<FileRow[]> =>
        prisma.file.findMany({ where: { folderId }, select: { id: true, name: true, folderId: true, createdAt: true, updatedAt: true }, orderBy: { name: "asc" } }),

    findByNameAndFolder: async (name: string, folderId: number) =>
        prisma.file.findFirst({ where: { name, folderId } }),

    create: async (name: string, folderId: number) =>
        prisma.file.create({ data: { name, folderId } }),

    delete: async (id: number) =>
        prisma.file.delete({ where: { id } }),

    findAllFiles: async (): Promise<FileRow[]> =>
        prisma.file.findMany({ select: { id: true, name: true, folderId: true, createdAt: true, updatedAt: true } }),
};
