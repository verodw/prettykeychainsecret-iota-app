// "use client"

// /**
//  * ============================================================================
//  * IOTA DAPP INTEGRATION COMPONENT - WITH BAKING SESSION
//  * ============================================================================
//  */

// import { ConnectModal, useCurrentAccount, useCurrentWallet, useDisconnectWallet } from "@iota/dapp-kit"
// import { useContract } from "@/hooks/useContract"
// import { Button, Text, TextField } from "@radix-ui/themes"
// import ClipLoader from "react-spinners/ClipLoader"
// import { useState, useMemo } from "react"

// const SampleIntegration = () => {
//   const currentAccount = useCurrentAccount()
//   const { mutate: disconnectWallet } = useDisconnectWallet()
//   const { data, actions, state, objectId, isOwner, objectExists, hasValidData } = useContract()

//   const [modalOpen, setModalOpen] = useState(false)

//   const isConnected = !!currentAccount

//   const generateToppingPositions = (count: number, seed: number) => {
//     const positions: { x: number; y: number; r: number }[] = []
//     for (let i = 0; i < Math.min(count, 30); i++) {
//       const angle = ((seed * 137.5 + i * 47) % 360) * (Math.PI / 180)
//       const radius = 20 + ((seed * 13 + i * 17) % 45)
//       const x = 100 + Math.cos(angle) * radius
//       const y = 100 + Math.sin(angle) * radius
//       const r = 6 + (i % 3) * 2
//       positions.push({ x, y, r })
//     }
//     return positions
//   }

//   const toppingPositions = useMemo(() => {
//     const pizza = state.bakingSession.currentPizza
//     if (!pizza) return { pepperoni: [], sausage: [], cheese: [], onion: [], chives: [] }
    
//     return {
//       pepperoni: generateToppingPositions(pizza.pepperoni, 1),
//       sausage: generateToppingPositions(pizza.sausage, 2),
//       cheese: generateToppingPositions(pizza.cheese, 3),
//       onion: generateToppingPositions(pizza.onion, 4),
//       chives: generateToppingPositions(pizza.chives, 5),
//     }
//   }, [state.bakingSession.currentPizza])

//   const DynamicPizzaSVG = () => (
//     <svg width="320" height="320" viewBox="0 0 200 200" style={{
//       animation: state.bakingSession.isActive ? "spin 20s linear infinite" : "none"
//     }}>
//       <style>{`
//         @keyframes spin {
//           from { transform: rotate(0deg); }
//           to { transform: rotate(360deg); }
//         }
//       `}</style>
//       <circle cx="100" cy="100" r="95" fill="#E8B86D" />
//       <circle cx="100" cy="100" r="78" fill="#E53935" />
//       <circle cx="100" cy="100" r="72" fill="#FFCA28" />

//       {toppingPositions.cheese.map((pos, i) => (
//         <g key={`cheese-${i}`}>
//           <circle cx={pos.x} cy={pos.y} r={pos.r + 2} fill="#FFE082" opacity="0.85" />
//           <circle cx={pos.x + 2} cy={pos.y - 1} r={pos.r - 2} fill="#FFB74D" opacity="0.6" />
//         </g>
//       ))}

//       {toppingPositions.pepperoni.map((pos, i) => (
//         <circle key={`pepperoni-${i}`} cx={pos.x} cy={pos.y} r={pos.r} fill="#C62828" />
//       ))}

//       {toppingPositions.sausage.map((pos, i) => (
//         <g key={`sausage-${i}`} transform={`rotate(${i * 45} ${pos.x} ${pos.y})`}>
//           <ellipse cx={pos.x} cy={pos.y} rx={pos.r + 1} ry={pos.r - 1} fill="#8D6E63" />
//           <ellipse cx={pos.x - 1} cy={pos.y} rx={pos.r - 2} ry={pos.r - 3} fill="#A1887F" opacity="0.7" />
//           <circle cx={pos.x + 2} cy={pos.y - 1} r="2" fill="#6D4C41" opacity="0.5" />
//         </g>
//       ))}

//       {toppingPositions.onion.map((pos, i) => (
//         <circle key={`onion-${i}`} cx={pos.x} cy={pos.y} r={pos.r - 1} fill="none" stroke="#E8E8E8" strokeWidth="2" />
//       ))}

//       {toppingPositions.chives.map((pos, i) => (
//         <ellipse key={`chives-${i}`} cx={pos.x} cy={pos.y} rx="2" ry={pos.r} fill="#43A047" transform={`rotate(${i * 30} ${pos.x} ${pos.y})`} />
//       ))}
//     </svg>
//   )

//   const HeroPizzaSVG = () => (
//     <svg width="280" height="280" viewBox="0 0 200 200">
//       <circle cx="100" cy="100" r="95" fill="#E8B86D" />
//       <circle cx="100" cy="100" r="78" fill="#E53935" />
//       <circle cx="100" cy="100" r="72" fill="#FFCA28" />
//       <circle cx="70" cy="65" r="14" fill="#C62828" />
//       <circle cx="130" cy="75" r="14" fill="#C62828" />
//       <circle cx="85" cy="120" r="14" fill="#C62828" />
//       <circle cx="125" cy="130" r="14" fill="#C62828" />
//       <circle cx="100" cy="90" r="11" fill="#C62828" />
//       <ellipse cx="55" cy="100" rx="7" ry="12" fill="#43A047" transform="rotate(-30 55 100)" />
//       <ellipse cx="145" cy="105" rx="7" ry="12" fill="#43A047" transform="rotate(25 145 105)" />
//       <ellipse cx="105" cy="145" rx="7" ry="12" fill="#43A047" transform="rotate(10 105 145)" />
//     </svg>
//   )

//   const PizzaBoxSVG = () => (
//     <svg width="320" height="320" viewBox="0 0 200 200">
//       <ellipse cx="100" cy="175" rx="70" ry="8" fill="#333" opacity="0.2" />
//       <rect x="30" y="100" width="140" height="70" fill="#D4A574" stroke="#8B5E3C" strokeWidth="1.5" />
//       <polygon points="30,100 170,100 165,95 35,95" fill="#E8B86D" stroke="#8B5E3C" strokeWidth="1.5" />
//       <line x1="30" y1="100" x2="30" y2="170" stroke="#8B5E3C" strokeWidth="1.5" />
//       <line x1="170" y1="100" x2="170" y2="170" stroke="#8B5E3C" strokeWidth="1.5" />
//       <rect x="25" y="45" width="150" height="50" fill="#C89968" stroke="#8B5E3C" strokeWidth="1.5" />
//       <polygon points="25,95 175,95 170,100 30,100" fill="#E8B86D" stroke="#8B5E3C" strokeWidth="1.5" />
//       <polygon points="175,45 175,95 170,100 165,95 165,50" fill="#B8845A" stroke="#8B5E3C" strokeWidth="1.5" />
//       <g opacity="0.6">
//         <path d="M 80 85 Q 75 70 78 55" stroke="#E0E0E0" strokeWidth="2.5" fill="none" strokeLinecap="round">
//           <animate attributeName="opacity" values="0.3;0.7;0.3" dur="2s" repeatCount="indefinite" />
//         </path>
//         <path d="M 100 85 Q 100 65 105 45" stroke="#E0E0E0" strokeWidth="3" fill="none" strokeLinecap="round">
//           <animate attributeName="opacity" values="0.4;0.8;0.4" dur="2.5s" repeatCount="indefinite" />
//         </path>
//         <path d="M 120 85 Q 125 70 122 55" stroke="#E0E0E0" strokeWidth="2.5" fill="none" strokeLinecap="round">
//           <animate attributeName="opacity" values="0.3;0.7;0.3" dur="2.2s" repeatCount="indefinite" />
//         </path>
//       </g>
//       <text x="100" y="70" textAnchor="middle" fill="#E53935" fontSize="16" fontWeight="bold" fontFamily="Arial, sans-serif">
//         PIZZA
//       </text>
//       <text x="100" y="85" textAnchor="middle" fill="#43A047" fontSize="10" fontWeight="600" fontFamily="Arial, sans-serif">
//         Fresh & Hot
//       </text>
//       <line x1="35" y1="110" x2="165" y2="110" stroke="#8B5E3C" strokeWidth="0.5" opacity="0.5" />
//       <line x1="35" y1="130" x2="165" y2="130" stroke="#8B5E3C" strokeWidth="0.5" opacity="0.5" />
//       <line x1="35" y1="150" x2="165" y2="150" stroke="#8B5E3C" strokeWidth="0.5" opacity="0.5" />
//     </svg>
//   )

