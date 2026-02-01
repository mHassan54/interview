import React, { forwardRef, useEffect } from 'react'

import styles from './Modal.module.css'
import { createPortal } from 'react-dom'

interface ModalProps extends React.HTMLAttributes<HTMLDivElement> {
    isOpen?: boolean
    handleClose: () => void
}

const ModalRoot = forwardRef<HTMLDivElement, ModalProps>(({ isOpen, handleClose, className, children, ...props }, ref) => {

    useEffect(() => {
        if(isOpen && ref){
            // const current = ref.current

            // const focusables = current.

            const handler = () => {

            }

            window.addEventListener('keydown', handler)

            return () => {
                window.removeEventListener('keydown', handler)
            }
        }
    }, [isOpen, ref])

    if (!isOpen) return null

    return createPortal((<div className={styles.overlay} onClick={handleClose}>
        <div
            ref={ref}
            role='dialog'
            aria-modal
            className={[styles.modal, className].filter(Boolean).join(' ')}
            onClick={e => e.stopPropagation()}
            {...props}>{children}
        </div>
    </div>), document.body)
})


const ModalHeader = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ children, ...props }, ref) => {
    return <div ref={ref} className={styles.modalHeader} {...props} >{children}</div>
})

const ModalBody = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ children, ...props }, ref) => {
    return <div ref={ref} className={styles.modalBody} {...props} >{children}</div>
})

const ModalFooter = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ children, ...props }, ref) => {
    return <div ref={ref} className={styles.modalFooter} {...props} >{children}</div>
})

const Modal = Object.assign(ModalRoot, {
    Header: ModalHeader,
    Body: ModalBody,
    Footer: ModalFooter
})

export default Modal