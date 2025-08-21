import { Elysia } from "elysia";
import { folderController } from "../controllers/folder.controller";
import { fileController } from "../controllers/file.controller";

export const v1Routes = (app: Elysia) =>
    app.group("/api/v1", (app) =>
        app
            // folders
            .get("/folders", folderController.tree)
            .get("/folders/:id/children", folderController.children)
            .get("/folders/:id/files", fileController.listByFolder)
            .post("/folders", folderController.create)
            .delete("/folders/:id", folderController.remove)

            // files
            .post("/files", fileController.create)
            .delete("/files/:id", fileController.remove)
    );
