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

    console.log(room);
} catch (error) {
    console.error("Error creating room:", error);
} finally {
    await prisma.$disconnect();
}