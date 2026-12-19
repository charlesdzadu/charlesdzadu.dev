// Leave time for navigation and input while unpacking the 45,000 curves.
export function budget(signal) {
  let start = performance.now()
  return () => {
    signal?.throwIfAborted()
    if (performance.now() - start < 7) return false
    start = performance.now()
    return true
  }
}

export async function pauseTask(signal) {
  if (globalThis.scheduler?.yield) await globalThis.scheduler.yield()
  else await new Promise((resolve) => setTimeout(resolve, 0))
  signal?.throwIfAborted()
}
