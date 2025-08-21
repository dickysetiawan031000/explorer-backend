import type { FolderRow, FolderNode, FileRow } from "../types/dtos";

/**
 * Build nested tree of FolderNode from flat folder rows and files.
 * O(n) using map.
 */
export function buildTree(folders: FolderRow[], files: FileRow[]): FolderNode[] {
    const map = new Map<number, FolderNode>();
    const roots: FolderNode[] = [];

    // initialize nodes
    for (const f of folders) {
        map.set(f.id, { id: f.id, name: f.name, parentId: f.parentId, children: [], files: [] });
    }

    // attach files
    for (const file of files) {
        const node = map.get(file.folderId);
        if (node) node.files.push({ id: file.id, name: file.name, folderId: file.folderId });
    }

    // build parent-child relations
    for (const f of folders) {
        const node = map.get(f.id)!;
        if (f.parentId == null) roots.push(node);
        else {
            const parent = map.get(f.parentId);
            if (parent) parent.children.push(node);
            else roots.push(node); // fallback
        }
    }

    return roots;
}
