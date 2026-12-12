const baseUrl = import.meta.env.BASE_URL

export const assetUrl = (path) => `${baseUrl}${String(path).replace(/^\/+/, '')}`
