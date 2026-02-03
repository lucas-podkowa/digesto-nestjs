import {
  Injectable,
  OnModuleInit,
  OnModuleDestroy,
  Logger,
} from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import 'dotenv/config'; // Asegurar que las variables de entorno estén cargadas

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  private readonly logger = new Logger('Prisma-Project');
  async onModuleInit() {
    try {
      await this.$connect();
      this.logger.log('Database connected');
    } catch (error) {
      this.logger.error('Failed to connect to the database', error);
      throw Error();
    }
  }

  async onModuleDestroy() {
    await this.$disconnect();
    this.logger.log('Database disconnected');
  }
}

//import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
// import { PrismaClient } from '@prisma/client';
// import { Pool } from 'pg';
// import { PrismaPg } from '@prisma/adapter-pg';
// import 'dotenv/config'; // Asegurar que las variables de entorno estén cargadas

// @Injectable()
// export class PrismaService implements OnModuleInit, OnModuleDestroy {
//   private prisma: PrismaClient;

//   constructor() {
//     // Configuración con Adapter para Prisma 7 (Engine type "client")
//     const connectionString = process.env.DATABASE_URL;
//     const pool = new Pool({ connectionString });
//     const adapter = new PrismaPg(pool);

//     this.prisma = new PrismaClient({
//       adapter,
//       log: ['info', 'warn', 'error'],
//     });
//   }

//   async onModuleInit() {
//     await this.prisma.$connect();
//   }

//   async onModuleDestroy() {
//     await this.prisma.$disconnect();
//   }

//   // Exponer los modelos de Prisma
//   get tipoDoc() {
//     return this.prisma.tipoDoc;
//   }

//   get documento() {
//     return this.prisma.documento;
//   }

//   get empresa() {
//     return this.prisma.empresa;
//   }

//   get tipoConvenio() {
//     return this.prisma.tipoConvenio;
//   }

//   get convenio() {
//     return this.prisma.convenio;
//   }

//   // Métodos de utilidad
//   get $transaction() {
//     return this.prisma.$transaction.bind(this.prisma);
//   }

//   get $connect() {
//     return this.prisma.$connect.bind(this.prisma);
//   }

//   get $disconnect() {
//     return this.prisma.$disconnect.bind(this.prisma);
//   }
// }
