# Contact Book Frontend

A React-based contact management application with authentication and CRUD operations.

## Features

- User authentication (Login/Register)
- Contact management (Add, View, Delete, Search)
- Responsive design with Tailwind CSS
- Protected routes

## Environment Variables

Create a `.env` file in the root directory:

```bash
REACT_APP_API_URL=https://contact-book-backend-eta.vercel.app
```

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Deployment

This app is configured for deployment on Vercel.

### Deploy to Vercel

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

3. Set environment variables in Vercel dashboard:
   - `REACT_APP_API_URL`: Your backend API URL

### Manual Deployment

1. Build the project:
   ```bash
   npm run build
   ```

2. The `build` folder contains the production-ready files.

## API Endpoints

The app connects to the following API endpoints:
- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `GET /contacts` - Get all contacts
- `POST /contacts` - Create new contact
- `DELETE /contacts/:id` - Delete contact
