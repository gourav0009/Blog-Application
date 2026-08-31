# The Marginal — A Full-Stack Blog Application

A MERN-stack blog platform where users can register, log in, publish blog
posts, and read posts from other users — with ownership-based authorization
enforced on the backend, not just hidden in the UI.

**Live site:** [themarginal.netlify.app](https://themarginal-nine.vercel.app/))
**Repository:** [github.com/gourav0009/Blog-Application](https://github.com/gourav0009/Blog-Application)

> **Note on the live demo:** the backend for this project currently runs on a
> GitHub Codespace, which only stays online while the Codespace is active. If
> the live site above isn't responding, the backend has likely gone to sleep —
> see [Deployment notes](#deployment-notes) below for how to move it to a
> persistent host.

---

## Tech stack

- **Frontend:** React.js, React Router, Tailwind CSS, Framer Motion, Axios
- **Backend:** Node.js, Express.js, MongoDB, Mongoose
- **Auth:** JWT-based sessions, bcrypt password hashing

```
blog-app/
├── backend/     Express API, MongoDB models, auth & ownership logic
└── frontend/    React app (Vite + Tailwind + Framer Motion)
```

## Features

- Account registration and login with hashed passwords and JWT sessions
- Read all blogs from every user, or just your own ("My blogs")
- Create, edit, and delete your own blog posts
- **Ownership enforced server-side** — editing or deleting someone else's
  blog is rejected by the API itself, regardless of what the frontend shows
- Responsive design with a mobile navigation menu
- Animated page transitions, skeleton loading states, and toast confirmations
- Form validation with inline error messages, both client- and server-side

## 1. Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm (comes with Node)
- A MongoDB database — either a local MongoDB server, or a free
  [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

## 2. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Fill in `.env` with your own values:

```
MONGO_URI=mongodb+srv://<username>:<password>@yourcluster.mongodb.net/blog-app
JWT_SECRET=some_long_random_string
JWT_EXPIRES_IN=7d
PORT=5000
CLIENT_URL=http://localhost:5173
```

Start the API:

```bash
npm run dev     # with nodemon (auto-restart)
# or
npm start       # plain node
```

Confirm it's up:

```bash
curl http://localhost:5000/api/health
```

## 3. Frontend setup

```bash
cd frontend
npm install
cp .env.example .env
```

```
VITE_API_URL=http://localhost:5000/api
```

```bash
npm run dev
```

The app runs at `http://localhost:5173`.

## 4. Using the app

1. Go to the frontend URL and click **Register** to create an account.
2. Log in — you'll land on the blog listing.
3. Click **Write** to publish a new blog.
4. Visit **My blogs** to see, edit, or delete only the blogs you wrote.
5. Open another user's blog — you can read it, but no edit/delete controls
   appear, since you're not the owner.

## 5. API reference

All `/api/blogs/*` routes require an `Authorization: Bearer <token>` header.

| Method | Route              | Access             | Description                          |
|--------|---------------------|--------------------|---------------------------------------|
| POST   | `/api/auth/register` | Public            | Create a new account                  |
| POST   | `/api/auth/login`    | Public            | Log in, receive a JWT                 |
| GET    | `/api/auth/me`       | Logged-in user    | Get the current user's info           |
| GET    | `/api/blogs`         | Logged-in user    | List all blogs                        |
| GET    | `/api/blogs/mine`    | Logged-in user    | List the current user's own blogs     |
| GET    | `/api/blogs/:id`     | Logged-in user    | Get a single blog                     |
| POST   | `/api/blogs`         | Logged-in user    | Create a blog                         |
| PUT    | `/api/blogs/:id`     | Blog owner only   | Update a blog                         |
| DELETE | `/api/blogs/:id`     | Blog owner only   | Delete a blog                         |

## 6. How authorization is enforced

Authentication (`protect` middleware in `backend/middleware/auth.js`) verifies
the JWT and identifies **who** the user is. Authorization — **whether** that
user may act on a specific blog — is checked separately, inside
`updateBlog` and `deleteBlog` in `backend/controllers/blogController.js`:

```js
if (blog.author.toString() !== req.user._id.toString()) {
  return res.status(403).json({ message: "You are not allowed to edit a blog that isn't yours." });
}
```

The frontend also hides edit/delete buttons for blogs you don't own, purely
as a UX convenience — but that check is cosmetic. Even a hand-crafted
`DELETE /api/blogs/<someone-elses-id>` request is rejected with
`403 Forbidden`, because the check above runs independently of anything the
frontend shows or hides.

## 7. Project structure

```
backend/
├── config/db.js              MongoDB connection
├── models/User.js            User schema + password hashing
├── models/Blog.js            Blog schema (author references User)
├── middleware/auth.js        JWT verification ("who is the user?")
├── middleware/errorHandler.js
├── controllers/authController.js
├── controllers/blogController.js   Ownership checks live here
├── routes/authRoutes.js
├── routes/blogRoutes.js
└── server.js

frontend/src/
├── api/axios.js              Central API client, attaches JWT to requests
├── context/AuthContext.jsx   Auth state (user, login, register, logout)
├── context/ToastContext.jsx  Toast confirmations ("Blog published", etc.)
├── components/               Navbar, Footer, BlogCard, PrivateRoute, Skeleton, etc.
├── pages/                    Register, Login, Home, BlogDetails,
│                             CreateBlog, EditBlog, MyBlogs, Profile, NotFound
└── App.jsx                   Route definitions with animated transitions
```

## 8. Deployment notes

**Frontend (Netlify):**
- Base directory: `frontend`
- Build command: `npm run build`
- Publish directory: `frontend/dist`
- Environment variable: `VITE_API_URL` set to your backend's public URL + `/api`
- A `_redirects` file at `frontend/public/_redirects` handles client-side
  routing so refreshing a page like `/login` doesn't 404:
  ```
  /*    /index.html   200
  ```

**Backend:** currently hosted on a GitHub Codespace for development and
testing, which is convenient but not persistent — it goes offline once the
Codespace stops. For a backend that stays online continuously, deploy it to
a platform built for that, such as [Render](https://render.com) or
[Railway](https://railway.app) — both have free tiers and work well with an
Express + MongoDB Atlas setup like this one. Whichever host you choose,
remember to update `CLIENT_URL` in the backend's environment variables to
match your deployed frontend's URL, and update `VITE_API_URL` on Netlify to
match the new backend URL.

## Author

Built by [**Gourav Kumar**](https://github.com/gourav0009).

## License

This project is licensed under the [MIT License](./LICENSE) — you're free to
use, modify, and distribute it, provided the original copyright notice is
kept.
