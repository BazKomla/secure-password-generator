# SecureKey — Secure Password Generator

A lightweight, browser-based password generator that helps users create strong, customizable passwords without sending them to a server.

**Developer:** W.Basile Komla  
**Version:** 1.0.0  
**Project level:** Foundation  
**Status:** Release preparation — not yet deployed

## Live Demo

**Not deployed yet.**

SecureKey is currently run locally. A public HTTPS demo will be added after deployment to a free static hosting provider.

## Screenshot

A genuine application screenshot will be added after the final visual review. No design mockups are presented as screenshots of the working application.

## What It Does

SecureKey provides a simple way to generate passwords with a length and character composition chosen by the user.

It is designed for anyone who needs a password for an online account, particularly users who want password generation to happen directly in their browser rather than through a remote password-generation service.

All password-generation logic runs on the client side. The application uses the browser's Web Crypto API for cryptographically secure random values and does not require a backend, user account, or password database.

## Features

**Current features**

- Generate passwords with adjustable lengths from 8 to 64 characters.
- Select uppercase letters, lowercase letters, numbers, and symbols independently.
- Exclude ambiguous characters (`O`, `0`, `I`, `l`, and `1`).
- Ensure that each enabled character category is represented in the generated password.
- Display the generated password and its character count.
- Copy a generated password using either of the available copy controls.
- Receive feedback when copying succeeds or fails.
- Reset the generator to its default settings.
- Invalidate an existing generated password when relevant settings change.
- Generate passwords using the browser's cryptographically secure random-number functionality.

**Security-related design decisions**

- Password generation uses `crypto.getRandomValues()`.
- `Math.random()` is not used for password generation.
- Passwords are not stored in application storage or sent to a backend.
- Password generation does not depend on an external random-number service.

## Tech Stack

| Area | Technology |
|---|---|
| Structure | HTML5 |
| Styling | CSS3 |
| Application logic | Vanilla JavaScript |
| Randomness | Browser Web Crypto API |
| Clipboard | Browser Clipboard API |
| Architecture | Static, client-side web application |

No frontend framework, backend framework, database, package manager, or build system is required.

## Prerequisites

To run SecureKey locally, you need:

- A modern web browser with support for the Web Crypto API.
- Python 3, or the Visual Studio Code Live Server extension, to serve the application locally.
- Git, if you intend to clone the repository rather than download its files.

Node.js and npm are not required.

## Setup

### 1. Clone the repository

Open Git Bash and run:

```bash
git clone https://github.com/BazKomla/secure-password-generator.git
```

### 2. Enter the project directory

```bash
cd secure-password-generator
```

### 3. Start a local development server

If Python 3 is installed, run:

```bash
python -m http.server 8000
```

You should see output indicating that the local HTTP server is serving files on port `8000`.

### 4. Open the application

Visit:

```text
http://localhost:8000
```

The SecureKey interface should appear in your browser.

**Alternative:** If you use Visual Studio Code, you can open the project folder and launch `index.html` using the Live Server extension.

A local server is recommended because browser clipboard functionality may be restricted when a page is opened directly through a `file://` URL.

## Environment Variables

SecureKey does not require environment variables or a `.env` configuration file.

## Running Locally

Once the local server is running, access the application at:

