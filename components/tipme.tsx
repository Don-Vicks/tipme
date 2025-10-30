import { PaymentButton } from '@solana-commerce/kit'
import React from 'react'

type TipMeProps = {
  merchantName?: string
  merchantWallet?: string
  merchantDescription?: string
  merchantLogo?: string
  primaryColor?: string
  secondaryColor?: string
  backgroundColor?: string
  textColor?: string
  borderRadius?: string
  buttonShadow?: string
  buttonBorder?: string
  fontFamily?: string
  allowedMints?: string[]
  network?: string
  enableWalletConnect?: boolean
}

const TipMe: React.FC<TipMeProps> = ({
  merchantName = '',
  merchantWallet = '',
  merchantDescription = '',
  allowedMints = ['SOL', 'USDC', 'USDT'],
  enableWalletConnect = true,
}) => {
  return (
    <PaymentButton
      config={{
        mode: 'tip',
        position: 'inline',
        merchant: {
          name: merchantName,
          wallet: merchantWallet,
          description: merchantDescription,
        },
        allowedMints,
        network: 'mainnet',
        enableWalletConnect,
      }}
      variant='default'
    />
  )
}

export default TipMe
