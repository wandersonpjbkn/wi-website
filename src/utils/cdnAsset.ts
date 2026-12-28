export const cdnAsset = (path: string) => `${import.meta.env.VITE_CDN_URL?.replace(/\/$/, '')}/${path}`
