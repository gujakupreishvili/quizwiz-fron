## Table of Contents

- [Introduction](#introduction)
- [Prerequisites](#prerequisites)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
  - [Local Setup](#local-setup)
- [Resources](#resources)

---

## Introduction



Quiz-Wiz is a full-stack quiz platform. This frontend application consumes a Laravel-powered REST API and provides a modern, user-friendly interface for taking and managing quizzes.

Features

- Browse quizzes with filtering and sorting

- Quiz play view with timer and answer submission

- User authentication system:

  - Signup / Login

  - Email verification

  - Password reset

- Fully responsive UI (mobile-friendly)

- Dedicated error pages (404, 500)

## Prerequisites

Before starting development, ensure you have the following installed:

Node.js@18 and up & npm@9 and up

---

## Tech Stack

- <img src="readme/assets/react.svg" height="18" style="position: relative; top: 4px" /> [React@19.1](https://react.dev/)
- <img src="readme/assets/typescript.svg" height="18" style="position: relative; top: 4px" /> [TypeScript@5.8.3](https://www.typescriptlang.org/)
- <img src="readme/assets/vite.png" height="18" style="position: relative; top: 4px" /> [Vite@6.3.5](https://vite.dev/)
- <img src="readme/assets/tanstack.png" height="18" style="position: relative; top: 4px" /> [TanStack React Query@5.80.7](https://tanstack.com/query/latest)
- <img src="readme/assets/hook-form.png" height="18" style="position: relative; top: 4px" /> [React Hook Form@7.57](https://react-hook-form.com/)
- <img src="readme/assets/tailwind.png" height="18" style="position: relative; top: 4px" /> [Tailwind CSS@4.1.8](https://tailwindcss.com/)
- <img src="readme/assets/axios.svg" height="10" style="position: relative; " /> [Axios@1.10](https://axios-http.com/)

---

## Getting Started

### Local Setup

1. **Clone the repository:**

```bash
git clone https://github.com/RedberryInternship/guja-kupreishvili-quiz-wiz-front
cd guja-kupreishvili-quiz-wiz-front
```

2. Install Node.js dependencies and build assets:

```bash
npm install
npm run build
```

3. Copy the .env.example file to .env:

```bash
cp .env.example .env
```

4. And now you should provide .env file all the necessary environment variables:

```bash
 VITE_API_URL=http://localhost:8000
```

5. After you have installed all the dependencies, it's time to start the development server:

```bash
npm run dev
```

---

## Resources

- [Database Schema (DrawSQL)](https://drawsql.app/teams/gsb-1/diagrams/quizwiz)
