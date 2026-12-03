import { defineStore } from 'pinia'
import type { SiteConfig, MenuItem } from '~/types/api'
import { DEFAULT_CONFIG, DEFAULT_MENU } from '~/constants/defaults'

export const useConfigStore = defineStore('config', {
  state: () => ({
    config: DEFAULT_CONFIG as SiteConfig,
    primaryMenu: DEFAULT_MENU as MenuItem[],
    isLeadModalOpen: false,
    selectedServiceForLead: '',
    prefilledNoteForLead: '',
    loading: false
  }),
  actions: {
    async fetchInitialData() {
      const api = useWpApi()
      this.loading = true
      try {
        const [cfg, menu] = await Promise.all([
          api.getConfig(),
          api.getMenu('primary_menu')
        ])
        this.config = cfg
        this.primaryMenu = menu
      } catch (e) {
        console.error('Failed to fetch initial data:', e)
      } finally {
        this.loading = false
      }
    },
    openLeadModal(serviceName = '', note = '') {
      this.selectedServiceForLead = serviceName
      this.prefilledNoteForLead = note
      this.isLeadModalOpen = true
    },
    closeLeadModal() {
      this.isLeadModalOpen = false
      this.selectedServiceForLead = ''
      this.prefilledNoteForLead = ''
    }
  }
})
