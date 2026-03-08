FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --omit=dev

COPY . .

USER node

EXPOSE 8000

ENV NODE_ENV=production
ENV PORT=8000

CMD ["node", "src/server.js"]
