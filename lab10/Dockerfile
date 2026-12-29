ARG NODE_VERSION=22-alpine

FROM node:${NODE_VERSION}

# Use production node environment by default
ENV NODE_ENV=production

WORKDIR /usr/src/app

# Copy manifests and install production dependencies
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Copy application source files
COPY . .

# Run as non-root user
USER node

# Document the port the server listens on
EXPOSE 5000

# Start the Express server
CMD ["node", "server.js"]
