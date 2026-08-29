FROM node:22-alpine AS build
WORKDIR /app
ARG NEXT_PUBLIC_API_URL=/api
ARG NEXT_INTERNAL_API_URL=http://backend:8000/api
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
ENV NEXT_INTERNAL_API_URL=$NEXT_INTERNAL_API_URL
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
FROM node:22-alpine
WORKDIR /app
ENV NEXT_PUBLIC_API_URL=/api
ENV NEXT_INTERNAL_API_URL=http://backend:8000/api
COPY --from=build /app/package*.json ./
RUN npm install --omit=dev
COPY --from=build /app/public ./public
COPY --from=build /app/.next ./.next
COPY --from=build /app/.next/static ./.next/static
EXPOSE 3000
CMD ["npm","start"]
