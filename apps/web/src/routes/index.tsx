import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
    component: DashboardPage,
})

function DashboardPage() {
    return (
        <section>
            <h1>IT Helpdesk</h1>
            <p>Welcome to the Helpdesk Dashboard.</p>
        </section>
    )
}