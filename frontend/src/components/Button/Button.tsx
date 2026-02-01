import React, { forwardRef } from 'react'

import styles from './Button.module.css'

const variantClasses = {
    primary: styles.primary,
    secondary: styles.secondary,
    ghost: styles.ghost,
}

const sizeClasses = {
    small: styles.small,
    medium: styles.medium,
    large: styles.large,
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    isLoading?: boolean;
    variant?: keyof typeof variantClasses;
    size?: keyof typeof sizeClasses;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    (({ isLoading = false, variant = 'primary', size = 'medium', disabled, className, children, ...props }, ref) => {
        const isDisabled = isLoading || disabled


        return (
            <button ref={ref} className={[styles.baseButton, variantClasses[variant], sizeClasses[size], isLoading && styles.loading, className].filter(Boolean).join(' ')}
                disabled={isDisabled}
                aria-busy={!!isLoading}
                aria-disabled={!!disabled}
                {...props}>
                {isLoading ? <span aria-hidden>"Loading..."</span> : children}
            </button>
        )
    }))

Button.displayName = 'Button'

export default Button