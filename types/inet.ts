export interface QuickTldItem {
  tld: string
  price: string
  fullPrice: string
  highlight?: boolean
}

export interface DomainCatalogItem {
  tld: string
  name?: string
  register: string
  renew: string
  transfer: string
  rawRegister: number
  rawRenew: number
  category: 'vn' | 'global' | 'tech'
  popular?: boolean
  badge?: string
  desc?: string
}

export interface DomainPricingFee {
  tld: string
  suffix: string
  name?: string
  register: number
  renew: number
  transfer: number
  vat: number
  formatted: string
  renewFormatted: string
  transferFormatted: string
  category: 'vn' | 'global' | 'tech'
  popular?: boolean
  badge?: string
  desc?: string
}

export interface DomainCheckItem {
  domain: string
  name: string
  extension: string
  available: boolean
  source: 'inet' | 'doh' | 'system'
  pricing: DomainPricingFee
}

export interface DomainCheckResponse {
  success: boolean
  query: string
  baseLabel: string
  primary: DomainCheckItem
  alternatives: DomainCheckItem[]
  checkedAt: string
}

export interface DomainWhoisData {
  domain: string
  available: boolean
  isVnDomain: boolean
  registrar?: string
  registrant?: string
  registrantOrg?: string
  registrantCountry?: string
  adminContact?: string
  createdDate?: string
  createdDateFormatted?: string
  expiredDate?: string
  expiredDateFormatted?: string
  updatedDate?: string
  updatedDateFormatted?: string
  daysRemaining?: number
  timeRemainingText?: string
  nameservers: string[]
  status: string[]
  dnssec?: boolean
  officialLookupUrl?: string
}

export interface HostingSpecItem {
  key: string
  value: string
}

export interface HostingHighlights {
  cpu?: string
  ram?: string
  storage?: string
  websites?: string
  bandwidth?: string
  ssl?: string
  backup?: string
  panel?: string
  chip?: string
  ipCount?: string
  classCCount?: string
  accounts?: string
}

export interface HostingPlanItem {
  planId: number
  name: string
  type: string
  codeMapping: string
  monthlyPrice: number
  renewMonthlyPrice: number
  originPrice: number
  priceCostMonthly: number
  vat: number
  minReg: number
  maxReg: number
  formattedMonthly: string
  formattedOrigin: string
  formattedYearly: string
  discountPercent: number
  recommended: boolean
  trialAllowed: boolean
  highlights: HostingHighlights
  specs: HostingSpecItem[]
  gifts: string[]
}

export interface HostingCategoryItem {
  type: string
  label: string
  shortLabel: string
  tagline: string
  badge?: string
  startingPrice: number
  formattedStartingPrice: string
  plans: HostingPlanItem[]
}

export interface HostingPricingResponse {
  success: boolean
  source: 'inet' | 'fallback'
  syncedAt: string
  totalPlans: number
  categories: HostingCategoryItem[]
}

export interface OrderSelectionPayload {
  kind: 'domain' | 'hosting'
  domain?: DomainCheckItem
  hosting?: {
    category: HostingCategoryItem
    plan: HostingPlanItem
    defaultMonths: number
  }
}
