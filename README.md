# Elysia Windows Explorer Backend

Backend API for a **Windows Explorer-like** web application.  
Built with **Elysia (Node.js)**, it provides APIs for folders and files, including full CRUD functionality.

---

**Repository Frontend:** [https://github.com/dickysetiawan031000/explorer-frontend](https://github.com/dickysetiawan031000/explorer-frontend) 

---

## Tech Stack

- Node.js 20+
- [Elysia](https://elysiajs.com/)
- TypeScript
- Database: any (according to controller implementation)
- Axios (frontend to consume API)

---


---

## API Endpoints

### Folders

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| GET    | `/api/v1/folders` | — | Get all folders with children & files |
| GET    | `/api/v1/folders/:id/children` | — | Get direct subfolders of a folder |
| POST   | `/api/v1/folders` | `{ name: string, parentId: number | null }` | Create a new folder |
| DELETE | `/api/v1/folders/:id` | — | Delete a folder |

### Files

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| GET    | `/api/v1/folders/:id/files` | — | Get files in a folder |
| POST   | `/api/v1/files` | `{ name: string, folderId: number }` | Create a new file |
| DELETE | `/api/v1/files/:id` | — | Delete a file |

---

## Getting Started

## Project Setup

```sh
clone project

npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build

```
And I have an api.http file if you want to run the endpoint with simple
