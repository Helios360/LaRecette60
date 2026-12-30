import { fail } from "@sveltejs/kit";
import type { Actions, PageServerLoad } from "./$types";
import {
    createOptionType,
    deleteOptionType,
    listOptionTypes,
    updateOptionType,
} from "$lib/server/admin";

export const load: PageServerLoad = async () => {
    const optionTypes = await listOptionTypes();
    return { optionTypes };
};

export const actions: Actions = {
    create: async ({ request }) => {
        const form = await request.formData();
        const name = String(form.get("name") ?? "").trim();
        const label = String(form.get("label") ?? "").trim();
        const sort_order = Number(form.get("sort_order") ?? "0");
        if (!name || !label) return fail(400, { error: "Nom technique et libellé requis" });
        try {
            await createOptionType({ name, label, sort_order });
        } catch (e: any) {
            if (e?.code === "ER_DUP_ENTRY") return fail(400, { error: "Nom technique déjà utilisé" });
            throw e;
        }
        return { success: true, message: "Type de propriété créé" };
    },
    update: async ({ request }) => {
        const form = await request.formData();
        const id = Number(form.get("id"));
        if (!Number.isFinite(id)) return fail(400, { error: "ID invalide" });
        const name = String(form.get("name") ?? "").trim();
        const label = String(form.get("label") ?? "").trim();
        const sort_order = Number(form.get("sort_order") ?? "0");
        if (!name || !label) return fail(400, { id, error: "Nom technique et libellé requis" });
        try {
            await updateOptionType(id, { name, label, sort_order });
        } catch (e: any) {
            if (e?.code === "ER_DUP_ENTRY") return fail(400, { id, error: "Nom technique déjà utilisé" });
            throw e;
        }
        return { success: true, message: "Type de propriété mis à jour" };
    },
    delete: async ({ request }) => {
        const form = await request.formData();
        const id = Number(form.get("id"));
        if (!Number.isFinite(id)) return fail(400, { error: "ID invalide" });
        try {
            await deleteOptionType(id);
        } catch (e: any) {
            if (e?.code === "ER_ROW_IS_REFERENCED_2") {
                return fail(400, { error: "Type utilisé par des options — supprimez d'abord les options liées" });
            }
            throw e;
        }
        return { success: true, message: "Type de propriété supprimé" };
    },
};