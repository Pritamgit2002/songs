type TEnv = {
    backend_url: string
}

export const env: TEnv = {
    backend_url: process.env.NEXT_PUBLIC_BACKEND_URL || '',
}
