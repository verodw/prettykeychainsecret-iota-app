// "use client"

// import { useState, useEffect, useCallback, useRef } from "react"
// import {
//   useCurrentAccount,
//   useIotaClient,
//   useSignAndExecuteTransaction,
//   useIotaClientQuery,
// } from "@iota/dapp-kit"
// import { Transaction } from "@iota/iota-sdk/transactions"
// import type { IotaObjectData } from "@iota/iota-sdk/client"
// import { TESTNET_PACKAGE_ID } from "@/lib/config"

// // ============================================================================
// // CONTRACT CONFIGURATION
// // ============================================================================

// const PACKAGE_ID = TESTNET_PACKAGE_ID
// export const CONTRACT_MODULE = "pizza"
// export const CONTRACT_METHODS = {
//   COOK: "cook",
// } as const

// // ============================================================================
// // BAKING SESSION CONFIGURATION
// // ============================================================================

// const BAKING_DURATION = 5000 // 5 detik
// const BAKING_INTERVAL = 100 // Update setiap 100ms
// const MAX_TOPPING_BASE = 3 // Base level topping
// const TOPPING_INCREMENT = 0.5 // Increment per interval

// // ============================================================================
// // DATA EXTRACTION
// // ============================================================================

// function getObjectFields(data: IotaObjectData): { owner: string } | null {
//   if (data.content?.dataType !== "moveObject") {
//     console.log("Data is not a moveObject:", data.content?.dataType)
//     return null
//   }

//   const fields = data.content.fields as any
//   if (!fields) {
//     console.log("No fields found in object data")
//     return null
//   }

//   console.log("Object fields structure:", JSON.stringify(fields, null, 2))

//   const owner = data.owner && typeof data.owner === "object" && "AddressOwner" in data.owner
//     ? String(data.owner.AddressOwner)
//     : ""

//   return {
//     owner,
//   }
// }

// // ============================================================================
// // PIZZA GENERATION
// // ============================================================================

// interface PizzaToppings {
//   pepperoni: number
//   sausage: number
//   cheese: number
//   onion: number
//   chives: number
// }

// function generateRandomPizza(level: number): PizzaToppings {
//   const maxTopping = Math.min(10, MAX_TOPPING_BASE + Math.floor(level))
  
//   return {
//     pepperoni: Math.floor(Math.random() * (maxTopping + 1)),
//     sausage: Math.floor(Math.random() * (maxTopping + 1)),
//     cheese: Math.floor(Math.random() * (maxTopping + 1)),
//     onion: Math.floor(Math.random() * (maxTopping + 1)),
//     chives: Math.floor(Math.random() * (maxTopping + 1)),
//   }
// }

// // ============================================================================
// // MAIN HOOK
// // ============================================================================

// export interface ContractData {
//   owner: string
// }

// export interface BakingSession {
//   isActive: boolean
//   progress: number // 0-100
//   currentPizza: PizzaToppings | null
//   timeElapsed: number // milliseconds
// }

// export interface ContractState {
//   isLoading: boolean
//   isPending: boolean
//   isConfirming: boolean
//   isConfirmed: boolean
//   hash: string | undefined
//   error: Error | null
//   bakingSession: BakingSession
// }

// export interface ContractActions {
//   startBaking: () => void
//   stopBaking: () => void
//   finalizePizza: () => Promise<void>
//   clearObject: () => void
// }

// export const useContract = () => {
//   const currentAccount = useCurrentAccount()
//   const address = currentAccount?.address
//   const iotaClient = useIotaClient()
//   const { mutate: signAndExecute, isPending } = useSignAndExecuteTransaction()
//   const [objectId, setObjectId] = useState<string | null>(null)
//   const [isLoading, setIsLoading] = useState(false)
//   const [hash, setHash] = useState<string | undefined>()
//   const [transactionError, setTransactionError] = useState<Error | null>(null)
  
