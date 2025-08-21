import {prisma} from "../utils/prisma";
import type {FolderRow} from "../types/dtos";

export const folderRepo = {
    findAll: async (): Promise<FolderRow[]> =>
        prisma.folder.findMany({
            select: {id: true, name: true, parentId: true, createdAt: true, updatedAt: true},
            orderBy: [{parentId: "asc"}, {name: "asc"}]
        }),

    findChildren: async (parentId: number) =>
        prisma.folder.findMany({
            where: {parentId},
            select: {id: true, name: true, parentId: true, createdAt: true, updatedAt: true},
            orderBy: {name: "asc"}
        }),

    findByNameAndParent: async (name: string, parentId: number | null) =>
        prisma.folder.findFirst({where: {name, parentId}}),

    create: async (name: string, parentId: number | null) =>
        prisma.folder.create({data: {name, parentId}}),

    delete: async (id: number) =>
        prisma.folder.delete({where: {id}}),
};
