import { Keyring } from "@polkadot/keyring"
import { Keypair } from "@polkadot/util-crypto/types"

export const getJsonFromPair = (
  pair: Keypair,
  password: string,
  accountType: "sr25519" | "ed25519"
) => {
  const keyring = new Keyring({ type: "sr25519" })
  const acc = keyring.addFromPair(pair, { name: "Ledger Recover" }, accountType)
  return acc.toJson(password)
}
