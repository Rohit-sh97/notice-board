import prisma from "../../../lib/prisma";

export default async function handler(req, res) {
    if (req.method === "POST") {
        const { title, body, category, priority, publishDate } = req.body;

        if (!title || !body || !category || !priority || !publishDate) {
            return res.status(400).json({ error: "All fields are required" });
        }

        try {
            const notice = await prisma.notice.create({
                data: {
                    title,
                    body,
                    category,
                    priority,
                    publishDate: new Date(publishDate),
                },
            });
            res.status(201).json(notice);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "Failed to create notice" });
        }

    }

    else if (req.method === "GET") {
        try {
            const notices = await prisma.notice.findMany({
                orderBy: {
                    createdAt: "desc",
                },
            });
            res.status(200).json(notices);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "Failed to fetch notices" });
        }
    } else {
        res.setHeader("Allow", ["GET", "POST"]);
        res.status(405).end(`Method ${req.method} Not Allowed`);
    }
}