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
        `SELECT * FROM article_options WHERE article_id IS NULL ORDER BY sort_order, id`
    );
    const portionOptions = (optionRows as any[]).filter((o: any) => o.option_type === 'portion');
    return { articles, categories, cart, portionOptions };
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