//   // Baking session state
//   const [isBaking, setIsBaking] = useState(false)
//   const [bakingProgress, setBakingProgress] = useState(0)
//   const [currentPizza, setCurrentPizza] = useState<PizzaToppings | null>(null)
//   const [timeElapsed, setTimeElapsed] = useState(0)
//   const bakingIntervalRef = useRef<NodeJS.Timeout | null>(null)

//   useEffect(() => {
//     if (typeof window !== "undefined") {
//       const hash = window.location.hash.slice(1)
//       if (hash) setObjectId(hash)
//     }
//   }, [])

//   const { data, isPending: isFetching, error: queryError, refetch } = useIotaClientQuery(
//     "getObject",
//     {
//       id: objectId!,
//       options: { showContent: true, showOwner: true },
//     },
//     {
//       enabled: !!objectId,
//     }
//   )

//   const fields = data?.data ? getObjectFields(data.data) : null
//   const isOwner = fields?.owner.toLowerCase() === address?.toLowerCase()

//   const objectExists = !!data?.data
//   const hasValidData = !!fields

//   // ============================================================================
//   // BAKING SESSION LOGIC
//   // ============================================================================

//   const startBaking = useCallback(() => {
//     setIsBaking(true)
//     setBakingProgress(0)
//     setTimeElapsed(0)
//     setCurrentPizza(generateRandomPizza(0))

//     let elapsed = 0
//     bakingIntervalRef.current = setInterval(() => {
//       elapsed += BAKING_INTERVAL
//       const progress = Math.min((elapsed / BAKING_DURATION) * 100, 100)
//       const level = (elapsed / BAKING_DURATION) * TOPPING_INCREMENT * 10

//       setBakingProgress(progress)
//       setTimeElapsed(elapsed)
//       setCurrentPizza(generateRandomPizza(level))

//       if (elapsed >= BAKING_DURATION) {
//         if (bakingIntervalRef.current) {
//           clearInterval(bakingIntervalRef.current)
//         }
//       }
//     }, BAKING_INTERVAL)
//   }, [])

//   const stopBaking = useCallback(() => {
//     if (bakingIntervalRef.current) {
//       clearInterval(bakingIntervalRef.current)
//       bakingIntervalRef.current = null
//     }
//     setIsBaking(false)
//   }, [])

//   useEffect(() => {
//     return () => {
//       if (bakingIntervalRef.current) {
//         clearInterval(bakingIntervalRef.current)
//       }
//     }
//   }, [])

//   // ============================================================================
//   // COOK FUNCTION
//   // ============================================================================

//   const finalizePizza = async () => {
//     if (!currentPizza) {
//       console.warn("No pizza to finalize")
//       return
//     }

//     try {
//       stopBaking()
//       setIsLoading(true)
//       setTransactionError(null)
//       setHash(undefined)

//       const tx = new Transaction()
//       tx.moveCall({
//         arguments: [
//           tx.pure.u16(currentPizza.pepperoni),
//           tx.pure.u16(currentPizza.sausage),
//           tx.pure.u16(currentPizza.cheese),
//           tx.pure.u16(currentPizza.onion),
//           tx.pure.u16(currentPizza.chives),
//         ],
//         target: `${PACKAGE_ID}::${CONTRACT_MODULE}::${CONTRACT_METHODS.COOK}`,
//       })

