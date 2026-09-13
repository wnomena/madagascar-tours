FROM node:22-alpine

RUN npm install -g serve
COPY ./dist /
COPY ./package.json /package.json 
EXPOSE 3000
CMD [ "serve","-l","3000"]