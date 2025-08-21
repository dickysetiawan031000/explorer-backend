export type FolderRow = { id: number; name: string; parentId: number | null; createdAt?: Date; updatedAt?: Date };
export type FileRow = { id: number; name: string; folderId: number; createdAt?: Date; updatedAt?: Date };

export type FileNode = { id: number; name: string; folderId: number };
export type FolderNode = { id: number; name: string; parentId: number | null; children: FolderNode[]; files: FileNode[] };
