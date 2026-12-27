import type { ComponentProps } from 'react'
import { Link } from 'react-router'

import styles from './Button.module.scss'

interface ButtonStyle {
  variant?: 'primary' | 'secondary'
  size?: 'regular' | 'small'
}

const classes = ({ variant = 'primary', size = 'regular' }: ButtonStyle) =>
  [styles.button, styles[variant], size === 'small' && styles.small].filter(Boolean).join(' ')

export const Button = ({ variant, size, ...props }: ButtonStyle & Omit<ComponentProps<'button'>, 'className'>) => (
  <button
    type="button"
    className={classes({ variant, size })}
    {...props}
  />
)

export const ButtonLink = ({
  variant,
  size,
  ...props
}: ButtonStyle & Omit<ComponentProps<typeof Link>, 'className'>) => (
  <Link
    className={classes({ variant, size })}
    {...props}
  />
)
