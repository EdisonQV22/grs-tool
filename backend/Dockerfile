# Etapa de construcción
FROM node:16 AS build

WORKDIR /app

# Copiar package.json y package-lock.json
COPY package.json package-lock.json ./

# Instalar dependencias
RUN npm install

# Copiar el código fuente
COPY . .

# Exponer el puerto
EXPOSE 5000

# Ejecutar la aplicación
CMD ["npm", "run", "dev"]
