import prisma from "../../../lib/prisma";

export default async function handler(req, res) {

    const { id } = req.query;

    if (req.method === "PUT") {

    }

    else if (req.method === "DELETE") {

    }

    else {

        res.setHeader("Allow", ["PUT", "DELETE"]);

        res.status(405).end(`Method ${req.method} Not Allowed`);

    }

}