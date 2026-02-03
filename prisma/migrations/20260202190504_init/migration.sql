-- CreateTable
CREATE TABLE "tipo_doc" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT,
    "activo" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "tipo_doc_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "documento" (
    "id" SERIAL NOT NULL,
    "numero" TEXT,
    "tipo_doc_id" INTEGER NOT NULL,
    "archivo" TEXT NOT NULL,
    "resumen" TEXT,
    "texto" TEXT,
    "fecha" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "documento_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "empresa" (
    "id" SERIAL NOT NULL,
    "razon_social" TEXT NOT NULL,
    "cuit" TEXT NOT NULL,

    CONSTRAINT "empresa_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tipo_convenio" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT,
    "activo" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "tipo_convenio_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "convenio" (
    "id" SERIAL NOT NULL,
    "numero" TEXT,
    "tipo_convenio_id" INTEGER NOT NULL,
    "archivo" TEXT NOT NULL,
    "resumen" TEXT,
    "texto" TEXT,
    "fecha" TIMESTAMP(3) NOT NULL,
    "empresa_id" INTEGER NOT NULL,

    CONSTRAINT "convenio_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "empresa_cuit_key" ON "empresa"("cuit");

-- AddForeignKey
ALTER TABLE "documento" ADD CONSTRAINT "documento_tipo_doc_id_fkey" FOREIGN KEY ("tipo_doc_id") REFERENCES "tipo_doc"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "convenio" ADD CONSTRAINT "convenio_tipo_convenio_id_fkey" FOREIGN KEY ("tipo_convenio_id") REFERENCES "tipo_convenio"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "convenio" ADD CONSTRAINT "convenio_empresa_id_fkey" FOREIGN KEY ("empresa_id") REFERENCES "empresa"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
