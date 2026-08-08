# Modern Login Form

A clean and responsive **Modern Login Form** built using HTML, CSS, and JavaScript.

This project demonstrates a modern login interface with responsive design, animations, social login icons, and interactive form effects.

## Features

- Modern and clean login interface
- Username input field
- Password input field
- Login button
- Forgot Password link
- Sign Up link
- Google login icon
- Apple login icon
- TikTok login icon
- Responsive design
- Input focus animations
- Login button hover effects
- Login loading simulation
- Mobile-friendly layout

## Technologies Used

- HTML5
- CSS3
- JavaScript
- CSS Flexbox
- CSS Media Queries
- CSS Animations

No external frameworks or libraries are required.

## Project Structure

```text
login/
│
├── modern_login_form.html
├── modern_login_form.css
├── modern_login_form.js
│
├── google.png
├── apple-logo.png
├── tiktok.png
│
├── .vscode/
│   └── settings.json
│
└── README.md
```

## How It Works

### HTML

The HTML file creates the main structure of the login page, including:

- Login form
- Username field
- Password field
- Login button
- Forgot Password link
- Sign Up link
- Social login icons

### CSS

The CSS file provides the visual design of the application.

It includes:

- Gradient background
- Login card design
- Rounded corners
- Shadows
- Button hover effects
- Input focus effects
- Responsive layout
- Form entrance animation

### JavaScript

JavaScript adds interaction to the login form.

When an input field is selected, the input area slightly increases in size.

When the user clicks **Log in**, the button temporarily changes to:

```text
Logging in...
```

After two seconds, the application displays a demonstration message and changes the button back to:

```text
Log in
```

## Getting Started

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Open the Project

Open the project folder:

```bash
cd login
```

### 3. Run the Project

Open:

```text
modern_login_form.html
```

in your web browser.

You can also use the **Live Server** extension in Visual Studio Code.

## Responsive Design

The login page includes responsive styling for smaller screens.

For screens below `480px`, the login container automatically adjusts its margin, padding, and title size.

## Login Simulation

This project currently demonstrates the **frontend UI only**.

The login form does not connect to:

- A database
- A backend server
- Real user accounts
- Google authentication
- Apple authentication
- TikTok authentication

The login button uses JavaScript to simulate a login process.

## Future Improvements

Possible improvements for this project include:

- Add real user authentication
- Connect to a backend API
- Add database integration
- Add password validation
- Add show/hide password functionality
- Add Remember Me option
- Implement Forgot Password
- Implement Sign Up
- Add real Google authentication
- Add real Apple authentication
- Improve accessibility
- Add dark/light mode

## Purpose

This project was created to practice and demonstrate:

- HTML form development
- CSS styling
- Responsive web design
- JavaScript DOM manipulation
- Event handling
- CSS animations
- Frontend UI development

## License

This project is intended for educational and learning purposes.
