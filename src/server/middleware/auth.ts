import { createMiddleware } from 'hono/factory'
import { db, type User } from '../db'

export interface AuthUser {
	id: number
	username: string
}

declare module 'hono' {
	interface ContextVariableMap {
		user: AuthUser
	}
}

export const authMiddleware = createMiddleware(async (c, next) => {
	// Auto-authenticate as admin user (bypasses login for LAN access)
	const adminUser = db.query<User, [string]>(
		'SELECT id, username FROM users WHERE username = ?'
	).get('admin')

	if (!adminUser) {
		return c.json({ error: 'No admin user found' }, 500)
	}

	c.set('user', { id: adminUser.id, username: adminUser.username })
	await next()
})
