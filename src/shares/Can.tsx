import type { ReactNode } from 'react'
import { hasPermission } from '../helpers/permission'

interface CanProps {
    permission: string
    children: ReactNode
    fallback?: ReactNode
}

export const Can = ({ permission, children, fallback = null }: CanProps) => (
    <>{hasPermission(permission) ? children : fallback}</>
)
