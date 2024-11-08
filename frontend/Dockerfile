# Etapa de construcción
FROM node:20 AS build

WORKDIR /app

# Copiar package.json y package-lock.json
COPY package.json package-lock.json ./

# Instalar dependencias
RUN npm install --production

# Copiar el código fuente
COPY . .

# Generar los archivos de producción
RUN npm run build

# Etapa de producción
FROM node:20-alpine AS prod

WORKDIR /app

# Copiar solo los archivos necesarios de la etapa de construcción
COPY --from=build /app/.next /app/.next
COPY --from=build /app/package.json /app/package.json
COPY --from=build /app/public /app/public

# Instalar solo las dependencias de producción
RUN npm install --production

# Exponer el puerto
EXPOSE 3000

# Ejecutar la aplicación
CMD ["npm", "start"]
