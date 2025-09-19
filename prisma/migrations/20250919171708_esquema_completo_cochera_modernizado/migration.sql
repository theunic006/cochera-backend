-- CreateEnum
CREATE TYPE "public"."RolEnum" AS ENUM ('ADMINISTRADOR', 'OPERADOR', 'SUPERVISOR');

-- CreateEnum
CREATE TYPE "public"."EstadoEnum" AS ENUM ('ACTIVO', 'INACTIVO', 'SUSPENDIDO');

-- CreateEnum
CREATE TYPE "public"."EstadoPagoEnum" AS ENUM ('PENDIENTE', 'PAGADO', 'EXONERADO');

-- CreateEnum
CREATE TYPE "public"."TipoObservacionEnum" AS ENUM ('INFORMATIVA', 'ADVERTENCIA', 'INCIDENTE', 'POSITIVA');

-- CreateTable
CREATE TABLE "public"."usuario" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "nombre" VARCHAR(100) NOT NULL,
    "apellido" VARCHAR(100) NOT NULL,
    "email" VARCHAR(100) NOT NULL,
    "password" VARCHAR(255) NOT NULL,
    "rol" "public"."RolEnum" NOT NULL DEFAULT 'OPERADOR',
    "estado" "public"."EstadoEnum" NOT NULL DEFAULT 'ACTIVO',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "usuario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."login" (
    "id" SERIAL NOT NULL,
    "idlogin" UUID NOT NULL,
    "user" VARCHAR(25) NOT NULL,
    "password" VARCHAR(25) NOT NULL,
    "categoria" VARCHAR(20) NOT NULL,
    "fecha_login" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "ip_address" VARCHAR(45),
    "user_agent" TEXT,
    "activo" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "login_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."tipovehiculo" (
    "id" SERIAL NOT NULL,
    "tipo" VARCHAR(50) NOT NULL,
    "valor" DECIMAL(10,2) NOT NULL,
    "descripcion" TEXT,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "tipovehiculo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."tolerancia" (
    "id" SERIAL NOT NULL,
    "nombre" VARCHAR(50) NOT NULL,
    "minutos_gracia" INTEGER NOT NULL,
    "descripcion" TEXT,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "tolerancia_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."registro" (
    "id" SERIAL NOT NULL,
    "placa" VARCHAR(20) NOT NULL,
    "marca" VARCHAR(50),
    "modelo" VARCHAR(50),
    "color" VARCHAR(30),
    "observaciones" TEXT,
    "estado" "public"."EstadoEnum" NOT NULL DEFAULT 'ACTIVO',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "registro_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."ingreso" (
    "id" SERIAL NOT NULL,
    "hora_ingreso" TIME(6) NOT NULL,
    "fecha_ingreso" DATE NOT NULL,
    "id_registro" INTEGER NOT NULL,
    "id_tipo" INTEGER NOT NULL,
    "id_login" UUID NOT NULL,
    "observaciones" TEXT,
    "estado" "public"."EstadoEnum" NOT NULL DEFAULT 'ACTIVO',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ingreso_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."salida" (
    "id" SERIAL NOT NULL,
    "hora_salida" TIME(6) NOT NULL,
    "fecha_salida" DATE NOT NULL,
    "id_ingreso" INTEGER NOT NULL,
    "id_login" UUID NOT NULL,
    "monto" DECIMAL(10,2),
    "estado_pago" "public"."EstadoPagoEnum" NOT NULL DEFAULT 'PENDIENTE',
    "observaciones" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "salida_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."observacion" (
    "id" SERIAL NOT NULL,
    "titulo" VARCHAR(100) NOT NULL,
    "descripcion" TEXT NOT NULL,
    "id_registro" INTEGER,
    "id_ingreso" INTEGER,
    "id_usuario" UUID NOT NULL,
    "tipo" "public"."TipoObservacionEnum" NOT NULL DEFAULT 'INFORMATIVA',
    "fecha_creacion" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "observacion_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "usuario_email_key" ON "public"."usuario"("email");

-- CreateIndex
CREATE INDEX "idx_usuario_email" ON "public"."usuario"("email");

-- CreateIndex
CREATE INDEX "idx_usuario_estado" ON "public"."usuario"("estado");

-- CreateIndex
CREATE INDEX "idx_login_user" ON "public"."login"("user");

-- CreateIndex
CREATE INDEX "idx_login_fecha" ON "public"."login"("fecha_login");

-- CreateIndex
CREATE UNIQUE INDEX "tipovehiculo_tipo_key" ON "public"."tipovehiculo"("tipo");

-- CreateIndex
CREATE INDEX "idx_tipovehiculo_activo" ON "public"."tipovehiculo"("activo");

-- CreateIndex
CREATE INDEX "idx_tolerancia_activo" ON "public"."tolerancia"("activo");

-- CreateIndex
CREATE UNIQUE INDEX "registro_placa_key" ON "public"."registro"("placa");

-- CreateIndex
CREATE INDEX "idx_registro_placa" ON "public"."registro"("placa");

-- CreateIndex
CREATE INDEX "idx_registro_estado" ON "public"."registro"("estado");

-- CreateIndex
CREATE INDEX "idx_ingreso_fecha" ON "public"."ingreso"("fecha_ingreso");

-- CreateIndex
CREATE INDEX "idx_ingreso_registro" ON "public"."ingreso"("id_registro");

-- CreateIndex
CREATE INDEX "idx_ingreso_estado" ON "public"."ingreso"("estado");

-- CreateIndex
CREATE INDEX "idx_salida_fecha" ON "public"."salida"("fecha_salida");

-- CreateIndex
CREATE INDEX "idx_salida_ingreso" ON "public"."salida"("id_ingreso");

-- CreateIndex
CREATE INDEX "idx_salida_estado_pago" ON "public"."salida"("estado_pago");

-- CreateIndex
CREATE INDEX "idx_observacion_fecha" ON "public"."observacion"("fecha_creacion");

-- CreateIndex
CREATE INDEX "idx_observacion_tipo" ON "public"."observacion"("tipo");

-- AddForeignKey
ALTER TABLE "public"."login" ADD CONSTRAINT "login_idlogin_fkey" FOREIGN KEY ("idlogin") REFERENCES "public"."usuario"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ingreso" ADD CONSTRAINT "ingreso_id_registro_fkey" FOREIGN KEY ("id_registro") REFERENCES "public"."registro"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ingreso" ADD CONSTRAINT "ingreso_id_tipo_fkey" FOREIGN KEY ("id_tipo") REFERENCES "public"."tipovehiculo"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ingreso" ADD CONSTRAINT "ingreso_id_login_fkey" FOREIGN KEY ("id_login") REFERENCES "public"."usuario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."salida" ADD CONSTRAINT "salida_id_ingreso_fkey" FOREIGN KEY ("id_ingreso") REFERENCES "public"."ingreso"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."salida" ADD CONSTRAINT "salida_id_login_fkey" FOREIGN KEY ("id_login") REFERENCES "public"."usuario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."observacion" ADD CONSTRAINT "observacion_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "public"."usuario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."observacion" ADD CONSTRAINT "observacion_id_ingreso_fkey" FOREIGN KEY ("id_ingreso") REFERENCES "public"."ingreso"("id") ON DELETE CASCADE ON UPDATE CASCADE;