[http://localhost:8000](http://localhost:8000)

To stop the server, return to the terminal and press `Ctrl + C`.

There are no installation commands, dependency downloads, or build steps.

## Testing

SecureKey has undergone manual functional and JavaScript integration testing.

The completed testing covered:

- Minimum and maximum password lengths.
- Individual character categories and combined character selections.
- Ambiguous-character exclusion.
- Password length and character-category verification.
- Generation and verification failure handling.
- Clipboard success and failure handling.
- Reset functionality and settings validation.
- Password invalidation after settings changes.
- Rapid user interactions and pending clipboard operations.
- Handling of Web Crypto API failures.

No automated test suite is currently included. Testing is performed manually in the browser.

### Additional release checks

The final release review also includes:

- Responsive layout checks across desktop, tablet, and mobile screen sizes.
- Keyboard and accessibility checks.
- Browser Network tab inspection to verify that password generation does not trigger network requests.
- Final security and deployment verification.

## Deployment

SecureKey is a static web application and does not require server-side application logic.

The deployment approach is a **free static hosting provider with Git-based deployment and HTTPS**.

Potential hosting providers include:

- [GitHub Pages](https://pages.github.com/)
- [Netlify](https://www.netlify.com/)
- [Cloudflare Pages](https://pages.cloudflare.com/)
- [Vercel](https://vercel.com/)

The hosting provider will be selected during the deployment stage. Free-tier availability, pricing, and provider features must be verified against current official documentation at that time.

**HTTPS is required for the intended clipboard functionality in modern browsers.**

## Architecture

SecureKey follows a simple client-side architecture.

There is no backend, database, authentication service, or external password-generation API.

### Application structure

```text
User
 |
 v
index.html
 |
 v
User Interface
 |
 +----------------------+
 |                      |
 v                      v
styles.css            script.js
                        |
                        v
                 Input Validation
                        |
                        v
                Character Pool Setup
                        |
                        v
               Web Crypto API
             crypto.getRandomValues()
                        |
                        v
               Password Generation
                        |
                        v
               Password Verification
                        |
                        v
                Display Password
                        |
                        v
                Clipboard API
```

### Main project files

| File | Responsibility |
|---|---|
| `index.html` | Defines the application structure and user interface. |
| `styles.css` | Controls visual presentation and responsive layout. |
| `script.js` | Handles settings, validation, secure password generation, clipboard operations, and reset functionality. |
| `docs/01-product-scope.md` | Documents the product scope and requirements. |
| `docs/02-design-direction.md` | Documents the approved design direction. |
| `docs/03-ui-specification.md` | Documents interface and user-experience specifications. |

### Password generation

The application uses the browser's Web Crypto API through `crypto.getRandomValues()` to obtain cryptographically secure random values.

Rejection sampling is used for random index selection to avoid modulo bias, and a cryptographically secure Fisher–Yates shuffle is used to randomize the final character arrangement.

The generated password is checked against the selected settings before it is displayed.

For further information, see the official [MDN documentation for `Crypto.getRandomValues()`](https://developer.mozilla.org/en-US/docs/Web/API/Crypto/getRandomValues/).

## Security and Privacy

SecureKey is designed to minimize the exposure of generated passwords.

- **Local generation:** Password-generation logic runs in the user's browser.
- **No backend:** The application does not send generated passwords to a server.
- **No password storage:** Generated passwords are not saved in local storage, session storage, cookies, or a database by the application.
- **Secure randomness:** Password generation uses `crypto.getRandomValues()` rather than `Math.random()`.
- **User-controlled copying:** Copying requires an explicit user action.

The Clipboard API interacts with the browser and operating-system clipboard. Once copied, the password may remain available through the clipboard outside the application's control.

### Known Security Limitations

SecureKey is a password generator, not a password manager or a complete account-security solution.

It does not:

- Check generated passwords against known data breaches or compromised-password databases.
- Prevent users from reusing passwords across different accounts.
- Store or manage passwords for users.
- Guarantee the security of an online account or the service where a password is used.
- Protect a password after it has been copied, exposed, or entered into another application.

Users should store generated passwords in a reputable password manager and use unique passwords for their accounts.

## Known Limitations

- The application requires a modern browser with the necessary Web Crypto API support.
- Clipboard functionality depends on browser permissions and secure-context requirements. HTTPS is required for the intended public deployment.
- There is no automated test suite.
- There is no backend, account system, password synchronization, or password history.
- Password strength scoring and breach-database checking are outside the current project scope.

## License

No open-source license has been selected for this project yet.

Until a license is added to the repository, no additional permissions to reuse, modify, or redistribute the source code should be assumed.

## Contact

**Designed & Developed by W.Basile Komla**

For project-related enquiries, use the contact information or professional links provided in the developer's GitHub profile.

---

**SecureKey — Strong Passwords, Made Simple.**