export const EMAIL_POPOVER_ID = 'email-popover'

export const showEmailPopover = () => {
  const popover = document.getElementById(EMAIL_POPOVER_ID)
  const address = popover?.querySelector('a')

  if (popover?.togglePopover) {
    popover.togglePopover(true)
    address?.focus()
  } else {
    address?.click()
  }
}
