import "dotenv/config";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const connectionString = process.env.DATABASE_URL
const pool = new Pool({ connectionString })
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Начинаем заполнение базы данных (Seeding)...');

    await prisma.comments.deleteMany({});
    await prisma.presentations.deleteMany({});
    await prisma.postImages.deleteMany({});
    await prisma.basketPosts.deleteMany({});
    await prisma.baskets.deleteMany({});
    await prisma.tokens.deleteMany({});
    await prisma.posts.deleteMany({});
    await prisma.users.deleteMany({});

    const now = new Date();

    const user1 = await prisma.users.create({
        data: {
            name: 'Иван',
            surname: 'Иванов',
            email: 'ivan@example.com',
            password: 'hashed_password_123',
            avatar: 'avatar_ivan.png',
            role: 'ADMIN',
            updatedAt: now,
            basket: {
                create: {},
            },
            token: {
                create: {
                    refresh: 'sample_refresh_token_1',
                    updatedAt: now,
                },
            },
        },
        include: { basket: true },
    });

    const user2 = await prisma.users.create({
        data: {
            name: 'Мария',
            surname: 'Петрова',
            email: 'maria@example.com',
            password: 'hashed_password_456',
            avatar: 'avatar_maria.png',
            role: 'USER',
            updatedAt: now,
            basket: {
                create: {},
            },
        },
        include: { basket: true },
    });

    const post1 = await prisma.posts.create({
        data: {
            title: 'Введение в Node.js',
            description: 'Подробный гайд по разработке бэкенда на Node.js и Express.',
            price: 499.0,
            updatedAt: now,
            postImages: {
                create: [
                    { image: 'nodejs_cover.png', updatedAt: now },
                    { image: 'nodejs_schema.png', updatedAt: now },
                ],
            },
            presentation: {
                create: {
                    presentation: 'nodejs_slides.pdf',
                    weight: 15,
                    updatedAt: now,
                },
            },
        },
    });

    const post2 = await prisma.posts.create({
        data: {
            title: 'Мастер-класс по Prisma ORM',
            description: 'Изучаем работу со схемами, миграциями и сидами на практике.',
            price: 299.0,
            updatedAt: now,
            postImages: {
                create: [{ image: 'prisma_banner.png', updatedAt: now }],
            },
        },
    });

    if (user1.basket && user2.basket) {
        await prisma.basketPosts.createMany({
            data: [
                { basketId: user1.basket.id, postId: post1.id, updatedAt: now },
                { basketId: user1.basket.id, postId: post2.id, updatedAt: now },
                { basketId: user2.basket.id, postId: post1.id, updatedAt: now },
            ],
        });
    }

    await prisma.comments.createMany({
        data: [
            {
                comment: 'Отличный курс, все разложено по полочкам!',
                userId: user2.id,
                postId: post1.id,
                updatedAt: now,
            },
            {
                comment: 'Жду продолжения по архитектуре приложений.',
                userId: user1.id,
                postId: post1.id,
                updatedAt: now,
            },
        ],
    });

    console.log('✅ База данных успешно заполнена!');
}

main()
    .catch((e) => {
        console.error('❌ Ошибка во время выполнения seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
