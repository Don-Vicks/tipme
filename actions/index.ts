'use server'
import { neon } from '@neondatabase/serverless'
import { Creator, CreatorProps } from '@/types/creator'

const sql = neon(process.env.DATABASE_URL!)

export async function createCreator(formData: CreatorProps) {
  const { tagName, displayName, bio, solanaWalletAddress } = formData

  const result = await sql`
    INSERT INTO creators (tag_name, display_name, bio, solana_wallet_address)
    VALUES (${tagName}, ${displayName}, ${bio}, ${solanaWalletAddress})
    RETURNING *;
  `

  return result[0]
}

// a function to check if a tag is available
export async function checkTag(tagName: string) {
  const existing = await sql`
    SELECT * FROM creators WHERE tag_name = ${tagName};
  `
  return existing.length === 0
}

// async function to get the user by their tagName
export async function getCreatorByTag(
  tagName: string
): Promise<Creator | null> {
  const result = await sql`
    SELECT * FROM creators WHERE tag_name = ${tagName};
  `
  if (!result || result.length === 0) {
    return null
  }
  return result[0] as Creator
}
