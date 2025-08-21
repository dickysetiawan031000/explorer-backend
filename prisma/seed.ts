import { PrismaClient } from "../src/generated/prisma";
const prisma = new PrismaClient();

async function main() {
    await prisma.file.deleteMany();
    await prisma.folder.deleteMany();

    const root = await prisma.folder.create({ data: { name: "root", parentId: null }});
    const docs = await prisma.folder.create({ data: { name: "Documents", parentId: root.id }});
    const pics = await prisma.folder.create({ data: { name: "Pictures", parentId: root.id }});
    const work = await prisma.folder.create({ data: { name: "Work", parentId: docs.id }});

    await prisma.file.createMany({
        data: [
            { name: "resume.pdf", folderId: docs.id },
            { name: "project.docx", folderId: work.id },
            { name: "beach.jpg", folderId: pics.id },
        ]
    });
}

main()
    .catch(e => { console.error(e); process.exit(1); })
    .finally(() => process.exit(0));
