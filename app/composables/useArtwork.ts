type Painter = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  rotation: number,
  progress: number,
) => void

// Avoid Vue updates in the animation loop. Draw only while the geometry is changing.
export function useArtwork(target: () => number, duration: number, draw: Painter) {
  const canvas = ref<HTMLCanvasElement>()
  const running = ref(false)
  let dispose: (() => void) | undefined

  onMounted(() => {
    const node = canvas.value!
    const brush = node.getContext('2d')
    if (!brush) return
    const context = brush
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = true,
      frame = 0,
      last = 0
    let angle = 0,
      aim = 0,
      progress = target()
    let width = 0,
      height = 0,
      ratio = 1

    function tick(now: number) {
      frame = 0
      if (!width || !height || !visible || document.hidden) return
      const delta = last ? Math.min(64, now - last) : 16
      last = now
      const remaining = target() - progress
      const step = delta / duration
      angle += (aim - angle) * (1 - Math.exp(-delta / 100))
      if (Math.abs(aim - angle) < 0.002) angle = aim
      if (motion.matches) angle = aim = 0
      progress =
        motion.matches || Math.abs(remaining) <= step ? target() : progress + Math.sign(remaining) * step
      // Assigning either backing dimension clears the entire canvas. Resize and
      // paint in the same frame, including when a hidden tab becomes visible.
      const pxWidth = Math.round(width * ratio)
      const pxHeight = Math.round(height * ratio)
      if (node.width !== pxWidth) node.width = pxWidth
      if (node.height !== pxHeight) node.height = pxHeight
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      context.clearRect(0, 0, width, height)
      draw(context, width, height, angle, progress)
      running.value = true
      if (progress !== target() || angle !== aim) request()
      else last = 0
    }
    function request() {
      if (!frame && visible && !document.hidden) frame = requestAnimationFrame(tick)
    }
    function resize() {
      width = node.clientWidth
      height = node.clientHeight
      ratio = Math.min(2, window.devicePixelRatio || 1)
      request()
    }
    function move(event: PointerEvent) {
      if (event.pointerType === 'touch' || motion.matches) return
      const box = node.getBoundingClientRect()
      aim =
        ((event.clientX - box.left) / box.width - 0.5) * 1.04 +
        ((event.clientY - box.top) / box.height - 0.5) * 0.44
      request()
    }
    function leave() {
      aim = 0
      request()
    }
    const size = new ResizeObserver(resize)
    const intersection = new IntersectionObserver((entries) => {
      visible = !!entries[0]?.isIntersecting
      if (visible) request()
    })
    const container = node.parentElement!
    const stop = watch(target, request)
    container.addEventListener('pointermove', move)
    container.addEventListener('pointerleave', leave)
    document.addEventListener('visibilitychange', request)
    document.fonts.addEventListener('loadingdone', request)
    motion.addEventListener('change', request)
    size.observe(node)
    intersection.observe(node)
    resize()
    dispose = () => {
      stop()
      cancelAnimationFrame(frame)
      size.disconnect()
      intersection.disconnect()
      container.removeEventListener('pointermove', move)
      container.removeEventListener('pointerleave', leave)
      document.removeEventListener('visibilitychange', request)
      document.fonts.removeEventListener('loadingdone', request)
      motion.removeEventListener('change', request)
    }
  })
  onBeforeUnmount(() => dispose?.())
  return { canvas, running }
}
