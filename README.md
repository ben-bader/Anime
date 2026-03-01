# Anime Web Project

This is a simple PHP/HTML/CSS/JavaScript web application designed as a basic authentication and landing site for an anime-themed website. It consists of two main areas:

- `login/` &ndash; handles user registration and login
- `main/` &ndash; contains the landing page served after successful authentication

---

## Project Structure

```
Anime/
├── README.md           # this documentation file
├── login/              # authentication pages and resources
│   ├── conn.php        # database connection script
│   ├── login.html      # login form page
│   ├── login.php       # login submission handler (PHP)
│   ├── signup.html     # signup form page
│   ├── signup.php      # signup submission handler (PHP)
│   ├── signup.css      # styles for signup/login pages
│   ├── style.css       # common styles for login area
│   └── img/            # images used in login/signup pages
└── main/               # landing page visible after login
    ├── index.html      # main homepage
    ├── style.css       # homepage styles
    ├── script.js       # homepage JavaScript
    └── img/            # images used on the homepage
```

## Features

- **User registration and login** using PHP back-end and simple form validation.
- **Session handling** to restrict access to `main/index.html` (should be configured server-side).
- **Responsive styling** with basic CSS to support an anime-themed design.
- **Minimal JavaScript** for client-side interactivity on the main page.

> 🔒 _Note: This demo uses plain PHP and does not implement advanced security measures. It's intended for educational or prototype purposes only._

## Setup

1. Install a local server stack (e.g. WAMP, XAMPP) on your Windows machine.
2. Place the `Anime` folder under `www` or `htdocs` (already located at `c:\wamp\www\Anime`).
3. Configure a MySQL database and update `login/conn.php` with your credentials and database name.
4. Ensure PHP sessions are enabled and the server has write permissions as needed.
5. Access the application via `http://localhost/Anime/login/login.html` to register or log in.

## Usage

- Open `login/signup.html` to create a new user.
- Use `login/login.html` to authenticate and gain access to `main/index.html`.
- After logging in, redirect code (not shown) should send users to the `main/` directory.

## Customization

You can modify styles, HTML, and PHP logic to adapt the theme or add functionality (e.g., password hashing, input sanitization, or database abstraction).

## License & Credits

This project is provided as-is under no specific license. Feel free to reuse or adapt the code for learning or personal projects.

---

Happy coding and enjoy building your anime website! 
