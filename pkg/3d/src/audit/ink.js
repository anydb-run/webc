// Measure actual contrast inside the wordmark, independent of theme and DPR.
// A Ready canvas may still be blank without reporting a GPU error.
const { min, max, round, sqrt } = Math

const MIN_CONTRAST = 24,
  contrast = ([width, height, stride, pixels], [w, h], [x, y, dx, dy]) => {
    const left = max(0, round((x * width) / w)),
      top = max(0, round((y * height) / h)),
      right = min(width, round(((x + dx) * width) / w)),
      bottom = min(height, round(((y + dy) * height) / h)),
      count = (right - left) * (bottom - top)
    if (left >= right || top >= bottom) return 0
    let variance = 0
    for (let channel = 0; channel < 3; ++channel) {
      let sum = 0,
        squares = 0
      for (let row = top; row < bottom; ++row) {
        let i = (row * width + left) * stride + channel
        for (let col = left; col < right; ++col) {
          const value = pixels[i]
          sum += value
          squares += value * value
          i += stride
        }
      }
      variance = max(variance, squares / count - (sum / count) ** 2)
    }
    return round(sqrt(variance))
  }

export const checkInk = (end, image) => {
    if (!end.word_rect) end.errors.push('Missing wordmark after animation')
    else {
      end.word_contrast = contrast(image, end.actual, end.word_rect)
      if (end.word_contrast < MIN_CONTRAST)
        end.errors.push('Blank or low-contrast wordmark')
    }
    if (end.brief_rect && end.brief_canvas) {
      end.brief_contrast = contrast(image, end.actual, end.brief_rect)
      if (end.brief_contrast < MIN_CONTRAST)
        end.errors.push('Blank or low-contrast caption')
    }
    end.ok = !end.errors.length
  },
  checkStageInk = (row, image) => {
    const contrast_li = []
    for (const stage of row.gpu_stages || []) {
      const value = stage.rect ? contrast(image, row.actual, stage.rect) : 0
      contrast_li.push(value)
      if (value < MIN_CONTRAST) row.errors.push('Blank or low-contrast stage')
    }
    row.stage_contrast = contrast_li
    row.ok = !row.errors.length
  }
