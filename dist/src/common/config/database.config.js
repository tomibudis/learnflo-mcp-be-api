"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDatabaseConfig = void 0;
const getDatabaseConfig = (configService) => ({
    type: 'postgres',
    host: configService.get('DB_HOST', 'localhost'),
    port: configService.get('DB_PORT', 5432),
    username: configService.get('DB_USERNAME', 'learnflo_user'),
    password: configService.get('DB_PASSWORD', 'learnflo_password'),
    database: configService.get('DB_NAME', 'learnflo'),
    entities: [__dirname + '/../../**/*.entity{.ts,.js}'],
    synchronize: configService.get('DB_SYNC', false),
    logging: configService.get('DB_LOGGING', false),
    ssl: configService.get('DB_SSL', false) ? { rejectUnauthorized: false } : false,
});
exports.getDatabaseConfig = getDatabaseConfig;
//# sourceMappingURL=database.config.js.map