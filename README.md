# LLM Knowledge Extractor

> A project with a React + Vite frontend and an Express.js backend integrating Anthropic AI SDK.

---

## Technologies

> The frontend uses React + Vite because Vite provides fast hot-module replacement and a lightweight development setup. Tailwind CSS was chosen for rapid and responsive UI styling without writing extensive custom CSS. The backend is built with Express.js, which is simple, flexible, and integrates easily with third-party SDKs like Anthropic AI.

---

## Trade-Offs

> We were unable to store some data in the database, so certain functionality that relies on persistent storage was omitted or simplified.

---

## Setup Instructions

### Backend

1. **Navigate to the backend folder:**

```bash
cd backend
```

2. **Install dependencies:**

```bash
npm install
```

3. **Create a .env file in backend/ and add environment variables:**

```bash
ANTHROPIC_API_KEY=YOUR_ANTHROPIC_API_KEY
```

4. **Run the backend in development mode:**

```bash
npm run dev
```

### Frontend

5. **Navigate to the frontend folder:**

```bash
cd frontend
```

6. **Install dependencies:**

```bash
npm install
```

7. **Run the frontend in development mode:**

```bash
npm run dev
```

8. **Open your browser and enter this URL:**

```bash
http://localhost:8001
```
