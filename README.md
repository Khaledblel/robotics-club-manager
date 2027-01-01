# Robotics Club Manager

A web app for a robotics club whose members build robots together. The admin creates the robots. Members join a robot, list its parts and log its test results. When a team isn't sure what to do next, one button asks Google Gemini for advice.

![The page of a robot: its builders, its parts, its tests and the advice from Gemini](docs/screenshot.png)

## Who can do what

A builder is a member who joined the robot.

| | Member | Builder | Admin |
|---|:---:|:---:|:---:|
| See all robots, with their parts and tests | ✓ | ✓ | ✓ |
| Join or leave a robot | ✓ | ✓ | ✓ |
| Edit their own profile | ✓ | ✓ | ✓ |
| Add, edit and delete parts and tests | | ✓ | ✓ |
| Ask Gemini what to do next | | ✓ | ✓ |
| Add, edit and delete robots | | | ✓ |

Visitors can only register and log in. A new account is always a member.

## Built with

| Area | Tools |
|---|---|
| UI, in `src/` | React, React Router, Redux Toolkit, Axios, Vite |
| API, in `server/` | Node.js, Express, Mongoose |
| Database | MongoDB |
| Accounts | bcrypt for the passwords, JSON Web Tokens for the sessions |
| Advice | Google Gemini, called by the API only |

The API sends Gemini the robot, its parts and its tests, without the members' names or emails.

## Models

| Model | Fields | Linked to |
|---|---|---|
| `User` | name, email, hashed password, role | |
| `Profile` | bio, speciality, phone | its `User` (1:1) |
| `Robot` | name, description, status | the `User`s who build it (N:N) |
| `Part` | name, quantity, installed | its `Robot` (1:N) |
| `TestLog` | result, note | its `Robot` and its author, a `User` (1:N) |

## Run it locally

You need Node.js 22.12 or newer, and a MongoDB database.

1. Clone this repository, then install the packages:

   ```bash
   npm install
   ```

2. Create a `.env` file at the root of the project, with these variables:

   | Variable | Meaning |
   |---|---|
   | `MONGO_URI` | address of the MongoDB database |
   | `JWT_SECRET` | a long random text that signs the tokens |
   | `GEMINI_API_KEY` | key from Google AI Studio; without it, only the advice button stops working |
   | `CORS_ORIGINS` | sites allowed to call the API, separated by commas; not needed locally |
   | `PORT` | port of the API; not needed locally |

3. Start the API, then the UI in a second terminal:

   ```bash
   npm run server
   ```

   ```bash
   npm run dev
   ```

4. Open http://localhost:5173 and register.

There is no default account. To get an admin, change the `role` of a user to `admin` in the `users` collection of the database, then log in again.
