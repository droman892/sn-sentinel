import React from 'react'

interface Props {
    title: React.ReactNode
    right?: React.ReactNode
    footer?: React.ReactNode
    className?: string
    children: React.ReactNode
}

/** Fixed-height panel: header, a body that scrolls inside, and an optional footer. */
export default function Panel({ title, right, footer, className = '', children }: Props) {
    return (
        <section className={`panel fixed ${className}`}>
            <header className="panel-head">
                <div className="panel-title">{title}</div>
                {right && <div className="panel-right">{right}</div>}
            </header>
            <div className="panel-body">{children}</div>
            {footer && <footer className="panel-foot">{footer}</footer>}
        </section>
    )
}
