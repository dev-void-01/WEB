# Vernan Home Page

A modern, responsive single-page web application built with Next.js 14 and Tailwind CSS.

## Features

- **Responsive Design**: Fully responsive on mobile, tablet, mini desktop, and desktop devices
- **Contact Form**: Integrated contact form with API endpoint
- **Form Validation**: Front-end validation for all required fields and email format
- **Success Feedback**: Displays "Form Submitted" message on successful submission
- **Modern UI**: Clean and professional design with Tailwind CSS

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **React**: 18.2.0

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## API Integration

The contact form integrates with the following API endpoint:

- **URL**: `https://vernanbackend.ezlab.in/api/contact-us/`
- **Method**: POST
- **Content-Type**: application/json

### Request Body
```json
{
  "name": "Test user",
  "email": "testuser@gmail.com",
  "phone": "908765498",
  "message": "This is a message"
}
```

### Form Validation

- All fields are required
- Email format is validated on the front-end
- Empty form submission is not allowed
- Error messages are displayed for invalid fields

### Success Response

When the form is successfully submitted (status 200), a "Form Submitted" message is displayed on the screen.

## Project Structure

```
project/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   └── ContactForm.tsx
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## Build for Production

```bash
npm run build
npm start
```

## Responsive Breakpoints

The application is designed to be responsive across the following breakpoints:

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Mini Desktop**: 1024px - 1280px
- **Desktop**: > 1280px

## License

This project is created for demonstration purposes.

