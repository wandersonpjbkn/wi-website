export const EMAIL_POPOVER_ID = 'email-popover'

export const showEmailPopover = () => {
  const popover = document.getElementById(EMAIL_POPOVER_ID)
  popover?.togglePopover?.(true)
  popover?.querySelector('a')?.focus()
}