//   if (!isConnected) {
//     return (
//       <div style={{
//         minHeight: "100vh",
//         display: "flex",
//         flexDirection: "column",
//         background: "#FFF8E1",
//         position: "relative",
//         overflow: "hidden"
//       }}>
//         <div style={{ position: "absolute", top: "8%", left: "5%", width: "80px", height: "80px", borderRadius: "50%", background: "#FFCA28", opacity: 0.4 }} />
//         <div style={{ position: "absolute", top: "20%", right: "8%", width: "50px", height: "50px", borderRadius: "50%", background: "#43A047", opacity: 0.3 }} />
//         <div style={{ position: "absolute", bottom: "25%", left: "10%", width: "40px", height: "40px", borderRadius: "50%", background: "#E53935", opacity: 0.25 }} />
//         <div style={{ position: "absolute", bottom: "15%", right: "12%", width: "60px", height: "60px", borderRadius: "50%", background: "#FFCA28", opacity: 0.35 }} />

//         <div style={{
//           flex: 1,
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "center",
//           padding: "2rem",
//           position: "relative",
//           zIndex: 1
//         }}>
//           <div style={{
//             display: "flex",
//             flexDirection: "column",
//             alignItems: "center",
//             maxWidth: "800px",
//             width: "100%",
//             gap: "1.5rem"
//           }}>
//             <div style={{ textAlign: "center" }}>
//               <h1 style={{
//                 fontSize: "clamp(2.5rem, 8vw, 4.5rem)",
//                 fontWeight: "800",
//                 color: "#E53935",
//                 margin: 0,
//                 lineHeight: 1.1
//               }}>
//                 Pack a Pizza
//               </h1>
//               <div style={{
//                 display: "inline-flex",
//                 alignItems: "center",
//                 gap: "0.5rem",
//                 padding: "0.5rem 1rem",
//                 borderRadius: "4px"
//               }}>
//                 <span style={{
//                   color: "#43A047",
//                   fontSize: "0.8rem",
//                   fontWeight: "600",
//                   letterSpacing: "1px"
//                 }}>
//                   POWERED BY IOTA
//                 </span>
//               </div>
//             </div>

//             <div style={{ margin: "0.5rem 0" }}>
//               <HeroPizzaSVG />
//             </div>

//             <div style={{
//               display: "flex",
//               flexWrap: "wrap",
//               justifyContent: "center",
//               gap: "0.75rem"
//             }}>
//               {[
//                 { text: "Cook Pizzas", bg: "#E53935" },
//                 { text: "Pack & Store", bg: "#43A047" },
//                 { text: "Earn Rewards", bg: "#E8B86D" }
//               ].map((item, i) => (
//                 <div key={i} style={{
//                   background: item.bg,
//                   padding: "0.5rem 1rem",
//                   borderRadius: "30px"
//                 }}>
//                   <span style={{ fontWeight: "600", color: "white", fontSize: "0.9rem" }}>{item.text}</span>
//                 </div>
//               ))}
//             </div>

//             <div style={{
//               padding: "0.5rem 0.5rem",
//               borderRadius: "8px",
//               textAlign: "center",
//             }}>
//               <div style={{
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 gap: "0.5rem",
//                 marginBottom: "0.5rem"
//               }}>
//                 <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#43A047" }} />
//                 <span style={{ color: "#43A047", fontWeight: "600", fontSize: "0.85rem" }}>Ready to cook?</span>
//                 <button
//                   onClick={() => setModalOpen(true)}
//                   style={{
//                     background: "#43A047",
//                     color: "white",
//                     padding: "0.5rem 1rem",
//                     borderRadius: "30px",
//                     border: "none",
//                     fontWeight: "600",
//                     cursor: "pointer"
//                   }}
//                 >
//                   Connect Wallet
//                 </button>
//                 <ConnectModal
//                   open={modalOpen}
//                   onOpenChange={(isOpen) => setModalOpen(isOpen)}
//                 />
//               </div>
//             </div>
//           </div>
//         </div>

