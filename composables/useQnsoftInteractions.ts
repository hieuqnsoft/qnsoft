import { onMounted, onBeforeUnmount, type Ref } from 'vue'
import { useConfigStore } from '~/stores/config'
import { useWpApi } from '~/composables/useWpApi'

/**
 * Vue-native runtime for interactive patterns from sources/assets/js/qnsoft.js:
 * - [data-open-consult] -> opens Pinia LeadModal
 * - [data-tabs] -> accessible keyboard + click tabs
 * - [data-filter-input] -> live search filtering
 * - button[command="--copy"] -> clipboard copy with visual feedback
 * - [data-print-profile] -> window.print()
 * - #profile-progress & .profile-toc -> scroll progress & scrollspy
 * - #contact-page-form -> submits via useWpApi().submitLead()
 */
export function useQnsoftInteractions(rootRef?: Ref<HTMLElement | null>) {
  const store = useConfigStore()
  const api = useWpApi()
  const cleanups: Array<() => void> = []

  onMounted(() => {
    const root: Document | HTMLElement = rootRef?.value || document

    // 1. Consultation triggers
    root.querySelectorAll<HTMLElement>('[data-open-consult]').forEach((trigger) => {
      const onClick = () => {
        const preset = trigger.dataset.consultService || 'Thiết kế Website chuẩn SEO'
        store.openLeadModal(preset)
      }
      trigger.addEventListener('click', onClick)
      cleanups.push(() => trigger.removeEventListener('click', onClick))
    })

    // 2. Accessible Tabs
    root.querySelectorAll<HTMLElement>('[data-tabs]').forEach((tabsRoot) => {
      const tabs = Array.from(tabsRoot.querySelectorAll<HTMLElement>('[role="tab"]'))
      const panels = Array.from(tabsRoot.querySelectorAll<HTMLElement>('[role="tabpanel"]'))

      const selectTab = (nextTab: HTMLElement, shouldFocus = false) => {
        tabs.forEach((tab, i) => {
          const selected = tab === nextTab
          tab.setAttribute('aria-selected', String(selected))
          tab.tabIndex = selected ? 0 : -1
          const panel = panels[i]
          if (panel) {
            if (selected) panel.removeAttribute('hidden')
            else panel.setAttribute('hidden', 'until-found')
          }
        })
        if (shouldFocus) nextTab.focus()
      }

      tabs.forEach((tab, index) => {
        tab.tabIndex = tab.getAttribute('aria-selected') === 'true' ? 0 : -1
        const onClick = () => selectTab(tab)
        const onKeydown = (event: KeyboardEvent) => {
          if (event.key === 'ArrowRight') {
            event.preventDefault()
            selectTab(tabs[(index + 1) % tabs.length], true)
          } else if (event.key === 'ArrowLeft') {
            event.preventDefault()
            selectTab(tabs[(index - 1 + tabs.length) % tabs.length], true)
          } else if (event.key === 'Home') {
            event.preventDefault()
            selectTab(tabs[0], true)
          } else if (event.key === 'End') {
            event.preventDefault()
            selectTab(tabs[tabs.length - 1], true)
          }
        }
        tab.addEventListener('click', onClick)
        tab.addEventListener('keydown', onKeydown)
        cleanups.push(() => {
          tab.removeEventListener('click', onClick)
          tab.removeEventListener('keydown', onKeydown)
        })
      })
    })

    // 3. Live search filter
    root.querySelectorAll<HTMLInputElement>('[data-filter-input]').forEach((input) => {
      const targetSelector = input.dataset.filterInput
      if (!targetSelector) return
      const emptyId = input.dataset.filterEmpty
      const items = Array.from(root.querySelectorAll<HTMLElement>(targetSelector))
      const emptyEl = emptyId ? document.getElementById(emptyId) : null

      const onInput = () => {
        const q = input.value.trim().toLowerCase()
        let visibleCount = 0
        items.forEach((item) => {
          const text = (item.dataset.searchText || item.textContent || '').toLowerCase()
          const matched = !q || text.includes(q)
          item.hidden = !matched
          if (matched) visibleCount += 1
        })
        if (emptyEl) emptyEl.hidden = visibleCount > 0
      }

      input.addEventListener('input', onInput)
      cleanups.push(() => input.removeEventListener('input', onInput))
    })

    // 4. Copy to clipboard buttons
    const copyTimers = new WeakMap<HTMLElement, ReturnType<typeof setTimeout>>()
    root.querySelectorAll<HTMLButtonElement>('button[command="--copy"]').forEach((button) => {
      const onClick = async () => {
        const targetId = button.getAttribute('commandfor') || ''
        const target = document.getElementById(targetId)
        if (!target) return
        const text =
          target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement
            ? target.value
            : target.innerText.trim()
        if (!text) return
        const tip = button.nextElementSibling
        let ok = false
        try {
          await navigator.clipboard.writeText(text)
          ok = true
        } catch {
          ok = false
        }
        const prev = copyTimers.get(button)
        if (prev) clearTimeout(prev)
        button.removeAttribute('data-copied')
        button.removeAttribute('data-failed')
        button.setAttribute(ok ? 'data-copied' : 'data-failed', '')
        if (tip) tip.textContent = ok ? 'Đã sao chép' : 'Không thể sao chép'
        copyTimers.set(
          button,
          setTimeout(() => {
            button.removeAttribute('data-copied')
            button.removeAttribute('data-failed')
            if (tip) tip.textContent = ''
          }, 2200)
        )
      }
      button.addEventListener('click', onClick)
      cleanups.push(() => button.removeEventListener('click', onClick))
    })

    // 5. Print / Save PDF buttons
    root.querySelectorAll<HTMLElement>('[data-print-profile]').forEach((btn) => {
      const onClick = () => window.print()
      btn.addEventListener('click', onClick)
      cleanups.push(() => btn.removeEventListener('click', onClick))
    })

    // 6. Scroll Progress Bar fallback
    const progressBar = document.getElementById('profile-progress')
    if (progressBar && !CSS.supports('animation-timeline', 'scroll()')) {
      const updateProgress = () => {
        const scrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
        const ratio = Math.max(0, Math.min(1, window.scrollY / scrollable))
        progressBar.style.transform = `scaleX(${ratio})`
      }
      window.addEventListener('scroll', updateProgress, { passive: true })
      updateProgress()
      cleanups.push(() => window.removeEventListener('scroll', updateProgress))
    }

    // 7. Profile TOC Scrollspy
    const profileToc = root.querySelector<HTMLElement>('.profile-toc')
    if (profileToc) {
      const tocLinks = Array.from(profileToc.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'))
      const sections = tocLinks
        .map((l) => document.getElementById((l.getAttribute('href') || '').slice(1)))
        .filter((el): el is HTMLElement => Boolean(el))
      if (sections.length > 0 && typeof IntersectionObserver !== 'undefined') {
        const spyObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id')
                tocLinks.forEach((link) => {
                  const isActive = link.getAttribute('href') === `#${id}`
                  link.classList.toggle('target-current', isActive)
                  link.setAttribute('aria-current', String(isActive))
                })
              }
            })
          },
          { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
        )
        sections.forEach((sec) => spyObserver.observe(sec))
        cleanups.push(() => spyObserver.disconnect())
      }
    }

    // 8. Page-level contact form submission via WordPress API
    const contactForm = root.querySelector<HTMLFormElement>('#contact-page-form')
    const contactStatus = document.getElementById('contact-page-status')
    if (contactForm) {
      const onSubmit = async (event: Event) => {
        event.preventDefault()
        if (!contactForm.checkValidity()) {
          contactForm.reportValidity()
          return
        }
        const fd = new FormData(contactForm)
        const name = String(fd.get('name') || '').trim()
        const phone = String(fd.get('phone') || '').trim()
        const email = String(fd.get('email') || '').trim()
        const service = String(fd.get('service') || 'Liên hệ từ trang Liên hệ').trim()
        const note = String(fd.get('note') || fd.get('message') || '').trim()

        await api.submitLead({
          name: name || 'Khách hàng',
          phone,
          email: email || undefined,
          service,
          note,
          source: 'Website Contact Page',
        })

        if (contactStatus) {
          contactStatus.textContent = `Cảm ơn ${name || 'bạn'}! QNSOFT đã tiếp nhận thông tin liên hệ và sẽ phản hồi trong vòng 30 phút làm việc (hoặc gọi ngay Hotline 0902 599 444).`
          contactStatus.classList.remove('hidden')
        }
        contactForm.reset()
      }
      contactForm.addEventListener('submit', onSubmit)
      cleanups.push(() => contactForm.removeEventListener('submit', onSubmit))
    }
  })

  onBeforeUnmount(() => {
    cleanups.forEach((fn) => fn())
    cleanups.length = 0
  })
}
