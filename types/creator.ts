export type CreatorProps = {
  tagName: string
  displayName: string
  bio?: string
  solanaWalletAddress: string
}

export type Creator = {
  id: number
  bio: string
  tag_name: string
  display_name: string
  solana_wallet_address: string
  created_at: Date
}
