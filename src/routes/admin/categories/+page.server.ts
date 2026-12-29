import { fail } from "@sveltejs/kit";
import { db } from "$lib/server/db";
import type { Actions, PageServerLoad } from "./$types";
import {
    createCategory,
    createCategoryOption,
    deleteCategory,
    deleteCategoryOption,
    getCategory,
    listCategoriesWithCounts,
    listCategoryOptions,
    updateCategory
} from "$lib/server/admin";

function parseName(form: FormData): { name: string } | { error: string } {
    const name = String(form.get("name") ?? "").trim();
    if (!name) return { error: "Nom requis" };
    if (name.length > 150) return { error: "Nom trop long (max 150)" };
    return { name };
}

export const load: PageServerLoad = async () => {
    const categories = await listCategoriesWithCounts();
    const [optionRows] = await db.query(
        `SELECT * FROM article_options ORDER BY category_id, sort_order, id`
    );
    const optionsByCategory: Record<number, any[]> = {};
    for (const row of (optionRows as any[])) {
        if (!optionsByCategory[row.category_id]) optionsByCategory[row.category_id] = [];
        optionsByCategory[row.category_id].push(row);
    }
    return { categories, optionsByCategory };
};

export const actions: Actions = {
    create: async ({ request }) => {
        const form = await request.formData();
        const parsed = parseName(form);
        if ("error" in parsed) return fail(400, parsed);

        try {
            await createCategory(parsed.name);
        } catch (e: any) {
            if (e?.code === "ER_DUP_ENTRY") return fail(400, { error: "Nom déjà utilisé" });
            throw e;
        }
        return { success: true, message: "Catégorie créée" };
    },
    update: async ({ request }) => {
        const form = await request.formData();
        const id = Number(form.get("id"));
        if (!Number.isFinite(id)) return fail(400, { error: "ID invalide" });

        const parsed = parseName(form);
        if ("error" in parsed) return fail(400, { id, ...parsed });

        const existing = await getCategory(id);
        if (!existing) return fail(404, { error: "Catégorie introuvable" });

        try {
            await updateCategory(id, parsed.name);
        } catch (e: any) {
            if (e?.code === "ER_DUP_ENTRY") return fail(400, { id, error: "Nom déjà utilisé" });
            throw e;
        }
        return { success: true, message: "Catégorie mise à jour" };
    },
    delete: async ({ request }) => {
        const form = await request.formData();
        const id = Number(form.get("id"));
        if (!Number.isFinite(id)) return fail(400, { error: "ID invalide" });

        const existing = await getCategory(id);
        if (!existing) return fail(404, { error: "Catégorie introuvable" });

        try {
            await deleteCategory(id);
        } catch (e: any) {
            if (e?.code === "ER_ROW_IS_REFERENCED_2") {
                return fail(400, { error: "Catégorie utilisée par des articles — réaffectez-les avant de supprimer" });
            }
            throw e;
        }
        return { success: true, message: "Catégorie supprimée" };
    },
    createOption: async ({ request }) => {
        const form = await request.formData();
        const category_id = Number(form.get("category_id"));
        const option_type = String(form.get("option_type") ?? "").trim();
        const label = String(form.get("label") ?? "").trim();
        const price_modifier = Number(String(form.get("price_modifier") ?? "0").replace(",", "."));
        const sort_order = Number(form.get("sort_order") ?? "0");
        const required = form.get("required") === "on";
        if (!category_id || !option_type || !label) return fail(400, { error: "Type et libellé requis" });
        await createCategoryOption({ category_id, option_type, label, price_modifier, sort_order, required });
        return { success: true, message: "Option ajoutée" };
    },
    deleteOption: async ({ request }) => {
        const form = await request.formData();
        const id = Number(form.get("id"));
        if (!Number.isFinite(id)) return fail(400, { error: "ID invalide" });
        await deleteCategoryOption(id);
        return { success: true, message: "Option supprimée" };
    }
};
