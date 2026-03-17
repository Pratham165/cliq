# CliQ – Clinic Queue Management System

A multi-role clinic management frontend built with **React**, **Vite**, and **Material UI**. Connects to a REST API backend for managing patient appointments, prescriptions, reports, and real-time queue flow.

## Tech Stack

- **React 19** + **Vite 8** (fast dev server, HMR)
- **Material UI v6** for components and theming
- **Axios** for API communication with JWT auth
- **React Router v7** for role-based routing

## Roles & Features

| Role | Capabilities |
|------|-------------|
| **Admin** | View clinic overview, manage staff (doctors, receptionists, patients) |
| **Receptionist** | View daily queue, update patient status (In Progress / Skip / Done) |
| **Doctor** | View today's queue, add prescriptions and medical reports |
| **Patient** | Book appointments, view prescriptions, reports, and appointment history |

## Getting Started

```bash
# install dependencies
npm install

# start dev server
npm run dev

# production build
npm run build
```

## Project Structure

```
src/
├── api/            # Axios instance with JWT interceptor
├── context/        # AuthContext for session management
├── components/     # Layout (sidebar + topbar)
├── pages/
│   ├── Auth/       # LoginPage
│   └── Dashboard/  # Admin, Doctor, Patient, Receptionist, UsersPage
├── services/       # API service modules (admin, doctor, patient, queue)
└── App.jsx         # Theme config, routing, and role-based guards
```
