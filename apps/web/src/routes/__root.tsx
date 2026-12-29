import {
    createRootRoute,
    Link,
    Outlet,
} from '@tanstack/react-router'

export const Route = createRootRoute({
    component: () => (
        <div>
            <header>
                <nav>
                    <Link to="/">Dashboard</Link>
                    {' | '}
                    <Link to="/tickets">Tickets</Link>
                </nav>
            </header>
            
            <main>
                <Outlet />
            </main>
        </div>
    ),
})