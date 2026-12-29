import { db } from "$lib/server/db";
import { fail } from "@sveltejs/kit";
import type { Actions, PageServerLoad } from "./$types";
import { addItemToCart, deleteItemFromCart, resolveCart } from "$lib/server/cart";
import { stripAccents } from "$lib/utils";

export const load: PageServerLoad = async ({cookies, locals}) => {
    const user = locals.user ?? null;
    const [categoriesRows] = await db.query(`SELECT * FROM categories;`);
    const [articlesRows] = await db.query(`SELECT * FROM articles;`);
    const articles = (articlesRows as any[]).map((r: any) => ({
        ...r,
        title: stripAccents(r.title ?? ""),
        subtitle: stripAccents(r.subtitle ?? ""),
    }));
    const categories = (categoriesRows as any[]).map((r: any) => ({
        ...r,
        name: stripAccents(r.name ?? ""),
    }));
    const cart = await resolveCart(cookies, user);
    const [optionRows] = await db.query(
        `SELECT * FROM article_options ORDER BY category_id, sort_order, id`
    );
    const optionsByCategory: Record<number, any[]> = {};
    for (const row of (optionRows as any[])) {
        if (!optionsByCategory[row.category_id]) optionsByCategory[row.category_id] = [];
        optionsByCategory[row.category_id].push(row);
    }
    return { articles, categories, cart, optionsByCategory };
};

export const actions: Actions = {
    addToCart: async ({ request, cookies, locals }) => {
        const user = locals.user ?? null;
        const form = await request.formData();

        const articleId = Number(form.get('articleId'));
        const slices = Number(form.get('slices'));

        if (!Number.isInteger(articleId) || !Number.isInteger(slices)){
            return fail(400, { error: 'Invalid form data'});
        }
        await addItemToCart(cookies, user, articleId, slices);
        return { success: true };
    },
    deleteFromCart: async ({ request, cookies, locals }) => {
        const user = locals.user ?? null;
        const form = await request.formData();

        const articleId = Number(form.get('articleId'));
        const slices = Number(form.get('slices'));

        if (!Number.isInteger(articleId) || !Number.isInteger(slices)){
            return fail(400, { error: 'Invalid form data'});
        }
        await deleteItemFromCart(cookies, user, articleId, slices);
        return { success: true }; 
    },
};