//       signAndExecute(
//         { transaction: tx },
//         {
//           onSuccess: async ({ digest }) => {
//             setHash(digest)
//             try {
//               const { effects } = await iotaClient.waitForTransaction({
//                 digest,
//                 options: { showEffects: true },
//               })
//               const newObjectId = effects?.created?.[0]?.reference?.objectId
//               if (newObjectId) {
//                 setObjectId(newObjectId)
//                 if (typeof window !== "undefined") {
//                   window.location.hash = newObjectId
//                 }
//                 setIsLoading(false)
//                 setBakingProgress(0)
//                 setTimeElapsed(0)
//                 setCurrentPizza(null)
//               } else {
//                 setIsLoading(false)
//                 console.warn("No object ID found in transaction effects")
//               }
//             } catch (waitError) {
//               console.error("Error waiting for transaction:", waitError)
//               setIsLoading(false)
//             }
//           },
//           onError: (err) => {
//             const error = err instanceof Error ? err : new Error(String(err))
//             setTransactionError(error)
//             console.error("Error:", err)
//             setIsLoading(false)
//             setBakingProgress(0)
//             setTimeElapsed(0)
//           },
//         }
//       )
//     } catch (err) {
//       const error = err instanceof Error ? err : new Error(String(err))
//       setTransactionError(error)
//       console.error("Error cooking pizza:", err)
//       setIsLoading(false)
//     }
//   }

//   const contractData: ContractData | null = fields
//     ? {
//       owner: fields.owner,
//     }
//     : null

//   const clearObject = () => {
//     setObjectId(null)
//     setTransactionError(null)
//     stopBaking()
//     setBakingProgress(0)
//     setTimeElapsed(0)
//     setCurrentPizza(null)
//     if (typeof window !== "undefined") {
//       window.location.hash = ""
//     }
//   }

//   const actions: ContractActions = {
//     startBaking,
//     stopBaking,
//     finalizePizza,
//     clearObject,
//   }

//   const bakingSession: BakingSession = {
//     isActive: isBaking,
//     progress: bakingProgress,
//     currentPizza,
//     timeElapsed,
//   }

//   const contractState: ContractState = {
//     isLoading: (isLoading && !objectId) || isPending || isFetching,
//     isPending,
//     isConfirming: false,
//     isConfirmed: !!hash && !isLoading && !isPending,
//     hash,
//     error: queryError || transactionError,
//     bakingSession,
//   }

//   return {
//     data: contractData,
//     actions,
//     state: contractState,
//     objectId,
//     isOwner,
//     objectExists,
//     hasValidData,
//   }
// }

"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import {
  useCurrentAccount,
  useIotaClient,
  useSignAndExecuteTransaction,
  useIotaClientQuery,
} from "@iota/dapp-kit"
import { Transaction } from "@iota/iota-sdk/transactions"
import type { IotaObjectData } from "@iota/iota-sdk/client"
import { TESTNET_PACKAGE_ID } from "@/lib/config"

// ============================================================================
// CONTRACT CONFIGURATION
// ============================================================================

const PACKAGE_ID = TESTNET_PACKAGE_ID
// Option 1: Jika kamu ubah module name di Move
export const CONTRACT_MODULE = "doll"
export const CONTRACT_METHODS = {
  CREATE: "create", // atau "cook" jika tetap pakai nama lama
} as const

// Option 2: Jika tetap pakai module pizza
// export const CONTRACT_MODULE = "pizza"
// export const CONTRACT_METHODS = {
//   COOK: "cook",
// } as const

// ============================================================================
// CREATION SESSION CONFIGURATION
// ============================================================================

const CREATION_DURATION = 5000 // 5 detik
const CREATION_INTERVAL = 100 // Update setiap 100ms
const MAX_ACCESSORY_BASE = 3 // Base level accessory
const ACCESSORY_INCREMENT = 0.5 // Increment per interval

// ============================================================================
// DATA EXTRACTION
// ============================================================================

function getObjectFields(data: IotaObjectData): { owner: string } | null {
  if (data.content?.dataType !== "moveObject") {
    console.log("Data is not a moveObject:", data.content?.dataType)
    return null
  }

  const fields = data.content.fields as any
  if (!fields) {
    console.log("No fields found in object data")
    return null
  }

  console.log("Object fields structure:", JSON.stringify(fields, null, 2))

  const owner = data.owner && typeof data.owner === "object" && "AddressOwner" in data.owner
    ? String(data.owner.AddressOwner)
    : ""

  return {
    owner,
  }
}

