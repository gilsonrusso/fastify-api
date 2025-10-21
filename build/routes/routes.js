const users = [];
export async function routes(app) {
    app.get('/users', {
        schema: {
            tags: ['users'],
            description: 'Get all users',
        }
    }, () => {
        return { users: [] };
    });
    // app.post('/users', {
    //     schema: {
    //         tags: ['users'],
    //         description: 'Create a new user',
    //         body: z.object({
    //             name: z.string(),
    //             email: z.email(),
    //         })
    //     }
    // }, () => {
    //     const {email, name} = request.body
    //     const user = {
    //         id: randomUUID(),
    //         name,
    //         email,
    //     }
    //     users.push(user)
    //     return reply.status(201).send(user)
    // })
}
//# sourceMappingURL=routes.js.map