import { db } from "$lib/server/db";
import { error, fail } from "@sveltejs/kit";
import type { Actions, PageServerLoad } from "./$types";
import { addItemToCart } from "$lib/server/cart";
import { stripAccents } from "$lib/utils";

export const load: PageServerLoad = async ({ params }) => {
    const [rows] = await db.query(
        `SELECT * FROM articles WHERE slug = ? LIMIT 1`,
        [params.slug]
    );
    const article = (rows as any[])[0];
    if (!article) throw error(404, "Article introuvable");
    const [optionRows] = await db.query(
        `SELECT * FROM article_options WHERE article_id IS NULL OR article_id = ? ORDER BY sort_order, id`,
        [article.id]
    );
    return {
        article: {
            ...article,
            title: stripAccents(article.title ?? ""),
            subtitle: stripAccents(article.subtitle ?? ""),
        },
        options: optionRows as any[]
    };
};

export const actions: Actions = {
    addToCart: async ({ request, cookies, locals }) => {
        const user = locals.user ?? null;
        const form = await request.formData();

        const articleId = Number(form.get('articleId'));
        const slices = Number(form.get('slices'));

        if (!Number.isInteger(articleId) || !Number.isInteger(slices)) {
            return fail(400, { error: 'Invalid form data' });
        }
        await addItemToCart(cookies, user, articleId, slices);
        return { success: true };
    },
};
