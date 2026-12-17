FROM node:20
RUN mkdir /node-app
WORKDIR /node-app
COPY . .
RUN npm i --force
# Compose runs each microservice in its own container. Keep this container
# limited to the API gateway instead of starting duplicate service processes.
CMD ["npm", "run", "dev:gateway"]
