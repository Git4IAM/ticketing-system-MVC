import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/tickets')({
    component: TicketPage,
})

function TicketPage() {
    return (
        <section>
            <h1>Tickets</h1>
            <p>Ticket list will appear here.</p>
        </section>
    )
}