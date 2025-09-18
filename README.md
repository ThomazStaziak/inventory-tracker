
# Supplier Management Application

## Tech Stack

### Frontend
- **Next.js 14**: A React framework for building server-side rendered and statically generated web applications.
- **React**: A JavaScript library for building user interfaces.
- **TypeScript**: A typed superset of JavaScript that compiles to plain JavaScript.
- **Material UI**: A popular React UI framework with a comprehensive set of components and styles.

### Backend
- **Next.js API Routes**: For handling backend API requests.
- **Prisma**: An ORM (Object-Relational Mapping) tool for managing database interactions.
- **PostgreSQL**: A powerful, open-source object-relational database system.
- **Yup**: A JavaScript schema builder for value parsing and validation.

### DevOps
- **Docker**: A platform for developing, shipping, and running applications in isolated containers.
- **Docker Compose**: A tool for defining and running multi-container Docker applications.

## Features Implemented
- **CRUD Operations for Suppliers**:
 - **Create Supplier**: Add a new supplier with validation.
 - **View Suppliers**: List all suppliers with pagination.
 - **Edit Supplier**: Update supplier details with validation.
 - **Delete Supplier**: Remove a supplier from the list.

- **Form Validation**: Client-side and server-side validation using `yup`.

- **Modal Form**: User-friendly form for creating and editing suppliers.

## Getting Started

### Prerequisites
- **Docker**: Install Docker from [here](https://www.docker.com/products/docker-desktop).
- **Node.js and npm**: Install Node.js and npm from [here](https://nodejs.org/).

### Running the Application

1. **Clone the Repository**:
   ```bash
   git clone <repository_url>
   cd <repository_name>`` 

2.  **Run the Application**:
    
    `docker-compose up --build` 
    
    This command will start the Docker containers for the Next.js application and the PostgreSQL database.
    
3.  **Access the Application**: Open your browser and navigate to [http://localhost:3000](http://localhost:3000).
   
### API Routes

-   **GET /api/suppliers?page=[page_number]&pageSize=[page_size_number]**: Fetch all suppliers.
-   **POST /api/suppliers**: Create a new supplier.
-   **PUT /api/suppliers/[id]**: Update an existing supplier.
-   **DELETE /api/suppliers/[id]**: Delete a supplier.

# Docker Setup Changes

## Older Dockerfile
The older Dockerfile used the `node:18` image and included the installation of Python and other build dependencies. It looked like this:

```dockerfile
FROM node:18

# Install python
RUN apt-get update && apt-get install -y python3 make g++ openssl

# Create app directory
WORKDIR /usr/src/app

# Copy application dependency manifests to the container image.
COPY --chown=node:node package.json ./
COPY --chown=node:node package-lock.json ./
COPY --chown=node:node .npmrc ./

# Install app dependencies using npm
RUN npm ci

# Bundle app source
COPY --chown=node:node . .

# Use the node user from the image (instead of the root user)
USER node


## Newer Dockerfile
The newer Dockerfile has been simplified to use the `node:alpine` image. It also ensures that the Prisma migrations are run before starting the application. The new Dockerfile looks like this:

```dockerfile
FROM node:alpine

WORKDIR /usr/src/app

COPY --chown=node:node package.json ./
COPY --chown=node:node package-lock.json ./
COPY --chown=node:node prisma ./prisma/

RUN npm ci

COPY --chown=node:node . .

ENV NEXT_TELEMETRY_DISABLED 1

USER node

CMD [ "npm", "run", "dev:migrate" ]
