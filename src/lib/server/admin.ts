import { error, redirect } from "@sveltejs/kit";
import { db } from "$lib/server/db";

export const ADMIN_ROLE = 1;

export function isAdmin(user: { role?: number | null } | null | undefined): boolean {
    return !!user && Number(user.role) === ADMIN_ROLE;
}

export function requireAdmin(user: { role?: number | null } | null | undefined) {
    if (!user) throw redirect(303, "/account");
    if (!isAdmin(user)) throw error(403, "Accès réservé aux administrateurs");
}

export async function listClients() {
    const [rows] = await db.query(
        `SELECT u.id, u.name, u.fname, u.email, u.phone, u.address, u.city, u.role,
                u.createdAt, u.updatedAt,
                (SELECT COUNT(*) FROM carts c WHERE c.user_id = u.id) AS total_orders
         FROM user u
         ORDER BY u.createdAt DESC`
    );
    return rows as any[];
}

export async function updateClient(
    id: string,
    fields: { name?: string; fname?: string; phone?: string; address?: string; city?: string; role?: number }
) {
    await db.query(
        `UPDATE user
         SET name = COALESCE(?, name),
             fname = COALESCE(?, fname),
             phone = COALESCE(?, phone),
             address = COALESCE(?, address),
             city = COALESCE(?, city),
             role = COALESCE(?, role),
             updatedAt = CURRENT_TIMESTAMP(3)
         WHERE id = ?`,
        [
            fields.name ?? null,
            fields.fname ?? null,
            fields.phone ?? null,
            fields.address ?? null,
            fields.city ?? null,
            fields.role ?? null,
            id
        ]
    );
}

export async function deleteClient(id: string) {
    await db.query(`DELETE FROM user WHERE id = ?`, [id]);
}

export async function listOrders(filters: { from?: Date; to?: Date } = {}) {
    const where: string[] = [];
    const params: any[] = [];
    if (filters.from) { where.push(`c.delivery_date >= ?`); params.push(filters.from); }
    if (filters.to) { where.push(`c.delivery_date < ?`); params.push(filters.to); }
    const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";
    const [rows] = await db.query(
        `SELECT c.id, c.user_id, c.created_at, c.total_amount, c.status,
                c.customer_message, c.photos_folder, c.delivery_date,
                u.name AS user_name, u.fname AS user_fname, u.email AS user_email,
                COALESCE(SUM(ci.unit_price), 0) AS total
         FROM carts c
         LEFT JOIN user u ON u.id = c.user_id
         LEFT JOIN cart_items ci ON ci.cart_id = c.id
         ${whereSql}
         GROUP BY c.id
         ORDER BY c.delivery_date IS NULL, c.delivery_date ASC, c.created_at DESC`,
        params
    );
    return rows as any[];
}

export async function getOrder(id: string) {
    const [orderRows] = await db.query(
        `SELECT c.*, u.name AS user_name, u.fname AS user_fname, u.email AS user_email, u.phone AS user_phone
         FROM carts c
         LEFT JOIN user u ON u.id = c.user_id
         WHERE c.id = ?
         LIMIT 1`,
        [id]
    );
    const order = (orderRows as any[])[0];
    if (!order) return null;
    const [itemRows] = await db.query(
        `SELECT ci.*, a.title, a.slug
         FROM cart_items ci
         LEFT JOIN articles a ON a.id = ci.article_id
         WHERE ci.cart_id = ?
         ORDER BY ci.id DESC`,
        [id]
    );
    const items = await Promise.all((itemRows as any[]).map(async (item) => {
        const [optRows] = await db.query(
            `SELECT cio.article_option_id, ao.label, ao.price_modifier, ot.label AS option_type_label
             FROM cart_item_options cio
             JOIN article_options ao ON ao.id = cio.article_option_id
             JOIN option_types ot ON ot.id = ao.option_type_id
             WHERE cio.cart_item_id = ?`,
            [item.id]
        );
        return { ...item, selected_options: optRows as any[] };
    }));
    return { ...order, items };
}

export async function updateOrder(
    id: string,
    fields: { status?: string; delivery_date?: Date | null; customer_message?: string | null }
) {
    await db.query(
        `UPDATE carts
         SET status = COALESCE(?, status),
             delivery_date = ?,
             customer_message = ?
         WHERE id = ?`,
        [
            fields.status ?? null,
            fields.delivery_date ?? null,
            fields.customer_message ?? null,
            id
        ]
    );
}

export async function listArticlesWithCategory() {
    const [rows] = await db.query(
        `SELECT a.*, cat.name AS category_name
         FROM articles a
         LEFT JOIN categories cat ON cat.id = a.category_id
         ORDER BY a.id DESC`
    );
    return rows as any[];
}

export async function getArticle(id: number) {
    const [rows] = await db.query(`SELECT * FROM articles WHERE id = ? LIMIT 1`, [id]);
    return (rows as any[])[0] ?? null;
}

