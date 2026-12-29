import { db } from "$lib/server/db";
import { error, fail } from "@sveltejs/kit";
import type { Actions, PageServerLoad } from "./$types";
import { addItemToCartWithOptions } from "$lib/server/cart";
import { stripAccents } from "$lib/utils";

export const load: PageServerLoad = async ({ params }) => {
    const [rows] = await db.query(
        `SELECT * FROM articles WHERE slug = ? LIMIT 1`,
        [params.slug]
    );
    const article = (rows as any[])[0];
    if (!article) throw error(404, "Article introuvable");
    const [optionRows] = await db.query(
        `SELECT ao.*, ot.name AS option_type_name, ot.label AS option_type_label, ot.sort_order AS option_type_sort
         FROM article_options ao
         JOIN option_types ot ON ot.id = ao.option_type_id
         JOIN articles a ON a.category_id = ao.category_id
         WHERE a.slug = ?
         ORDER BY ot.sort_order, ao.sort_order, ao.id`,
        [params.slug]
    );
    const options = optionRows as any[];
    const optionsByType: Record<string, any[]> = {};
    for (const opt of options) {
        const key = String(opt.option_type_id);
        if (!optionsByType[key]) optionsByType[key] = [];
        optionsByType[key].push(opt);
    }
    return {
        article: {
            ...article,
            title: stripAccents(article.title ?? ""),
            subtitle: stripAccents(article.subtitle ?? ""),
        },
        options,
        optionsByType
    };
};

export const actions: Actions = {
    addToCart: async ({ request, cookies, locals }) => {
        const user = locals.user ?? null;
        const form = await request.formData();

        const articleId = Number(form.get('articleId'));

        if (!Number.isInteger(articleId)) {
            return fail(400, { error: 'Invalid form data' });
        }

        const optionIds: number[] = [];
        for (const [key, value] of form.entries()) {
            if (key.startsWith('opt_')) {
                const id = Number(value);
                if (Number.isInteger(id)) optionIds.push(id);
            }
        }

        await addItemToCartWithOptions(cookies, user, articleId, optionIds);
        return { success: true };
    },
};
