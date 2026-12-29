import { randomUUID } from 'node:crypto';
import type { Cookies } from '@sveltejs/kit';
import { db } from '$lib/server/db';

const CART_COOKIE = 'cart_id';

export type SessionUser = { id: string; } | null;

export async function getGuestCartId(cookies: Cookies) { return cookies.get(CART_COOKIE) ?? null; }

export function setGuestCartCookie(cookies: Cookies, cartId: string) {
	cookies.set(CART_COOKIE, cartId, {
		path: '/',
		httpOnly: true,
		sameSite: 'lax',
		secure: true
	});
}

export async function getActiveCartForUser(userId: string) {
	const [rows] = await db.query(
		`
		SELECT *
		FROM carts
		WHERE user_id = ? AND status = 'pending'
		LIMIT 1
		`,
		[userId]
	);
	return (rows as any[])[0] ?? null;
}

export async function getCartById(cartId: string) {
	const [cartRows] = await db.query(
		`
		SELECT *
		FROM carts
		WHERE id = ? AND status = 'pending'
		LIMIT 1
		`,
		[cartId]
	);
	const cart = (cartRows as any[])[0];
	if (!cart) return null;

	const [itemRows] = await db.query(
		`
		SELECT ci.*
		FROM cart_items ci
		WHERE ci.cart_id = ?
		ORDER BY ci.id DESC
		`,
		[cartId]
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
	return { ...cart, items };
}

export async function createGuestCart(cookies: Cookies) {
	const id = randomUUID();
	await db.query(
		`
		INSERT INTO carts (id, user_id, status)
		VALUES (?, NULL, 'pending')
		`,
		[id]
	);
	setGuestCartCookie(cookies, id);
	return getCartById(id);
}

export async function createUserCart(userId: string) {
	const id = randomUUID();
	await db.query(
		`
		INSERT INTO carts (id, user_id, status)
		VALUES (?, ?, 'pending')
		`,
		[id, userId]
	);
	return getCartById(id);
}

export async function resolveCart(cookies: Cookies, user: SessionUser) {
	const guestCartId = await getGuestCartId(cookies);
	const guestCart = guestCartId ? await getCartById(guestCartId) : null;
	if (!user) {
		if (guestCart) return guestCart;
		return createGuestCart(cookies);
	}
	let userCart = await getActiveCartForUser(user.id);
	if (!userCart) userCart = await createUserCart(user.id);

	if (guestCart && guestCart.id !== userCart.id) {
		await mergeCartIntoUserCart(guestCart.id, userCart.id);
		setGuestCartCookie(cookies, userCart.id);
		return getCartById(userCart.id);
	}
	setGuestCartCookie(cookies, userCart.id);
	return getCartById(userCart.id);
}

export async function addItemToCart(
	cookies: Cookies,
	user: SessionUser,
	articleId: number,
	slices: number
) {
	const cart = await resolveCart(cookies, user);
	const [existingRows] = await db.query(
		`
		SELECT *
		FROM cart_items
		WHERE cart_id = ? AND article_id = ? AND slices = ?
		LIMIT 1
		`,
		[cart!.id, articleId, slices]
	);
	const existing = (existingRows as any[])[0];
	if (existing) {
		await db.query(
			`
			UPDATE cart_items
			SET
				quantity = quantity + 1,
				unit_price = (quantity + 1) * (slices * (SELECT price FROM articles WHERE id = article_id))
			WHERE id = ?
			`,
			[existing.id]
		);
	} else {
		await db.query(
			`
			INSERT INTO cart_items (cart_id, article_id, slices, quantity, unit_price)
			VALUES (
				?,
				?,
				?,
				1,
				1 * (? * (SELECT price FROM articles WHERE id = ?))
			)
			`,
			[cart!.id, articleId, slices, slices, articleId]
		);
	}
	await recomputeCartTotal(cart!.id);
	return getCartById(cart!.id);
}

export async function addItemToCartWithOptions(
	cookies: Cookies,
	user: SessionUser,
	articleId: number,
	optionIds: number[]
) {
	const cart = await resolveCart(cookies, user);
	const sortedIds = [...optionIds].sort((a, b) => a - b);
	const sig = sortedIds.join(',');

	// Find existing matching item
	const [existingRows] = await db.query(
		`SELECT ci.id FROM cart_items ci
		 LEFT JOIN cart_item_options cio ON cio.cart_item_id = ci.id
		 WHERE ci.cart_id = ? AND ci.article_id = ?
		 GROUP BY ci.id
		 HAVING COUNT(cio.article_option_id) = ?
		    AND COALESCE(GROUP_CONCAT(cio.article_option_id ORDER BY cio.article_option_id SEPARATOR ','), '') = ?`,
		[cart!.id, articleId, optionIds.length, sig]
	);
	const existing = (existingRows as any[])[0];

	// Get total modifier price
	const [modRows] = await db.query(
		`SELECT COALESCE(SUM(price_modifier), 0) AS total FROM article_options WHERE id IN (${optionIds.length ? optionIds.map(() => '?').join(',') : 'NULL'})`,
		optionIds
	);
	const totalMod = (modRows as any[])[0]?.total ?? 0;

	if (existing) {
		await db.query(
			`UPDATE cart_items
			 SET quantity = quantity + 1,
			     unit_price = (quantity + 1) * ((SELECT price FROM articles WHERE id = ?) + ?)
			 WHERE id = ?`,
			[articleId, totalMod, existing.id]
		);
	} else {
		const [result]: any = await db.query(
			`INSERT INTO cart_items (cart_id, article_id, slices, quantity, unit_price)
			 VALUES (?, ?, 1, 1, 1 * ((SELECT price FROM articles WHERE id = ?) + ?))`,
			[cart!.id, articleId, articleId, totalMod]
		);
		const cartItemId = result.insertId;
		// Store selected options
		for (const optId of optionIds) {
			await db.query(
				`INSERT INTO cart_item_options (cart_item_id, article_option_id) VALUES (?, ?)`,
				[cartItemId, optId]
			);
		}
	}
	await recomputeCartTotal(cart!.id);
	return getCartById(cart!.id);
}
export async function deleteItemFromCart(
	cookies: Cookies,
	user: SessionUser,
	articleId: number,
	slices: number
) {
	const cart = await resolveCart(cookies, user);
	const [existingRows] = await db.query(
		`
		SELECT *
		FROM cart_items
		WHERE cart_id = ? AND article_id = ? AND slices = ?
		LIMIT 1
		`,
		[cart!.id, articleId, slices]
	);
	const existing = (existingRows as any[])[0];
	if (!existing) return getCartById(cart!.id);
	if (existing.quantity > 1) {
		await db.query(
			`
			UPDATE cart_items
			SET
				quantity = quantity - 1,
				unit_price = (quantity - 1) * (slices * (SELECT price FROM articles WHERE id = article_id))
			WHERE id = ?
			`,
			[existing.id]
		);
	} else {
		await db.query(`DELETE FROM cart_items WHERE id = ?`, [existing.id]);
	}
	await recomputeCartTotal(cart!.id);
	return getCartById(cart!.id);
}
export async function getCartHistoryForUser(userId: string) {
	const [rows] = await db.query(
		`
		SELECT c.*, COALESCE(SUM(ci.unit_price), 0) AS total
		FROM carts c
		LEFT JOIN cart_items ci ON ci.cart_id = c.id
		WHERE c.user_id = ?
		GROUP BY c.id
		ORDER BY c.created_at DESC
		`,
		[userId]
	);
	return rows as any[];
}

export async function getCartItems(cartId: string) {
	const [rows] = await db.query(
		`
		SELECT ci.*, a.title, a.slug
		FROM cart_items ci
		LEFT JOIN articles a ON a.id = ci.article_id
		WHERE ci.cart_id = ?
		ORDER BY ci.id DESC
		`,
		[cartId]
	);
	const items = await Promise.all((rows as any[]).map(async (item) => {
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
	return items;
}

export async function clearCart(cartId: string) {
	await db.query(`DELETE FROM cart_items WHERE cart_id = ?`, [cartId]);
}

export async function attachCartMetadata(
	cartId: string,
	message: string | null,
	photosFolder: string | null,
	deliveryDate: Date
) {
	await db.query(
		`UPDATE carts SET customer_message = ?, photos_folder = ?, delivery_date = ? WHERE id = ?`,
		[message, photosFolder, deliveryDate, cartId]
	);
}

export async function completeCart(cartId: string, userId: string | null) {
	if (userId) {
		await db.query(
			`UPDATE carts SET status = 'completed' WHERE id = ? AND user_id = ?`,
			[cartId, userId]
		);
	} else {
		await db.query(
			`UPDATE carts SET status = 'completed' WHERE id = ? AND user_id IS NULL`,
			[cartId]
		);
	}
}

export async function cancelCart(cartId: string, userId: string | null) {
	if (userId) {
		await db.query(
			`UPDATE carts SET status = 'cancelled' WHERE id = ? AND user_id = ?`,
			[cartId, userId]
		);
	} else {
		await db.query(
			`UPDATE carts SET status = 'cancelled' WHERE id = ? AND user_id IS NULL`,
			[cartId]
		);
	}
}

export async function mergeCartIntoUserCart(sourceCartId: string, targetCartId: string) {
	const [sourceItemsRows] = await db.query(
		`
		SELECT *
		FROM cart_items
		WHERE cart_id = ?
		`,
		[sourceCartId]
	);
	const sourceItems = sourceItemsRows as any[];
	for (const item of sourceItems) {
		const [existingRows] = await db.query(
			`
			SELECT *
			FROM cart_items
			WHERE cart_id = ? AND article_id = ? AND slices = ?
			LIMIT 1
			`,
			[targetCartId, item.article_id, item.slices]
		);
		const existing = (existingRows as any[])[0];
		if (existing) {
			await db.query(
				`
				UPDATE cart_items
				SET
					quantity = quantity + ?,
					unit_price = (quantity + ?) * (slices * (SELECT price FROM articles WHERE id = article_id))
				WHERE id = ?
				`,
				[item.quantity, item.quantity, existing.id]
			);
		} else {
			await db.query(
				`
				INSERT INTO cart_items (cart_id, article_id, slices, quantity, unit_price)
				VALUES (?, ?, ?, ?, ? * (? * (SELECT price FROM articles WHERE id = ?))
				)
				`,
				[
					targetCartId,
					item.article_id,
					item.slices,
					item.quantity,
					item.quantity,
					item.slices,
					item.article_id
				]
			);
		}
	}
	await db.query(`DELETE FROM cart_items WHERE cart_id = ?`, [sourceCartId]);
	await db.query(`DELETE FROM carts WHERE id = ?`, [sourceCartId]);
}

async function recomputeCartTotal(cartId: string) {
	await db.query(
		`UPDATE carts SET total_amount = (SELECT COALESCE(SUM(unit_price), 0) FROM cart_items WHERE cart_id = ?) WHERE id = ?`,
		[cartId, cartId]
	);
}