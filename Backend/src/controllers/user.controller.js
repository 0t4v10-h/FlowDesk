const prisma = require("../config/prisma");

class UserController {
    async create(req, res) {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                error: 'Nome, email e senha são obrigatórios',
            });
        }

        try {
            const userExists = await prisma.user.findUnique({
                where: { email },
            });

            if (userExists) {
                return res.status(400).json({
                    error: 'Email já cadastrado',
                });
            }

            const user = await prisma.user.create({
                data: {
                    name,
                    email,
                    password,
                },
                select: {
                    id: true,
                    name: true,
                    email: true,
                    createdAt: true,
                },
            });

            return res.status(201).json(user);
        } catch (error) {
            console.error(error);

            return res.status(500).json({
                error: 'Erro ao criar o usuário',
            });
        }
    }
}

module.exports = new UserController();