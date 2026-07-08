import prisma from "../../../lib/prisma";

export default async function handler(req, res) {
  const { id } = req.query;

  if (req.method === "PUT") {
    try {
      const { title, body, category, priority, publishDate } = req.body;

      if (!title || !body || !category || !priority || !publishDate) {
        return res.status(400).json({ error: "All fields are required" });
      }

      const updatedNotice = await prisma.notice.update({
        where: { id: Number(id) },
        data: {
          title,
          body,
          category,
          priority,
          publishDate: new Date(publishDate),
        },
      });

      return res.status(200).json(updatedNotice);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Failed to update notice" });
    }
  }

  if (req.method === "DELETE") {
    try {
      await prisma.notice.delete({
        where: { id: Number(id) },
      });

      return res.status(200).json({ success: true });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Failed to delete notice" });
    }
  }

  res.setHeader("Allow", ["PUT", "DELETE"]);
  return res.status(405).end(`Method ${req.method} Not Allowed`);
}