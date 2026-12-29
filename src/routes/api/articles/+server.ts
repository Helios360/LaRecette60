import { db } from "$lib/server/db";
import { json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
import { stripAccents } from "$lib/utils";

export const GET: RequestHandler = async () => {
    const [rows] = await db.query("SELECT id, category_id, slug, title, subtitle FROM articles;");
    const cleaned = (rows as any[]).map((r: any) => ({
        ...r,
        title: stripAccents(r.title ?? ""),
        subtitle: stripAccents(r.subtitle ?? ""),
    }));
    return json(cleaned);
};