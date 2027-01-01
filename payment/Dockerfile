FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --include=dev || npm install --include=dev

COPY . .

RUN npm run build 

CMD ["npm", "start"]
