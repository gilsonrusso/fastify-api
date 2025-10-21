import { defineRoutes } from '#functions/utils.js';
import { StatusCodes } from 'http-status-codes';

interface User {
    id: string;
    name: string;
    email: string;
}

const users: User[] = [];

export default defineRoutes(app => {
    app.get('/', (_request, replay) => {
        return replay.status(StatusCodes.OK).send({ users: [] })
    })
})