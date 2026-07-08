import prisma from "../../../lib/prisma";

export default async function handler(req, res) {
    if (req.method === "POST") {
        const { title, body, category, priority, publishDate } = req.body;

        if (!title || !body || !category || !priority || !publishDate) {
            return res.status(400).json({ error: "All fields are required" });
        }

        const priorityNum = parseInt(priority, 10);
        if (Number.isNaN(priorityNum)) {
            return res.status(400).json({ error: "Invalid priority, must be a number" });
        }

        const date = new Date(publishDate);
        if (Number.isNaN(date.getTime())) {
            return res.status(400).json({ error: "Invalid publishDate" });
        }

        try {
            const notice = await prisma.notice.create({
                data: {
                    title,
                    body,
                    category,
                    priority: priorityNum,
                    publishDate: date,
                },
            });

            return res.status(201).json({
                success: true,
                message: "Notice created successfully",
                data: notice,
            });
        } catch (error) {
            console.error(error);
            return res.status(500).json({
                success: false,
                message: "An error occurred while creating the notice",
                error: error.message,
            });
        }
    } else if (req.method === "GET") {
        const { title, category, priority } = req.query;

        const where = {};
        if (title) where.title = { contains: title, mode: "insensitive" };
        if (category) where.category = category;
        if (priority) {
            const p = parseInt(priority, 10);
            if (!Number.isNaN(p)) where.priority = p;
        }

        try {
            const notices = await prisma.notice.findMany({
                where,
                orderBy: { publishDate: "desc" },
            });
            return res.status(200).json({ success: true, data: notices });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ success: false, error: error.message });
        }
    }

    res.setHeader("Allow", "GET, POST");
    return res.status(405).end("Method Not Allowed");
}