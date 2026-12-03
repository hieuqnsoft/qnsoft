import { defineEventHandler } from 'h3'
import { fetchResellerEmailPrices } from '../../utils/inet'

export default defineEventHandler(async () => {
  const packagesMap = await fetchResellerEmailPrices()
  const packages = Object.values(packagesMap)

  return {
    success: true,
    packages,
    packagesMap
  }
})
