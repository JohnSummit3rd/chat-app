import { prisma } from "./lib/prisma.js";

try {
    const room = await prisma.room.upsert({
        where: {
            name: "general"
        },
        update: {},
        create: {
            name: "general"
        }
    });

    const user = await prisma.user.upsert({
        where: {
            username: "testuser"
        },
        update: {},
        create: {
            username: "testuser"
        }
    });

    console.log(room);
    console.log(user);
} catch (error) {
    console.error("Error creating room:", error);
    console.error("Error creating user:", error);
} finally {
    await prisma.$disconnect();
}