//         <div style={{ display: "flex", height: "20px" }}>
//           <div style={{ flex: 1, background: "#43A047" }} />
//           <div style={{ flex: 1, background: "#E53935" }} />
//           <div style={{ flex: 1, background: "#43A047" }} />
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div style={{
//       minHeight: "100vh",
//       display: "flex",
//       flexDirection: "column",
//       background: "#FFF8E1",
//       position: "relative",
//       overflow: "hidden"
//     }}>
//       {/* Decorative shapes */}
//       <div style={{ position: "absolute", top: "8%", left: "5%", width: "80px", height: "80px", borderRadius: "50%", background: "#FFCA28", opacity: 0.4 }} />
//       <div style={{ position: "absolute", top: "20%", right: "8%", width: "50px", height: "50px", borderRadius: "50%", background: "#43A047", opacity: 0.3 }} />
//       <div style={{ position: "absolute", bottom: "25%", left: "10%", width: "40px", height: "40px", borderRadius: "50%", background: "#E53935", opacity: 0.25 }} />
//       <div style={{ position: "absolute", bottom: "15%", right: "12%", width: "60px", height: "60px", borderRadius: "50%", background: "#FFCA28", opacity: 0.35 }} />

//       {/* Header */}
//       <div style={{
//         padding: "1rem 2rem",
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center",
//         position: "relative",
//         zIndex: 1
//       }}>
//         <h1 style={{
//           fontSize: "1.5rem",
//           fontWeight: "800",
//           color: "#E53935",
//           margin: 0
//         }}>
//           Pack a Pizza
//         </h1>
//         <span style={{
//           color: "#43A047",
//           fontSize: "0.75rem",
//           fontWeight: "600",
//           letterSpacing: "1px"
//         }}>
//           POWERED BY IOTA
//         </span>
//         <button
//           onClick={() => disconnectWallet()}
//           style={{
//             background: "#43A047",
//             color: "white",
//             padding: "0.5rem 1rem",
//             borderRadius: "30px",
//             border: "none",
//             fontWeight: "600",
//             cursor: "pointer"
//           }}
//         >
//           {`Disconnect (${currentAccount?.address.slice(0, 6)}...${currentAccount?.address.slice(-4)})`}
//         </button>
//         <ConnectModal
//           open={modalOpen}
//           onOpenChange={(isOpen) => setModalOpen(isOpen)}
//         />
//       </div>

//       {/* Main Content */}
//       <div style={{
//         flex: 1,
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         padding: "1rem 2rem",
//         position: "relative",
//         zIndex: 1
//       }}>
//         {!objectId ? (
//           // Pizza Baking Session - 2 Column Layout
//           <div style={{
//             display: "grid",
//             gridTemplateColumns: "1fr 1fr",
//             gap: "3rem",
//             maxWidth: "900px",
//             width: "100%",
//             alignItems: "center"
//           }}>
//             {/* Left Column - Controls */}
//             <div style={{
//               background: "white",
//               padding: "2rem",
//               borderRadius: "16px",
//               border: `2px solid ${state.bakingSession.isActive ? "#FF6F00" : "#E53935"}`
//             }}>
//               <h2 style={{
//                 fontSize: "1.25rem",
//                 fontWeight: "700",
//                 color: "#333",
//                 margin: "0 0 1.5rem 0"
//               }}>
//                 {state.bakingSession.isActive ? "Pizza Baking..." : "Start Baking Session"}
//               </h2>

//               {!state.bakingSession.isActive ? (
//                 <div>
//                   <Text size="2" style={{ color: "#666", display: "block", marginBottom: "1.5rem" }}>
//                     Click "Start Baking" to begin your unique pizza creation. Watch as toppings randomly appear and evolve over 5 seconds!
//                   </Text>
                  
//                   <button
//                     onClick={actions.startBaking}
//                     disabled={state.isPending}
//                     style={{
//                       width: "100%",
//                       background: "#FF6F00",
//                       color: "white",
//                       padding: "0.75rem 1.5rem",
//                       borderRadius: "30px",
//                       border: "none",
//                       fontWeight: "700",
//                       fontSize: "1rem",
//                       cursor: "pointer"
//                     }}
//                   >
//                     🔥 Start Baking
//                   </button>
//                 </div>
//               ) : (
//                 <div>
//                   {/* Progress Bar */}
//                   <div style={{
//                     background: "#F5F5F5",
//                     borderRadius: "12px",
//                     height: "24px",
//                     overflow: "hidden",
//                     marginBottom: "1rem",
//                     position: "relative"
//                   }}>
//                     <div style={{
//                       background: "linear-gradient(90deg, #FF6F00, #FF8F00)",
//                       height: "100%",
//                       width: `${state.bakingSession.progress}%`,
//                       transition: "width 0.1s linear",
//                       borderRadius: "12px"
//                     }} />
//                     <span style={{
//                       position: "absolute",
//                       top: "50%",
//                       left: "50%",
//                       transform: "translate(-50%, -50%)",
//                       color: state.bakingSession.progress > 50 ? "white" : "#333",
//                       fontWeight: "600",
//                       fontSize: "0.75rem"
//                     }}>
//                       {Math.round(state.bakingSession.progress)}%
//                     </span>
//                   </div>

//                   {/* Time Elapsed */}
//                   <div style={{
//                     textAlign: "center",
//                     marginBottom: "1.5rem"
//                   }}>
//                     <Text size="2" style={{ color: "#666" }}>
//                       Time: {(state.bakingSession.timeElapsed / 1000).toFixed(1)}s
//                     </Text>
//                   </div>

//                   {/* Current Toppings Display */}
//                   {state.bakingSession.currentPizza && (
//                     <div style={{
//                       background: "#FFF8E1",
//                       padding: "1rem",
//                       borderRadius: "8px",
//                       marginBottom: "1rem"
//                     }}>
//                       <Text size="1" style={{ color: "#666", display: "block", marginBottom: "0.5rem", fontWeight: "600" }}>
//                         Current Toppings:
//                       </Text>
//                       {[
//                         { label: "🍖 Pepperoni", count: state.bakingSession.currentPizza.pepperoni },
//                         { label: "🥓 Sausage", count: state.bakingSession.currentPizza.sausage },
//                         { label: "🧀 Cheese", count: state.bakingSession.currentPizza.cheese },
//                         { label: "🧅 Onion", count: state.bakingSession.currentPizza.onion },
//                         { label: "🌿 Chives", count: state.bakingSession.currentPizza.chives }
//                       ].map((item, i) => (
//                         <div key={i} style={{
//                           display: "flex",
//                           justifyContent: "space-between",
//                           marginBottom: "0.25rem"
//                         }}>
//                           <Text size="2" style={{ color: "#333" }}>{item.label}</Text>
//                           <Text size="2" style={{ color: "#333", fontWeight: "600" }}>{item.count}</Text>
//                         </div>
//                       ))}
//                     </div>
//                   )}

//                   {/* Action Buttons */}
//                   <div style={{
//                     display: "flex",
//                     gap: "0.5rem",
//                     marginTop: "1rem"
//                   }}>
//                     {state.bakingSession.progress < 100 ? (
//                       <button
//                         onClick={actions.stopBaking}
//                         style={{
//                           flex: 1,
//                           background: "#999",
//                           color: "white",
//                           padding: "0.75rem 1rem",
//                           borderRadius: "30px",
//                           border: "none",
//                           fontWeight: "600",
//                           cursor: "pointer"
//                         }}
//                       >
//                         Stop Early
//                       </button>
//                     ) : (
//                       <button
//                         onClick={actions.finalizePizza}
//                         disabled={state.isPending}
//                         style={{
//                           flex: 1,
//                           background: state.isPending ? "#999" : "#43A047",
//                           color: "white",
//                           padding: "0.75rem 1rem",
//                           borderRadius: "30px",
//                           border: "none",
//                           fontWeight: "700",
//                           cursor: state.isPending ? "not-allowed" : "pointer",
//                           display: "flex",
//                           alignItems: "center",
//                           justifyContent: "center",
//                           gap: "0.5rem"
//                         }}
//                       >
//                         {state.isPending ? (
//                           <>
//                             <ClipLoader size={16} color="white" />
//                             Packing...
//                           </>
//                         ) : (
//                           "📦 Pack Pizza"
//                         )}
//                       </button>
//                     )}
//                   </div>
//                 </div>
//               )}

//               {state.error && (
//                 <div style={{
//                   marginTop: "1rem",
//                   padding: "0.75rem",
//                   background: "#FFEBEE",
//                   borderRadius: "8px",
//                   border: "1px solid #E53935"
//                 }}>
//                   <Text size="2" style={{ color: "#C62828" }}>
//                     {(state.error as Error)?.message || String(state.error)}
//                   </Text>
//                 </div>
//               )}
//             </div>

//             {/* Right Column - Live Pizza Preview */}
//             <div style={{
//               display: "flex",
//               flexDirection: "column",
//               alignItems: "center",
//               justifyContent: "center",
//               height: "420px",
//               position: "relative"
//             }}>
//               {/* Status Badge */}
//               {state.bakingSession.isActive && (
//                 <div style={{
//                   position: "absolute",
//                   top: "0",
//                   background: "#FF6F00",
//                   padding: "0.5rem 1rem",
//                   borderRadius: "30px",
//                   animation: "pulse 2s infinite"
//                 }}>
//                   <style>{`
//                     @keyframes pulse {
//                       0%, 100% { opacity: 1; }
//                       50% { opacity: 0.7; }
//                     }
//                   `}</style>
//                   <span style={{ color: "white", fontWeight: "600", fontSize: "0.85rem" }}>
//                     🔥 Baking in Progress
//                   </span>
//                 </div>
//               )}

//               {/* Pizza Preview */}
//               <div style={{
//                 position: "absolute",
//                 top: "50%",
//                 left: "50%",
//                 transform: "translate(-50%, -50%)"
//               }}>
//                 {state.bakingSession.currentPizza ? (
//                   <DynamicPizzaSVG />
//                 ) : (
//                   <div style={{
//                     width: "320px",
//                     height: "320px",
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                     background: "#F5F5F5",
//                     borderRadius: "50%",
//                     border: "4px dashed #E0E0E0"
//                   }}>
//                     <Text size="3" style={{ color: "#999", textAlign: "center" }}>
//                       Ready to bake<br />your pizza?
//                     </Text>
//                   </div>
//                 )}
//               </div>

//               {/* Topping Pills */}
//               {state.bakingSession.currentPizza && (
//                 <div style={{
//                   position: "absolute",
//                   bottom: "0",
//                   left: "0",
//                   right: "0",
//                   display: "flex",
//                   flexWrap: "wrap",
//                   justifyContent: "center",
//                   gap: "0.5rem",
//                   minHeight: "30px"
//                 }}>
//                   {[
//                     { label: "Pepperoni", count: state.bakingSession.currentPizza.pepperoni, color: "#C62828" },
//                     { label: "Sausage", count: state.bakingSession.currentPizza.sausage, color: "#8D6E63" },
//                     { label: "Cheese", count: state.bakingSession.currentPizza.cheese, color: "#FFCA28" },
//                     { label: "Onion", count: state.bakingSession.currentPizza.onion, color: "#9E9E9E" },
//                     { label: "Chives", count: state.bakingSession.currentPizza.chives, color: "#43A047" }
//                   ].filter(item => item.count > 0).map((item, i) => (
//                     <div key={i} style={{
//                       background: item.color,
//                       padding: "0.25rem 0.75rem",
//                       borderRadius: "20px",
//                       display: "flex",
//                       alignItems: "center",
//                       gap: "0.25rem"
//                     }}>
//                       <span style={{ color: "white", fontSize: "0.75rem", fontWeight: "600" }}>
//                         {item.label}: {item.count}
//                       </span>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>
//         ) : (
//           <div style={{
//             display: "grid",
//             gridTemplateColumns: "1fr 1fr",
//             gap: "3rem",
//             maxWidth: "900px",
//             width: "100%",
//             alignItems: "center"
//           }}>
//             {/* Left Column - Info */}
//             <div style={{
//               background: "white",
//               padding: "2rem",
//               borderRadius: "16px",
//               border: "2px solid #43A047"
//             }}>
//               {state.isLoading && !data ? (
//                 <div style={{ textAlign: "center", padding: "2rem" }}>
//                   <ClipLoader size={32} color="#43A047" />
//                   <Text style={{ display: "block", marginTop: "1rem", color: "#666" }}>Loading PizzaBox...</Text>
//                 </div>
//               ) : state.error ? (
//                 <div>
//                   <h2 style={{ color: "#C62828", margin: "0 0 1rem 0" }}>Error Loading PizzaBox</h2>
//                   <Text size="2" style={{ color: "#666", display: "block", marginBottom: "1rem" }}>
//                     {state.error.message || "Object not found or invalid"}
//                   </Text>
//                   <Text size="1" style={{ color: "#999", display: "block", marginBottom: "1rem", wordBreak: "break-all" }}>
//                     ID: {objectId}
//                   </Text>
//                   <button
//                     onClick={actions.clearObject}
//                     style={{
//                       background: "#E53935",
//                       color: "white",
//                       padding: "0.5rem 1rem",
//                       borderRadius: "30px",
//                       border: "none",
//                       fontWeight: "600",
//                       cursor: "pointer"
//                     }}
//                   >
//                     Cook New Pizza
//                   </button>
//                 </div>
//               ) : data ? (
//                 <div>
//                   <div style={{
//                     display: "flex",
//                     alignItems: "center",
//                     gap: "0.5rem",
//                     marginBottom: "1rem"
//                   }}>
//                     <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#43A047" }} />
//                     <h2 style={{ margin: 0, color: "#43A047", fontSize: "1.25rem", fontWeight: "600" }}>Pizza delivered!</h2>
//                   </div>

//                   <div style={{
//                     background: "#F5F5F5",
//                     padding: "1rem",
//                     borderRadius: "8px",
//                     marginBottom: "1rem"
//                   }}>
//                     <Text size="1" style={{ color: "#666", display: "block", marginBottom: "0.5rem" }}>Object ID</Text>
//                     <Text size="2" style={{ color: "#333", wordBreak: "break-all", fontFamily: "monospace" }}>{objectId}</Text>
//                   </div>

//                   <div style={{
//                     background: "#F5F5F5",
//                     padding: "1rem",
//                     borderRadius: "8px",
//                     marginBottom: "1rem"
//                   }}>
//                     <Text size="1" style={{ color: "#666", display: "block", marginBottom: "0.5rem" }}>Owner</Text>
//                     <Text size="2" style={{ color: "#333", wordBreak: "break-all", fontFamily: "monospace" }}>{data.owner}</Text>
//                   </div>

//                   {isOwner && (
//                     <div style={{ marginTop: "1.5rem" }}>
//                       <button
//                         onClick={actions.clearObject}
//                         style={{
//                           background: "transparent",
//                           color: "#E53935",
//                           padding: "0.5rem 1rem",
//                           borderRadius: "30px",
//                           border: "2px solid #E53935",
//                           fontWeight: "600",
//                           cursor: "pointer"
//                         }}
//                       >
//                         Cook New
//                       </button>
//                     </div>
//                   )}

//                   {state.hash && (
//                     <div style={{
//                       marginTop: "1rem",
//                       padding: "1rem",
//                       background: state.isConfirmed ? "#E8F5E9" : "#FFF8E1",
//                       borderRadius: "8px",
//                       border: `1px solid ${state.isConfirmed ? "#43A047" : "#FFCA28"}`
//                     }}>
//                       <Text size="1" style={{ display: "block", marginBottom: "0.5rem", color: "#666" }}>Transaction Hash</Text>
//                       <Text size="2" style={{ fontFamily: "monospace", wordBreak: "break-all", color: "#333" }}>{state.hash}</Text>
//                       {state.isConfirmed && (
//                         <Text size="2" style={{ color: "#43A047", marginTop: "0.5rem", display: "block", fontWeight: "600" }}>
//                           Confirmed!
//                         </Text>
//                       )}
//                     </div>
//                   )}
//                 </div>
//               ) : (
//                 <div>
//                   <h2 style={{ color: "#F9A825", margin: "0 0 1rem 0" }}>PizzaBox Not Found</h2>
//                   <Text size="1" style={{ color: "#999", display: "block", marginBottom: "1rem", wordBreak: "break-all" }}>
//                     ID: {objectId}
//                   </Text>
//                   <button
//                     onClick={actions.clearObject}
//                     style={{
//                       background: "#E53935",
//                       color: "white",
//                       padding: "0.5rem 1rem",
//                       borderRadius: "30px",
//                       border: "none",
//                       fontWeight: "600",
//                       cursor: "pointer"
//                     }}
//                   >
//                     Cook New Pizza
//                   </button>
//                 </div>
//               )}
//             </div>

//             {/* Right Column - Pizza Box Visual */}
//             <div style={{
//               display: "flex",
//               flexDirection: "column",
//               alignItems: "center",
//               gap: "1rem"
//             }}>
//               <PizzaBoxSVG />
//               <div style={{
//                 background: "#43A047",
//                 padding: "0.5rem 1.5rem",
//                 borderRadius: "30px"
//               }}>
//                 <span style={{ color: "white", fontWeight: "600" }}>Packed & Ready!</span>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Footer stripe */}
//       <div style={{ display: "flex", height: "20px" }}>
//         <div style={{ flex: 1, background: "#43A047" }} />
//         <div style={{ flex: 1, background: "#E53935" }} />
//         <div style={{ flex: 1, background: "#43A047" }} />
//       </div>
//     </div>
//   )
// }

// export default SampleIntegration


"use client"

/**
 * ============================================================================
 * PRETTY KEYCHAIN SECRET - DOLL COLLECTION DAPP
 * ============================================================================
 */

"use client"

/**
 * ============================================================================
 * PRETTY KEYCHAIN SECRET - DOLL COLLECTION DAPP
 * ============================================================================
 */

import { useState, useMemo, useCallback, useEffect, useRef } from "react"

// Simulated hooks - replace with real IOTA hooks in production
const useCurrentAccount = () => {
  const [account, setAccount] = useState<{address: string} | null>(null)
  
  useEffect(() => {
    const connected = localStorage.getItem('wallet_connected') === 'true'
    if (connected) {
      setAccount({ address: "0x1234567890abcdef1234567890abcdef12345678" })
    }
  }, [])
  
  return account
}

const useDisconnectWallet = () => ({
  mutate: () => {
    localStorage.setItem('wallet_connected', 'false')
    window.location.reload()
  }
})

const SampleIntegration = () => {
  const currentAccount = useCurrentAccount()
  const { mutate: disconnectWallet } = useDisconnectWallet()
  
  const [modalOpen, setModalOpen] = useState(false)
  const [objectId, setObjectId] = useState<string | null>(null)
  const [isCreating, setIsCreating] = useState(false)
  const [creationProgress, setCreationProgress] = useState(0)
  const [currentDoll, setCurrentDoll] = useState<any>(null)
  const [timeElapsed, setTimeElapsed] = useState(0)
  const [isPending, setIsPending] = useState(false)
  const [savedDollData, setSavedDollData] = useState<any>(null)
  const creationIntervalRef = useRef<NodeJS.Timeout | null>(null)

  const isConnected = !!currentAccount

  // Generate random doll accessories
  const generateRandomDoll = useCallback((level: number) => {
    const maxAccessory = Math.min(10, 3 + Math.floor(level))
    return {
      pepperoni: Math.floor(Math.random() * (maxAccessory + 1)), // bows
      sausage: Math.floor(Math.random() * (maxAccessory + 1)),   // hearts
      cheese: Math.floor(Math.random() * (maxAccessory + 1)),    // stars
      onion: Math.floor(Math.random() * (maxAccessory + 1)),     // flowers
      chives: Math.floor(Math.random() * (maxAccessory + 1)),    // gems
    }
  }, [])

  // Start creating doll
  const startCreating = useCallback(() => {
    setIsCreating(true)
    setCreationProgress(0)
    setTimeElapsed(0)
    setCurrentDoll(generateRandomDoll(0))

    let elapsed = 0
    const CREATION_DURATION = 5000
    const CREATION_INTERVAL = 100

    creationIntervalRef.current = setInterval(() => {
      elapsed += CREATION_INTERVAL
      const progress = Math.min((elapsed / CREATION_DURATION) * 100, 100)
      const level = (elapsed / CREATION_DURATION) * 5

      setCreationProgress(progress)
      setTimeElapsed(elapsed)
      setCurrentDoll(generateRandomDoll(level))

      if (elapsed >= CREATION_DURATION) {
        if (creationIntervalRef.current) {
          clearInterval(creationIntervalRef.current)
        }
      }
    }, CREATION_INTERVAL)
  }, [generateRandomDoll])

  const stopCreating = useCallback(() => {
    if (creationIntervalRef.current) {
      clearInterval(creationIntervalRef.current)
      creationIntervalRef.current = null
    }
    setIsCreating(false)
  }, [])

  const finalizeDoll = useCallback(async () => {
    if (!currentDoll) return
    
    setIsPending(true)
    stopCreating()
    
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const newObjectId = `0x${Math.random().toString(16).slice(2, 50)}`
    setObjectId(newObjectId)
    setSavedDollData({
      owner: currentAccount?.address,
      accessories: currentDoll
    })
    setIsPending(false)
    setCreationProgress(0)
    setTimeElapsed(0)
    setCurrentDoll(null)
  }, [currentDoll, currentAccount, stopCreating])

  const clearObject = useCallback(() => {
    setObjectId(null)
    setSavedDollData(null)
    stopCreating()
    setCreationProgress(0)
    setTimeElapsed(0)
    setCurrentDoll(null)
  }, [stopCreating])

  useEffect(() => {
    return () => {
      if (creationIntervalRef.current) {
        clearInterval(creationIntervalRef.current)
      }
    }
  }, [])

  const connectWallet = () => {
    localStorage.setItem('wallet_connected', 'true')
    window.location.reload()
  }

  const generateAccessoryPositions = (count: number, seed: number) => {
    const positions: { x: number; y: number; r: number; angle: number }[] = []
    for (let i = 0; i < Math.min(count, 20); i++) {
      const angle = ((seed * 137.5 + i * 47) % 360)
      const radius = 15 + ((seed * 13 + i * 17) % 35)
      const x = 100 + Math.cos(angle * Math.PI / 180) * radius
      const y = 100 + Math.sin(angle * Math.PI / 180) * radius
      const r = 4 + (i % 3) * 1.5
      positions.push({ x, y, r, angle })
    }
    return positions
  }

  const accessoryPositions = useMemo(() => {
    const doll = currentDoll
    if (!doll) return { bows: [], hearts: [], stars: [], flowers: [], gems: [] }
    
    return {
      bows: generateAccessoryPositions(doll.pepperoni, 1),
      hearts: generateAccessoryPositions(doll.sausage, 2),
      stars: generateAccessoryPositions(doll.cheese, 3),
      flowers: generateAccessoryPositions(doll.onion, 4),
      gems: generateAccessoryPositions(doll.chives, 5),
    }
  }, [currentDoll])

  const DynamicDollSVG = () => (
    <svg width="320" height="320" viewBox="0 0 200 200" style={{
      animation: isCreating ? "sparkle 3s ease-in-out infinite" : "none"
    }}>
      <style>{`
        @keyframes sparkle {
          0%, 100% { filter: brightness(1); }
          50% { filter: brightness(1.2); }
        }
      `}</style>
      
      <ellipse cx="100" cy="110" rx="45" ry="55" fill="#FFB3D9" />
      <circle cx="100" cy="70" r="35" fill="#FFE4E1" />
      <circle cx="90" cy="65" r="4" fill="#2C1810" />
      <circle cx="110" cy="65" r="4" fill="#2C1810" />
      <path d="M 90 75 Q 100 80 110 75" stroke="#FF69B4" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="85" cy="70" r="6" fill="#FFB3BA" opacity="0.5" />
      <circle cx="115" cy="70" r="6" fill="#FFB3BA" opacity="0.5" />
      <circle cx="100" cy="50" r="38" fill="#8B4513" />
      <path d="M 65 60 Q 60 50 70 45" fill="#8B4513" />
      <path d="M 135 60 Q 140 50 130 45" fill="#8B4513" />
      <ellipse cx="60" cy="105" rx="12" ry="30" fill="#FFE4E1" transform="rotate(-20 60 105)" />
      <ellipse cx="140" cy="105" rx="12" ry="30" fill="#FFE4E1" transform="rotate(20 140 105)" />
      <path d="M 60 115 L 55 160 L 145 160 L 140 115 Z" fill="#FF1493" />
      <path d="M 60 115 Q 100 120 140 115" fill="#FFB3D9" />

      {accessoryPositions.bows.map((pos, i) => (
        <g key={`bow-${i}`}>
          <path d={`M ${pos.x-pos.r*1.5} ${pos.y} L ${pos.x-pos.r*0.5} ${pos.y-pos.r*0.5} L ${pos.x-pos.r*0.5} ${pos.y+pos.r*0.5} Z`} fill="#FF69B4" />
          <path d={`M ${pos.x+pos.r*1.5} ${pos.y} L ${pos.x+pos.r*0.5} ${pos.y-pos.r*0.5} L ${pos.x+pos.r*0.5} ${pos.y+pos.r*0.5} Z`} fill="#FF69B4" />
          <circle cx={pos.x} cy={pos.y} r={pos.r*0.4} fill="#FF1493" />
        </g>
      ))}

      {accessoryPositions.hearts.map((pos, i) => (
        <g key={`heart-${i}`}>
          <path d={`M ${pos.x} ${pos.y+pos.r*0.5} 
                    C ${pos.x-pos.r*0.7} ${pos.y+pos.r*0.5} ${pos.x-pos.r} ${pos.y-pos.r*0.3} ${pos.x-pos.r*0.5} ${pos.y-pos.r} 
                    Q ${pos.x} ${pos.y-pos.r*1.3} ${pos.x+pos.r*0.5} ${pos.y-pos.r}
                    C ${pos.x+pos.r} ${pos.y-pos.r*0.3} ${pos.x+pos.r*0.7} ${pos.y+pos.r*0.5} ${pos.x} ${pos.y+pos.r*0.5}`} 
                fill="#FF1493" />
        </g>
      ))}

      {accessoryPositions.stars.map((pos, i) => {
        const points = Array.from({length: 5}, (_, j) => {
          const angle = (j * 144 - 90) * Math.PI / 180
          const r = j % 2 === 0 ? pos.r : pos.r * 0.4
          return `${pos.x + r * Math.cos(angle)},${pos.y + r * Math.sin(angle)}`
        }).join(' ')
        return <polygon key={`star-${i}`} points={points} fill="#FFD700" />
      })}

      {accessoryPositions.flowers.map((pos, i) => (
        <g key={`flower-${i}`}>
          {[0, 72, 144, 216, 288].map((angle, j) => (
            <circle 
              key={j}
              cx={pos.x + Math.cos(angle * Math.PI / 180) * pos.r * 0.6} 
              cy={pos.y + Math.sin(angle * Math.PI / 180) * pos.r * 0.6} 
              r={pos.r * 0.5} 
              fill="#FF69B4" 
            />
          ))}
          <circle cx={pos.x} cy={pos.y} r={pos.r * 0.4} fill="#FFD700" />
        </g>
      ))}

      {accessoryPositions.gems.map((pos, i) => (
        <g key={`gem-${i}`}>
          <polygon 
            points={`${pos.x},${pos.y-pos.r} ${pos.x+pos.r*0.7},${pos.y} ${pos.x},${pos.y+pos.r} ${pos.x-pos.r*0.7},${pos.y}`}
            fill="#00CED1"
            opacity="0.8"
          />
          <circle cx={pos.x} cy={pos.y} r={pos.r*0.3} fill="#FFFFFF" opacity="0.6" />
        </g>
      ))}
    </svg>
  )

  const HeroDollSVG = () => (
    <svg width="280" height="280" viewBox="0 0 200 200">
      <ellipse cx="100" cy="110" rx="45" ry="55" fill="#FFB3D9" />
      <circle cx="100" cy="70" r="35" fill="#FFE4E1" />
      <circle cx="90" cy="65" r="4" fill="#2C1810" />
      <circle cx="110" cy="65" r="4" fill="#2C1810" />
      <path d="M 90 75 Q 100 80 110 75" stroke="#FF69B4" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="85" cy="70" r="6" fill="#FFB3BA" opacity="0.5" />
      <circle cx="115" cy="70" r="6" fill="#FFB3BA" opacity="0.5" />
      <circle cx="100" cy="50" r="38" fill="#8B4513" />
      <path d="M 65 60 Q 60 50 70 45" fill="#8B4513" />
      <path d="M 135 60 Q 140 50 130 45" fill="#8B4513" />
      <ellipse cx="60" cy="105" rx="12" ry="30" fill="#FFE4E1" transform="rotate(-20 60 105)" />
      <ellipse cx="140" cy="105" rx="12" ry="30" fill="#FFE4E1" transform="rotate(20 140 105)" />
      <path d="M 60 115 L 55 160 L 145 160 L 140 115 Z" fill="#FF1493" />
      <path d="M 60 115 Q 100 120 140 115" fill="#FFB3D9" />
      <path d="M 80 48 L 88 42 L 88 54 Z" fill="#FF69B4" />
      <path d="M 120 48 L 112 42 L 112 54 Z" fill="#FF69B4" />
      <circle cx="100" cy="48" r="4" fill="#FF1493" />
      <path d="M 75 130 C 73 130 70 127 72 125 Q 75 122 78 125 C 80 127 77 130 75 130" fill="#FF1493" />
      <path d="M 125 135 C 123 135 120 132 122 130 Q 125 127 128 130 C 130 132 127 135 125 135" fill="#FF1493" />
    </svg>
  )

  const DollBoxSVG = () => (
    <svg width="320" height="320" viewBox="0 0 200 200">
      <ellipse cx="100" cy="175" rx="70" ry="8" fill="#333" opacity="0.2" />
      <rect x="30" y="100" width="140" height="70" fill="#FFB3D9" stroke="#FF69B4" strokeWidth="2" />
      <polygon points="30,100 170,100 165,95 35,95" fill="#FFD0E8" stroke="#FF69B4" strokeWidth="2" />
      <rect x="25" y="45" width="150" height="50" fill="#FF69B4" stroke="#FF1493" strokeWidth="2" />
      <polygon points="25,95 175,95 170,100 30,100" fill="#FFD0E8" stroke="#FF1493" strokeWidth="2" />
      <polygon points="175,45 175,95 170,100 165,95 165,50" fill="#FF1493" stroke="#FF1493" strokeWidth="2" />
      <g opacity="0.8">
        <path d="M 80 85 L 82 70 L 84 85 L 99 87 L 84 89 L 82 104 L 80 89 L 65 87 Z" fill="#FFD700">
          <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" />
        </path>
        <path d="M 120 80 L 122 65 L 124 80 L 139 82 L 124 84 L 122 99 L 120 84 L 105 82 Z" fill="#FFD700">
          <animate attributeName="opacity" values="0.5;1;0.5" dur="2.5s" repeatCount="indefinite" />
        </path>
      </g>
      <text x="100" y="68" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold" fontFamily="Arial, sans-serif">
        ✨ SECRET ✨
      </text>
      <text x="100" y="83" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="600" fontFamily="Arial, sans-serif">
        Pretty Keychain
      </text>
      <rect x="95" y="45" width="10" height="55" fill="#FF1493" />
      <path d="M 85 95 L 100 85 L 115 95 L 100 100 Z" fill="#FF1493" />
    </svg>
  )

  if (!isConnected) {
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "linear-gradient(135deg, #FFE4E8 0%, #FFD0E8 50%, #FFC4E0 100%)",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{ position: "absolute", top: "8%", left: "5%", width: "80px", height: "80px", borderRadius: "50%", background: "#FFB3D9", opacity: 0.3 }} />
        <div style={{ position: "absolute", top: "20%", right: "8%", width: "50px", height: "50px", borderRadius: "50%", background: "#FF69B4", opacity: 0.2 }} />
        <div style={{ position: "absolute", bottom: "25%", left: "10%", width: "40px", height: "40px", borderRadius: "50%", background: "#FFD700", opacity: 0.3 }} />
        <div style={{ position: "absolute", bottom: "15%", right: "12%", width: "60px", height: "60px", borderRadius: "50%", background: "#FF1493", opacity: 0.2 }} />

        <div style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "2rem",
          position: "relative",
          zIndex: 1
        }}>
          <div style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            maxWidth: "800px",
            width: "100%",
            gap: "1.5rem"
          }}>
            <div style={{ textAlign: "center" }}>
              <h1 style={{
                fontSize: "clamp(2.5rem, 8vw, 4.5rem)",
                fontWeight: "800",
                color: "#FF1493",
                margin: 0,
                lineHeight: 1.1,
                textShadow: "2px 2px 4px rgba(255,20,147,0.2)"
              }}>
                Pretty Keychain Secret
              </h1>
              <div style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.5rem 1rem",
                borderRadius: "20px",
                background: "rgba(255,255,255,0.5)",
                marginTop: "1rem"
              }}>
                <span style={{
                  color: "#FF69B4",
                  fontSize: "0.8rem",
                  fontWeight: "600",
                  letterSpacing: "1px"
                }}>
                  ✨ POWERED BY IOTA ✨
                </span>
              </div>
            </div>

            <div style={{ margin: "0.5rem 0" }}>
              <HeroDollSVG />
            </div>

            <div style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "0.75rem"
            }}>
              {[
                { text: "Create Dolls", bg: "#FF69B4" },
                { text: "Collect & Keep", bg: "#FFD700" },
                { text: "Share Magic", bg: "#FF1493" }
              ].map((item, i) => (
                <div key={i} style={{
                  background: item.bg,
                  padding: "0.5rem 1rem",
                  borderRadius: "30px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
                }}>
                  <span style={{ fontWeight: "600", color: "white", fontSize: "0.9rem" }}>{item.text}</span>
                </div>
              ))}
            </div>

            <div style={{
              padding: "1rem",
              borderRadius: "16px",
              textAlign: "center",
              background: "rgba(255,255,255,0.7)",
              backdropFilter: "blur(10px)"
            }}>
              <div style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem"
              }}>
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#FF69B4" }} />
                <span style={{ color: "#FF1493", fontWeight: "600", fontSize: "0.95rem" }}>Ready to create your secret doll?</span>
                <button
                  onClick={connectWallet}
                  style={{
                    background: "linear-gradient(135deg, #FF69B4, #FF1493)",
                    color: "white",
                    padding: "0.75rem 1.5rem",
                    borderRadius: "30px",
                    border: "none",
                    fontWeight: "700",
                    cursor: "pointer",
                    boxShadow: "0 4px 12px rgba(255,20,147,0.3)",
                    transition: "transform 0.2s"
                  }}
                  onMouseDown={(e) => e.currentTarget.style.transform = "scale(0.95)"}
                  onMouseUp={(e) => e.currentTarget.style.transform = "scale(1)"}
                >
                  Connect Wallet
                </button>
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", height: "20px" }}>
          <div style={{ flex: 1, background: "#FF69B4" }} />
          <div style={{ flex: 1, background: "#FFD700" }} />
          <div style={{ flex: 1, background: "#FF1493" }} />
        </div>
      </div>
    )
  }

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      background: "linear-gradient(135deg, #FFE4E8 0%, #FFD0E8 50%, #FFC4E0 100%)",
      position: "relative",
      overflow: "hidden"
    }}>
      <div style={{ position: "absolute", top: "8%", left: "5%", width: "80px", height: "80px", borderRadius: "50%", background: "#FFB3D9", opacity: 0.3 }} />
      <div style={{ position: "absolute", top: "20%", right: "8%", width: "50px", height: "50px", borderRadius: "50%", background: "#FF69B4", opacity: 0.2 }} />

      <div style={{
        padding: "1rem 2rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "relative",
        zIndex: 1
      }}>
        <h1 style={{
          fontSize: "1.5rem",
          fontWeight: "800",
          color: "#FF1493",
          margin: 0
        }}>
          ✨ Pretty Keychain Secret
        </h1>
        <span style={{
          color: "#FF69B4",
          fontSize: "0.75rem",
          fontWeight: "600",
          letterSpacing: "1px"
        }}>
          POWERED BY IOTA
        </span>
        <button
          onClick={() => disconnectWallet()}
          style={{
            background: "linear-gradient(135deg, #FF69B4, #FF1493)",
            color: "white",
            padding: "0.5rem 1rem",
            borderRadius: "30px",
            border: "none",
            fontWeight: "600",
            cursor: "pointer"
          }}
        >
          {`Disconnect (${currentAccount?.address.slice(0, 6)}...${currentAccount?.address.slice(-4)})`}
        </button>
      </div>

      <div style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1rem 2rem",
        position: "relative",
        zIndex: 1
      }}>
        {!objectId ? (
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "3rem",
            maxWidth: "900px",
            width: "100%",
            alignItems: "center"
          }}>
            <div style={{
              background: "rgba(255,255,255,0.9)",
              padding: "2rem",
              borderRadius: "24px",
              border: `3px solid ${isCreating ? "#FFD700" : "#FF69B4"}`,
              boxShadow: "0 8px 24px rgba(255,20,147,0.2)"
            }}>
              <h2 style={{
                fontSize: "1.25rem",
                fontWeight: "700",
                color: "#333",
                margin: "0 0 1.5rem 0"
              }}>
                {isCreating ? "✨ Creating Your Doll..." : "🎀 Start Creating"}
              </h2>

              {!isCreating ? (
                <div>
                  <p style={{ color: "#666", marginBottom: "1.5rem", lineHeight: "1.6" }}>
                    Click "Start Creating" to design your unique keychain doll! Watch as magical accessories appear over 5 seconds! 🌟
                  </p>
                  
                  <button
                    onClick={startCreating}
                    disabled={isPending}
                    style={{
                      width: "100%",
                      background: "linear-gradient(135deg, #FFD700, #FFA500)",
                      color: "white",
                      padding: "0.75rem 1.5rem",
                      borderRadius: "30px",
                      border: "none",
                      fontWeight: "700",
                      fontSize: "1rem",
                      cursor: isPending ? "not-allowed" : "pointer",
                      boxShadow: "0 4px 12px rgba(255,215,0,0.4)",
                      transition: "transform 0.2s",
                      opacity: isPending ? 0.6 : 1
                    }}
                    onMouseDown={(e) => !isPending && (e.currentTarget.style.transform = "scale(0.95)")}
                    onMouseUp={(e) => !isPending && (e.currentTarget.style.transform = "scale(1)")}
                  >
                    ✨ Start Creating
                  </button>
                </div>
              ) : (
                <div>
                  <div style={{
                    background: "#F5F5F5",
                    borderRadius: "12px",
                    height: "24px",
                    overflow: "hidden",
                    marginBottom: "1rem",
                    position: "relative"
                  }}>
                    <div style={{
                      background: "linear-gradient(90deg, #FFD700, #FFA500)",
                      height: "100%",
                      width: `${creationProgress}%`,
                      transition: "width 0.1s linear",
                      borderRadius: "12px"
                    }} />
                    <span style={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                      color: creationProgress > 50 ? "white" : "#333",
                      fontWeight: "600",
                      fontSize: "0.75rem"
                    }}>
                      {Math.round(creationProgress)}%
                    </span>
                  </div>

                  {currentDoll && (
                    <div style={{
                      background: "#FFF8F0",
                      padding: "1rem",
                      borderRadius: "12px",
                      marginBottom: "1rem",
                      border: "2px solid #FFD700"
                    }}>
                      <p style={{ color: "#666", marginBottom: "0.5rem", fontWeight: "600", fontSize: "0.9rem" }}>
                        Current Accessories:
                      </p>
                      {[
                        { label: "🎀 Bows", count: currentDoll.pepperoni },
                        { label: "💖 Hearts", count: currentDoll.sausage },
                        { label: "⭐ Stars", count: currentDoll.cheese },
                        { label: "🌸 Flowers", count: currentDoll.onion },
                        { label: "💎 Gems", count: currentDoll.chives }
                      ].map((item, i) => (
                        <div key={i} style={{
                          display: "flex",
                          justifyContent: "space-between",
                          marginBottom: "0.25rem"
                        }}>
                          <span style={{ color: "#333", fontSize: "0.9rem" }}>{item.label}</span>
                          <span style={{ color: "#FF1493", fontWeight: "600", fontSize: "0.9rem" }}>{item.count}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div style={{ display: "flex", gap: "0.5rem", marginTop: "1rem" }}>
                    {creationProgress < 100 ? (
                      <button
                        onClick={stopCreating}
                        style={{
                          flex: 1,
                          background: "#999",
                          color: "white",
                          padding: "0.75rem 1rem",
                          borderRadius: "30px",
                          border: "none",
                          fontWeight: "600",
                          cursor: "pointer"
                        }}
                      >
                        Stop Early
                      </button>
                    ) : (
                      <button
                        onClick={finalizeDoll}
                        disabled={isPending}
                        style={{
                          flex: 1,
                          background: isPending ? "#999" : "linear-gradient(135deg, #FF69B4, #FF1493)",
                          color: "white",
                          padding: "0.75rem 1rem",
                          borderRadius: "30px",
                          border: "none",
                          fontWeight: "700",
                          cursor: isPending ? "not-allowed" : "pointer",
                          boxShadow: isPending ? "none" : "0 4px 12px rgba(255,20,147,0.4)",
                          transition: "transform 0.2s"
                        }}
                        onMouseDown={(e) => !isPending && (e.currentTarget.style.transform = "scale(0.95)")}
                        onMouseUp={(e) => !isPending && (e.currentTarget.style.transform = "scale(1)")}
                      >
                        {isPending ? "Saving..." : "💝 Save Doll"}
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              height: "420px",
              position: "relative"
            }}>
              {isCreating && (
                <div style={{
                  position: "absolute",
                  top: "0",
                  background: "linear-gradient(135deg, #FFD700, #FFA500)",
                  padding: "0.5rem 1rem",
                  borderRadius: "30px",
                  boxShadow: "0 4px 12px rgba(255,215,0,0.4)"
                }}>
                  <span style={{ color: "white", fontWeight: "600", fontSize: "0.85rem" }}>
                    ✨ Creating Magic
                  </span>
                </div>
              )}

              <div style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)"
              }}>
                {currentDoll ? (
                  <DynamicDollSVG />
                ) : (
                  <div style={{
                    width: "320px",
                    height: "320px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "rgba(255,255,255,0.5)",
                    borderRadius: "50%",
                    border: "4px dashed #FFB3D9"
                  }}>
                    <p style={{ color: "#FF69B4", textAlign: "center", fontWeight: "600" }}>
                      Ready to create<br />your doll? 🎀
                    </p>
                  </div>
                )}
              </div>

              {currentDoll && (
                <div style={{
                  position: "absolute",
                  bottom: "0",
                  left: "0",
                  right: "0",
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  gap: "0.5rem",
                  minHeight: "30px"
                }}>
                  {[
                    { label: "Bows", count: currentDoll.pepperoni, color: "#FF69B4" },
                    { label: "Hearts", count: currentDoll.sausage, color: "#FF1493" },
                    { label: "Stars", count: currentDoll.cheese, color: "#FFD700" },
                    { label: "Flowers", count: currentDoll.onion, color: "#FF69B4" },
                    { label: "Gems", count: currentDoll.chives, color: "#00CED1" }
                  ].filter(item => item.count > 0).map((item, i) => (
                    <div key={i} style={{
                      background: item.color,
                      padding: "0.25rem 0.75rem",
                      borderRadius: "20px",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.25rem",
                      boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
                    }}>
                      <span style={{ color: "white", fontSize: "0.75rem", fontWeight: "600" }}>
                        {item.label}: {item.count}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "3rem",
            maxWidth: "900px",
            width: "100%",
            alignItems: "center"
          }}>
            <div style={{
              background: "rgba(255,255,255,0.9)",
              padding: "2rem",
              borderRadius: "24px",
              border: "3px solid #FF69B4",
              boxShadow: "0 8px 24px rgba(255,20,147,0.2)"
            }}>
              {savedDollData ? (
                <div>
                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    marginBottom: "1rem"
                  }}>
                    <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#FF69B4" }} />
                    <h2 style={{ margin: 0, color: "#FF1493", fontSize: "1.25rem", fontWeight: "700" }}>Doll Saved! 💝</h2>
                  </div>

                  <div style={{
                    background: "#FFF8F0",
                    padding: "1rem",
                    borderRadius: "12px",
                    marginBottom: "1rem",
                    border: "2px solid #FFD0E8"
                  }}>
                    <p style={{ color: "#666", fontSize: "0.85rem", marginBottom: "0.5rem", fontWeight: "600" }}>Object ID</p>
                    <p style={{ color: "#333", wordBreak: "break-all", fontFamily: "monospace", fontSize: "0.85rem", margin: 0 }}>{objectId}</p>
                  </div>

                  <div style={{
                    background: "#FFF8F0",
                    padding: "1rem",
                    borderRadius: "12px",
                    marginBottom: "1rem",
                    border: "2px solid #FFD0E8"
                  }}>
                    <p style={{ color: "#666", fontSize: "0.85rem", marginBottom: "0.5rem", fontWeight: "600" }}>Owner</p>
                    <p style={{ color: "#333", wordBreak: "break-all", fontFamily: "monospace", fontSize: "0.85rem", margin: 0 }}>{savedDollData.owner}</p>
                  </div>

                  <div style={{
                    background: "#FFF8F0",
                    padding: "1rem",
                    borderRadius: "12px",
                    marginBottom: "1rem",
                    border: "2px solid #FFD0E8"
                  }}>
                    <p style={{ color: "#666", fontSize: "0.85rem", marginBottom: "0.5rem", fontWeight: "600" }}>Accessories</p>
                    {[
                      { label: "🎀 Bows", count: savedDollData.accessories.pepperoni },
                      { label: "💖 Hearts", count: savedDollData.accessories.sausage },
                      { label: "⭐ Stars", count: savedDollData.accessories.cheese },
                      { label: "🌸 Flowers", count: savedDollData.accessories.onion },
                      { label: "💎 Gems", count: savedDollData.accessories.chives }
                    ].map((item, i) => (
                      <div key={i} style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: "0.25rem"
                      }}>
                        <span style={{ color: "#333", fontSize: "0.85rem" }}>{item.label}</span>
                        <span style={{ color: "#FF1493", fontWeight: "600", fontSize: "0.85rem" }}>{item.count}</span>
                      </div>
                    ))}
                  </div>

                  <div style={{ marginTop: "1.5rem" }}>
                    <button
                      onClick={clearObject}
                      style={{
                        background: "transparent",
                        color: "#FF1493",
                        padding: "0.5rem 1rem",
                        borderRadius: "30px",
                        border: "2px solid #FF1493",
                        fontWeight: "600",
                        cursor: "pointer",
                        transition: "transform 0.2s"
                      }}
                      onMouseDown={(e) => e.currentTarget.style.transform = "scale(0.95)"}
                      onMouseUp={(e) => e.currentTarget.style.transform = "scale(1)"}
                    >
                      Create New
                    </button>
                  </div>
                </div>
              ) : (
                <div style={{ textAlign: "center", padding: "2rem" }}>
                  <div style={{
                    width: "40px",
                    height: "40px",
                    border: "4px solid #FFD0E8",
                    borderTop: "4px solid #FF69B4",
                    borderRadius: "50%",
                    margin: "0 auto 1rem",
                    animation: "spin 1s linear infinite"
                  }} />
                  <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                  <p style={{ color: "#666" }}>Loading your doll...</p>
                </div>
              )}
            </div>

            <div style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "1rem"
            }}>
              <DollBoxSVG />
              <div style={{
                background: "linear-gradient(135deg, #FF69B4, #FF1493)",
                padding: "0.5rem 1.5rem",
                borderRadius: "30px",
                boxShadow: "0 4px 12px rgba(255,20,147,0.3)"
              }}>
                <span style={{ color: "white", fontWeight: "600" }}>✨ Boxed & Secured!</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div style={{ display: "flex", height: "20px" }}>
        <div style={{ flex: 1, background: "#FF69B4" }} />
        <div style={{ flex: 1, background: "#FFD700" }} />
        <div style={{ flex: 1, background: "#FF1493" }} />
      </div>
    </div>
  )
}

export default SampleIntegration