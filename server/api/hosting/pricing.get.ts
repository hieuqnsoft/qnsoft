import { defineEventHandler } from 'h3'
import { fetchResellerHostingPackages } from '../../utils/inet'

export default defineEventHandler(async () => {
  const catalog = await fetchResellerHostingPackages()

  return {
    success: true,
    ...catalog,
  }
})
