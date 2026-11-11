FROM node:26-alpine3.23

WORKDIR /app

RUN npm install -g pnpm

COPY package*.json ./

RUN pnpm install

COPY . .

EXPOSE 3000
CMD ["pnpm", "start"]
