# WordPress Headless + Astro Template

A fully containerized local development template for building websites using **WordPress** as a Headless CMS (with **WPGraphQL** and **ACF**) and **Astro** on the frontend with automated TypeScript typing.

## 📋 Prerequisites

* [Docker](https://docs.docker.com/get-docker/) and [Docker Compose](https://docs.docker.com/compose/install/) installed and running.
* *(Optional)* If you use **Cloudflare WARP** or another corporate VPN, make sure to pause it or exclude Docker subnets (`172.17.0.0/16`) to avoid SSL errors when downloading plugins from `api.wordpress.org`.

## 📁 Project Structure

```text
.
├── .env.example          # Sample environment variables
├── .gitignore            # Files ignored by Git
├── compose.yaml          # Orchestration for MariaDB, WordPress, and Astro
├── wp-content/           # Directly mounted directory for themes and plugins
└── astro/                # Astro Frontend Application
    ├── Dockerfile        # Custom image with Node 22 Alpine
    ├── astro.config.mjs  # Astro configuration
    ├── codegen.ts        # GraphQL Code Generator configuration
    ├── package.json      # Dependencies and scripts
    ├── tsconfig.json     # TypeScript configuration
    ├── public/           # Public static assets
    └── src/
        ├── gql/          # Auto-generated types (types.ts)
        ├── lib/          # Reusable GraphQL fetch helper (wpgraphql.ts)
        └── pages/        # Astro pages and routes
```

## 🚀 Quick Start (New Project)

### 1. Set up environment variables

Copy the `.env.example` file to create your local `.env` file:

```bash
cp .env.example .env
```

*(You can edit `.env` if you wish to change the database credentials or default ports).*

### 2. Build and start the containers

Run the following command in the project root to build the Astro image and start all services in the background:

```bash
docker compose up -d --build
```

Once running, you will have access to:

* **Frontend (Astro):** `http://localhost:4321`
* **Backend / Admin (WordPress):** `http://localhost:8080/wp-admin`
* **GraphQL Endpoint:** `http://localhost:8080/graphql`

### 3. Initial WordPress setup

1. Open `http://localhost:8080` and complete the WordPress installation wizard.
2. Go to **Settings > Permalinks**, select **Post name**, and save your changes.
3. Activate the **WPGraphQL** and **Advanced Custom Fields (ACF)** plugins (if they are not in `wp-content/plugins/`, install them from the dashboard).
4. Go to **GraphQL > Settings** and enable **Enable Public Introspection** (required to generate TypeScript types).
5. When creating your **Field Groups** in ACF, make sure to toggle **Show in GraphQL** on and assign them a **GraphQL Field Name**.

## 🛠️ Basic Commands

### Container Management (Docker Compose)

* **Build and start images:**

  ```bash
  docker compose up -d --build
  ```

* **Start already built services:**

  ```bash
  docker compose up -d
  ```

* **Stop containers (preserving the database):**

  ```bash
  docker compose down
  ```

* **Stop containers and DELETE the database (ideal for starting fresh or cleaning up tests):**

  ```bash
  docker compose down -v
  ```

* **View real-time logs for all services (or a specific one):**

  ```bash
  docker compose logs -f
  docker compose logs -f astro
  ```

### Development & GraphQL Typing (Astro)

* **Generate / update TypeScript types from the WordPress schema:**
  *(Run this command whenever you add or modify ACF fields or write a new query in `src/`)*:

  ```bash
  docker compose exec astro npm run codegen
  ```

* **Install a new npm dependency inside the Astro container:**

  ```bash
  docker compose exec astro npm install <package-name>
  ```

  *(Remember to rebuild with `docker compose up -d --build` afterward so the package persists in the image).*

* **Build the Astro project to validate production output:**

  ```bash
  docker compose exec astro npm run build
  ```

## 💡 Important Notes

* **URL Environment Variables (`WP_INTERNAL_URL` vs `PUBLIC_WP_URL`):**
  * Inside the Astro container (during SSR or build time), requests must point to `http://wordpress:80/graphql` via `import.meta.env.WP_INTERNAL_URL`.
  * For client-side requests executed directly in the user's browser, use `import.meta.env.PUBLIC_WP_URL` (`http://localhost:8080`).

* **`tsconfig.json` warning in your local IDE:**
  * Since `node_modules` lives inside the container to keep your local workspace clean, your editor might show `File 'astro/tsconfigs/strict' not found`. This does not affect compilation or execution inside Docker. If you want full local IDE autocompletion, run `npm install` inside the `./astro` directory.