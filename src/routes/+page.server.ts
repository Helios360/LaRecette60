import { db } from "$lib/server/db";
import type { PageServerLoad } from "./$types";
import { stripAccents } from "$lib/utils";

export const load: PageServerLoad = async () => {
    const [categoriesRows] = await db.query(`SELECT id, name FROM categories;`);
    const [articlesRows] = await db.query(
        `SELECT id, category_id, slug, title FROM articles ORDER BY id;`
    );
    const articles = (articlesRows as any[]).map((r: any) => ({
        ...r,
        title: stripAccents(r.title ?? ""),
    }));
    const categories = (categoriesRows as any[]).map((r: any) => ({
        ...r,
        name: stripAccents(r.name ?? ""),
    }));
    return { categories, articles };
};