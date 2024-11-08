# Etapa de construcción
FROM node:20 AS build

WORKDIR /app

# Copiar package.json y package-lock.json
COPY package.json package-lock.json ./

# Instalar dependencias
RUN npm install

# Copiar el código fuente
COPY . .

# Generar los archivos de producción
#RUN npm run build

# Exponer el puerto
EXPOSE 3000

# Ejecutar la aplicación
#CMD ["npm", "start"]
CMD ["npm", "run", "dev"]
