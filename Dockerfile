# Step 1: Select Node.js environment
FROM node:20-alpine

# Step 2: Create working directory
WORKDIR /usr/src/app

# Step 3: Copy package definition files first
# This helps Docker cache dependencies for faster subsequent builds
COPY package*.json ./

# Step 4: Install dependencies
RUN npm install

# Step 5: Copy all source code into the container
COPY . .

# Step 6: Compile TypeScript to JavaScript (NestJS specific)
RUN npm run build

# Step 7: Expose port 3000 (default NestJS port)
EXPOSE 3000

# Step 8: Command to run the application in Production mode
CMD ["npm", "run", "start:prod"]