import autoload from '@fastify/autoload';
import fastifyCors from '@fastify/cors';
import fastifySwagger from '@fastify/swagger';
import fastifySwaggerUi from '@fastify/swagger-ui';
import ck from 'chalk';
import log from 'consola';
import fastify from 'fastify';
import { serializerCompiler, validatorCompiler } from 'fastify-type-provider-zod';
import path from 'path';
import { routes } from 'routes/routes.js';
import "#settings/env.js";
const app = fastify({
    logger: true
}).withTypeProvider();
app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);
app.register(fastifyCors, { origin: '*' });
app.register(autoload, {
    dir: path.join(import.meta.dirname, 'routes'),
    routeParams: true
});
app.addHook('onRoute', ({ method, path }) => {
    if (method === 'OPTIONS' || method === 'HEAD')
        return;
    log.info(`${ck.yellow(method)} ${ck.blue(path)}`);
});
const PORT = process.env.PORT || 3000;
app.register(fastifySwagger, {
    openapi: {
        info: {
            title: 'Test swagger',
            description: 'Testing the Fastify swagger API',
            version: '0.1.0',
        },
    },
});
app.register(fastifySwaggerUi, {
    routePrefix: '/docs',
});
app.register(routes);
app.listen({ port: PORT, host: '0.0.0.0' }, (err, address) => {
    if (err) {
        log.error(err);
        process.exit(1);
    }
    log.success(ck.green(`Server listening at ${address}`));
});
//# sourceMappingURL=server.js.map