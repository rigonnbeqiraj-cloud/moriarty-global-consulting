import createMDX from '@next/mdx'
const nextConfig = { experimental: { typedRoutes: true }, reactStrictMode: true }
const withMDX = createMDX({ options: { remarkPlugins: [], rehypePlugins: [] } })
export default withMDX(nextConfig)
