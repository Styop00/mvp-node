#build stage
FROM node:19-alpine as build

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build --only=production

#prod stage
FROM node:19-alpine

WORKDIR /usr/src/app

COPY --from=build /usr/src/app/dist ./dist

COPY --from=build /usr/src/app/certs ./dist/certs

COPY --from=build /usr/src/app/src/database ./dist/src/database

COPY --from=build /usr/src/app/.env ./dist/.env

COPY --from=build /usr/src/app/.sequelizerc ./dist/.sequelizerc

COPY --from=build /usr/src/app/libs ./libs

COPY package*.json ./

RUN npm install --only=production

RUN rm package*.json

EXPOSE 5000

CMD ["node", "dist/src/main.js"]

