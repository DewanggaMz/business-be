import { Argon2id } from "oslo/password"

export const argon2id = new Argon2id()

export const hashPassword = async (password: string) => {
	return await argon2id.hash(password)
}

export const verifyPassword = async (data: {
	password: string
	hash: string
}) => {
	const { password, hash } = data
	return await argon2id.verify(hash, password)
}
