import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { registerPlugin } from '@pexip/plugin-api'

const { showToast } = vi.hoisted(() => ({ showToast: vi.fn() }))

vi.mock('@pexip/plugin-api', () => ({
  registerPlugin: vi.fn().mockResolvedValue({ ui: { showToast } })
}))

describe('plugin', () => {
  beforeEach(async () => {
    vi.clearAllMocks()
    vi.resetModules()
    vi.stubGlobal('window', { parent: { location: { search: '' } } })
    vi.spyOn(console, 'error').mockReturnValue()
    await import('./index')
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('registers the plugin with a string id', () => {
    expect(registerPlugin).toHaveBeenCalledOnce()
    const [options] = vi.mocked(registerPlugin).mock.lastCall ?? []
    expect(options?.id).toBeTypeOf('string')
  })
})
