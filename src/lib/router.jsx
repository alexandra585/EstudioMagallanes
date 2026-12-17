// Reemplazo mínimo de react-router para páginas estáticas de Astro.
import { createContext, useContext } from 'react'
export const PathContext = createContext('/')
export const usePath = () => useContext(PathContext)
export function Link({ to, children, ...rest }) { return <a href={to} {...rest}>{children}</a> }
export function NavLink({ to, end, className, children, ...rest }) {
  const current = usePath()
  const base = to.split('#')[0]
  const isActive = end || base === '/' ? current === base : current === base || current.startsWith(base + '/')
  const cls = typeof className === 'function' ? className({ isActive }) : className
  return <a href={to} className={cls} aria-current={isActive ? 'page' : undefined} {...rest}>{children}</a>
}
