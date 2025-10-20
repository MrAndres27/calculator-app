FROM node:16

WORKDIR /app

# Copia archivos de configuración
COPY package*.json ./
COPY angular.json ./
COPY tsconfig*.json ./

# Instala Angular CLI y dependencias
RUN npm install -g @angular/cli@16.2.10
RUN npm install

# Copia el código fuente (incluyendo src/)
COPY src/ ./src/

EXPOSE 6000

CMD ["npm", "start"]