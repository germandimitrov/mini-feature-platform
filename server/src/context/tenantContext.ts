import { AsyncLocalStorage } from 'async_hooks'

export const tenantContext = new AsyncLocalStorage<{ clientId: string }>()

export const getClientId = () => {
  const store = tenantContext.getStore()!
  if (!store) return null
  return store.clientId
}