// ============================================================================
// DOLL GENERATION
// ============================================================================

interface DollAccessories {
  bows: number
  hearts: number
  stars: number
  flowers: number
  gems: number
}

function generateRandomDoll(level: number): DollAccessories {
  const maxAccessory = Math.min(10, MAX_ACCESSORY_BASE + Math.floor(level))
  
  return {
    bows: Math.floor(Math.random() * (maxAccessory + 1)),
    hearts: Math.floor(Math.random() * (maxAccessory + 1)),
    stars: Math.floor(Math.random() * (maxAccessory + 1)),
    flowers: Math.floor(Math.random() * (maxAccessory + 1)),
    gems: Math.floor(Math.random() * (maxAccessory + 1)),
  }
}

// ============================================================================
// MAIN HOOK
// ============================================================================

export interface ContractData {
  owner: string
}

export interface CreationSession {
  isActive: boolean
  progress: number // 0-100
  currentDoll: DollAccessories | null
  timeElapsed: number // milliseconds
}

export interface ContractState {
  isLoading: boolean
  isPending: boolean
  isConfirming: boolean
  isConfirmed: boolean
  hash: string | undefined
  error: Error | null
  bakingSession: CreationSession // Keep name for compatibility with UI
}

export interface ContractActions {
  startBaking: () => void // Keep name for compatibility
  stopBaking: () => void
  finalizePizza: () => Promise<void> // Keep name for compatibility
  clearObject: () => void
}