export async function createArticle(fields: {
    category_id: number | null;
    slug: string;
    title: string;
    subtitle: string;
    cover_image_key: string | null;
    price: number;
    details_html: string | null;
}) {
    const [result]: any = await db.query(
        `INSERT INTO articles (category_id, slug, title, subtitle, cover_image_key, price, details_html)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
            fields.category_id,
            fields.slug,
            fields.title,
            fields.subtitle,
            fields.cover_image_key,
            fields.price,
            fields.details_html
        ]
    );
    return result.insertId as number;
}

export async function updateArticle(
    id: number,
    fields: {
        category_id?: number | null;
        slug?: string;
        title?: string;
        subtitle?: string;
        cover_image_key?: string | null;
        price?: number;
        details_html?: string | null;
    }
) {
    const sets: string[] = [];
    const params: any[] = [];
    for (const [k, v] of Object.entries(fields)) {
        if (v === undefined) continue;
        sets.push(`${k} = ?`);
        params.push(v);
    }
    if (!sets.length) return;
    params.push(id);
    await db.query(`UPDATE articles SET ${sets.join(", ")} WHERE id = ?`, params);
}

export async function deleteArticle(id: number) {
    await db.query(`DELETE FROM articles WHERE id = ?`, [id]);
}

export async function listCategories() {
    const [rows] = await db.query(`SELECT * FROM categories ORDER BY name`);
    return rows as any[];
}

export async function listCategoriesWithCounts() {
    const [rows] = await db.query(
        `SELECT c.id, c.name, COUNT(a.id) AS article_count
         FROM categories c
         LEFT JOIN articles a ON a.category_id = c.id
         GROUP BY c.id
         ORDER BY c.name`
    );
    return rows as any[];
}

export async function getCategory(id: number) {
    const [rows] = await db.query(`SELECT * FROM categories WHERE id = ? LIMIT 1`, [id]);
    return (rows as any[])[0] ?? null;
}

export async function createCategory(name: string) {
    const [result]: any = await db.query(`INSERT INTO categories (name) VALUES (?)`, [name]);
    return result.insertId as number;
}

export async function updateCategory(id: number, name: string) {
    await db.query(`UPDATE categories SET name = ? WHERE id = ?`, [name, id]);
}

export async function deleteCategory(id: number) {
    await db.query(`DELETE FROM categories WHERE id = ?`, [id]);
}

// --- Option types ---

export type OptionType = {
    id: number;
    name: string;
    label: string;
    sort_order: number;
};

export async function listOptionTypes(): Promise<OptionType[]> {
    const [rows] = await db.query(`SELECT * FROM option_types ORDER BY sort_order, id`);
    return rows as OptionType[];
}

export async function createOptionType(fields: { name: string; label: string; sort_order?: number }) {
    await db.query(
        `INSERT INTO option_types (name, label, sort_order) VALUES (?, ?, ?)`,
        [fields.name, fields.label, fields.sort_order ?? 0]
    );
}

export async function updateOptionType(id: number, fields: { name?: string; label?: string; sort_order?: number }) {
    await db.query(
        `UPDATE option_types SET name = COALESCE(?, name), label = COALESCE(?, label), sort_order = COALESCE(?, sort_order) WHERE id = ?`,
        [fields.name ?? null, fields.label ?? null, fields.sort_order ?? null, id]
    );
}

export async function deleteOptionType(id: number) {
    await db.query(`DELETE FROM option_types WHERE id = ?`, [id]);
}

// --- Category options (customization) ---

export type CategoryOption = {
    id: number;
    category_id: number;
    option_type_id: number;
    option_type_name?: string;
    option_type_label?: string;
    label: string;
    price_modifier: number;
    sort_order: number;
    required: boolean;
};

export async function listCategoryOptions(categoryId: number): Promise<CategoryOption[]> {
    const [rows] = await db.query(
        `SELECT ao.*, ot.name AS option_type_name, ot.label AS option_type_label
         FROM article_options ao
         JOIN option_types ot ON ot.id = ao.option_type_id
         WHERE ao.category_id = ?
         ORDER BY ot.sort_order, ao.sort_order, ao.id`,
        [categoryId]
    );
    return rows as CategoryOption[];
}

export async function createCategoryOption(fields: {
    category_id: number;
    option_type_id: number;
    label: string;
    price_modifier?: number;
    sort_order?: number;
    required?: boolean;
}) {
    await db.query(
        `INSERT INTO article_options (category_id, option_type_id, label, price_modifier, sort_order, required)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [fields.category_id, fields.option_type_id, fields.label, fields.price_modifier ?? 0, fields.sort_order ?? 0, fields.required ?? false]
    );
}

export async function deleteCategoryOption(id: number) {
    await db.query(`DELETE FROM article_options WHERE id = ?`, [id]);
}