export const useContract = () => {
  const currentAccount = useCurrentAccount()
  const address = currentAccount?.address
  const iotaClient = useIotaClient()
  const { mutate: signAndExecute, isPending } = useSignAndExecuteTransaction()
  const [objectId, setObjectId] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [hash, setHash] = useState<string | undefined>()
  const [transactionError, setTransactionError] = useState<Error | null>(null)
  
  // Creation session state
  const [isCreating, setIsCreating] = useState(false)
  const [creationProgress, setCreationProgress] = useState(0)
  const [currentDoll, setCurrentDoll] = useState<DollAccessories | null>(null)
  const [timeElapsed, setTimeElapsed] = useState(0)
  const creationIntervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const hash = window.location.hash.slice(1)
      if (hash) setObjectId(hash)
    }
  }, [])

  const { data, isPending: isFetching, error: queryError, refetch } = useIotaClientQuery(
    "getObject",
    {
      id: objectId!,
      options: { showContent: true, showOwner: true },
    },
    {
      enabled: !!objectId,
    }
  )

  const fields = data?.data ? getObjectFields(data.data) : null
  const isOwner = fields?.owner.toLowerCase() === address?.toLowerCase()

  const objectExists = !!data?.data
  const hasValidData = !!fields

  // ============================================================================
  // CREATION SESSION LOGIC
  // ============================================================================

  const startCreating = useCallback(() => {
    setIsCreating(true)
    setCreationProgress(0)
    setTimeElapsed(0)
    setCurrentDoll(generateRandomDoll(0))

    let elapsed = 0
    creationIntervalRef.current = setInterval(() => {
      elapsed += CREATION_INTERVAL
      const progress = Math.min((elapsed / CREATION_DURATION) * 100, 100)
      const level = (elapsed / CREATION_DURATION) * ACCESSORY_INCREMENT * 10

      setCreationProgress(progress)
      setTimeElapsed(elapsed)
      setCurrentDoll(generateRandomDoll(level))

      if (elapsed >= CREATION_DURATION) {
        if (creationIntervalRef.current) {
          clearInterval(creationIntervalRef.current)
        }
      }
    }, CREATION_INTERVAL)
  }, [])

  const stopCreating = useCallback(() => {
    if (creationIntervalRef.current) {
      clearInterval(creationIntervalRef.current)
      creationIntervalRef.current = null
    }
    setIsCreating(false)
  }, [])

  useEffect(() => {
    return () => {
      if (creationIntervalRef.current) {
        clearInterval(creationIntervalRef.current)
      }
    }
  }, [])

  // ============================================================================
  // CREATE DOLL FUNCTION
  // ============================================================================

  const finalizeDoll = async () => {
    if (!currentDoll) {
      console.warn("No doll to finalize")
      return
    }

    try {
      stopCreating()
      setIsLoading(true)
      setTransactionError(null)
      setHash(undefined)

      const tx = new Transaction()
      
      // Option 1: If using "doll" module with "create" method
      tx.moveCall({
        arguments: [
          tx.pure.u16(currentDoll.bows),
          tx.pure.u16(currentDoll.hearts),
          tx.pure.u16(currentDoll.stars),
          tx.pure.u16(currentDoll.flowers),
          tx.pure.u16(currentDoll.gems),
        ],
        target: `${PACKAGE_ID}::${CONTRACT_MODULE}::${CONTRACT_METHODS.CREATE}`,
      })

      // Option 2: If keeping "pizza" module with "cook" method
      // tx.moveCall({
      //   arguments: [
      //     tx.pure.u16(currentDoll.bows),
      //     tx.pure.u16(currentDoll.hearts),
      //     tx.pure.u16(currentDoll.stars),
      //     tx.pure.u16(currentDoll.flowers),
      //     tx.pure.u16(currentDoll.gems),
      //   ],
      //   target: `${PACKAGE_ID}::${CONTRACT_MODULE}::${CONTRACT_METHODS.COOK}`,
      // })

      signAndExecute(
        { transaction: tx },
        {
          onSuccess: async ({ digest }) => {
            setHash(digest)
            try {
              const { effects } = await iotaClient.waitForTransaction({
                digest,
                options: { showEffects: true },
              })
              const newObjectId = effects?.created?.[0]?.reference?.objectId
              if (newObjectId) {
                setObjectId(newObjectId)
                if (typeof window !== "undefined") {
                  window.location.hash = newObjectId
                }
                setIsLoading(false)
                setCreationProgress(0)
                setTimeElapsed(0)
                setCurrentDoll(null)
              } else {
                setIsLoading(false)
                console.warn("No object ID found in transaction effects")
              }
            } catch (waitError) {
              console.error("Error waiting for transaction:", waitError)
              setIsLoading(false)
            }
          },
          onError: (err) => {
            const error = err instanceof Error ? err : new Error(String(err))
            setTransactionError(error)
            console.error("Error:", err)
            setIsLoading(false)
            setCreationProgress(0)
            setTimeElapsed(0)
          },
        }
      )
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err))
      setTransactionError(error)
      console.error("Error creating doll:", err)
      setIsLoading(false)
    }
  }

  const contractData: ContractData | null = fields
    ? {
      owner: fields.owner,
    }
    : null

  const clearObject = () => {
    setObjectId(null)
    setTransactionError(null)
    stopCreating()
    setCreationProgress(0)
    setTimeElapsed(0)
    setCurrentDoll(null)
    if (typeof window !== "undefined") {
      window.location.hash = ""
    }
  }

  const actions: ContractActions = {
    startBaking: startCreating, // Keep name for UI compatibility
    stopBaking: stopCreating,
    finalizePizza: finalizeDoll, // Keep name for UI compatibility
    clearObject,
  }

  const creationSession: CreationSession = {
    isActive: isCreating,
    progress: creationProgress,
    currentDoll,
    timeElapsed,
  }

  const contractState: ContractState = {
    isLoading: (isLoading && !objectId) || isPending || isFetching,
    isPending,
    isConfirming: false,
    isConfirmed: !!hash && !isLoading && !isPending,
    hash,
    error: queryError || transactionError,
    bakingSession: creationSession, // Keep name for UI compatibility
  }

  return {
    data: contractData,
    actions,
    state: contractState,
    objectId,
    isOwner,
    objectExists,
    hasValidData,
  }
}